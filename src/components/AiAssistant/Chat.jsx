"use client";

import classes from "./Chat.module.css";
import { useState, useEffect, useRef } from "react";
import {
  MessageSquare,
  X,
  Send,
  Car,
  ShoppingCart,
  TrendingUp,
  Shield,
} from "lucide-react";

export default function Chat() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "مرحباً! 👋 أنا مساعد MOTORS الذكي، كيف يمكنني مساعدتك اليوم؟",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (isChatOpen) {
      document.body.style.overflow = "hidden"; // Disable scroll when chat is open
    } else {
      document.body.style.overflow = "unset"; // Enable scroll when chat is closed
    }
    return () => {
      document.body.style.overflow = "unset";
    }; // Cleanup
  }, [isChatOpen]);

  useEffect(() => {
    if (scrollRef.current)
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading]);

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = async (text = null) => {
    const msg = text || inputMessage;
    if (!msg.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, history: messages }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply },
        ]);
      }
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "عذراً، حدث خطأ." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickSuggestions = [
    { text: "كيف أشتري سيارة؟", icon: <Car className="w-4 h-4" /> },
    { text: "كيف أبيع سيارتي؟", icon: <ShoppingCart className="w-4 h-4" /> },
    { text: "قارن بين سيارتين", icon: <TrendingUp className="w-4 h-4" /> },
    { text: "نصائح الشراء", icon: <Shield className="w-4 h-4" /> },
    { text: "البحث عن سيارات", icon: <Car className="w-4 h-4" /> },
    { text: "إضافة إعلان", icon: <ShoppingCart className="w-4 h-4" /> },
    { text: "المزادات المتاحة", icon: <TrendingUp className="w-4 h-4" /> },
  ];

  const formatMessage = (content) => {
    return content
      .split("\n")
      .filter((p) => p.trim())
      .map(
        (p, i) =>
          `<div key=${i} style="margin-bottom: 8px;">${p.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")}</div>`,
      )
      .join(""); // الـ join هنا لازم تكون بعد قفلة الـ map
  };

  return (
    <>
      {isChatOpen && (
        <div
          className={classes.chatOverlay}
          onClick={() => setIsChatOpen(false)}
        />
      )}
      <div className={classes.chatWrapper}>
        {showHint && !isChatOpen && (
          <div className={classes.hintBubble}>
            يا هلا! محتاج مساعدة في موترك؟ 🛠️
          </div>
        )}

        <button
          onClick={() => {
            setIsChatOpen((prev) => !prev);
            setShowHint(false);
          }}
          className={classes.mainToggleBtn}
        >
          {!isChatOpen && <span>تحدث مع مساعد MOTORS</span>}
          <MessageSquare size={20} />
        </button>

        {isChatOpen && (
          <div className={classes.chatWindow}>
            <div className={classes.header}>
              <div className={classes.headerInfo}>
                <div className={classes.headerAvatar}>
                  <Car size={18} color="white" />
                </div>
                <div>
                  <div style={{ fontWeight: "bold", fontSize: "14px" }}>
                    مساعد MOTORS
                  </div>
                  // * link to separated bot
                  {/* <Link href="/bot">
                    <p>sad</p>
                  </Link> */}
                  <div style={{ fontSize: "11px", color: "#4ade80" }}>
                    ● متصل الآن
                  </div>
                </div>
              </div>
              <X
                size={20}
                onClick={() => setIsChatOpen(false)}
                style={{ cursor: "pointer" }}
              />
            </div>

            <div className={classes.messagesBody} ref={scrollRef}>
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`${classes.messageRow} ${msg.role === "user" ? classes.userRow : classes.botRow}`}
                >
                  <div
                    className={`${classes.bubble} ${msg.role === "user" ? classes.userBubble : classes.botBubble}`}
                  >
                    {msg.role === "assistant" ? (
                      <div
                        dangerouslySetInnerHTML={{
                          __html: formatMessage(msg.content),
                        }}
                      />
                    ) : (
                      msg.content
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className={classes.botRow}>
                  <div
                    className={`${classes.botBubble} ${classes.loadingBubble}`}
                  >
                    <div className={classes.typing}>
                      <div className={classes.dot}></div>
                      <div className={classes.dot}></div>
                      <div className={classes.dot}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {messages.length < 3 && (
              <div className={classes.suggestions}>
                {quickSuggestions.map((s, i) => (
                  <button
                    key={i}
                    className={classes.suggestionBtn}
                    onClick={() => handleSendMessage(s.text)}
                  >
                    {s.icon}{" "}
                    <span style={{ marginRight: "6px" }}>{s.text}</span>
                  </button>
                ))}
              </div>
            )}

            <div className={classes.inputArea}>
              <input
                className={classes.inputField}
                placeholder="اكتب رسالتك..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <button
                className={classes.sendBtn}
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim()}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
