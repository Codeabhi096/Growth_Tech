// Purpose: Defines all MongoDB/Mongoose schemas and models (User, OtpVerification, Admin, Contact, Inquiry, Blog, Project, Testimonial, Career, Application).
// Key dependencies: mongoose.
// Affects: Used by backend/src/index.js and backend/src/middleware.js to store, validate, and query all website data in MongoDB.

import mongoose from 'mongoose';

const timestamps = { timestamps: true };
const softDeleteFields = {
  isDeleted: { type: Boolean, default: false, index: true },
  deletedAt: { type: Date, default: null },
  deletedBy: { type: String, default: null }
};

export const User = mongoose.model('User', new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  company: String,
  phone: String,
  emailVerified: { type: Boolean, default: false },
  phoneVerified: { type: Boolean, default: false }
}, timestamps));

export const OtpVerification = mongoose.model('OtpVerification', new mongoose.Schema({
  target: { type: String, required: true, trim: true, index: true },
  channel: { type: String, enum: ['email', 'phone'], required: true },
  purpose: { type: String, enum: ['register', 'login', 'apply', 'reset'], required: true },
  codeHash: { type: String, required: true },
  attempts: { type: Number, default: 0 },
  verified: { type: Boolean, default: false },
  expiresAt: { type: Date, required: true, index: { expires: 0 } }
}, timestamps));

export const Admin = mongoose.model('Admin', new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['admin'], default: 'admin' },
  company: String,
  phone: String
}, timestamps));

export const Contact = mongoose.model('Contact', new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  company: String,
  subject: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['New', 'In Progress', 'Resolved'], default: 'New' },
  source: { type: String, default: 'contact' },
  crmNotes: String,
  ...softDeleteFields
}, timestamps));

export const Inquiry = mongoose.model('Inquiry', new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  company: String,
  subject: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['New', 'In Progress', 'Resolved'], default: 'New' },
  source: { type: String, default: 'quote' },
  service: String,
  budget: String,
  timeline: String,
  crmNotes: String,
  ...softDeleteFields
}, timestamps));

export const Blog = mongoose.model('Blog', new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  summary: String,
  content: { type: String, required: true },
  category: String,
  author: String,
  thumbnail: String,
  readTime: String,
  published: { type: Boolean, default: true },
  ...softDeleteFields
}, timestamps));

export const Project = mongoose.model('Project', new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  summary: String,
  category: String,
  client: String,
  industry: String,
  year: String,
  duration: String,
  image: String,
  technologies: [String],
  highlights: [String],
  context: String,
  challenge: String,
  solution: String,
  outcome: String,
  approach: [String],
  deliverables: [String],
  outcomes: [{ metric: String, label: String }],
  relatedServices: [{ label: String, path: String }],
  featured: { type: Boolean, default: false },
  ...softDeleteFields
}, timestamps));

export const Testimonial = mongoose.model('Testimonial', new mongoose.Schema({
  quote: { type: String, required: true },
  name: { type: String, required: true },
  role: String,
  company: String,
  image: String,
  ...softDeleteFields
}, timestamps));

export const Career = mongoose.model('Career', new mongoose.Schema({
  title: { type: String, required: true },
  department: String,
  location: String,
  type: String,
  experience: String,
  description: String,
  requirements: [String],
  status: { type: String, enum: ['Open', 'Closed'], default: 'Open' },
  ...softDeleteFields
}, timestamps));

export const Application = mongoose.model('Application', new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  career: { type: mongoose.Schema.Types.ObjectId, ref: 'Career' },
  coverLetter: String,
  resumeUrl: String,
  status: { type: String, enum: ['New', 'Reviewed', 'Shortlisted', 'Rejected'], default: 'New' },
  ...softDeleteFields
}, timestamps));
