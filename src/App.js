import React, { useState } from "react";

function App() {
  const [courseUrl, setCourseUrl] = useState("");

  // Replace this with your actual Netlify SCORM URL
  const url = "https://bitlabs-app.s3.ap-south-1.amazonaws.com/Staging/ScromPackages/How+to+Set+Goals_web+1/story.html";

  return (
    <div style={styles.container}>

      {/* Blue Square Box */}
      <div style={styles.box} onClick={() => setCourseUrl(url)}>
        Goal
      </div>

      {/* Iframe */}
      {courseUrl && (
        <div style={styles.iframeContainer}>
          <iframe
            src={courseUrl}
            width="100%"
            height="600px"
            title="SCORM Player"
            style={styles.iframe}
          />
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
  box: {
    width: "150px",
    height: "150px",
    backgroundColor: "blue",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "20px",
    cursor: "pointer",
    borderRadius: "10px",
    margin: "0 auto",
  },
  iframeContainer: {
    marginTop: "30px",
  },
  iframe: {
    border: "1px solid #ccc",
    borderRadius: "10px",
  },
};

export default App;