"use client";

import { useState } from "react";

type Step = "product" | "name" | "review" | "done";

export default function ChatReviewForm() {
  const [step, setStep] = useState<Step>("product");
  const [messages, setMessages] = useState<string[]>([
    "Hi 👋",
    "Which product is this review for?",
  ]);

  const [productName, setProductName] = useState("");
  const [userName, setUserName] = useState("");
  const [productReview, setProductReview] = useState("");

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = (msg: string) => {
    setMessages((prev) => [...prev, msg]);
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    // show user's message on right
    sendMessage(`🧑: ${input}`);

    if (step === "product") {
      setProductName(input);
      sendMessage("What's your name?");
      setStep("name");
    } else if (step === "name") {
      setUserName(input);
      sendMessage(`Please send your review for ${productName}.`);
      setStep("review");
    } else if (step === "review") {
      setProductReview(input);
      setStep("done");

      sendMessage("Saving your review...");

      setLoading(true);

      // POST to FastAPI backend
      await fetch("http://127.0.0.1:8000/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact_number: "web-form",
          user_name: userName,
          product_name: productName,
          product_review: input,
        }),
      });

      setLoading(false);
      sendMessage(`Thanks ${userName}! Your review for ${productName} has been recorded 🎉`);
    }

    setInput("");
  };

  return (
    <div className="max-w-lg mx-auto bg-white border rounded-lg shadow p-4 flex flex-col h-[70vh]">
      {/* chat window */}
      <div className="flex-1 overflow-y-auto mb-3 space-y-2 p-2 bg-gray-50 rounded">
        {messages.map((msg, idx) => {
          const isUser = msg.startsWith("🧑:");
          return (
            <div
              key={idx}
              className={`max-w-[80%] p-2 rounded text-sm ${
                isUser
                  ? "bg-blue-600 text-white ml-auto"
                  : "bg-gray-200 text-gray-900 mr-auto"
              }`}
            >
              {isUser ? msg.replace("🧑: ", "") : msg}
            </div>
          );
        })}
      </div>

      {/* input box */}
      {step !== "done" && (
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 border rounded p-2"
            placeholder="Type here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="bg-green-600 px-4 py-2 rounded text-white"
          >
            Send
          </button>
        </div>
      )}
    </div>
  );
}
