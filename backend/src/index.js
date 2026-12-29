// Purpose: Main Express backend server entry point for Sernite (auth, OTP, Google Sign-In, contact/quote forms, blogs, projects, testimonials, careers, resume uploads, user & admin APIs, and DB seed).
// Key dependencies: models.js (MongoDB schemas), middleware.js (auth & admin guards), Express, Mongoose, bcryptjs, jsonwebtoken, multer, nodemailer.
// Affects: All backend-connected frontend pages (SignIn, Register, Forgot/Reset Password, Contact, Quote, Portfolio, Projects, Case Studies, Blogs, Testimonials, Careers, UserDashboard, AdminDashboard, ManageInquiries).

import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import nodemailer from 'nodemailer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { User, Admin, OtpVerification, Contact, Inquiry, Blog, Project, Testimonial, Career, Application } from './models.js';
import { auth, admin } from './middleware.js';
import { SEED_BLOGS, SEED_PROJECTS, SEED_TESTIMONIALS, SEED_CAREERS } from './seedData.js';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../.env') });
const uploadDir = path.join(__dirname, '../uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const normalizeOrigin = (value) => String(value || '').trim().replace(/\/+$/, '');

const allowedOrigins = new Set([
  'http://localhost:5173',
  'http://localhost:5174',
  ...(process.env.CLIENT_URL
    ? process.env.CLIENT_URL.split(',').map(normalizeOrigin).filter(Boolean)
    : []),
]);

function isOriginAllowed(origin) {
  if (!origin) return true;
  const clean = normalizeOrigin(origin);
  if (allowedOrigins.has('*') || allowedOrigins.has(clean)) return true;
  // Allow Vercel production and preview deployments cleanly
  try {
    const parsed = new URL(clean);
    if (parsed.protocol === 'https:' && parsed.hostname.endsWith('.vercel.app')) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

app.use(cors({
  origin: (origin, cb) => {
    if (isOriginAllowed(origin)) return cb(null, true);
    return cb(null, false);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(uploadDir));

const sign = (account) => jwt.sign({ id: account._id, role: account.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
const validate = (value) => typeof value === 'string' && value.trim().length > 0;
const normalizeEmail = (value) => String(value || '').toLowerCase().trim();
const normalizePhone = (value) => String(value || '').replace(/[^\d+]/g, '').trim();
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(value));
const isValidPhone = (value) => normalizePhone(value).replace(/\D/g, '').length >= 8;

function signVerificationToken(channel, target, purpose) {
  return jwt.sign({ channel, target, purpose, verified: true }, process.env.JWT_SECRET, { expiresIn: '30m' });
}

function verifyTokenMatch(token, channel, target, purpose) {
  if (!token) return false;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    return (
      payload.verified === true &&
      payload.channel === channel &&
      payload.target === target &&
      payload.purpose === purpose
    );
  } catch {
    return false;
  }
}

async function deliverOtp(channel, target, otp) {
  if (channel === 'email') {
    const subject = 'Sernite Verification Code';
    const text = `Your Sernite verification OTP is ${otp}. It expires in 10 minutes.`;
    const html = `<p>Your Sernite verification OTP is <strong>${otp}</strong>.</p><p>This code expires in 10 minutes.</p>`;

    // Prefer HTTPS email API (Resend) when configured — works reliably on Render (which blocks outbound SMTP ports on free tier)
    if (process.env.RESEND_API_KEY) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || process.env.SMTP_FROM || 'Sernite <onboarding@resend.dev>',
          to: [target],
          subject,
          text,
          html,
        }),
        signal: AbortSignal.timeout(12000),
      }).catch((fetchErr) => {
        const err = new Error(
          fetchErr.name === 'TimeoutError'
            ? 'Email delivery timed out. Please try again.'
            : 'Unable to reach email service right now.'
        );
        err.statusCode = 504;
        throw err;
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        const err = new Error(errBody.message || 'Failed to send verification email via Resend.');
        err.statusCode = 502;
        throw err;
      }
      return { deliveredBy: 'resend' };
    }

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      const err = new Error('Email OTP is not configured. Add RESEND_API_KEY or SMTP_USER/SMTP_PASS to backend environment variables.');
      err.statusCode = 503;
      throw err;
    }

    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : smtpPort === 465;
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: smtpPort,
      secure: smtpSecure,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    try {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: target,
        subject,
        text,
        html,
      });
      return { deliveredBy: 'smtp' };
    } catch (smtpErr) {
      console.error('SMTP OTP delivery failed:', smtpErr.code || '', smtpErr.message);
      const isTimeout = ['ETIMEDOUT', 'ESOCKET', 'ECONNECTION'].includes(smtpErr.code);
      const err = new Error(
        isTimeout
          ? 'Email server connection timed out (Render free tier blocks outbound SMTP ports 25/465/587). Use Resend HTTPS API (RESEND_API_KEY) or try again.'
          : 'Failed to send verification email. Please check SMTP credentials or try again later.'
      );
      err.statusCode = isTimeout ? 504 : 502;
      throw err;
    }
  }

  if (channel === 'phone') {
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM_NUMBER) {
      const authHeader = Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64');
      const params = new URLSearchParams({
        To: target,
        From: process.env.TWILIO_FROM_NUMBER,
        Body: `Your Sernite verification OTP is ${otp}. Valid for 10 minutes.`,
      });
      const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`, {
        method: 'POST',
        headers: { Authorization: `Basic ${authHeader}`, 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params,
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        const err = new Error(errBody.message || 'Failed to send SMS via Twilio');
        err.statusCode = 502;
        throw err;
      }
      return { deliveredBy: 'twilio' };
    }

    if (process.env.FAST2SMS_API_KEY) {
      const digitsOnly = target.replace(/\D/g, '').slice(-10);
      const res = await fetch('https://www.fast2sms.com/dev/bulkV2', {
        method: 'POST',
        headers: {
          authorization: process.env.FAST2SMS_API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          route: 'otp',
          variables_values: otp,
          numbers: digitsOnly,
        }),
        signal: AbortSignal.timeout(12000),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body.return === false) {
        const err = new Error(body.message || 'Failed to send SMS via Fast2SMS');
        err.statusCode = 502;
        throw err;
      }
      return { deliveredBy: 'fast2sms' };
    }

    const err = new Error('Mobile SMS OTP is not configured. Add TWILIO_* or FAST2SMS_API_KEY to backend/.env.');
    err.statusCode = 503;
    throw err;
  }

  throw new Error('Unsupported OTP channel');
}

app.get('/', (_req, res) => {
  res.json({ status: 'ok', service: 'Sernite Technology Services API', health: '/api/health' });
});

app.get('/api/health', (_req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  const emailOtpProvider = process.env.RESEND_API_KEY
    ? 'resend'
    : process.env.SMTP_USER && process.env.SMTP_PASS
      ? 'smtp'
      : 'none';
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? 'ok' : 'degraded',
    database: dbConnected ? 'connected' : 'disconnected',
    googleAuthConfigured: Boolean(process.env.GOOGLE_CLIENT_ID),
    emailOtpConfigured: emailOtpProvider !== 'none',
    emailOtpProvider,
  });
});

app.use('/api', (req, res, next) => {
  if (req.path === '/health') return next();
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: 'Database is currently unavailable. Please check your MongoDB connection and restart the backend server.',
    });
  }
  return next();
});

app.post('/api/auth/send-otp', async (req, res, next) => {
  try {
    const { channel, target, purpose = 'register' } = req.body;
    if (!['email', 'phone'].includes(channel)) {
      return res.status(400).json({ message: 'Channel must be email or phone' });
    }
    if (!['register', 'login', 'apply', 'reset'].includes(purpose)) {
      return res.status(400).json({ message: 'Invalid verification purpose' });
    }

    const normalizedTarget = channel === 'email' ? normalizeEmail(target) : normalizePhone(target);
    if (channel === 'email' && !isValidEmail(normalizedTarget)) {
      return res.status(400).json({ message: 'Please enter a valid email address' });
    }
    if (channel === 'phone' && !isValidPhone(normalizedTarget)) {
      return res.status(400).json({ message: 'Please enter a valid mobile number (at least 8 digits)' });
    }

    if (purpose === 'reset') {
      const query = channel === 'email' ? { email: normalizedTarget } : { phone: normalizedTarget };
      const exists = (await User.findOne(query)) || (await Admin.findOne(query));
      if (!exists) {
        return res.status(404).json({ message: `No account found with that ${channel === 'email' ? 'email address' : 'mobile number'}.` });
      }
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    const codeHash = await bcrypt.hash(otp, 10);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await OtpVerification.deleteMany({ target: normalizedTarget, channel, purpose });
    const createdOtp = await OtpVerification.create({ target: normalizedTarget, channel, purpose, codeHash, expiresAt });

    try {
      await deliverOtp(channel, normalizedTarget, otp);
    } catch (deliveryErr) {
      await OtpVerification.deleteOne({ _id: createdOtp._id }).catch(() => {});
      throw deliveryErr;
    }
    res.json({
      message: `A 6-digit OTP has been sent to your ${channel === 'email' ? 'email address' : 'mobile number'}.`,
    });
  } catch (error) {
    if (error.statusCode) return res.status(error.statusCode).json({ message: error.message });
    next(error);
  }
});

app.post('/api/auth/verify-otp', async (req, res, next) => {
  try {
    const { channel, target, otp, purpose = 'register' } = req.body;
    if (!['email', 'phone'].includes(channel) || !validate(otp)) {
      return res.status(400).json({ message: 'Channel and 6-digit OTP are required' });
    }
    const normalizedTarget = channel === 'email' ? normalizeEmail(target) : normalizePhone(target);
    const record = await OtpVerification.findOne({ target: normalizedTarget, channel, purpose }).sort({ createdAt: -1 });
    if (!record || record.expiresAt < new Date()) {
      return res.status(400).json({ message: 'OTP expired or not found. Please request a new code.' });
    }
    if (record.attempts >= 5) {
      return res.status(429).json({ message: 'Too many invalid attempts. Please request a new OTP.' });
    }

    const valid = await bcrypt.compare(String(otp).trim(), record.codeHash);
    if (!valid) {
      record.attempts += 1;
      await record.save();
      return res.status(400).json({ message: 'Invalid OTP code. Please try again.' });
    }

    record.verified = true;
    await record.save();

    if (purpose === 'login') {
      const updateField = channel === 'email' ? { emailVerified: true } : { phoneVerified: true, phone: normalizedTarget };
      await User.findOneAndUpdate(
        channel === 'email' ? { email: normalizedTarget } : { $or: [{ phone: normalizedTarget }, { email: normalizeEmail(req.body.email) }] },
        updateField
      );
    }

    const verificationToken = signVerificationToken(channel, normalizedTarget, purpose);
    res.json({
      message: `${channel === 'email' ? 'Email' : 'Mobile number'} verified successfully.`,
      verified: true,
      verificationToken,
    });
  } catch (error) { next(error); }
});

app.post('/api/auth/register', async (req, res, next) => {
  try {
    const { name, email, password, company, phone, emailVerificationToken } = req.body;
    if (!validate(name) || !validate(email) || !validate(password) || password.length < 8) {
      return res.status(400).json({ message: 'Name, email and a password of at least 8 characters are required' });
    }
    const normalizedEmail = normalizeEmail(email);
    const normalizedPhone = phone ? normalizePhone(phone) : '';
    if (!verifyTokenMatch(emailVerificationToken, 'email', normalizedEmail, 'register')) {
      return res.status(400).json({ message: 'Please verify your email address with OTP before creating an account' });
    }
    if ((await User.findOne({ email: normalizedEmail })) || (await Admin.findOne({ email: normalizedEmail }))) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    const user = await User.create({
      name,
      email: normalizedEmail,
      password: await bcrypt.hash(password, 12),
      company,
      phone: normalizedPhone || undefined,
      emailVerified: true,
      phoneVerified: false,
    });
    res.status(201).json({
      token: sign(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        company: user.company,
        phone: user.phone,
        emailVerified: true,
        phoneVerified: false,
      }
    });
  } catch (error) { next(error); }
});

app.post('/api/auth/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!validate(email) || !validate(password)) return res.status(400).json({ message: 'Email and password are required' });
    const normalizedEmail = normalizeEmail(email);
    const account =
      (await Admin.findOne({ email: normalizedEmail }).select('+password')) ||
      (await User.findOne({ email: normalizedEmail }).select('+password'));
    if (!account || !(await bcrypt.compare(password, account.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    if (account.role !== 'admin' && !account.emailVerified) {
      return res.status(403).json({
        message: 'Please verify your email address via OTP before signing in.',
        requiresVerification: true,
        email: account.email,
        emailVerified: false,
      });
    }
    res.json({
      token: sign(account),
      user: {
        id: account._id,
        name: account.name,
        email: account.email,
        role: account.role,
        company: account.company,
        phone: account.phone,
        emailVerified: account.role === 'admin' ? true : Boolean(account.emailVerified),
        phoneVerified: account.role === 'admin' ? true : Boolean(account.phoneVerified),
      }
    });
  } catch (error) { next(error); }
});

app.post('/api/auth/reset-password', async (req, res, next) => {
  try {
    const { channel, target, resetToken, newPassword } = req.body;
    if (!['email', 'phone'].includes(channel) || !validate(target) || !validate(resetToken) || !validate(newPassword) || newPassword.length < 8) {
      return res.status(400).json({ message: 'Valid verification token and a new password of at least 8 characters are required.' });
    }
    const normalizedTarget = channel === 'email' ? normalizeEmail(target) : normalizePhone(target);
    if (!verifyTokenMatch(resetToken, channel, normalizedTarget, 'reset')) {
      return res.status(401).json({ message: 'Reset session expired or invalid. Please verify OTP again.' });
    }

    const query = channel === 'email' ? { email: normalizedTarget } : { phone: normalizedTarget };
    const account = (await User.findOne(query)) || (await Admin.findOne(query));
    if (!account) {
      return res.status(404).json({ message: 'Account not found.' });
    }

    account.password = await bcrypt.hash(newPassword, 12);
    if (account.role !== 'admin') {
      if (channel === 'email') account.emailVerified = true;
      if (channel === 'phone') account.phoneVerified = true;
    }
    await account.save();

    res.json({ message: 'Password updated successfully. You can now sign in with your new password.' });
  } catch (error) { next(error); }
});

app.post('/api/auth/google', async (req, res, next) => {
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    if (!clientId) {
      return res.status(501).json({ message: 'Google Sign-In is not configured on the server yet. Add GOOGLE_CLIENT_ID to backend/.env.' });
    }
    const { credential } = req.body;
    if (!validate(credential)) {
      return res.status(400).json({ message: 'Google credential token is required.' });
    }
    const infoRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
    const info = await infoRes.json().catch(() => ({}));
    if (!infoRes.ok || info.aud !== clientId || info.email_verified !== 'true') {
      return res.status(401).json({ message: 'Invalid or unverified Google token.' });
    }

    const normalizedEmail = normalizeEmail(info.email);
    let account = (await Admin.findOne({ email: normalizedEmail })) || (await User.findOne({ email: normalizedEmail }));
    if (!account) {
      const randomSecret = crypto.randomBytes(24).toString('hex');
      account = await User.create({
        name: info.name || normalizedEmail.split('@')[0],
        email: normalizedEmail,
        password: await bcrypt.hash(randomSecret, 12),
        emailVerified: true,
        phoneVerified: true,
      });
    } else if (account.role !== 'admin' && !account.emailVerified) {
      account.emailVerified = true;
      await account.save();
    }

    res.json({
      token: sign(account),
      user: {
        id: account._id,
        name: account.name,
        email: account.email,
        role: account.role,
        company: account.company,
        phone: account.phone,
        emailVerified: true,
        phoneVerified: true,
      }
    });
  } catch (error) { next(error); }
});

app.get('/api/auth/me', auth, (req, res) => {
  res.json({ id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role, company: req.user.company, phone: req.user.phone });
});

app.post('/api/contact', async (req, res, next) => {
  try {
    const { name, email, phone, company, subject, message } = req.body;
    if (!validate(name) || !validate(email) || !validate(subject) || !validate(message)) {
      return res.status(400).json({ message: 'Name, email, subject and message are required' });
    }
    const contact = await Contact.create({ name, email, phone, company, subject, message });
    res.status(201).json({ message: 'Your inquiry has been submitted successfully.', data: contact });
  } catch (error) { next(error); }
});

app.post('/api/quotes', async (req, res, next) => {
  try {
    const { name, email, phone, company, subject, message, service, budget, timeline } = req.body;
    if (!validate(name) || !validate(email) || !validate(subject) || !validate(message)) {
      return res.status(400).json({ message: 'Please complete all required fields' });
    }
    const inquiry = await Inquiry.create({ name, email, phone, company, subject, message, service, budget, timeline, source: 'quote' });
    res.status(201).json({ message: 'Your quote request has been received. Our team will contact you shortly.', data: inquiry });
  } catch (error) { next(error); }
});

const notDeleted = { isDeleted: { $ne: true } };

app.get('/api/blogs', async (_req, res, next) => {
  try { res.json(await Blog.find({ published: true, ...notDeleted }).sort({ createdAt: -1 })); }
  catch (error) { next(error); }
});
app.get('/api/blogs/:slug', async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, published: true, ...notDeleted });
    if (!blog) return res.status(404).json({ message: 'Blog post not found' });
    res.json(blog);
  } catch (error) { next(error); }
});

app.get('/api/projects', async (_req, res, next) => {
  try { res.json(await Project.find(notDeleted).sort({ featured: -1, createdAt: -1 })); }
  catch (error) { next(error); }
});
app.get('/api/projects/:slug', async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug, ...notDeleted });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) { next(error); }
});

app.get('/api/testimonials', async (_req, res, next) => {
  try { res.json(await Testimonial.find(notDeleted).sort({ createdAt: -1 })); } catch (error) { next(error); }
});
app.get('/api/careers', async (_req, res, next) => {
  try { res.json(await Career.find({ status: 'Open', ...notDeleted }).sort({ createdAt: -1 })); } catch (error) { next(error); }
});

const allowedResumeExts = new Set(['.pdf', '.doc', '.docx']);
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const safeExt = allowedResumeExts.has(ext) ? ext : '';
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `resume-${unique}${safeExt}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!allowedResumeExts.has(ext)) {
      return cb(new Error('Only PDF, DOC, and DOCX resume files are allowed'));
    }
    cb(null, true);
  },
});
app.post('/api/careers/:id/apply', upload.single('resume'), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid career role identifier' });
    }
    const career = await Career.findById(req.params.id);
    if (!career) {
      return res.status(404).json({ message: 'Career opening not found' });
    }
    const { name, email, phone, coverLetter, emailVerificationToken } = req.body;
    if (!validate(name) || !validate(email)) {
      return res.status(400).json({ message: 'Name and email are required' });
    }
    const normalizedEmail = normalizeEmail(email);
    const normalizedPhone = phone ? normalizePhone(phone) : '';

    let verifiedBySession = false;
    const authHeader = req.headers.authorization || '';
    if (authHeader.startsWith('Bearer ')) {
      try {
        const payload = jwt.verify(authHeader.slice(7), process.env.JWT_SECRET);
        const user = await User.findById(payload.id);
        if (user && user.emailVerified && user.email === normalizedEmail) {
          verifiedBySession = true;
        }
      } catch { /* ignore invalid optional token */ }
    }

    if (!verifiedBySession) {
      if (!verifyTokenMatch(emailVerificationToken, 'email', normalizedEmail, 'apply')) {
        return res.status(400).json({ message: 'Please verify your email address with OTP before applying' });
      }
    }

    const application = await Application.create({
      name,
      email: normalizedEmail,
      phone: normalizedPhone || undefined,
      coverLetter,
      career: career._id,
      resumeUrl: req.file ? `/uploads/${req.file.filename}` : undefined
    });
    res.status(201).json({ message: 'Application submitted successfully.', data: application });
  } catch (error) { next(error); }
});

