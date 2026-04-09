import React, { useState } from "react";

function App() {
  const [zipFileName, setZipFileName] = useState("");
  const [courseUrl, setCourseUrl] = useState("");

  // Upload ZIP
  const handleUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.name.endsWith(".zip")) {
      alert("Please upload a ZIP file");
      return;
    }

    setZipFileName(file.name);
    alert("ZIP uploaded. Make sure it is extracted in the public folder.");
  };

  // Launch Course
  const handleLaunch = () => {
    setCourseUrl("/story.html"); // this works in your case
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Articulate Storyline Player</h2>

      {/* Upload ZIP */}
      <input
        type="file"
        accept=".zip"
        onChange={handleUpload}
      />

      {zipFileName && (
        <p>Uploaded File: {zipFileName}</p>
      )}

      <br />

      {/* Launch Button */}
      <button
        onClick={handleLaunch}
        style={{ padding: "10px 20px", cursor: "pointer" }}
      >
        Launch Course
      </button>

      {/* Player */}
      {courseUrl && (
        <div style={{ marginTop: "20px" }}>
          <iframe
            src={courseUrl}
            width="100%"
            height="650px"
            title="Storyline Course"
            style={{ border: "1px solid #ccc" }}
          />
        </div>
      )}
    </div>
  );
}

export default App;