import React, { useState } from "react";

function TextForm(props) {
  const [text, setText] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [searchWord, setSearchWord] = useState("");
  const [replaceWord, setReplaceWord] = useState("");

  // Convert to Uppercase
  const handleUpClick = () => {
    setText(text.toUpperCase());
  };

  // Convert to Lowercase
  const handleLoClick = () => {
    setText(text.toLowerCase());
  };

  // Clear Text
  const handleClearClick = () => {
    setText("");
  };

  // Remove Extra Spaces
  const handleRemoveSpace = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
  };

  // Text Change
  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  // Toggle Mode
  const toggleMode = () => {
    setDarkMode(!darkMode);
  };

  // Word count fix
  let words = text.trim().split(/\s+/).filter((e) => e.length !== 0).length;

  // Search Input Change
  const handleSearchChange = (event) => {
    setSearchWord(event.target.value);
  };

  // Replace Input Change
  const handleReplaceChange = (event) => {
    setReplaceWord(event.target.value);
  };

  // Find & Replace Feature
  const handleReplaceClick = () => {
    if (searchWord.trim() === "") {
      alert("Please enter a word to replace.");
      return;
    }
    let newText = text.replace(new RegExp(searchWord, "gi"), replaceWord);
    setText(newText);
  };

  // Count Occurrences
  let countOccurrences = 0;
  if (searchWord.trim() !== "") {
    let regExp = new RegExp(searchWord, "gi");
    let matches = text.match(regExp);
    countOccurrences = matches ? matches.length : 0;
  }

  // Highlight Text
  const highlightText = () => {
    if (!searchWord) return text;

    const regex = new RegExp(`(${searchWord})`, "gi");
    return text.replace(regex, `<mark style="background:yellow;">$1</mark>`);
  };

  // Download text as file
  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "TextFile.txt";
    element.click();
  };

  return (
    <>
      <div
        className="container"
        style={{
          backgroundColor: darkMode ? "#042743" : "white",
          color: darkMode ? "white" : "black",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h1>{props.heading}</h1>

        <button className="btn btn-secondary my-2" onClick={toggleMode}>
          {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        </button>

        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            id="myBox"
            rows="8"
            style={{
              backgroundColor: darkMode ? "#0d1b2a" : "white",
              color: darkMode ? "white" : "black",
            }}
          ></textarea>
        </div>

        {/* Buttons */}
        <button disabled={text.length === 0} className="btn btn-primary mx-1" onClick={handleUpClick}>
          Uppercase
        </button>

        <button disabled={text.length === 0} className="btn btn-primary mx-1" onClick={handleLoClick}>
          Lowercase
        </button>

        <button disabled={text.length === 0} className="btn btn-danger mx-1" onClick={handleClearClick}>
          Clear
        </button>

        <button disabled={text.length === 0} className="btn btn-warning mx-1" onClick={handleRemoveSpace}>
          Remove Spaces
        </button>

        <button disabled={text.length === 0} className="btn btn-info mx-1" onClick={handleDownload}>
          Download Text
        </button>

        {/* Search Feature */}
        <div className="my-3">
          <h3>Search & Replace Word</h3>

          <input
            type="text"
            className="form-control my-2"
            placeholder="Enter word to search"
            value={searchWord}
            onChange={handleSearchChange}
          />

          <input
            type="text"
            className="form-control my-2"
            placeholder="Enter word to replace with"
            value={replaceWord}
            onChange={handleReplaceChange}
          />

          <button className="btn btn-outline-primary" onClick={handleReplaceClick}>
            Replace All
          </button>

          {searchWord && (
            <p className="mt-2">
              <strong>{countOccurrences}</strong> matches found
            </p>
          )}
        </div>
      </div>

      {/* Summary Section */}
      <div
        className="container my-3"
        style={{
          backgroundColor: darkMode ? "#081c34" : "white",
          color: darkMode ? "white" : "black",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>Your Text Summary</h2>
        <p>{words} words and {text.length} characters</p>
        <p>{0.008 * words} minutes read</p>

        <h2>Preview</h2>

        <p
          dangerouslySetInnerHTML={{
            __html: searchWord ? highlightText() : text || "Nothing to preview!",
          }}
        ></p>
      </div>
    </>
  );
}

export default TextForm;
