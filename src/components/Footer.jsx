import React from "react";
import { Icon } from "./Icons.jsx";
import { profile } from "../data.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}.
        </p>
        {/* <button
          className="icon-btn"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <Icon.arrowUp />
        </button> */}
      </div>
    </footer>
  );
}
