import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { User, Contact, Blog, Project, Testimonial, Career, Application } from './models.js';
import { auth, admin } from './middleware.js';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.join(__dirname, '../uploads');
fs.mkdirSync(uploadDir, { recursive: true });

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(uploadDir));

const sign = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const validate = (value) => typeof value === 'string' && value.trim().length > 0;

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.post('/api/auth/register', async (req, res, next) => {
  try {
    const { name, email, password, company, phone } = req.body;
    if (!validate(name) || !validate(email) || !validate(password) || password.length < 8) {
      return res.status(400).json({ message: 'Name, email and a password of at least 8 characters are required' });
    }
    if (await User.findOne({ email: email.toLowerCase().trim() })) return res.status(409).json({ message: 'Email already registered' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), company, phone });
    res.status(201).json({ token: sign(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) { next(error); }
});

app.post('/api/auth/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!validate(email) || !validate(password)) return res.status(400).json({ message: 'Email and password are required' });
    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({ token: sign(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) { next(error); }
});

app.get('/api/auth/me', auth, (req, res) => {
  res.json({ id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role, company: req.user.company, phone: req.user.phone });
});

app.post('/api/contact', async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!validate(name) || !validate(email) || !validate(subject) || !validate(message)) {
      return res.status(400).json({ message: 'Name, email, subject and message are required' });
    }
    const contact = await Contact.create({ name, email, phone, subject, message });
    res.status(201).json({ message: 'Your inquiry has been submitted successfully.', data: contact });
  } catch (error) { next(error); }
});

app.post('/api/quotes', async (req, res, next) => {
  try {
    const { name, email, phone, subject, message, service, budget, timeline } = req.body;
    if (!validate(name) || !validate(email) || !validate(subject) || !validate(message)) {
      return res.status(400).json({ message: 'Please complete all required fields' });
    }
    const inquiry = await Contact.create({ name, email, phone, subject, message, service, budget, timeline, source: 'quote' });
    res.status(201).json({ message: 'Your quote request has been received. Our team will contact you shortly.', data: inquiry });
  } catch (error) { next(error); }
});

app.get('/api/blogs', async (_req, res, next) => {
  try { res.json(await Blog.find({ published: true }).sort({ createdAt: -1 })); }
  catch (error) { next(error); }
});
app.get('/api/blogs/:slug', async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, published: true });
    if (!blog) return res.status(404).json({ message: 'Blog post not found' });
    res.json(blog);
  } catch (error) { next(error); }
});

app.get('/api/projects', async (_req, res, next) => {
  try { res.json(await Project.find().sort({ featured: -1, createdAt: -1 })); }
  catch (error) { next(error); }
});
app.get('/api/projects/:slug', async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) { next(error); }
});

app.get('/api/testimonials', async (_req, res, next) => {
  try { res.json(await Testimonial.find()); } catch (error) { next(error); }
});
app.get('/api/careers', async (_req, res, next) => {
  try { res.json(await Career.find({ status: 'Open' })); } catch (error) { next(error); }
});

const upload = multer({ dest: uploadDir, limits: { fileSize: 5 * 1024 * 1024 } });
app.post('/api/careers/:id/apply', upload.single('resume'), async (req, res, next) => {
  try {
    const { name, email, phone, coverLetter } = req.body;
    if (!validate(name) || !validate(email)) return res.status(400).json({ message: 'Name and email are required' });
    const application = await Application.create({
      name, email, phone, coverLetter, career: req.params.id,
      resumeUrl: req.file ? `/uploads/${req.file.filename}` : undefined
    });
    res.status(201).json({ message: 'Application submitted successfully.', data: application });
  } catch (error) { next(error); }
});

app.get('/api/dashboard/me', auth, async (req, res, next) => {
  try {
    const inquiries = await Contact.find({ email: req.user.email }).sort({ createdAt: -1 });
    const applications = await Application.find({ email: req.user.email }).populate('career').sort({ createdAt: -1 });
    res.json({ user: req.user, inquiries, applications });
  } catch (error) { next(error); }
});

app.get('/api/admin/stats', auth, admin, async (_req, res, next) => {
  try {
    const [users, inquiries, blogs, projects, testimonials, applications] = await Promise.all([
      User.countDocuments(), Contact.countDocuments(), Blog.countDocuments(),
      Project.countDocuments(), Testimonial.countDocuments(), Application.countDocuments()
    ]);
    res.json({ users, inquiries, blogs, projects, testimonials, applications });
  } catch (error) { next(error); }
});

