import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load env FIRST — before any other imports that read process.env
dotenv.config();

// Utilities & Config
import connectDB from './config/db.js';
import { getHistory, clearHistory } from './utils/historyManager.js';

// Route Imports
import analyzeRoute from './routes/analyze.js';
import rewriteRoute from './routes/rewrite.js';
import coverLetterRoute from './routes/coverLetter.js';
import interviewRoute from './routes/interview.js';
import tailorRoute from './routes/tailor.js';
import skillsRoute from './routes/skills.js';
import authRoute from './routes/auth.js';
import marketRoute from './routes/market.js';
import linkedinRoute from './routes/linkedin.js';
import emailRoute from './routes/email.js';
import builderRoute from './routes/builder.js';
import roastRoute from './routes/roast.js';
import salaryRoute from './routes/salary.js';
import savedResumesRoute from './routes/savedResumes.js';
import userResumesRoute from './routes/userResumes.js';

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ── Security Headers ──────────────────────────────────────────────────────────
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
});

// ── Core Middleware ───────────────────────────────────────────────────────────
app.use(cors({
    origin: process.env.ALLOWED_ORIGINS
        ? process.env.ALLOWED_ORIGINS.split(',')
        : ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ── Request Logger ────────────────────────────────────────────────────────────
app.use((req, res, next) => {
    const ts = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' });
    console.log(`[${ts}] ${req.method} ${req.originalUrl}`);
    next();
});

// ── Health Check ──────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
    res.json({
        status: 'operational',
        service: 'ResuLens API',
        version: '2.0.0',
        timestamp: new Date().toISOString(),
        providers: {
            groq: !!process.env.GROQ_API_KEY,
            openRouter: !!process.env.OPENROUTER_API_KEY
        }
    });
});

// ── API Routes ────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoute);
app.use('/api/analyze', analyzeRoute);
app.use('/api/rewrite', rewriteRoute);
app.use('/api/cover-letter', coverLetterRoute);
app.use('/api/interview', interviewRoute);
app.use('/api/tailor', tailorRoute);
app.use('/api/skills', skillsRoute);
app.use('/api/roast', roastRoute);
app.use('/api/user-resumes', userResumesRoute);
app.use('/api/salary', salaryRoute);
app.use('/api/market', marketRoute);
app.use('/api/linkedin', linkedinRoute);
app.use('/api/email', emailRoute);
app.use('/api/builder', builderRoute);
app.use('/api/resumes', savedResumesRoute);

// ── History Routes ────────────────────────────────────────────────────────────
app.get('/api/history', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'] || 'guest';
        const history = await getHistory(userId);
        res.json(history);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch history' });
    }
});

app.delete('/api/history', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'] || 'guest';
        await clearHistory(userId);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to clear history' });
    }
});

// ── 404 Handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// ── Global Error Handler (must be LAST) ──────────────────────────────────────
app.use((err, req, res, next) => {
    console.error('[Global Error]', err.stack);
    res.status(err.status || 500).json({
        error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message
    });
});

// ── Server Bootstrap ──────────────────────────────────────────────────────────
const server = app.listen(PORT, () => {
    console.log(`\n🔍 ResuLens API — Port ${PORT}`);
    console.log(`   Groq (Primary):        ${process.env.GROQ_API_KEY ? '✅ Active' : '❌ Missing'}`);
    console.log(`   OpenRouter (Fallback): ${process.env.OPENROUTER_API_KEY ? '✅ Active' : '❌ Missing'}`);
    console.log(`   MongoDB:               Connecting...\n`);
});

server.keepAliveTimeout = 300000;
server.headersTimeout = 305000;
