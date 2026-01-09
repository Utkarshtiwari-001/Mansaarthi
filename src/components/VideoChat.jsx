// // const GROQ_API_KEY = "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";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

// ----------------- IMPORT YOUR VIDEOS -----------------
import idleVideo from "../assets/idle.mp4";
import listeningVideo from "../assets/speaking.mp4";
import thinkingVideo from "../assets/speaking.mp4";
import speakingVideo from "../assets/speaking.mp4";

// ----------------- GROQ CONFIG -----------------
const GROQ_API_KEY = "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";
const MODEL = "llama-3.3-70b-versatile";

// ----------------- AVATAR STATE → VIDEO MAP -----------------
const AVATAR_VIDEOS = {
  idle: idleVideo,
  listening: listeningVideo,
  thinking: thinkingVideo,
  speaking: speakingVideo,
};

export default function VideoChat() {
  const navigate = useNavigate();
  const userVideoRef = useRef(null);
  const aiVideoRef = useRef(null);
  const recognitionRef = useRef(null);
  const stoppedRef = useRef(false);
  const capturedTextRef = useRef("");

  const [aiState, setAiState] = useState("idle");
  const [status, setStatus] = useState("Ready to chat");
  const [voicesReady, setVoicesReady] = useState(false);
  const [femaleVoice, setFemaleVoice] = useState(null);
  const [isCameraActive, setIsCameraActive] = useState(true);
  const [isMicActive, setIsMicActive] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // ----------------- CAMERA -----------------
  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        if (userVideoRef.current) userVideoRef.current.srcObject = stream;
      })
      .catch(() => {
        setStatus("Camera access required");
        setIsCameraActive(false);
      });
  }, []);

  // ----------------- LOAD VOICES -----------------
  useEffect(() => {
    const load = () => {
      const voices = speechSynthesis.getVoices();
      if (voices.length) {
        setVoicesReady(true);
        // Pick a high-quality female English voice
        const preferred = voices.find(
          (v) =>
            v.lang.startsWith("en") && v.name.toLowerCase().includes("female")
        );
        setFemaleVoice(preferred || voices[0]);
      }
    };
    speechSynthesis.onvoiceschanged = load;
    load();
  }, []);

  // ----------------- UPDATE AI VIDEO SMOOTHLY -----------------
  useEffect(() => {
    if (!aiVideoRef.current) return;
    const videoEl = aiVideoRef.current;
    const newSrc = AVATAR_VIDEOS[aiState] || AVATAR_VIDEOS.idle;

    if (videoEl.src !== newSrc) {
      videoEl.src = newSrc;
      videoEl.currentTime = 0;
      videoEl.play().catch(() => {}); // ignore play errors
    }
  }, [aiState]);

  // ----------------- TALK BUTTON -----------------
  const startListening = () => {
    if (!isMicActive) {
      setStatus("Microphone is disabled");
      return;
    }

    stoppedRef.current = false;
    capturedTextRef.current = "";

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setStatus("Speech Recognition not supported");
      return;
    }

    const rec = new SR();
    rec.lang = "en-IN";
    rec.continuous = false;

    rec.onstart = () => {
      setAiState("listening");
      setStatus("Listening... Speak now");
    };

    rec.onresult = (e) => {
      capturedTextRef.current = e.results[0][0].transcript;
      setStatus(`Captured: "${capturedTextRef.current}"`);
    };

    rec.onerror = () => {
      setAiState("idle");
      setStatus("Speech recognition error");
    };

    rec.start();
    recognitionRef.current = rec;
  };

  // ----------------- STOP BUTTON -----------------
  const stopAndRespond = async () => {
    if (!capturedTextRef.current) {
      setAiState("idle");
      setStatus("No speech detected");
      return;
    }

    recognitionRef.current?.stop();
    setAiState("thinking");
    setStatus("Thinking...");
    setIsLoading(true);

    try {
      const res = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: MODEL,
            messages: [
              {
                role: "system",
                content:
                  "You are Maansarthi, a calm and empathetic mental health counselor.",
              },
              { role: "user", content: capturedTextRef.current },
            ],
          }),
        }
      );

      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content;
      if (!reply) throw new Error("No reply");

      speak(reply);
    } catch {
      setAiState("idle");
      setStatus("Groq API failed");
      setIsLoading(false);
    }
  };

  // ----------------- RESET BUTTON -----------------
  const resetAll = () => {
    stoppedRef.current = true;
    capturedTextRef.current = "";

    recognitionRef.current?.stop();
    if (speechSynthesis.speaking || speechSynthesis.pending)
      speechSynthesis.cancel();

    setAiState("idle");
    setStatus("Session reset");
    setIsLoading(false);
  };

  // ----------------- SPEECH -----------------
  const speak = (text) => {
    if (!voicesReady || stoppedRef.current) return;

    speechSynthesis.cancel();

    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-IN";
    u.rate = 0.95;
    u.pitch = 1.1;
    if (femaleVoice) u.voice = femaleVoice;

    u.onstart = () => {
      if (stoppedRef.current) return;
      setAiState("speaking");
      setStatus("Speaking...");
      setIsLoading(false);
    };

    u.onend = () => {
      if (stoppedRef.current) return;
      setAiState("idle");
      setStatus("Ready for your next message");
    };

    u.onerror = () => {
      setAiState("idle");
      setStatus("Speech error");
      setIsLoading(false);
    };

    speechSynthesis.speak(u);
  };

  // ----------------- TOGGLE CONTROLS -----------------
  const toggleCamera = () => {
    setIsCameraActive(!isCameraActive);
    if (!isCameraActive) {
      // Re-enable camera
      navigator.mediaDevices
        .getUserMedia({ video: true })
        .then((stream) => {
          if (userVideoRef.current) userVideoRef.current.srcObject = stream;
        })
        .catch(() => {
          setStatus("Camera access required");
          setIsCameraActive(false);
        });
    } else {
      // Disable camera
      if (userVideoRef.current?.srcObject) {
        userVideoRef.current.srcObject
          .getTracks()
          .forEach((track) => track.stop());
        userVideoRef.current.srcObject = null;
      }
    }
  };

  const toggleMicrophone = () => {
    setIsMicActive(!isMicActive);
    if (!isMicActive) {
      setStatus("Microphone enabled");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-gradient-to-r from-sky-200/20 to-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-gradient-to-r from-cyan-200/20 to-sky-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl relative">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 rounded-full px-5 py-2.5 mb-6 border border-blue-200">
            <div className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-blue-700">
              Live Video Therapy
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
              AI Video Chat
            </span>
            <br />
            <span className="text-blue-900">with MannSaathi</span>
          </h1>

          <p className="text-blue-700/80 text-lg max-w-2xl mx-auto">
            Have a face-to-face conversation with our AI wellness companion.
            Speak naturally and receive compassionate support.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Panel - User Camera */}
          <div className="space-y-8">
            {/* User Camera Card */}
            <div className="bg-white/90 backdrop-blur-sm border border-blue-100 rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-blue-900">
                    Your Camera
                  </h3>
                  <p className="text-blue-700/70 text-sm">Live video feed</p>
                </div>
                <button
                  onClick={toggleCamera}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isCameraActive
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                      : "bg-gradient-to-r from-gray-400 to-gray-500 text-white"
                  }`}
                >
                  {isCameraActive ? "📹" : "📴"}
                </button>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-blue-900/10 aspect-video">
                {isCameraActive ? (
                  <video
                    ref={userVideoRef}
                    autoPlay
                    muted
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl mb-4">📹</div>
                      <p className="text-blue-700/70">Camera is off</p>
                    </div>
                  </div>
                )}

                <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-full text-white text-sm">
                  You
                </div>
              </div>
            </div>

            {/* Audio Controls */}
            <div className="bg-gradient-to-br from-blue-600/5 to-cyan-600/5 backdrop-blur-sm border border-blue-200 rounded-3xl p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-6">
                Audio Controls
              </h3>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isMicActive
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {isMicActive ? "🎤" : "🔇"}
                    </div>
                    <div>
                      <div className="font-bold text-blue-900">Microphone</div>
                      <div className="text-sm text-blue-700/70">
                        {isMicActive ? "Active - Ready to listen" : "Muted"}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={toggleMicrophone}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      isMicActive
                        ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                        : "bg-gradient-to-r from-gray-400 to-gray-500 text-white"
                    }`}
                  >
                    {isMicActive ? "Mute" : "Unmute"}
                  </button>
                </div>

                <div className="pt-6 border-t border-blue-200">
                  <div className="text-sm text-blue-700/70 mb-3">
                    Speaker Volume
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-blue-400">🔈</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      defaultValue="80"
                      className="flex-1 h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                      onChange={(e) => {
                        if (speechSynthesis.speaking) {
                          // Adjust volume if currently speaking
                          speechSynthesis.cancel();
                        }
                      }}
                    />
                    <span className="text-blue-400">🔊</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Panel - AI Companion */}
          <div className="lg:col-span-2">
            <div className="bg-white/90 backdrop-blur-sm border border-blue-100 rounded-3xl p-8 shadow-xl">
              {/* AI Companion Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                    <span className="text-3xl">🤖</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-blue-900">
                      MannSaathi AI
                    </h3>
                    <p className="text-blue-700/70">Your wellness companion</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                      aiState === "idle"
                        ? "bg-blue-100 text-blue-700"
                        : aiState === "listening"
                        ? "bg-amber-100 text-amber-700"
                        : aiState === "thinking"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {aiState === "idle" && "Ready"}
                    {aiState === "listening" && "Listening"}
                    {aiState === "thinking" && "Thinking"}
                    {aiState === "speaking" && "Speaking"}
                  </div>
                </div>
              </div>

              {/* AI Video */}
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900/10 to-cyan-900/10 mb-8 aspect-video">
                <video
                  ref={aiVideoRef}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-full text-white text-sm flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full animate-pulse ${
                      aiState === "idle"
                        ? "bg-blue-400"
                        : aiState === "listening"
                        ? "bg-amber-400"
                        : aiState === "thinking"
                        ? "bg-purple-400"
                        : "bg-green-400"
                    }`}
                  ></div>
                  MannSaathi AI
                </div>
              </div>

              {/* Status Indicator */}
              <div className="mb-8">
                <div className="text-center">
                  <div className="text-lg font-medium text-blue-900 mb-2">
                    Status
                  </div>
                  <div
                    className={`text-xl font-bold ${
                      status.includes("Ready")
                        ? "text-green-600"
                        : status.includes("Listening")
                        ? "text-amber-600"
                        : status.includes("Thinking") ||
                          status.includes("Processing")
                        ? "text-purple-600"
                        : status.includes("Speaking")
                        ? "text-blue-600"
                        : "text-blue-900"
                    }`}
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center gap-3">
                        <svg
                          className="w-5 h-5 animate-spin"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                          />
                        </svg>
                        {status}
                      </div>
                    ) : (
                      status
                    )}
                  </div>
                </div>
              </div>

              {/* Control Buttons - Original Functionality */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Talk Button */}
                <button
                  onClick={startListening}
                  disabled={
                    !isMicActive || isLoading || aiState === "listening"
                  }
                  className="group relative px-6 py-5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/30 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>
                  <span className="relative flex items-center justify-center gap-3">
                    <span className="text-xl">🎤</span>
                    Start Talking
                  </span>
                </button>

                {/* Stop Button */}
                <button
                  onClick={stopAndRespond}
                  disabled={
                    isLoading || aiState === "idle" || !capturedTextRef.current
                  }
                  className="group relative px-6 py-5 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-green-900/30 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-400 to-emerald-400 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>
                  <span className="relative flex items-center justify-center gap-3">
                    <span className="text-xl">⏹️</span>
                    Get Response
                  </span>
                </button>

                {/* Reset Button */}
                <button
                  onClick={resetAll}
                  className="group relative px-6 py-5 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-xl text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-rose-900/30 hover:scale-[1.02]"
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose-400 to-pink-400 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>
                  <span className="relative flex items-center justify-center gap-3">
                    <span className="text-xl">🔄</span>
                    Reset Session
                  </span>
                </button>
              </div>

              {/* Captured Text Display */}
              {capturedTextRef.current && (
                <div className="mt-6 p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
                  <div className="text-sm text-blue-700/70 mb-2">
                    Last captured:
                  </div>
                  <div className="text-blue-900 italic">
                    "{capturedTextRef.current}"
                  </div>
                </div>
              )}

              {/* Instructions */}
              <div className="mt-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
                <h4 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                  <span className="text-xl">💡</span>
                  How to Use
                </h4>
                <ol className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-600 text-xs">1</span>
                    </div>
                    <span className="text-blue-800">
                      Click "Start Talking" and speak clearly
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-600 text-xs">2</span>
                    </div>
                    <span className="text-blue-800">
                      Click "Get Response" to send to AI
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-600 text-xs">3</span>
                    </div>
                    <span className="text-blue-800">
                      Listen to AI's compassionate response
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 rounded-full px-6 py-3 border border-blue-200">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
            <span className="text-blue-700/80">
              <span className="font-semibold text-blue-900">
                🔒 100% Private:
              </span>{" "}
              This conversation is confidential and not stored
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
// import React, { useEffect, useRef, useState } from "react";

// // ----------------- IMPORT YOUR VIDEOS -----------------
// import idleVideo from "../assets/idle.mp4";
// import listeningVideo from "../assets/speaking.mp4";
// import thinkingVideo from "../assets/speaking.mp4";
// import speakingVideo from "../assets/speaking.mp4";

// // ----------------- GROQ CONFIG -----------------
// const GROQ_API_KEY = "API KEy";
// const MODEL = "llama-3.3-70b-versatile";

// // ----------------- AVATAR STATE → VIDEO MAP -----------------
// const AVATAR_VIDEOS = {
//   idle: idleVideo,
//   listening: listeningVideo,
//   thinking: thinkingVideo,
//   speaking: speakingVideo,
// };

// export default function VideoChat() {
//   const userVideoRef = useRef(null);
//   const aiVideoRef = useRef(null);
//   const recognitionRef = useRef(null);
//   const stoppedRef = useRef(false);
//   const capturedTextRef = useRef("");

//   const [aiState, setAiState] = useState("idle");
//   const [status, setStatus] = useState("Idle");
//   const [voicesReady, setVoicesReady] = useState(false);
//   const [femaleVoice, setFemaleVoice] = useState(null);

//   // ----------------- CAMERA -----------------
//   useEffect(() => {
//     navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
//       if (userVideoRef.current) userVideoRef.current.srcObject = stream;
//     });
//   }, []);

//   // ----------------- LOAD VOICES -----------------
//   useEffect(() => {
//     const load = () => {
//       const voices = speechSynthesis.getVoices();
//       if (voices.length) {
//         setVoicesReady(true);
//         // Pick a high-quality female English voice
//         const preferred = voices.find(
//           (v) =>
//             v.lang.startsWith("en") && v.name.toLowerCase().includes("female")
//         );
//         setFemaleVoice(preferred || voices[0]);
//       }
//     };
//     speechSynthesis.onvoiceschanged = load;
//     load();
//   }, []);

//   // ----------------- UPDATE AI VIDEO SMOOTHLY -----------------
//   useEffect(() => {
//     if (!aiVideoRef.current) return;
//     const videoEl = aiVideoRef.current;
//     const newSrc = AVATAR_VIDEOS[aiState] || AVATAR_VIDEOS.idle;

//     if (videoEl.src !== newSrc) {
//       videoEl.src = newSrc;
//       videoEl.currentTime = 0;
//       videoEl.play().catch(() => {}); // ignore play errors
//     }
//   }, [aiState]);

//   // ----------------- TALK BUTTON -----------------
//   const startListening = () => {
//     stoppedRef.current = false;
//     capturedTextRef.current = "";

//     const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
//     if (!SR) {
//       setStatus("Speech Recognition not supported");
//       return;
//     }

//     const rec = new SR();
//     rec.lang = "en-IN";
//     rec.continuous = false;

//     rec.onstart = () => {
//       setAiState("listening");
//       setStatus("Listening...");
//     };

//     rec.onresult = (e) => {
//       capturedTextRef.current = e.results[0][0].transcript;
//       setStatus(`Captured: ${capturedTextRef.current}`);
//     };

//     rec.onerror = () => {
//       setAiState("idle");
//       setStatus("Recognition error");
//     };

//     rec.start();
//     recognitionRef.current = rec;
//   };

//   // ----------------- STOP BUTTON -----------------
//   const stopAndRespond = async () => {
//     if (!capturedTextRef.current) {
//       setAiState("idle");
//       setStatus("No input captured");
//       return;
//     }

//     recognitionRef.current?.stop();
//     setAiState("thinking");
//     setStatus("Thinking...");

//     try {
//       const res = await fetch(
//         "https://api.groq.com/openai/v1/chat/completions",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${GROQ_API_KEY}`,
//           },
//           body: JSON.stringify({
//             model: MODEL,
//             messages: [
//               {
//                 role: "system",
//                 content:
//                   "You are Maansarthi, a calm and empathetic mental health counselor.",
//               },
//               { role: "user", content: capturedTextRef.current },
//             ],
//           }),
//         }
//       );

