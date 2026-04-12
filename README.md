# GenAI 🤖

A JavaScript project built to explore and learn **Generative AI** concepts. This project integrates AI APIs into a full-stack JavaScript application with a dedicated frontend and backend.

---

## About

This is a personal learning project where I experimented with Generative AI using JavaScript. It covers integrating AI models into a web app, handling API requests on the backend, and displaying AI-generated responses on the frontend.

---

## Project Structure

```
GenAI/
├── backend/        # Node.js / Express server
│   ├── index.js    # Entry point
│   ├── routes/     # API routes
│   └── .env        # Environment variables (not committed)
├── frontend/       # Frontend (HTML / CSS / JS or React)
│   ├── index.html
│   └── app.js
└── README.md
```

---

## Features

- Connect to a Generative AI API (e.g. Google Gemini, OpenAI)
- Send prompts from the frontend and get AI-generated responses
- REST API backend to handle AI requests securely
- Clean UI to interact with the AI model

---

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | HTML, CSS, JavaScript             |
| Backend  | Node.js, Express.js               |
| AI API   | Google Gemini / OpenAI API        |
| Tools    | dotenv, node-fetch / axios        |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- An API key from [Google AI Studio](https://aistudio.google.com/) or [OpenAI](https://platform.openai.com/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/DarshanaSonawane/GenAI.git
   cd GenAI
   ```

2. **Install backend dependencies**

   ```bash
   cd backend
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file inside the `backend` folder:

   ```env
   PORT=5000
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Start the backend server**

   ```bash
   npm start
   ```

5. **Open the frontend**

   Open `frontend/index.html` in your browser, or serve it with a local server:

   ```bash
   npx live-server frontend
   ```

---

## What I Learned

- How to call Generative AI APIs from a Node.js backend
- Structuring a full-stack JS project with separate frontend and backend
- Handling async API responses and streaming output
- Keeping API keys secure using environment variables

---

## Future Improvements

- [ ] Add chat history / conversation memory
- [ ] Improve the UI with a React frontend
- [ ] Support multiple AI models (switch between Gemini, GPT, etc.)
- [ ] Deploy to Vercel / Render

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Author

**Darshana Sonawane**  
[GitHub](https://github.com/DarshanaSonawane)
