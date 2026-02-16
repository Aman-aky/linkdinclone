import "./App.css";
import NavBar from "./components/NavBar";
import Main from "./page/Main";

function App() {
  return (
    <>
      <div className="main">
        <NavBar></NavBar>
        <Main></Main>
      </div>
    </>
  );
}

export default App;