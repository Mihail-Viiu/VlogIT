import './NavBar.css'
import ButonNavbar from './ButonNav'
import Logo from './Logo'
function Navbar({textButoane}) {
    return (
    <>
        <div className='Nav'>
            <div className='PreNav'>
                <p>Vlog</p>
                <Logo AccentColor="#ffffff" CircleColor="#ffffff" width="51px"height="56px"></Logo>
            </div>
            {textButoane.map((textButoane) => (<ButonNavbar text={textButoane} clasa="ButonNav"></ButonNavbar>))}
        </div>
    </>
    )
}

export default Navbar