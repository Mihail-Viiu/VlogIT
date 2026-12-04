import './Login.css'
import Navbar from './NavBar'
import Background from './MainBackground'
import InputNazdravan from './InputNazdravan';
import mailIcon from './assets/mail.png'
import passwordIcon from './assets/pass.png'
import { useState } from 'react';
import axios from 'axios';
import { Alert, Snackbar } from '@mui/material';
function Login(){
    const butoane=["Search","Login","Register"];
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [openToast, setOpenToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastSeverity, setToastSeverity] = useState('error');
    const showToast = (message, severity = 'error') => {
        setToastMessage(message);
        setToastSeverity(severity);
        setOpenToast(true);
    };
    const handleCloseToast = (event, reason) => {
        if (reason === 'clickaway') return;
        setOpenToast(false);
    };
    const handleLogin = () => {
        if(!email || !password){
            showToast("Completează toate câmpurile!","error");
            return;
        }
        axios.post('http://localhost:3001/login',{email,password}).then(result => showToast("V-ați logat cu succes!","success")).catch(err =>{ const msg= (err.response?.data?.message) || "A apărut o eroare la logare!"; showToast(msg,"error");});
    }
    return (
        <>
            <Navbar textButoane={butoane}></Navbar>
            <Background></Background>
            <div class="login_background">
                <p class="login_title">Bine ai revenit <br /> influencer IT!</p>
                <InputNazdravan type="email" placeholder="E-mail" img_src={mailIcon} latime="10%" change={(e) => setEmail(e.target.value)}></InputNazdravan>
                <InputNazdravan type="password" placeholder="Password" img_src={passwordIcon} latime="8%" change={(e) => setPassword(e.target.value)}></InputNazdravan>
                <button onClick={handleLogin}>Log in</button>
                <p><a href="/forgotPassword" class="forgot">Forgot Password</a></p>
                <p class="no-acc">No account? Press here to <a href="/register" class="sign-up">sign up</a>.</p>
            </div>
            <Snackbar open={openToast} autoHideDuration={4000} onClose={handleCloseToast} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
                <Alert onClose={handleCloseToast} severity={toastSeverity} sx={{ width: '100%' }} > {toastMessage} </Alert>
            </Snackbar>
        </>
    )
}
export default Login