app.get('/api/dashboard/me', auth, async (req, res, next) => {
  try {
    const [contacts, quotes, applications] = await Promise.all([
      Contact.find({ email: req.user.email, ...notDeleted }).sort({ createdAt: -1 }),
      Inquiry.find({ email: req.user.email, ...notDeleted }).sort({ createdAt: -1 }),
      Application.find({ email: req.user.email, ...notDeleted }).populate('career').sort({ createdAt: -1 }),
    ]);
    const inquiries = [...contacts, ...quotes].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ user: req.user, inquiries, applications });
  } catch (error) { next(error); }
});

app.use('/api/admin', (_req, res, next) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
});

app.get('/api/admin/stats', auth, admin, async (_req, res, next) => {
  try {
    const [users, contactCount, inquiryCount, deletedContacts, deletedInquiries, blogs, projects, testimonials, applications] = await Promise.all([
      User.countDocuments(),
      Contact.countDocuments(notDeleted),
      Inquiry.countDocuments(notDeleted),
      Contact.countDocuments({ isDeleted: true }),
      Inquiry.countDocuments({ isDeleted: true }),
      Blog.countDocuments(notDeleted),
      Project.countDocuments(notDeleted),
      Testimonial.countDocuments(notDeleted),
      Application.countDocuments(notDeleted)
    ]);
    res.json({
      users,
      inquiries: contactCount + inquiryCount,
      archivedInquiries: deletedContacts + deletedInquiries,
      blogs,
      projects,
      testimonials,
      applications
    });
  } catch (error) { next(error); }
});

