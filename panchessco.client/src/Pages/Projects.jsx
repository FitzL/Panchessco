import Kyu from './Projects/Kyu'
import './Projects.css'
import { Link, Outlet } from 'react-router-dom'

function Projects() {
  return (
    <>
      <h1>Projectos</h1>
      <Link to="Kyu">Kyu</Link>
      <div className="projectContainer">
        <Outlet />
      </div>
    </>
  );
}

export default Projects;