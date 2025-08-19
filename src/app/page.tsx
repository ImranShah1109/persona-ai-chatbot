"use client";

import { FormEvent, useState, useRef, useEffect } from "react";
import axios from "axios";
import UserMessage from "../components/messages/UserMessage";
import AssistantMessage from "../components/messages/AssistantMessage";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [streamResponse, setStreamResponse] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages.length, streamResponse]);

  // this is for get the stream response
  const handleSubmitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!userInput.trim()) return;

    const newUserMessage: ChatMessage = { role: "user", content: userInput };
    setMessages((prev) => [...prev, newUserMessage]);
    setUserInput("");
    setIsLoading(true);

    try {
      // axios is not handle stream data
      const response = await fetch("/api/hitesh", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: [...messages, newUserMessage] }),
      });

      if (response.status === 200 && response.body) {
        setIsLoading(false);
        const reader = response?.body.getReader();
        const decoder = new TextDecoder();

        let streamData = "";
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = JSON.parse(line.slice(6));
              setStreamResponse((prev) => prev + data?.content);
              streamData += data?.content;
            }
          }
        }
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: streamData },
        ]);
        setStreamResponse("");
      }
    } catch (error) {
      setIsLoading(false);
      console.error("API Error:", error);
    }
  };

  // console.log("stream data ", streamResponse);

  return (
    <div className="min-h-screen flex flex-col items-center bg-white text-gray-900 px-4 py-6">
      <h1 className="text-3xl font-bold mb-4">
        Hitesh Choudhary's AI Persona Chatbot
      </h1>

      <div className="w-full max-w-2xl flex flex-col bg-slate-200 rounded-lg shadow h-[600px] overflow-hidden">
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {messages.map((msg, i) =>
            msg.role === "user" ? (
              <UserMessage key={i} content={msg.content} />
            ) : (
              <AssistantMessage key={i} content={msg.content} />
            )
          )}

          {streamResponse != "" && (
            <AssistantMessage content={streamResponse} />
          )}

          {isLoading && (
            <div className="text-sm text-gray-500">Hitesh is typing...</div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Box */}
        <form
          onSubmit={handleSubmitForm}
          className="flex border-t border-gray-200 p-3 gap-2"
        >
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
          />
          <button
            type="submit"
            disabled={isLoading || userInput === ""}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
