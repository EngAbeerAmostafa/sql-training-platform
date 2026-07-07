import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Student from "./pages/Student";
import Teacher from "./pages/Teacher";
import Challenge from "./pages/Challenge";
import Lessons from "./pages/Lessons";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student" element={<Student />} />
        <Route path="/teacher" element={<Teacher />} />
        <Route path="/challenge" element={<Challenge />} />
        <Route path="/lessons" element={<Lessons />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;