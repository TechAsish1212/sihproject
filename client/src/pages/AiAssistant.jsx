// import React, { useState, useRef } from "react";
// import { FaRobot, FaMicrophone, FaPaperPlane, FaUser } from "react-icons/fa";
// import { useTranslation } from "react-i18next";

// const AiAssistant = () => {
//   const { t, i18n } = useTranslation();
//   const [messages, setMessages] = useState([
//     { sender: "bot", text: t("ai_welcome") },
//   ]);
//   const [input, setInput] = useState("");
//   const recognitionRef = useRef(null);

//   // Detect browser SpeechRecognition
//   const SpeechRecognition =
//     window.SpeechRecognition || window.webkitSpeechRecognition;

//   // Handle Send
//   const handleSend = () => {
//     if (!input.trim()) return;
//     setMessages([...messages, { sender: "user", text: input }]);
//     setInput("");

//     // Dummy AI reply
//     setTimeout(() => {
//       setMessages((prev) => [
//         ...prev,
//         { sender: "bot", text: t("ai_dummy_reply") },
//       ]);
//     }, 1000);
//   };

//   // Handle Voice Input
//   const handleVoice = () => {
//     if (!SpeechRecognition) {
//       alert("❌ Your browser does not support speech recognition.");
//       return;
//     }

//     // Stop old recognition if running
//     if (recognitionRef.current) {
//       recognitionRef.current.stop();
//     }

//     const recognition = new SpeechRecognition();
//     recognition.lang =
//       i18n.language === "hi"
//         ? "hi-IN"
//         : i18n.language === "bn"
//         ? "bn-IN"
//         : "en-US";
//     recognition.interimResults = false;
//     recognition.maxAlternatives = 1;

//     recognition.onresult = (event) => {
//       const spokenText = event.results[0][0].transcript;
//       setInput(spokenText);
//     };

//     recognition.onerror = (event) => {
//       console.error("Speech recognition error:", event.error);
//       alert("⚠️ Speech recognition error: " + event.error);
//     };

//     recognition.start();
//     recognitionRef.current = recognition;
//   };

//   return (
//     <div className="flex flex-col h-screen bg-gray-100">
//       {/* Header */}
//       <div className="bg-purple-600 text-white p-4 flex items-center space-x-2">
//         <FaRobot className="text-2xl" />
//         <h1 className="text-lg font-semibold">{t("ai_assistant_title")}</h1>
//       </div>

//       {/* Chat Messages */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-4">
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`flex ${
//               msg.sender === "user" ? "justify-end" : "justify-start"
//             }`}
//           >
//             <div
//               className={`flex items-center max-w-xs p-3 rounded-2xl shadow ${
//                 msg.sender === "user"
//                   ? "bg-green-600 text-white rounded-br-none"
//                   : "bg-white text-gray-800 rounded-bl-none"
//               }`}
//             >
//               {msg.sender === "user" ? (
//                 <FaUser className="mr-2" />
//               ) : (
//                 <FaRobot className="mr-2 text-purple-600" />
//               )}
//               <span>{msg.text}</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Input Area */}
//       <div className="bg-white p-4 flex items-center space-x-2 border-t">
//         <button
//           onClick={handleVoice}
//           className="p-3 bg-purple-600 text-white rounded-full hover:bg-purple-700"
//         >
//           <FaMicrophone />
//         </button>
//         <input
//           type="text"
//           placeholder={t("ai_input_placeholder")}
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
//         />
//         <button
//           onClick={handleSend}
//           className="p-3 bg-green-600 text-white rounded-full hover:bg-green-700"
//         >
//           <FaPaperPlane />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AiAssistant;


import React, { useState, useRef } from "react";
import { FaRobot, FaMicrophone, FaPaperPlane, FaUser } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const AiAssistant = () => {
  const { t, i18n } = useTranslation();
  const [messages, setMessages] = useState([
    { sender: "bot", text: t("ai_welcome") },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const recognitionRef = useRef(null);

  // Detect browser SpeechRecognition
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  // Handle Send
  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    const userInput = input;
    setInput("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token"); // ✅ JWT from login
      const res = await fetch("http://localhost:3000/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ✅ authMiddleware expects this
        },
        body: JSON.stringify({ question: userInput }),
      });

      const data = await res.json();

      if (data.success && data.answer) {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: data.answer },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "⚠️ AI did not return a valid response." },
        ]);
      }
    } catch (err) {
      console.error("AI error:", err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Error connecting to AI." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Handle Voice Input
  const handleVoice = () => {
    if (!SpeechRecognition) {
      alert("❌ Your browser does not support speech recognition.");
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    const recognition = new SpeechRecognition();
    recognition.lang =
      i18n.language === "hi"
        ? "hi-IN"
        : i18n.language === "bn"
        ? "bn-IN"
        : "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setInput(spokenText);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      alert("⚠️ Speech recognition error: " + event.error);
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-purple-600 text-white p-4 flex items-center space-x-2">
        <FaRobot className="text-2xl" />
        <h1 className="text-lg font-semibold">{t("ai_assistant_title")}</h1>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`flex items-center max-w-xs p-3 rounded-2xl shadow ${
                msg.sender === "user"
                  ? "bg-green-600 text-white rounded-br-none"
                  : "bg-white text-gray-800 rounded-bl-none"
              }`}
            >
              {msg.sender === "user" ? (
                <FaUser className="mr-2" />
              ) : (
                <FaRobot className="mr-2 text-purple-600" />
              )}
              <span>{msg.text}</span>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 p-3 rounded-2xl shadow rounded-bl-none">
              <FaRobot className="mr-2 inline text-purple-600" />
              {t("ai_typing") || "Thinking..."}
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="bg-white p-4 flex items-center space-x-2 border-t">
        <button
          onClick={handleVoice}
          className="p-3 bg-purple-600 text-white rounded-full hover:bg-purple-700"
        >
          <FaMicrophone />
        </button>
        <input
          type="text"
          placeholder={t("ai_input_placeholder")}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="p-3 bg-green-600 text-white rounded-full hover:bg-green-700 disabled:opacity-50"
        >
          <FaPaperPlane />
        </button>
      </div>
    </div>
  );
};

export default AiAssistant;
