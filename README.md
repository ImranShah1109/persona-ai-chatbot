# Hitesh Choudhary's AI Persona Chatbot 🤖

A simple, markdown-enabled AI chatbot UI built with **Next.js 14**, **React**, and **Tailwind CSS**, simulating the persona of [Hitesh Choudhary](https://www.youtube.com/user/hiteshitube). It features real-time streaming responses using the OpenAI API (or your own LLM endpoint).

---

## ✨ Features

- ✅ Real-time streaming response (SSE-based)
- ✅ Markdown support with syntax highlighting
- ✅ Code block copy button
- ✅ Chat UI with separated User and Assistant message components
- ✅ "Stop generating" button to interrupt streaming (optional)
- ✅ Tailwind CSS styled interface
- ✅ Clipboard copy support for full messages and code
- ✅ Smooth auto-scroll to bottom
- ✅ Safe rendering using `react-markdown` and `remark-gfm`

---

## 📸 Screenshot

![Chatbot UI Preview](./preview.png)

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Markdown:** `react-markdown`, `remark-gfm`
- **Icons:** Heroicons
- **Streaming API:** Fetch + ReadableStream + Server-Sent Events (SSE)
- **Language:** TypeScript

---

## 🚀 Getting Started

### 1. Clone the Repo

```bash
git clone https://github.com/your-username/hitesh-chatbot.git
cd hitesh-chatbot
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Project in 🧪 Development

```bash
npm run dev
```