app.get('/api/admin/inquiries', auth, admin, async (req, res, next) => {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    res.json(await Contact.find(filter).sort({ createdAt: -1 }));
  } catch (error) { next(error); }
});
app.patch('/api/admin/inquiries/:id', auth, admin, async (req, res, next) => {
  try {
    const inquiry = await Contact.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!inquiry) return res.status(404).json({ message: 'Inquiry not found' });
    res.json(inquiry);
  } catch (error) { next(error); }
});

function crudRoutes(model, pathName, lookup = 'id') {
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
  app.delete(`/api/admin/${pathName}/:id`, auth, admin, async (req, res, next) => {
    try {
      const item = await model.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ message: 'Record not found' });
      res.status(204).end();
    } catch (error) { next(error); }
  });
}

crudRoutes(Blog, 'blogs');
crudRoutes(Project, 'projects');
crudRoutes(Testimonial, 'testimonials');
crudRoutes(Career, 'careers');

app.get('/api/admin/applications', auth, admin, async (_req, res, next) => {
  try { res.json(await Application.find().populate('career').sort({ createdAt: -1 })); } catch (error) { next(error); }
});
app.patch('/api/admin/applications/:id', auth, admin, async (req, res, next) => {
  try {
    const item = await Application.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Application not found' });
    res.json(item);
  } catch (error) { next(error); }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  const status = error.name === 'ValidationError' ? 400 : error.code === 11000 ? 409 : 500;
  res.status(status).json({ message: status === 500 ? 'Internal server error' : error.message });
});

async function seed() {
  if (await User.countDocuments()) return;
  await User.create({
    name: 'Sernite Admin', email: 'admin@sernite.com',
    password: await bcrypt.hash('Admin@123', 12), role: 'admin'
  });
  await Promise.all([
    Blog.create([
      { title: 'Building a Practical AI Roadmap', slug: 'practical-ai-roadmap', summary: 'A focused approach to identifying high-value AI opportunities.', content: 'AI initiatives succeed when they begin with measurable business problems, reliable data and a clear adoption plan.', category: 'AI & Data', author: 'Sernite Strategy Team' },
      { title: 'Choosing the Right Cloud Architecture', slug: 'cloud-architecture', summary: 'Scale safely without overengineering your platform.', content: 'The right architecture balances reliability, cost and team capability rather than chasing the newest technology.', category: 'Cloud', author: 'Sernite Cloud Team' },
      { title: 'Design Systems That Accelerate Delivery', slug: 'design-systems', summary: 'Create consistent products while improving engineering velocity.', content: 'A strong design system connects user experience decisions with reusable interface components and accessible patterns.', category: 'Design', author: 'Sernite Design Team' }
    ]),
    Project.create([
      { title: 'Atlas Commerce Platform', slug: 'atlas-commerce', summary: 'A scalable multichannel retail platform.', category: 'E-commerce', technologies: ['React', 'Node.js', 'MongoDB'], featured: true },
      { title: 'Pulse Operations Suite', slug: 'pulse-operations', summary: 'Connected workflows for distributed operations.', category: 'CRM / ERP', technologies: ['React', 'Express', 'PostgreSQL'], featured: true },
      { title: 'Northstar Mobile Experience', slug: 'northstar-mobile', summary: 'Customer service in a secure native app.', category: 'Mobile', technologies: ['React Native', 'Node.js', 'AWS'], featured: true }
    ]),
    Testimonial.create([
      { quote: 'Sernite turned a complex roadmap into a clear, dependable product. Their team worked as an extension of ours.', name: 'Maya Chen', role: 'COO', company: 'Atlas Retail' },
      { quote: 'We improved delivery speed and operational visibility within the first quarter.', name: 'Daniel Okafor', role: 'Operations Director', company: 'Pulse Systems' }
    ]),
    Career.create([
      { title: 'Full Stack Developer', department: 'Engineering', location: 'Remote', type: 'Full-time', description: 'Build responsive applications and dependable APIs.', requirements: ['React and Node.js experience', 'MongoDB fundamentals', 'Strong communication'] },
      { title: 'UI/UX Designer', department: 'Design', location: 'Hybrid', type: 'Full-time', description: 'Create accessible, useful and consistent digital experiences.', requirements: ['Figma expertise', 'Usability research', 'Design systems'] }
    ])
  ]);
}

async function start() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/sernite';
  try {
    await mongoose.connect(uri);
    await seed();
    console.log('MongoDB connected');
  } catch (error) {
    console.warn('MongoDB unavailable:', error.message);
  }
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`Sernite API listening on port ${port}`));
}

start();
