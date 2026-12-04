import './Home.css'
import Background from './MainBackground'
import Navbar from './NavBar'
function Home() {
  const ButoaneNavbar = ["Search","Login","Register"]
  return (
    <>
        <Navbar textButoane={ButoaneNavbar}></Navbar>
        <Background></Background>
    </>
  )
}

export default Home
