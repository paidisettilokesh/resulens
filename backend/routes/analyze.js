import express from "express";
import { upload } from "../utils/upload.js";
import { handleResumeRequest } from "../utils/aiService.js";
import { saveHistory } from "../utils/historyManager.js";

const router = express.Router();

router.post("/", upload.single("resume"), (req, res) => {
   handleResumeRequest(req, res, ({ resumeText, jobRole }) => {
      return `Resume: """${resumeText.substring(0, 1800)}"""
Role: "${jobRole}"

ANALYZE this resume vs the role. Return ONLY this JSON (no preamble):
{
  "candidateName": "full name from resume",
  "location": "city, country",
  "atsScore": 85,
  "jobMatchScore": 90,
  "summary": "2-sentence recruiter summary",
  "atsAnalysis": {
    "reasoning": { "keywordRelevance": "brief", "formattingCompatibility": "brief", "sectionClarity": "brief", "measurableImpact": "brief" },
    "resumeStructure": "Professional/Standard/Fragmented",
    "issues": ["issue1"],
    "suggestions": ["fix1","fix2"]
  },
  "competencyMatrix": [
    { "skill": "name", "level": 7, "benchmark": "Senior", "category": "Technical", "gap": "brief gap" }
  ],
  "jobMatchAnalysis": {
    "skillMatch": { "matched": ["s1","s2"], "missing": ["m1"] },
    "experienceAlignment": "brief",
    "experienceQuality": "brief",
    "recruiterVerdict": "Hire/Maybe/Reject - brief reason"
  },
  "mobileAnalysis": {
    "superpowers": ["Strength: explanation"],
    "demerits": ["Gap: explanation"]
  },
  "recommendedCourses": [
    { "title": "name", "platform": "platform", "milestones": ["m1"], "timeEstimate": "Xw" }
  ]
}`;
   }, async (result, meta) => {
      // Save to history on success
      const userId = req.headers['x-user-id'] || 'guest';
      await saveHistory({
         type: 'analysis',
         role: meta.jobRole,
         analysis: result // Save full analysis object
      }, userId);
   });
});

export default router;