app.get('/api/admin/users', auth, admin, async (_req, res, next) => {
  try {
    res.json(await User.find().select('-password').sort({ createdAt: -1 }));
  } catch (error) { next(error); }
});

function buildDeleteFilter(query) {
  if (query.onlyDeleted === 'true') return { isDeleted: true };
  if (query.includeDeleted === 'true') return {};
  return { ...notDeleted };
}

app.get('/api/admin/inquiries', auth, admin, async (req, res, next) => {
  try {
    const filter = {
      ...buildDeleteFilter(req.query),
      ...(req.query.status ? { status: req.query.status } : {}),
    };
    const [contacts, quotes] = await Promise.all([
      Contact.find(filter).sort({ createdAt: -1 }),
      Inquiry.find(filter).sort({ createdAt: -1 }),
    ]);
    const combined = [...contacts, ...quotes].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(combined);
  } catch (error) { next(error); }
});

app.post('/api/admin/inquiries', auth, admin, async (req, res, next) => {
  try {
    const { name, email, phone, company, subject, message, status, source, service, budget, timeline, crmNotes } = req.body;
    if (!validate(name) || !validate(email) || !validate(subject) || !validate(message)) {
      return res.status(400).json({ message: 'Name, email, subject and message are required' });
    }
    const isQuote = source === 'quote';
    const Model = isQuote ? Inquiry : Contact;
    const payload = {
      name: name.trim(),
      email: normalizeEmail(email),
      phone: phone?.trim() || undefined,
      company: company?.trim() || undefined,
      subject: subject.trim(),
      message: message.trim(),
      status: ['New', 'In Progress', 'Resolved'].includes(status) ? status : 'New',
      source: isQuote ? 'quote' : 'contact',
      crmNotes: crmNotes || undefined,
      ...(isQuote ? { service, budget, timeline } : {}),
    };
    const created = await Model.create(payload);
    res.status(201).json(created);
  } catch (error) { next(error); }
});

