import './App.css'
import Nav from './component/Nav'
import About from './component/About'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './component/Home';
import News from './component/News';
import Details from './component/Details';

function App() {
  return (
    <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/news" element={<News/>} />
        <Route path="/details/:id" element={<Details/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
