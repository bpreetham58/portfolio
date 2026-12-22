
import React, { useState, useEffect, useRef } from "react";

const codeLines = [
  "// The developer mindset",
  "",
  "while (true) {",
  "    learn();",
  "    experiment();",
  "    fail();",
  "    improve();",
  "    build();",
  "}",
];

const outputLines = [
  "> Initializing developer.exe...",
  "> Curiosity       [ACTIVE]",
  "> Creativity      [ENABLED]",
  "> Learning        [CONTINUOUS]",
  "> Building        [IN PROGRESS]",
  "",
  "> Process running indefinitely.",
];

function highlight(line) {
  if (line.startsWith("//")) {
    return <span className="dt-comment">{line}</span>;
  }

  return line.split(/(while|true|\b\w+(?=\())/g).map((part, i) => (
    <span
      key={i}
      className={
        part === "while"
          ? "dt-keyword"
          : part === "true"
          ? "dt-boolean"
          : /^\w+$/.test(part)
          ? "dt-function"
          : ""
      }
    >
      {part}
    </span>
  ));
}

export default function DeveloperTerminal() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [typed, setTyped] = useState("");
  const [output, setOutput] = useState([]);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);

  const fullCode = codeLines.join("\n");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    setTyped("");
    let index = 0;

    const timer = setInterval(() => {
      index++;
      setTyped(fullCode.slice(0, index));

      if (index >= fullCode.length) {
        clearInterval(timer);
      }
    }, 32);

    return () => clearInterval(timer);
  }, [visible, fullCode]);

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const runCode = () => {
    clearInterval(timerRef.current);
    setOutput([]);
    setRunning(true);

    let index = 0;

    timerRef.current = setInterval(() => {
      const line = outputLines[index];
      setOutput((previous) => [...previous, line]);
      index++;

      if (index >= outputLines.length) {
        clearInterval(timerRef.current);
        setRunning(false);
      }
    }, 450);
  };

  return (
    <section
      id="contact"
      className="developer-terminal"
      ref={sectionRef}
    >
      <div className="dt-meta">
        <span>06 / FINAL CHAPTER</span>

        <span className="dt-status">
          <i /> SYSTEM ONLINE
        </span>
      </div>

      <div className="dt-content">
        <h2 className="dt-title">
          Life is an infinite loop<span>.</span>
        </h2>

        <div className={`dt-window ${running ? "running" : ""}`}>
          <div className="dt-toolbar">
            <div className="dt-dots">
              <i />
              <i />
              <i />
            </div>

            <span className="dt-filename">life.js</span>

            <span className="dt-language">JS</span>
          </div>

          <div className="dt-editor">
            {typed.split("\n").map((line, index, array) => (
              <div className="dt-line" key={index}>
                <span className="dt-line-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <code>
                  {highlight(line)}

                  {index === array.length - 1 &&
                    typed.length < fullCode.length && (
                      <span className="dt-cursor" />
                    )}
                </code>
              </div>
            ))}

            <div className="dt-actions">
              <button
                className="dt-run"
                onClick={runCode}
                disabled={running}
              >
                {running ? "Executing..." : "▶ Run code"}
              </button>
            </div>
          </div>

          <div className="dt-output">
            <div className="dt-output-header">
              <span>TERMINAL / OUTPUT</span>
              <span>{running ? "RUNNING" : "BASH"}</span>
            </div>

            <div className="dt-output-body" aria-live="polite">
              {output.length === 0 ? (
                <p className="dt-placeholder">
                  Ready to execute. <span className="dt-cursor" />
                </p>
              ) : (
                output.map((line, index) => (
                  <p
                    key={index}
                    className={
                      index === outputLines.length - 1
                        ? "dt-output-final"
                        : ""
                    }
                  >
                    {line || "\u00a0"}
                  </p>
                ))
              )}
            </div>
          </div>

          <div className="dt-statusbar">
            <span>● JavaScript</span>
            <span>UTF-8 · LF · life.js</span>
          </div>
        </div>

        <div className="dt-ending">
          <h3>Never stop building<span>.</span></h3>
          <p>The journey continues...</p>
        </div>
      </div>

      <footer className="dt-footer">
        <span>© 2026 Preetham B.</span>

        <button
          className="dt-back-top"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          Back to top ↑
        </button>
      </footer>
    </section>
  );
}