app.patch('/api/admin/inquiries/:id', auth, admin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid inquiry identifier' });
    }
    const allowedFields = ['name', 'email', 'phone', 'company', 'subject', 'message', 'status', 'service', 'budget', 'timeline', 'crmNotes'];
    const updateFields = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) updateFields[key] = req.body[key];
    }
    const inquiry =
      (await Inquiry.findByIdAndUpdate(req.params.id, updateFields, { new: true, runValidators: true })) ||
      (await Contact.findByIdAndUpdate(req.params.id, updateFields, { new: true, runValidators: true }));
    if (!inquiry) return res.status(404).json({ message: 'Inquiry not found' });
    res.json(inquiry);
  } catch (error) { next(error); }
});

// Soft delete: hides from CRM while keeping a permanent backup in MongoDB until deleted in DB directly.
app.delete('/api/admin/inquiries/:id', auth, admin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid inquiry identifier' });
    }
    const archivePayload = {
      isDeleted: true,
      deletedAt: new Date(),
      deletedBy: req.user?.email || 'admin',
    };
    const archived =
      (await Inquiry.findByIdAndUpdate(req.params.id, archivePayload, { new: true })) ||
      (await Contact.findByIdAndUpdate(req.params.id, archivePayload, { new: true }));
    if (!archived) return res.status(404).json({ message: 'Inquiry not found' });
    res.json({ message: 'Inquiry archived (backup kept in MongoDB).', data: archived });
  } catch (error) { next(error); }
});

