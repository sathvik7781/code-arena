import React from "react";
import "../stylings/CodingQuestions.css";
import { useNavigate } from "react-router-dom";
export default function Coding() {
  const navigate = useNavigate();
  const rows = Array.from({ length: 10 });

  return (
    <div className="container my-5">
      {/* Title */}
      <h1 className="text-center mb-4 title">
        <span className="red">Coding</span>{" "}
        <span className="blue">Questions</span>
      </h1>

      {/* Search & Filter */}
      <div className="row mb-4">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search ..."
          />
        </div>
        <div className="col-md-4">
          <select className="form-control search-input">
            <option value="">Language ...</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table custom-table">
          <thead>
            <tr>
              <th className="text-center">Question Summary</th>
              <th className="text-center">
                Test Case <br /> Count
              </th>
              <th className="text-center">Language</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((_, index) => (
              <tr key={index}>
                <td>
                  The Library’s Fine Calculator Story: Alice manages the <br />{" "}
                  local library and wants a way to calculate...
                </td>

                <td className="text-center">3</td>

                <td className="text-center">Python</td>

                <td className="text-center">
                  {/* <button className="solve-btn">
                    ⚡ Solve
                  </button> */}

                  <button
                    className="solve-btn"
                    onClick={() => navigate("/solve")}
                  >
                    <div className="icon">💡</div>
                    <div className="text">Solve</div>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
