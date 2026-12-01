import './App.css'
import Background from './MainBackground'
import Navbar from './NavBar'
function App() {
  const ButoaneNavbar = ["Search","Login","Register"]
  return (
    <>
      <meta name="viewport" content="user-scalable=no, width=device-width, initial-scale=1.0" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <Navbar textButoane={ButoaneNavbar} class='nav'></Navbar>
      <div class="Background">
        <div class="BackgroundStanga">
          <div class="ss"></div>
          <div class="sm"></div> 
          <div class="sj"></div>
        </div>
        <Background></Background>
        <div class="BackgroundDreapta">
          <div class="ds"></div>
          <div class="dm"></div>
          <div class="dj"></div>
        </div>
    </div>
    </>
  )
}

export default App
