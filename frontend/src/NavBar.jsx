import './NavBar.css'
import ButonNavbar from './ButonNav'
import Logo from './Logo'
function Navbar({textButoane}) {
    let width="2.656vw"
    let height="2.916vw"
    if(window.innerWidth<window.innerHeight){
        width="5.33vh"
        height="5.857vh"
    }
    return (
    <>
        <div className='Nav'>
            <div className='PreNav'>
                <p>Vlog</p>
                <Logo AccentColor="#ffffff" CircleColor="#ffffff" width={width} height={height} class="logo"></Logo>
            </div>
            {textButoane.map((textButoane) => (<ButonNavbar text={textButoane} clasa="ButonNav"></ButonNavbar>))}
            <ButonNavbar text="☰" clasa="HamburgerNav"></ButonNavbar>
        </div>
    </>
    )
}

export default Navbar