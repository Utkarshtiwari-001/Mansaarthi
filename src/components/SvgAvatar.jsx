import React, { useEffect, useState } from "react";
import "./avatar.css";

function SvgAvatar({ state }) {
  const [mouthOpen, setMouthOpen] = useState(false);

  useEffect(() => {
    if (state === "speaking") {
      const interval = setInterval(() => {
        setMouthOpen((prev) => !prev);
      }, 160);
      return () => clearInterval(interval);
    } else {
      setMouthOpen(false);
    }
  }, [state]);

  return (
    <svg
      width="260"
      height="260"
      viewBox="0 0 200 200"
      className={`svg-avatar ${state}`}
    >
      {/* HEAD */}
      <g className="head">
        <circle cx="100" cy="100" r="80" fill="#F2C9AC" />

        {/* EYES */}
        <ellipse className="eye" cx="70" cy="80" rx="7" ry="10" fill="#000" />
        <ellipse className="eye" cx="130" cy="80" rx="7" ry="10" fill="#000" />

        {/* NOSE */}
        <ellipse cx="100" cy="100" rx="5" ry="7" fill="#E0A98C" />

        {/* MOUTH */}
        {mouthOpen ? (
          <ellipse cx="100" cy="130" rx="18" ry="12" fill="#000" />
        ) : (
          <line
            x1="82"
            y1="130"
            x2="118"
            y2="130"
            stroke="#000"
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}
      </g>
    </svg>
  );
}

export default SvgAvatar;
