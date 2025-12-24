import React from "react";

const Mcq = () => {
  const QuestionBlock = ({ qid }) => (
    <div className="mcq-card p-4 p-md-5">
      <div className="mcq-question-row">
        <div className="mcq-qno">{qid}.</div>

        <div className="mcq-qtext">
          Eesha Works For ISRO Where She Is Involved In A Mission To Intercept A
          Comet That Is Likely To Collide With In <br />1 Month. She Is
          Developing A C Program To Calculate The Trajectory Of The Missile To
          Be Launched To <br />
          Intercept And Destroying The Approaching Comet. In Order To Achieve
          Highest Accuracy Of The Missile <br />
          Trajectory What Data Type Should She Use For The Variables In Her
          Equation??
        </div>
      </div>

      <div className="row mt-4">
        {[1, 2].map((col) => (
          <div className="col-md-6" key={col}>
            <div className="form-check mcq-option">
              <input
                type="radio"
                name={`q${qid}`}
                id={`q${qid}a${col}`}
                className="mcq-radio"
              />
              <label htmlFor={`q${qid}a${col}`} className="mcq-label">
                Double
              </label>
            </div>

            <div className="form-check mcq-option">
              <input
                type="radio"
                name={`q${qid}`}
                id={`q${qid}b${col}`}
                className="mcq-radio"
              />
              <label htmlFor={`q${qid}b${col}`} className="mcq-label">
                Double
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div className="container my-5">
        <h1 className="mcq-heading text-center mb-4">
          <span style={{ color: "#e41f3a" }}>MCQ</span>{" "}
          <span style={{ color: "#363f8f" }}>Questions</span>
        </h1>

        {[1, 2, 3, 4, 5].map((i) => (
          <QuestionBlock key={i} qid={i} />
        ))}

        <div className="d-flex justify-content-center mt-4">
          <button type="button" className="btn text-white mcq-btn py-3">
            <b>Submit</b>
          </button>
        </div>
      </div>

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap");

        .mcq-heading {
          font-family: "Poppins", sans-serif;
          font-weight: 700;
          font-size:60px;
        }

        .mcq-card {
          background-color: #f4f6fc;
          border-radius: 25px;
          font-family: "Poppins", sans-serif;
          margin-bottom: 40px;
        }

        .mcq-btn {
          background-color: #363f8f;
          color: #f2ececff;
          width: 15%;
          border-radius: 16px;
          transition: background-color 0.3s ease;
        }

        .mcq-btn:hover {
          background-color: #e41f3a;
          color: #000;
        }

        .mcq-option {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .mcq-label {
          font-size: 22px;
          font-weight: 500;
          opacity: 0.8;
        }

        .mcq-radio {
          appearance: none;
          -webkit-appearance: none;
          width: 28px;
          height: 28px;
          border: 3px solid #555;
          border-radius: 50%;
          background-color: #fff;
          cursor: pointer;
          position: relative;
        }

        .mcq-radio:checked::after {
          content: "";
          width: 18px;
          height: 18px;
          background-color: #363f8f;
          border-radius: 50%;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .mcq-question-row {
          display: flex;
          align-items: flex-start;
          gap: 1px;
        }

        .mcq-qno {
          font-size: 21px;
          font-weight: 400;
          width: 20px;
        }

        .mcq-qtext {
          font-size: 21px;
          font-weight: 400;
          line-height: 1.5;
          flex: 1;
        }
      `}</style>
    </>
  );
};

export default Mcq;
