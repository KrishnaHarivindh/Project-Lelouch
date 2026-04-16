# Project-Lelouch
hackathon Track-5

# GEASSFLOW

AI Workflow Automation Agent for Natural Language Task Execution

---

## Overview

GEASSFLOW is an AI-powered workflow automation platform that converts natural language instructions into executable multi-step workflows.

Users can type commands such as:

* "Schedule a meeting tomorrow at 10 AM"
* "Analyze this CSV and summarize the top trends"
* "Summarize today's reports and generate insights"

The platform detects intent, selects the correct tools dynamically, executes each step, and shows a full execution trace in a secure dashboard.

---

## Problem Statement

Build an AI agent capable of executing real-world workflows from natural language commands.

Example Inputs:

* Analyze this CSV and provide top trends
* Schedule a meeting tomorrow
* Summarize and send today’s reports

Expected Capabilities:

* Intent recognition
* Dynamic tool selection
* Multi-step execution
* Action logging and traceability

---

<img width="1513" height="740" alt="WhatsApp Image 2026-04-16 at 5 20 30 PM" src="https://github.com/user-attachments/assets/5860cd49-aae6-4ee7-8b56-a29af0bf3307" />

<img width="1600" height="838" alt="WhatsApp Image 2026-04-16 at 5 20 31 PM" src="https://github.com/user-attachments/assets/bd10cbef-95cb-49d9-b41b-7a521785a4a5" />

<img width="1600" height="840" alt="WhatsApp Image 2026-04-16 at 5 20 31 PM (1)" src="https://github.com/user-attachments/assets/7b329ee9-30c9-49d0-a987-cc993ff40bb9" />

## Key Features

### Natural Language Workflow Execution

Users can enter plain English instructions and the system converts them into structured execution plans.

Examples:

* Schedule meetings
* Analyze uploaded CSV files
* Summarize reports
* Trigger chained multi-step actions

### Dynamic Tool Selection

The backend automatically selects the appropriate tool based on detected intent.

Supported tools include:

* Meeting Scheduler
* CSV Analyzer
* Report Summarizer
* File Upload Processor

### Multi-Step Execution Trace

Each workflow is broken into multiple execution steps.

The dashboard shows:

* Planned actions
* Tool arguments
* Execution timestamps
* Step status
* Final output

### Secure Authentication

The platform includes:

* User registration
* Login system
* JWT-based authentication
* Password hashing using bcrypt

### PII Protection

Sensitive user data is protected throughout the system.

Security measures include:

* Encryption of PII before database storage
* Masked email addresses in frontend responses
* No sensitive data exposed directly in API payloads

### File-Aware Processing

Users can upload CSV files and use them as workflow context.

The platform supports:

* CSV upload
* Trend analysis
* Numerical summary generation
* Categorical summary generation

---

## Tech Stack

### Frontend

* React
* Vite
* CSS
* Axios

### Backend

* FastAPI
* SQLAlchemy
* JWT Authentication
* OpenAI API
* Pandas

### Database

* PostgreSQL

### DevOps

* Docker
* Docker Compose

---

## Architecture

```text
Frontend (React + Vite)
        ↓
FastAPI Backend
        ↓
Intent Detection Engine
        ↓
Workflow Planner
        ↓
Tool Executor Layer
        ↓
PostgreSQL Database
```

---

## Folder Structure

```text
geassflow/
│
├── backend/
│   ├── app.py
│   ├── db.py
│   ├── models.py
│   ├── auth.py
│   ├── planner.py
│   ├── tools/
│   │   ├── csv_tool.py
│   │   ├── scheduler_tool.py
│   │   └── summarizer_tool.py
│   ├── uploads/
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── api.js
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md
```

---

## Database Security

The application uses encrypted fields for sensitive user information.

Protected fields:

* Full Name
* Email
* Password

Additional security features:

* Password hashing with bcrypt
* JWT token authentication
* Email masking in frontend
* Protected backend routes

---

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd geassflow
```

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn app:app --reload
```

Backend runs at:

```text
http://localhost:8000
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

---

## Docker Setup

Run the complete project using Docker:

```bash
docker-compose up --build
```

Services:

* Frontend: [http://localhost:5173](http://localhost:5173)
* Backend: [http://localhost:8000](http://localhost:8000)
* PostgreSQL: localhost:5432

---

## Sample Workflow Commands

### Schedule Meeting

```text
Schedule a meeting tomorrow at 10 AM
```

### Analyze CSV

```text
Analyze the latest CSV and summarize the top trends
```

### Summarize Reports

```text
Summarize today's uploaded reports
```

---

## Example Execution Trace

```json
{
  "step": "schedule_meeting",
  "status": "completed",
  "args": {
    "title": "Meeting",
    "when": "10 am tomorrow"
  },
  "output": {
    "meeting_id": "cdd6e5c2",
    "scheduled_for": "2026-04-17T10:00:00"
  }
}
```

---

## Future Enhancements

* Email sending integration
* Google Calendar integration
* Real-time notifications
* Workflow templates
* Voice command support
* Role-based access control
* Analytics dashboard

---

## Hackathon Highlights

* Natural language to workflow conversion
* Secure authentication system
* PII encryption and masking
* File-aware automation
* Multi-step action tracing
* Dockerized deployment
* Clean and modern UI

---

## Team

* Project-Lelouch

## License

This project is for educational and hackathon purposes.








