import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import multer from "multer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.join(__dirname, "uploads");
fs.mkdirSync(uploadsDir, { recursive: true });
const upload = multer({
  dest: uploadsDir,
  limits: { fileSize: 10 * 1024 * 1024 },
});

type StoredFile = {
  filename: string;
  originalName: string;
  mimetype: string;
  size: number;
  path: string;
  uploadedAt: string;
};

const storedFiles: StoredFile[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post("/workflow/run", (req, res) => {
    const prompt = String(req.body?.prompt ?? "").toLowerCase();
    const functionCalls: Array<{ name: string; args: Record<string, unknown> }> = [];

    const latestCsv = [...storedFiles].reverse().find((file) => file.originalName.toLowerCase().endsWith(".csv"));
    const latestReport = [...storedFiles]
      .reverse()
      .find((file) => /\.(pdf|txt|md|json)$/i.test(file.originalName));

    if (prompt.includes("csv") || prompt.includes("analyze")) {
      functionCalls.push({
        name: "analyze_csv",
        args: latestCsv
          ? { file: latestCsv.originalName }
          : { error: "No CSV file is available for analysis." },
      });
    }

    if (prompt.includes("meeting") || prompt.includes("schedule")) {
      functionCalls.push({
        name: "schedule_meeting",
        args: { title: "Team Meeting", date: "Tomorrow" },
      });
    }

    if (prompt.includes("summary") || prompt.includes("summarize") || prompt.includes("report") || prompt.includes("pdf")) {
      functionCalls.push({
        name: "summarize_report",
        args: latestReport
          ? { file: latestReport.originalName }
          : { file: "report.pdf" },
      });
    }

    if (prompt.includes("email") || prompt.includes("send")) {
      functionCalls.push({
        name: "send_email",
        args: { to: "user@example.com", subject: "Workflow Result" },
      });
    }

    res.json({
      text: functionCalls.length
        ? `Intent recognized. Initiating workflow with ${functionCalls.length} step${functionCalls.length > 1 ? "s" : ""}.`
        : "I'm not sure which tool to use for that. Try asking me to analyze a CSV, summarize a report, or schedule a meeting.",
      functionCalls,
    });
  });

  const handleUpload: express.RequestHandler = (req, res) => {
    if (!req.file) {
      res.status(400).json({ error: "No file uploaded." });
      return;
    }

    const fileRecord: StoredFile = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      path: req.file.path,
      uploadedAt: new Date().toISOString(),
    };
    storedFiles.push(fileRecord);

    res.json({
      filename: req.file.originalname,
      filepath: req.file.path,
      status: "uploaded",
    });
  };

  app.post("/upload", (req, res, next) => {
    upload.single("file")(req, res, (error) => {
      if (error) {
        console.error("Upload failed:", error);
        res.status(400).json({ error: error.message || "Upload failed." });
        return;
      }
      next();
    });
  }, handleUpload);

  app.post("/upload/", (req, res, next) => {
    upload.single("file")(req, res, (error) => {
      if (error) {
        console.error("Upload failed:", error);
        res.status(400).json({ error: error.message || "Upload failed." });
        return;
      }
      next();
    });
  }, handleUpload);

  // Tool 1: CSV Analysis
  app.post("/api/tools/analyze-csv", (req, res) => {
    const { data } = req.body;
    console.log("[Tool: CSV Analysis] Processing data...");
    // Mock logic: return some "trends"
    setTimeout(() => {
      res.json({
        success: true,
        tool: "csv-analyzer",
        result: {
          trends: [
            "Upward trend in Q3 revenue",
            "Customer churn decreased by 5%",
            "High demand in regional markets"
          ],
          summary: "The data shows strong growth in the third quarter with improving retention metrics."
        },
        timestamp: new Date().toISOString()
      });
    }, 1500);
  });

  // Tool 2: Meeting Scheduler
  app.post("/api/tools/schedule-meeting", (req, res) => {
    const { title, date, participants } = req.body;
    console.log(`[Tool: Meeting Scheduler] Scheduling "${title}" for ${date}...`);
    setTimeout(() => {
      res.json({
        success: true,
        tool: "meeting-scheduler",
        result: {
          meetingId: Math.random().toString(36).substr(2, 9),
          status: "confirmed",
          calendarLink: "https://calendar.google.com/event?id=mock",
          details: `Meeting "${title}" scheduled for ${date} with ${participants?.length || 0} participants.`
        },
        timestamp: new Date().toISOString()
      });
    }, 1000);
  });

  // Tool 3: Report Summarizer
  app.post("/api/tools/summarize-report", (req, res) => {
    const { content } = req.body;
    console.log("[Tool: Report Summarizer] Summarizing content...");
    setTimeout(() => {
      res.json({
        success: true,
        tool: "report-summarizer",
        result: {
          summary: "Key takeaways: Project Alpha is on track. Budget utilization is at 70%. Next milestone is in 2 weeks.",
          sentiment: "Positive",
          priority: "Medium"
        },
        timestamp: new Date().toISOString()
      });
    }, 1200);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
