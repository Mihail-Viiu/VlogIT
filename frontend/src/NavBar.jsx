import './NavBar.css'
import ButonNavbar from './ButonNav'
import Logo from './Logo'
function Navbar({textButoane}) {

    return (
    <>
        <div className='Nav'>
            <div className='PreNav'>
                <p>Vlog</p>
                <div class="logo">
                    <Logo AccentColor="#ffffff" CircleColor="#ffffff" width="100%" height="100%"></Logo>
                </div>
            </div>
            {textButoane.map((textButoane) => (<ButonNavbar text={textButoane} clasa="ButonNav"></ButonNavbar>))}
            <ButonNavbar text="☰" clasa="HamburgerNav"></ButonNavbar>
        </div>
    </>
    )
}

export default Navbar