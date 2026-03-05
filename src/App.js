import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import About from "./Pages/About";
import History from "./Pages/History";
import Teams from "./Pages/Team";
import Register from "./Pages/Register";

function App() {
  return (
    <>
      <Navbar/>

      <Routes>
        <Route path="/" element={<About/>}/>
        <Route path="/history" element={<History/>}/>
        <Route path="/teams" element={<Teams/>}/>
        <Route path="/register" element={<Register/>}/>
      </Routes>

    </>
  );
}

export default App;