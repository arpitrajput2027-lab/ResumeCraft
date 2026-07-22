# ProjectX - Editorial Resume Builder MVP

A full-stack application for intelligent resume processing, editing, and exporting with a beautiful editorial design. Upload your PDF resume, let AI extract and structure the data, edit it in an intuitive interface, and export a professionally styled resume.

## 🎯 Features.

### Backend (FastAPI)
- **PDF Parsing**: Extract raw text from PDF uploads using PyMuPDF
- **LLM Integration**: Intelligent data extraction using Groq (Llama 3.3 70B) with Gemini 1.5 Flash fallback via LangChain
- **Local Database**: SQLite with SQLModel for structured resume data management
- **PDF Export**: Generate beautifully styled PDFs by capturing the HTML preview using Playwright
- **Local Storage**: All uploads and exports stored locally (no cloud dependency)
- **RESTful API**: Clean FastAPI endpoints for upload, profile management, and export

### Frontend (Next.js)
- **Editorial Design**: Tailwind v4 with warm amber accents and cream backgrounds
- **Typography**: Custom fonts (Cormorant Garamond, Literata, DM Mono)
- **Upload Dashboard**: Drag-and-drop interface for PDF uploads
- **Profile Editor**: Multi-section form using React Hook Form for editing extracted data
- **Live Preview**: Real-time resume preview with font customization options
- **Responsive Design**: Mobile-friendly interface

## 📊 Data Models

The application manages the following resume components:
- **Contact Info**: Name, email, phone, LinkedIn, GitHub, portfolio, location
- **Education**: Institution, degree, field of study, dates, GPA, location
- **Experience**: Company, role, dates, location, description
- **Projects**: Title, description, dates, live URL, GitHub URL
- **Skills**: Categorized skill lists

## 🚀 Quick Start

See [SETUP.md](./SETUP.md) for detailed installation and configuration instructions.

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm or yarn

### Basic Setup

1. **Clone and install dependencies**
   ```bash
   # Backend
   cd backend
   python -m venv venv
   .\venv\Scripts\activate  # Windows
   pip install -r requirements.txt

   # Frontend
   cd ../frontend
   npm install
   ```

2. **Configure environment variables**
   ```bash
   # Create .env file in backend/
   GROQ_API_KEY=your_groq_key_here
   GEMINI_API_KEY=your_gemini_key_here
   ```

3. **Run both servers**
   ```bash
   # Terminal 1 - Backend
   cd backend
   .\venv\Scripts\activate
   uvicorn main:app --reload

   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

4. **Access the application**
   - Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
ProjectX/
├── backend/
│   ├── routers/              # API endpoints
│   │   ├── upload.py         # PDF upload handler
│   │   ├── profile.py        # Resume profile management
│   │   └── export.py         # PDF export
│   ├── uploads/              # Uploaded PDF storage
│   ├── exports/              # Exported PDF storage
│   ├── database.py           # SQLite setup
│   ├── llm_service.py        # LLM integration
│   ├── parsing.py            # PDF text extraction
│   ├── rendering.py          # PDF rendering
│   ├── models.py             # Data models (SQLModel)
│   ├── schemas.py            # API schemas (Pydantic)
│   ├── main.py               # FastAPI application
│   └── requirements.txt       # Python dependencies
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx      # Upload dashboard
│   │   │   ├── profile/      # Profile editor
│   │   │   ├── resume/       # Resume preview & editor
│   │   │   └── globals.css   # Editorial theme
│   │   └── ...
│   ├── package.json          # Node dependencies
│   ├── tailwind.config.js    # Tailwind configuration
│   └── tsconfig.json         # TypeScript config
│
├── README.md                 # This file
├── SETUP.md                  # Setup instructions
└── walkthrough.md            # Project overview
```

## 🔧 API Endpoints

### Upload
- `POST /api/upload` - Upload PDF resume
- `GET /api/upload/{upload_id}` - Get upload status

### Profile Management
- `GET /api/profile/{resume_id}` - Get resume profile
- `PUT /api/profile/{resume_id}` - Update resume profile
- `POST /api/profile` - Create new profile

### Export
- `POST /api/export/{resume_id}` - Export resume as PDF
- `GET /api/export/{export_id}` - Download exported PDF

## 🛠 Tech Stack

### Backend
- **FastAPI** - Modern web framework
- **SQLModel** - SQL database ORM with Pydantic validation
- **LangChain** - LLM orchestration
- **Groq** - Primary LLM provider (Llama 3.3 70B)
- **Google Gemini** - Fallback LLM
- **PyMuPDF** - PDF text extraction
- **Playwright** - PDF generation via HTML capture
- **Uvicorn** - ASGI server

### Frontend
- **Next.js 16** - React framework
- **Tailwind CSS v4** - Utility-first CSS
- **React Hook Form** - Form state management
- **Axios** - HTTP client
- **TypeScript** - Type safety
- **Lucide React** - Icon library

## 📝 Configuration

### Environment Variables (Backend)

Create a `.env` file in the `backend/` directory:

```env
# LLM Configuration
GROQ_API_KEY=your_groq_api_key
GEMINI_API_KEY=your_google_api_key

# Optional
DATABASE_URL=sqlite:///./resume_db.db
BACKEND_HOST=localhost
BACKEND_PORT=8000
```

### Frontend Configuration

The frontend connects to the backend via `NEXT_PUBLIC_API_URL` (defaults to `http://localhost:8000`).

## 🧪 Testing

```bash
# Backend tests
cd backend
pytest

# Frontend lint check
cd frontend
npm run lint
```

## 📦 Building for Production

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

### Frontend
```bash
cd frontend
npm run build
npm start
```

## 🐛 Troubleshooting

### Common Issues

**LLM Not Responding**
- Ensure your API keys are correctly set in `.env`
- Check internet connection (required for Groq/Gemini API calls)
- Verify API key quotas and rate limits

**PDF Export Failed**
- Ensure Playwright is properly installed: `playwright install`
- Check that the frontend server is running on `http://localhost:3000`

**Database Errors**
- Delete `resume_db.db` to reset the database
- Ensure `uploads/` and `exports/` directories are writable

**CORS Issues**
- Backend CORS is configured to allow all origins for development
- For production, update the CORS settings in `backend/main.py`

## 🔐 Security Notes

- This is an MVP designed for local development
- API keys should never be committed to version control
- Consider implementing authentication for production use
- Add rate limiting and input validation for production deployment

## 📄 License

This project is part of the Resume Data Extraction initiative.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the project maintainers.

---

**Happy Resume Building! 📄**
