import './index.css'
import { Route, Routes } from 'react-router-dom'
import NavBar from './Components/navBar'
import Home from './Pages/Home'
import About from './Pages/About'
import Projects from './Pages/Projects'
import Kyu from './Pages/Projects/Kyu'

function App() {
  // lo que se ve en pantalla
  return (
    <>
      <div className="container">
        <NavBar />
        <div className="pageContainer">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />}>
              <Route path="Kyu" element={<Kyu />} />
            </Route>
          </Routes>
        </div>
      </div>
    </>
  )
}

export default App