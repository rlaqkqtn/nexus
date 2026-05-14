import { useState } from "react"

export default function App() {

  const [listening, setListening] = useState(false)
  const [text, setText] = useState("Say something...")
  const [response, setResponse] = useState("")

  const speak = (message) => {

    const speech = new SpeechSynthesisUtterance(message)

    speech.lang = "ko-KR"
    speech.rate = 1
    speech.pitch = 1

    window.speechSynthesis.speak(speech)
  }

  const handleAIResponse = (message) => {

    if (message.includes("안녕")) {

      const reply = "안녕하세요. 저는 NEXUS입니다."

      setResponse(reply)

      speak(reply)
    }

    else if (message.includes("날씨")) {

      const reply = "현재 날씨 정보를 불러오는 중입니다."

      setResponse(reply)

      speak(reply)
    }

    else if (message.includes("몇 시")) {

      const now = new Date()

      const reply =
        `현재 시간은 ${now.getHours()}시 ${now.getMinutes()}분입니다.`

      setResponse(reply)

      speak(reply)
    }

    else {

      const reply = "명령을 이해하지 못했습니다."

      setResponse(reply)

      speak(reply)
    }
  }

  const startListening = () => {

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      alert("브라우저가 음성 인식을 지원하지 않습니다.")
      return
    }

    const recognition = new SpeechRecognition()

    recognition.lang = "ko-KR"
    recognition.start()

    setListening(true)

    recognition.onresult = (event) => {

      const transcript = event.results[0][0].transcript

      setText(transcript)

      handleAIResponse(transcript)
    }

    recognition.onend = () => {
      setListening(false)
    }
  }

  return (
    <div
      style={{
        background: "radial-gradient(circle, #00111f 0%, #000814 70%)",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: "Arial",
      }}
    >

      {/* 메인 HUD */}
      <div
        style={{
          position: "relative",
          width: "360px",
          height: "360px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >

        <div className="outerRing" />
        <div className="spinRing" />
        <div className="innerRing" />

        <div className="core">

          <h1 className="title">
            NEXUS
          </h1>

          <p className="subtitle">
            {listening ? "LISTENING..." : "AI ASSISTANT"}
          </p>

        </div>
      </div>

      {/* 음성 파동 */}
      <div className="waveContainer">
        <div className="wave" />
        <div className="wave" />
        <div className="wave" />
        <div className="wave" />
        <div className="wave" />
      </div>

      {/* 인식된 텍스트 */}
      <p
        style={{
          color: "#7eefff",
          marginTop: "20px",
          fontSize: "18px",
          letterSpacing: "1px",
        }}
      >
        {text}
      </p>

      {/* AI 응답 */}
      <p
        style={{
          color: "#00d9ff",
          marginTop: "10px",
          fontSize: "20px",
          textAlign: "center",
          maxWidth: "400px",
        }}
      >
        {response}
      </p>

      {/* 마이크 버튼 */}
      <button
        className="micButton"
        onClick={startListening}
      >
        🎤
      </button>

      <style>
        {`

          .outerRing{
            position:absolute;
            width:320px;
            height:320px;
            border-radius:50%;
            border:4px solid #00d9ff;
            box-shadow:0 0 40px #00d9ff;
          }

          .spinRing{
            position:absolute;
            width:280px;
            height:280px;
            border-radius:50%;
            border:2px dashed #00d9ff;
            animation:spin 12s linear infinite;
          }

          .innerRing{
            position:absolute;
            width:220px;
            height:220px;
            border-radius:50%;
            border:2px solid rgba(0,217,255,0.5);
          }

          .core{
            width:140px;
            height:140px;
            border-radius:50%;
            display:flex;
            flex-direction:column;
            justify-content:center;
            align-items:center;
            background:radial-gradient(circle,
              rgba(0,217,255,0.25) 0%,
              rgba(0,0,0,0) 70%);
            box-shadow:0 0 30px rgba(0,217,255,0.5);
          }

          .title{
            color:#00d9ff;
            font-size:42px;
            margin:0;
            letter-spacing:8px;
            text-shadow:0 0 20px #00d9ff;
          }

          .subtitle{
            color:#7eefff;
            font-size:12px;
            margin-top:8px;
            letter-spacing:3px;
          }

          .waveContainer{
            display:flex;
            align-items:flex-end;
            gap:8px;
            margin-top:30px;
            height:50px;
          }

          .wave{
            width:6px;
            height:20px;
            background:#00d9ff;
            border-radius:20px;
            animation:wave 1s infinite ease-in-out;
            box-shadow:0 0 10px #00d9ff;
          }

          .wave:nth-child(2){
            animation-delay:0.2s;
          }

          .wave:nth-child(3){
            animation-delay:0.4s;
          }

          .wave:nth-child(4){
            animation-delay:0.6s;
          }

          .wave:nth-child(5){
            animation-delay:0.8s;
          }

          .micButton{
            margin-top:30px;
            width:80px;
            height:80px;
            border-radius:50%;
            border:none;
            background:#00d9ff;
            color:black;
            font-size:32px;
            cursor:pointer;
            box-shadow:0 0 30px #00d9ff;
            transition:0.3s;
          }

          .micButton:hover{
            transform:scale(1.1);
          }

          @keyframes spin{
            from{
              transform:rotate(0deg);
            }
            to{
              transform:rotate(360deg);
            }
          }

          @keyframes wave{
            0%{
              height:20px;
            }
            50%{
              height:45px;
            }
            100%{
              height:20px;
            }
          }

        `}
      </style>

    </div>
  )
}