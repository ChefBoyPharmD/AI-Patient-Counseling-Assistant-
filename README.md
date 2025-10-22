<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# AI Patient Counseling Assistant

A modern web application that provides AI-powered, patient-friendly counseling for medications and health topics. This tool combines multiple authoritative medical data sources with Google's Gemini AI to generate clear, accessible guidance for patients.

## Features

- **Intelligent Search**: Automatically detects whether you're searching for a medication or health topic
- **Multi-Source Data Integration**: Aggregates information from:
  - NIH RxNorm API (drug name resolution)
  - NIH RxClass API (drug classification)
  - openFDA API (official drug labels and adverse reactions)
  - MedlinePlus Connect (consumer-friendly drug information)
  - MedlinePlus Web Service (health topics)
- **AI-Powered Counseling**: Uses Google Gemini 2.5 Flash to generate patient-friendly explanations
- **Text-to-Speech**: Built-in audio playback with speed controls and voice selection
- **Dual-Panel Interface**: Side-by-side view of AI counseling and source research data
- **Secure**: HTML sanitization with DOMPurify to prevent XSS attacks
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS
- **Type-Safe**: Full TypeScript implementation
- **Fast**: Vite-powered development and production builds

## Tech Stack

- **Frontend**: React 19 + TypeScript 5.8
- **AI**: Google Gemini 2.5 Flash API
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 3
- **Security**: DOMPurify for HTML sanitization
- **APIs**: RxNorm, RxClass, openFDA, MedlinePlus

## Prerequisites

- Node.js (v16 or higher recommended)
- Google Gemini API key (get one at [https://ai.google.dev](https://ai.google.dev))

## Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd AI-Patient-Counseling-Assistant-
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```bash
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## Usage

### Searching for Medications

1. Enter a medication name (e.g., "aspirin", "lisinopril", "metformin")
2. The app will:
   - Resolve the drug name to an RxCUI identifier
   - Fetch FDA drug labels and adverse reactions
   - Retrieve drug classification information
   - Get consumer-friendly information from MedlinePlus
   - Generate AI-powered counseling points
3. Review the counseling points and use audio controls to listen

### Searching for Health Topics

1. Enter a health topic (e.g., "diabetes", "hypertension", "asthma")
2. The app will:
   - Search MedlinePlus for the topic
   - Retrieve comprehensive health information
   - Generate AI-powered counseling guidance
3. View the summary and access full MedlinePlus articles

## Project Structure

```
/
├── components/           # React UI components
│   ├── Header.tsx       # Search bar and navigation
│   ├── CounselingSection.tsx    # AI counseling display
│   ├── ResearchSection.tsx      # Research data panel
│   ├── DrugResearchView.tsx     # Drug information view
│   ├── TopicResearchView.tsx    # Health topic view
│   ├── AudioControls.tsx        # Text-to-speech controls
│   └── Icons.tsx                # SVG icon components
├── services/            # API integration
│   ├── apiService.ts    # External API calls (RxNorm, openFDA, etc.)
│   └── geminiService.ts # Google Gemini AI integration
├── hooks/               # Custom React hooks
│   └── useSpeechSynthesis.ts   # Text-to-speech hook
├── utils/               # Helper functions
│   └── helpers.ts       # Utility functions and sanitization
├── App.tsx              # Main application component
├── types.ts             # TypeScript type definitions
├── constants.ts         # Application constants
└── package.json         # Project dependencies
```

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## Preview Production Build

```bash
npm run preview
```

## Security Features

- **HTML Sanitization**: All HTML content is sanitized with DOMPurify before rendering
- **XSS Prevention**: Strict content security policies
- **Secure External Links**: All external links use `rel="noreferrer"`
- **Input Validation**: Search queries are validated before API calls

## Disclaimer

**This application is for educational purposes only and does not constitute medical advice.**

- Always consult a qualified healthcare professional for medical advice, diagnosis, or treatment
- Do not rely solely on the information provided by this application
- The AI-generated counseling is meant to supplement, not replace, professional medical guidance
- In case of a medical emergency, call your local emergency number immediately

## API Credits & Data Sources

This application integrates data from:
- **NIH RxNorm** - Drug nomenclature and identifiers
- **NIH RxClass** - Drug classification information
- **openFDA** - FDA drug labels and adverse reactions (public domain)
- **MedlinePlus** - Consumer health information from the U.S. National Library of Medicine
- **Google Gemini AI** - Natural language processing and content generation

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

## Acknowledgments

- Built with React and Vite
- Powered by Google Gemini AI
- Data provided by NIH, FDA, and National Library of Medicine
- Icon design inspired by modern medical interfaces

---

**View your app in AI Studio**: https://ai.studio/apps/drive/1WOdhbNmm-SD7nnGVR5BN4O8S-nmA0V_n
