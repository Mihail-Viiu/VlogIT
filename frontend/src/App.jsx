import './App.css'
import Navbar from './NavBar'
function App() {
  const ButoaneNavbar = ["Search","Login","Register"]
  return (
    <>
      <Navbar textButoane={ButoaneNavbar} class='nav'></Navbar>
    </>
  )
}

export default App