app.post('/api/admin/inquiries/:id/restore', auth, admin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid inquiry identifier' });
    }
    const restorePayload = { isDeleted: false, deletedAt: null, deletedBy: null };
    const restored =
      (await Inquiry.findByIdAndUpdate(req.params.id, restorePayload, { new: true })) ||
      (await Contact.findByIdAndUpdate(req.params.id, restorePayload, { new: true }));
    if (!restored) return res.status(404).json({ message: 'Inquiry not found' });
    res.json({ message: 'Inquiry restored to active CRM.', data: restored });
  } catch (error) { next(error); }
});

function crudRoutes(model, pathName) {
  app.get(`/api/admin/${pathName}`, auth, admin, async (req, res, next) => {
    try { res.json(await model.find(buildDeleteFilter(req.query)).sort({ createdAt: -1 })); } catch (error) { next(error); }
  });
  app.post(`/api/admin/${pathName}`, auth, admin, async (req, res, next) => {
    try { res.status(201).json(await model.create(req.body)); } catch (error) { next(error); }
  });
  app.put(`/api/admin/${pathName}/:id`, auth, admin, async (req, res, next) => {
    try {
      const item = await model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!item) return res.status(404).json({ message: 'Record not found' });
      res.json(item);
    } catch (error) { next(error); }
  });
  // Soft delete preserves backup in MongoDB Atlas until explicitly removed from database.
  app.delete(`/api/admin/${pathName}/:id`, auth, admin, async (req, res, next) => {
    try {
      const item = await model.findByIdAndUpdate(
        req.params.id,
        { isDeleted: true, deletedAt: new Date(), deletedBy: req.user?.email || 'admin' },
        { new: true }
      );
      if (!item) return res.status(404).json({ message: 'Record not found' });
      res.json({ message: 'Archived (backup kept in MongoDB).', data: item });
    } catch (error) { next(error); }
  });
  app.post(`/api/admin/${pathName}/:id/restore`, auth, admin, async (req, res, next) => {
    try {
      const item = await model.findByIdAndUpdate(
        req.params.id,
        { isDeleted: false, deletedAt: null, deletedBy: null },
        { new: true }
      );
      if (!item) return res.status(404).json({ message: 'Record not found' });
      res.json({ message: 'Restored successfully.', data: item });
    } catch (error) { next(error); }
  });
}