//       const data = await res.json();
//       const reply = data?.choices?.[0]?.message?.content;
//       if (!reply) throw new Error("No reply");

//       speak(reply);
//     } catch {
//       setAiState("idle");
//       setStatus("Groq failed");
//     }
//   };

//   // ----------------- RESET BUTTON -----------------
//   const resetAll = () => {
//     stoppedRef.current = true;
//     capturedTextRef.current = "";

//     recognitionRef.current?.stop();
//     if (speechSynthesis.speaking || speechSynthesis.pending)
//       speechSynthesis.cancel();

//     setAiState("idle");
//     setStatus("Idle");
//   };

//   // ----------------- SPEECH -----------------
//   const speak = (text) => {
//     if (!voicesReady || stoppedRef.current) return;

//     speechSynthesis.cancel();

//     const u = new SpeechSynthesisUtterance(text);
//     u.lang = "en-IN";
//     u.rate = 0.95;
//     u.pitch = 1.1;
//     if (femaleVoice) u.voice = femaleVoice;

//     u.onstart = () => {
//       if (stoppedRef.current) return;
//       setAiState("speaking");
//       setStatus("Speaking...");
//     };

//     u.onend = () => {
//       if (stoppedRef.current) return;
//       setAiState("idle");
//       setStatus("Idle");
//     };

