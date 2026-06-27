import { useState } from "react";
import QRCode from "react-qr-code";
// import "./QrGenerator.css";

function QrGenerator() {
  const [text, setText] = useState("");

  return (
    <div className="qr-container">
      <div className="qr-card">
        <h2>QR Code Generator</h2>

        <input
          type="text"
          className="qr-input"
          placeholder="Enter text or URL"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="qr-box">
          <QRCode value={text || " "} size={200} />
        </div>
      </div>
    </div>
  );
}

export default QrGenerator;