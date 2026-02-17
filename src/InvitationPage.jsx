import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function parseDetails(details) {
  return details.map((d) => {
    const colonIdx = d.indexOf(":");
    if (colonIdx === -1) return { key: "", val: d };
    return {
      key: d.slice(0, colonIdx).trim(),
      val: d.slice(colonIdx + 1).trim(),
    };
  });
}

export default function App() {
  const [recipientName, setRecipientName] = useState("");
  const [visible, setVisible] = useState(false);
  const { name } = useParams();
  useEffect(() => {
    const capitalized = name && name.charAt(0).toUpperCase() + name.slice(1);
    console.log("URL param name:", capitalized);
    if (capitalized) setRecipientName(capitalized);
    setTimeout(() => setVisible(true), 80);
  }, []);

  function generateInvitation(name) {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.toLocaleString("default", { month: "long" });
    return {
      greeting: name.trim() ? `Dear ${name},` : `Dear Guest,`,
      body: "You are warmly invited to my Sign-Out Ceremony — a moment of gratitude, celebration, and new beginnings. 🎓✨",
      details: [
        `Date: 19th ${month} ${year}`,
        "Time: 12:00 PM",
        "Venue: Faculty of Computer Science",
      ],
      message:
        "Your presence will mean so much to me as I celebrate this important milestone in my journey.",
      closing: "Looking forward to celebrating with you!",
      signature: "Muhammed Awwal [Ghost]",
    };
  }
  if (!name)
    return (
      <div className="app-wrapper">
        <div className="bg-glow glow-1" />

        <div className="bg-glow glow-2" />
        <div
          className="w-72"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s" }}
        >
          <div className="absolute z-50 flex items-center justify-center">
            <p className="text-white">no message for you</p>
          </div>
        </div>
      </div>
    );

  const inv = generateInvitation(recipientName);
  const parsed = parseDetails(inv.details);

  const handleCopy = () => {
    const text = [
      inv.greeting,
      "",
      inv.body,
      "",
      ...inv.details,
      "",
      inv.message,
      "",
      inv.closing,
      "",
      inv.signature,
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleShare = async () => {
    const text = [
      inv.greeting,
      "",
      inv.body,
      "",
      ...inv.details,
      "",
      inv.message,
      "",
      inv.closing,
      "",
      inv.signature,
    ].join("\n");
    if (navigator.share) {
      try {
        await navigator.share({ title: "Sign-Out Ceremony Invitation", text });
      } catch {}
    } else {
      handleCopy();
    }
  };

  return (
    <>
      <div className="app-wrapper">
        <div className="bg-glow glow-1" />
        <div className="bg-glow glow-2" />

        <div
          className="card-container"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s" }}
        >
          {/* Recipient editor */}
          <div className="editor-panel">
            <span className="editor-label">Addressed to</span>
            <input
              className="editor-input"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder=" recipient name…"
              readOnly
            />
          </div>

          {/* Main card */}
          <div className="invitation-card">
            <div className="card-texture" />
            <div className="corner corner-tl" />
            <div className="corner corner-tr" />
            <div className="corner corner-bl" />
            <div className="corner corner-br" />

            {/* Header */}
            <div className="card-header">
              <div className="monogram items-center justify-center">
                <span className="monogram-text">MA</span>
              </div>
              <p className="eyebrow">Cordially Presents</p>
              <h1 className="main-title">
                Sign-Out <em>Ceremony</em>
              </h1>
              <p className="sub-title">
                A celebration of milestones &amp; new horizons
              </p>
            </div>

            <div className="divider">
              <div className="divider-line" />
              <div className="divider-diamond" />
              <div className="divider-line" />
            </div>

            {/* Body */}
            <p className="greeting">{inv.greeting}</p>
            <p className="body-text">{inv.body}</p>

            {/* Details */}
            <div className="details-block">
              {parsed.map((d, i) => (
                <div className="detail-item" key={i}>
                  <span className="detail-key">{d.key}</span>
                  <span className="detail-val">{d.val}</span>
                </div>
              ))}
            </div>

            <p className="closing-text">{inv.message}</p>
            <p className="outro">{inv.closing}</p>

            <div className="divider">
              <div className="divider-line" />
              <div className="divider-diamond" />
              <div className="divider-line" />
            </div>

            {/* Signature */}
            <div className="signature-block">
              <p className="signature-label">With warm regards</p>
              {inv.signature.split("\n").map((line, i) => (
                <p className="signature-name" key={i}>
                  {line}
                </p>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="action-area">
            <button className="btn btn-ghost" onClick={handleShare}>
              Share
            </button>
            {/* <button
              className={`btn btn-primary ${copied ? "copied" : ""}`}
              onClick={handleCopy}
            >
              {copied ? "✓ Copied" : "Copy Invitation"}
            </button> */}
          </div>
        </div>
      </div>
    </>
  );
}
