import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css'
import VideoVocabHome from './components/VideoVocabHome'
import CourseIndexHome from "./components/CourseIndexHome";


function App() {
  return (
      <BrowserRouter>
          <Routes>
              <Route path="/" element={ <CourseIndexHome />} />
              <Route path="/lesson/:id" element={<VideoVocabHome />} />
          </Routes>
      </BrowserRouter>
  );
}

export default App;

