import './ButonNav.css'
import { useNavigate, useLocation } from 'react-router-dom';

function ButonNav({ text, clasa }) {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const path = '/' + text.toLowerCase();
    const active = pathname === path;

    return (
        <button className={`${clasa} ${active ? 'activ' : ''}`} onClick={() => text === '☰' ? onClick?.() : navigate(path)} aria-current={active ? 'page' : undefined}> {text} </button>
    );
}

export default ButonNav