//     u.onerror = () => {
//       setAiState("idle");
//       setStatus("Speech error");
//     };

//     speechSynthesis.speak(u);
//   };

//   // ----------------- UI -----------------
//   return (
//     <div style={styles.body}>
//       <div style={styles.card}>
//         <h2>AI Video Chat</h2>

//         <div style={styles.videos}>
//           <video ref={userVideoRef} autoPlay muted style={styles.video} />

//           {/* Smooth AI video playback */}
//           <video
//             ref={aiVideoRef}
//             autoPlay
//             loop
//             muted
//             playsInline
//             style={styles.video}
//           />
//         </div>

//         <button onClick={startListening} style={styles.blue}>
//           Talk
//         </button>
//         <button onClick={stopAndRespond} style={styles.green}>
//           Stop
//         </button>
//         <button onClick={resetAll} style={styles.red}>
//           Reset
//         </button>

//         <p>{status}</p>
//       </div>
//     </div>
//   );
// }

// // ----------------- STYLES -----------------
// const styles = {
//   body: {
//     background: "#020617",
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     color: "white",
//   },
//   card: {
//     width: 750,
//     padding: 20,
//     borderRadius: 18,
//     textAlign: "center",
//   },
//   videos: {
//     display: "flex",
//     justifyContent: "space-between",
//     margin: "15px 0",
//   },
//   video: {
//     width: 320,
//     height: 240,
//     borderRadius: 16,
//     background: "#111",
//   },
//   blue: { background: "#2563eb", color: "white", marginRight: 10 },
//   green: { background: "green", color: "white", marginRight: 10 },
//   red: { background: "red", color: "white" },
// };
