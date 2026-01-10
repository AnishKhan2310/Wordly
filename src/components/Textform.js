import React, { use, useState } from "react";
export default function Textform(props) {
  const [text, setText] = useState("");
  const handleUpClick = () => {
    setText(text.toUpperCase());
    props.showAlert("Converted to Upper Case","success")
  };
  const handleLoClick = () => {
    setText(text.toLowerCase());
    props.showAlert("Converted to Lower Case","success")
  };
  const handleOnChange = (event) => {
    setText(event.target.value);
  };
  const handleClear = () => {
    setText("");
    props.showAlert("Cleared","success")
  };
  const speak = () => {
    let msg = new SpeechSynthesisUtterance();
    msg.text = text;
    window.speechSynthesis.speak(msg);
  };
  const handleCopy = () => {
    var text = document.getElementById("exampleFormControlTextarea1");
    // console.log(text)
    text.select();
    navigator.clipboard.writeText(text.value);
    document.getSelection().removeAllRanges()
    props.showAlert("Copied to clipboard","success")
    // console.log(text.select())
  };

  const handleExtraSpaces = () => {
    // console.log("clicked");
    let newtext = text.replace(/[ ]{2,}/g, " ");
    setText(newtext.trim());
  };

  //   let myStyle={
  //     backgroundColor:'red'
  //   }
  return (
    <>
      <div className="container" style={{color: props.mode==='dark'?'white':'black'}}>
        <div className="mb-3 m-4">
          <textarea
            className="form-control"
            value={text}
            style={{backgroundColor: props.mode==='dark'?'rgb(39 42 45)':'white',
        color:props.mode==='dark'?'white':'black'}}
            // placeholder="Enter text here"
            onChange={handleOnChange}
            input=""
            placeholder="Enter your text"
            id="exampleFormControlTextarea1"
            rows="10"
          ></textarea>
        </div>

        <button
            disabled={text.length===0}
          type="button"
          className="btn btn-primary marleft my-1 marright"
          onClick={handleUpClick}
        >
          Change to UpperCase
        </button>
        <button
        disabled={text.length===0}
          type="button"
          className="btn btn-success my-1 marright "
          onClick={handleLoClick}
        >
          Change to LowerCase
        </button>
        <button
        disabled={text.length===0}
          type="submit"
          onClick={speak}
          className="btn btn-warning my-1 marright"
        >
          Speak
        </button>
        <button
        disabled={text.length===0}
          type="button"
          className="btn btn-info my-1 marright "
          onClick={handleExtraSpaces}
        >
          Clear Extra spaces
        </button>
        <button
        disabled={text.length===0}
          type="button"
          className="btn btn-secondary my-1 marright "
          onClick={handleCopy}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-copy"
            viewBox="0 0 16 16"
          >
            <path
              fillRule="evenodd"
              d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z"
            />
          </svg>
        </button>
        <button
        disabled={text.length===0}
          type="button"
          className="btn btn-danger my-1 marright "
          onClick={handleClear}
        >
          Clear
        </button>
      </div>
      <div className="container2 my-3"style={{color: props.mode==='dark'?'white':'black'}}>
        <h4>Text Summary </h4>
        <p>
          {
            text
              .replace(/\n/g, " ")
              .split(" ")
              .filter((value) => value != "").length
          }{" "}
          words and {text.trim().length} characters
        </p>
      </div>
    </>
  );
}
