import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Textform from "./components/Textform";
import Alert from "./components/Alert";
import { type } from "@testing-library/user-event/dist/type";
import About from "./components/About";
import { BrowserRouter, Route, Routes } from "react-router-dom";
// import{
//   BrowserRouter as Router,
//   Switch,
//   Route,
//   Link
// }from "react-router-dom"
function App() {
  const [alert, setAlert] = useState(null);
  const showAlert = (msg, type) => {
    setAlert({
      msg: msg,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };
  const [mode, setMode] = useState("light");
  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "rgb(35 47 60)";
      showAlert("Dark Mode is activated", "success");
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Lightk Mode is activated", "success");
    }
  };

  return (
    // <>
    //   <Router>
    //   <Navbar title="Wordly" mode={mode} toggleMode={toggleMode}/>
    //   <Alert alert={alert}/>

    //   <Switch>
    //       <Route path="/about">
    //         <About/>
    //       </Route>
    //       <Route path="/">
    //        <Textform mode={mode} showAlert={showAlert}/>
    //       </Route>
    //     </Switch>
    //   </Router>
    // </>

    <>
      <BrowserRouter>
        <Navbar title="Wordly" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />

        <Routes>
          <Route exact path="/about" element={<About />}></Route>
          <Route
            exact
            path="/"
            element={<Textform showAlert={showAlert} mode={mode} />}
          ></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
