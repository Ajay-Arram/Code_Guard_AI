import React from "react";
import "../styles/CodeUpload.css";

function CodeUpload() {
  return (
    <div className="code-upload">
      <h3>Upload Your Code</h3>

      <input
        type="file"
        accept=".py,.js,.java,.cpp,.c"
      />

      <p>Upload your source code file for analysis.</p>
    </div>
  );
}

export default CodeUpload;