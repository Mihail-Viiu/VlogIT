import './ForgotPassword.css'
import Background from './MainBackground';
import Navbar from './NavBar';
import InputNazdravan from './InputNazdravan';
import mailIcon from './assets/mail.png'
function ForgotPassword(){
/*    const [email, setEmail] = useState();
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
        if(!email){
            showToast("Completează toate câmpurile!","error");
            return;
        }
        axios.post('http://localhost:3001/forgotPassword',{email}).then(result => showToast("Ați primit un email cu link-ul de reset!","success")).catch(err =>{ const msg= (err.response?.data?.message) || "A apărut o eroare la resetare!"; showToast(msg,"error");});
    };*/
    const butoane=["Most liked","Login", "Register"]
    return(
    <>
        <Navbar textButoane={butoane}></Navbar>
        <Background></Background>
        <div class="backgroundForgotPass">
            <p class="forgotTitle">Forgot password</p>
            <div class="inputForgot">
                <InputNazdravan type="email" placeholder="E-mail" img_src={mailIcon} latime="8%"></InputNazdravan>
            </div>
            <button>Send</button>
        </div>
    </>
    );
}
export default ForgotPassword;