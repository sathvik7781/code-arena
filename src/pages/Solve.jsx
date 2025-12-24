import React from "react";
import "../stylings/Solve.css";
import CodeArenaEditor from "./CodeArenaEditor";

export default function Solve() {
  return (
    <div className="cq-page">
      <h1 className="cq-title">
        <span className="cq-red">Coding</span>{" "}
        <span className="cq-blue">Question</span>
      </h1>

      {/* SCROLLABLE QUESTION CARD */}
      <div className="cq-card">
        <h3 className="cq-question-title">
          1. First And Last Position Of An Element In Sorted Array
        </h3>

        <p className="cq-heading">Problem Statement</p>
        <p className="cq-text">
          You Have Been Given A Sorted Array/List ARR Consisting Of ‘N’
          Elements. You Are Also Given An Integer ‘K’.
          <br />
          <br />
          Now, Your Task Is To Find The First And Last Occurrence Of ‘K’ In ARR.
        </p>

        <p className="cq-heading">Note :</p>
        <ol className="cq-text">
          <li>
            If ‘K’ Is Not Present In The Array, Then The First And The Last
            Occurrence Will Be -1.
          </li>
          <li>ARR May Contain Duplicate Elements.</li>
        </ol>

        <p className="cq-text">
          For Example, If ARR = [0, 1, 1, 5] And K = 1, Then The First And Last
          Occurrence Of 1 Will Be 1 And 2.
        </p>

        <p className="cq-heading">Detailed Explanation</p>

        <p className="cq-heading">Input Format</p>
        <p className="cq-text">
          First line contains T test cases followed by N, K and array values.
        </p>

        <p className="cq-heading">Output Format</p>
        <p className="cq-text">Return first and last occurrence of K.</p>

        <p className="cq-heading">Constraints</p>
        <p className="cq-text">1 ≤ T ≤ 100</p>
        <p className="cq-text">1 ≤ N ≤ 5000</p>
        <p className="cq-text">0 ≤ K ≤ 10⁵</p>

        <p className="cq-heading">Sample Input</p>
        <p className="cq-text">6 3</p>
        <p className="cq-text">0 5 5 6 6 6</p>

        <p className="cq-heading">Sample Output</p>
        <p className="cq-text">-1 -1</p>
      </div>

      <CodeArenaEditor />
    </div>
  );
}
