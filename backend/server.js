const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 1. DATABASE CONNECTION (MongoDB Cloud)

const mongoURI = "mongodb://127.0.0.1:27017/fakeNewsDB";
mongoose.connect(mongoURI)
  .then(() => console.log('✅ DATABASE CONNECTED!'))
  .catch(err => console.log(' DB ERROR:', err.message));

// 2. DATA SCHEMA

const newsSchema = new mongoose.Schema({
    newsText: String,
    score: Number,
    status: String,
    createdAt: { type: Date, default: Date.now }
});

const News = mongoose.model('News', newsSchema);

// 3. API ROUTE: News Analyze & Save to DB

app.post('/api/analyze', async (req, res) => {
    const text = req.body.text; 

    if (!text) {
        return res.status(400).json({ message: "Text is empty!" });
    }

    let score = 100;
    let reasons = [];

    // Rule 1: Length Check
    if (text.length < 30) {
        score -= 40;
        reasons.push("Text is too short for a real news article.");
    }

    // Rule 2: Suspicious Words
    const badWords = ["shocking", "100% true", "secret", "miracle", "fake", "forward this", "whatsapp", "viral"];
    for (let word of badWords) {
        if (text.toLowerCase().includes(word)) {
            score -= 15;
            reasons.push("Found suspicious keyword: " + word);
        }
    }

    // Rule 3: Punctuation
    if (text.includes("!!") || text.includes("??")) {
        score -= 10;
        reasons.push("Excessive exclamation/question marks found.");
    }

    // Final Calculation
    if (score < 0) score = 0;

    let finalStatus = "Likely Real";
    if (score < 40) finalStatus = "Potentially Fake";
    else if (score <= 70) finalStatus = "Suspicious";

    try {
        // Saving the analysis result to MongoDB
        const newRecord = new News({
            newsText: text,
            score: score,
            status: finalStatus
        });
        await newRecord.save();

        res.json({
            final_score: score,
            status: finalStatus,
            analysis_details: reasons
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Database save error" });
    }
});

// 4. API ROUTE: Fetch History from DB

app.get('/api/history', async (req, res) => {
    try {
        const history = await News.find().sort({ createdAt: -1 }).limit(5);
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: "Error fetching history" });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});