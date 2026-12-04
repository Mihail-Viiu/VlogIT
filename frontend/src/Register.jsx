import './Register.css'
import Navbar from './NavBar'
import Background from './MainBackground'
import InputNazdravan from './InputNazdravan';
import mailIcon from './assets/mail.png'
import passwordIcon from './assets/pass.png'
import phoneIcon from './assets/phone.png'
import nameIcon from './assets/nume.png'
import { useState } from 'react';
import axios from 'axios';
import { Alert, Snackbar } from '@mui/material';
function Register(){
    const butoane=["Search","Login","Register"];
    const [name, setName] = useState();
    const [phone, setPhone] = useState();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [confirmPassword,setConfirmPassword] = useState();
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
    const handleRegister = () => {
        if (password !== confirmPassword) {
            showToast("Parolele nu coincid!","error");
            return;
        }
        if (!name || !phone || !email || !password) {
            showToast("Completează toate câmpurile!","error");
            return;
        }
        axios.post('http://localhost:3001/register',{name,phone,email,password}).then(result => showToast("Contul a fost creat cu succes!","success")).catch(err =>{ const msg= (err.response?.data?.message) || "A apărut o eroare la înregistrare!"; showToast(msg,"error");});
    };
    return (
        <>
            <Navbar textButoane={butoane}></Navbar>
            <Background></Background>
            <div class="register_background">
                <p class="register_title">Pregatit sa devii influencer IT?</p>
                <div class="input_baban">
                    <InputNazdravan type="text" placeholder="Full Name" latime="5%" img_src={nameIcon} change={(e) => setName(e.target.value)}></InputNazdravan>
                    <InputNazdravan type="tel" placeholder="Telephone" latime="5%" img_src={phoneIcon} change={(e) => setPhone(e.target.value)}></InputNazdravan>
                    <InputNazdravan type="email" placeholder="E-mail" latime="8%" img_src={mailIcon} change={(e) => setEmail(e.target.value)}></InputNazdravan>
                    <InputNazdravan type="password" placeholder="Password" latime="7%" img_src={passwordIcon} change={(e) => setPassword(e.target.value)}></InputNazdravan>
                    <InputNazdravan type="password" placeholder="Confirm Password" latime="7%" img_src={passwordIcon} change={(e) => setConfirmPassword(e.target.value)}></InputNazdravan>
                </div>
                <button onClick={handleRegister}>Sign Up</button>
            </div>
            <Snackbar open={openToast} autoHideDuration={4000} onClose={handleCloseToast} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
                <Alert onClose={handleCloseToast} severity={toastSeverity} sx={{ width: '100%' }} > {toastMessage} </Alert>
            </Snackbar>

        </>
    )
}
export default Register