import React, { useState } from "react";
import "../stylings/CodeArenaEditor.css";

export default function CodeArenaEditor() {
  const [activeTab, setActiveTab] = useState("sample");

  return (
    <div className="editor-page">
      {/* ========================= */}
      {/* Language Bar */}
      {/* ========================= */}
      <div className="language-bar">
        {/* Left */}
        <div className="language-pill">
          <span className="language-name">Python</span>
          <span className="refresh-icon">⟳</span>
        </div>

        {/* Right */}
        <div className="right-icons">
          <span className="icon">⚙️</span>
          <span className="icon">⛶</span>
        </div>
      </div>

      {/* ========================= */}
      {/* Editor + Console */}
      {/* ========================= */}
      <div className="editor-container">
        {/* Code Editor */}
        <div className="code-editor">
          <div className="line-numbers">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
          </div>

          <pre className="code-area">
            {`#include <bits/stdc++.h>

pair<int, int> firstAndLastPosition(vector<int>& arr, int n, int k)
{
    // Write your code here
}`}
          </pre>
        </div>

        {/* Console */}
        <div className="console">
          <h3>Console</h3>

          <div className="console-tabs">
            <button
              className={activeTab === "sample" ? "active" : ""}
              onClick={() => setActiveTab("sample")}
            >
              Sample
            </button>
            <button
              className={activeTab === "custom" ? "active" : ""}
              onClick={() => setActiveTab("custom")}
            >
              Custom
            </button>
          </div>

          <div className="console-body">
            Write Your Input Cases Here Like
            <br />
            1234
          </div>
        </div>
      </div>

      {/* ========================= */}
      {/* Run / Submit */}
      {/* ========================= */}
      <div className="action-panel">
        <div className="action-buttons">
          <button className="run-btn">Run</button>
          <button className="submit-btn">Submit</button>
        </div>
      </div>
    </div>
  );
}