crudRoutes(Blog, 'blogs');
crudRoutes(Project, 'projects');
crudRoutes(Testimonial, 'testimonials');
crudRoutes(Career, 'careers');

app.get('/api/admin/applications', auth, admin, async (req, res, next) => {
  try { res.json(await Application.find(buildDeleteFilter(req.query)).populate('career').sort({ createdAt: -1 })); } catch (error) { next(error); }
});
app.patch('/api/admin/applications/:id', auth, admin, async (req, res, next) => {
  try {
    const item = await Application.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }).populate('career');
    if (!item) return res.status(404).json({ message: 'Application not found' });
    res.json(item);
  } catch (error) { next(error); }
});

app.delete('/api/admin/applications/:id', auth, admin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid application identifier' });
    }
    const item = await Application.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true, deletedAt: new Date(), deletedBy: req.user?.email || 'admin' },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Application not found' });
    res.json({ message: 'Application archived (backup kept in MongoDB).', data: item });
  } catch (error) { next(error); }
});

app.post('/api/admin/applications/:id/restore', auth, admin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid application identifier' });
    }
    const item = await Application.findByIdAndUpdate(
      req.params.id,
      { isDeleted: false, deletedAt: null, deletedBy: null },
      { new: true }
    ).populate('career');
    if (!item) return res.status(404).json({ message: 'Application not found' });
    res.json({ message: 'Application restored.', data: item });
  } catch (error) { next(error); }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.message === 'Not allowed by CORS') {
    return res.status(403).json({ message: 'Request origin is not allowed by CORS configuration.' });
  }
  if (error.name === 'ValidationError' || error.name === 'CastError' || error.name === 'MulterError') {
    return res.status(400).json({ message: error.message || 'Invalid request data.' });
  }
  if (error.code === 11000) {
    return res.status(409).json({ message: 'A record with this unique value already exists.' });
  }
  return res.status(500).json({ message: 'Internal server error' });
});

