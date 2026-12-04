import Mascota from './assets/Group.png'
import TestoasaOutline from './assets/Testoasa_hanorac.png'
import SelfieStick from './assets/SelfieStick.png'
import Logo from './Logo'
import './MainBackground.css'
function Background({width,height})
{
    return(
    <>  
    <div class="Background">
        <div class="BackgroundStanga">
          <div class="ss"></div>
          <div class="sm"></div> 
          <div class="sj"></div>
        </div>
        <div class="mascote_alignment">
            <div class="mascota">    
                <img src={Mascota}></img>
            </div>
            <div class="testoasa_outline">    
                <img src={TestoasaOutline}></img>
            </div>
        </div>
        <div class="logo_centru">
          <Logo AccentColor="#2B4ED6" CircleColor="#000000" height="30%" width="50%" class="logo_centru"></Logo>
        </div>
        <p class="vlogs">VLOGS</p>
        <div class="selfie_stick">
            <img src={SelfieStick}></img>
        </div>
                <div class="BackgroundDreapta">
          <div class="ds"></div>
          <div class="dm"></div>
          <div class="dj"></div>
        </div>
    </div>
    </>
    )
}
export default Background