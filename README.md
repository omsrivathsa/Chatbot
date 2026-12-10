# 🤖 React Chatbot

A simple, responsive chatbot application built with React.

## ✨ Features

- **Real-time Messaging:** Clean chat interface with smooth message bubbles.
- **Bot Responses:** Automated replies (customizable with static logic or an AI API).
- **Responsive Design:** Works seamlessly on desktop and mobile screens.
- **Auto-Scroll:** Automatically scrolls to the newest message.

## 🛠️ Tech Stack

- **Frontend:** React, JavaScript (ES6+), CSS3 / Tailwind CSS
- **Icons:** Lucide React / React Icons *(update as needed)*
- **API:** OpenAI / Gemini API *(remove if using hardcoded responses)*

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd your-repo-name
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables** *(optional - if using an external API)*:
   Create a `.env` file in the root directory and add your API key:
   ```env
   REACT_APP_API_KEY=your_api_key_here
   ```
   *(Note: Use `VITE_API_KEY` instead if you created your project with Vite).*

4. **Start the development server:**
   ```bash
   npm start
   ```
   *(Or `npm run dev` if using Vite).*

## 📂 Project Structure

```text
├── public/
├── src/
│   ├── components/
│   │   ├── ChatWindow.jsx
│   │   └── MessageInput.jsx
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

## 📄 License

This project is licensed under the [MIT License](LICENSE).

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