async function seed() {
  if (!(await Admin.countDocuments())) {
    await Admin.create({
      name: 'Sernite Admin',
      email: 'admin@sernite.com',
      password: await bcrypt.hash('Admin@123', 12),
      role: 'admin'
    });
  }

  // Idempotent seed: inserts missing records and enriches existing seeded items without overwriting user edits or soft-deletes.
  for (const blog of SEED_BLOGS) {
    const existing = await Blog.findOne({ slug: blog.slug });
    if (!existing) {
      await Blog.create(blog);
    } else if (!existing.thumbnail && blog.thumbnail) {
      existing.thumbnail = blog.thumbnail;
      if (!existing.readTime) existing.readTime = blog.readTime;
      await existing.save();
    }
  }

  for (const project of SEED_PROJECTS) {
    const existing = await Project.findOne({ slug: project.slug });
    if (!existing) {
      await Project.create(project);
    } else if (!existing.context || !existing.deliverables?.length || !existing.outcomes?.length) {
      existing.context = existing.context || project.context;
      existing.approach = existing.approach?.length ? existing.approach : project.approach;
      existing.deliverables = existing.deliverables?.length ? existing.deliverables : project.deliverables;
      existing.outcomes = existing.outcomes?.length ? existing.outcomes : project.outcomes;
      existing.relatedServices = existing.relatedServices?.length ? existing.relatedServices : project.relatedServices;
      existing.image = existing.image || project.image;
      await existing.save();
    }
  }

  for (const item of SEED_TESTIMONIALS) {
    const exists = await Testimonial.findOne({ name: item.name, company: item.company });
    if (!exists) {
      await Testimonial.create(item);
    }
  }

  for (const role of SEED_CAREERS) {
    const exists = await Career.findOne({ title: role.title });
    if (!exists) {
      await Career.create(role);
    }
  }
}

async function start() {
  if (!process.env.JWT_SECRET) {
    console.error('CRITICAL: JWT_SECRET is missing in backend/.env. Authentication routes will fail.');
  }
  if (!process.env.MONGODB_URI) {
    console.warn('WARNING: MONGODB_URI is missing in backend/.env. Falling back to local MongoDB.');
  }
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/sernite';
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
    await seed();
    console.log('MongoDB connected');
  } catch (error) {
    console.warn('MongoDB unavailable:', error.message);
  }
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`Sernite API listening on port ${port}`));
}

start();
