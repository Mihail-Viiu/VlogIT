import './InputNazdravan.css'
function InputNazdravan({type,placeholder,img_src,latime,change}){
    return(
        <>
            <div class="input_and_icon">
                <img src={img_src} class="imagine" width={latime}></img>
                <input type={type} placeholder={placeholder} class="inputNazdravan" onChange={change}></input>
            </div>
        </>
    )
}
export default InputNazdravan;