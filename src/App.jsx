import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'

function App() {
    const [password, setPassword] = useState('')

    const upper =   /[A-Z]/.test(password);
    const lower = /[a-z]/.test(password);
    const number = /[0-9]/.test(password);
    const special = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const length = password.length >= 12;

    let strength = 0;
    if(upper) {
        strength += 20;
    }
    if(lower) {
        strength += 20;
    }
    if(number) {
        strength += 20;
    }
    if(special) {
        strength += 20;
    }
    if(length){
        strength += 20;
    }

    let barColor = "bg-danger";
    if(strength >= 80){
        barColor = "bg-success";
    }
    else if(strength >= 40){
        barColor = "bg-warning";
    }

    let upperText;
    if(upper) {
        upperText = <p className="text-succes">✅ Duża litera</p>;
    }else{
        upperText = <p className="text-secondary">❌ Duża litera</p>
    }

    let lowerText;
    if(lower) {
        lowerText = <p className="text-succes">✅ Mała litera</p>;
    }else{
        lowerText = <p className="text-secondary">❌ Mała litera</p>
    }

    let numberText;
    if(number) {
        numberText = <p className="text-succes">✅ Cyfra</p>;
    }else{
        numberText = <p className="text-secondary">❌ Cyfra</p>
    }

    let specialText;
    if(special) {
        specialText = <p className="text-succes">✅ Znak specjalny</p>;
    }else{
        specialText = <p className="text-secondary">❌ Znak specjalny</p>
    }

    let lengthText;
    if(length) {
        lengthText = <p className="text-succes">✅ Co najmniej 12 znaków</p>;
    }else{
        lengthText = <p className="text-secondary">❌ Co najmniej 12 znaków</p>
    }

  return (
    <div className="container mt-5">
        <h2>Przetestuj swoje hasło</h2>
        <input
        type="password"
        className="form-control"
        value={password}
        onChange={(e) => setPassword(e.target.value)}/>

        <div className="progress mb-3">
            <div className={`progress-bar ${barColor}`}
            role="progressbar"
            style={{width: strength + "%"}}>
                {strength}%
            </div>
        </div>
        {upperText}
        {lowerText}
        {numberText}
        {specialText}
        {lengthText}
    </div>
  )
}

export default App
