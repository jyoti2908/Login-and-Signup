import { useState } from "react";

function Form() {

    const [inputName, setInputName] = useState('');
    const [inputNumber, setInputNumber] = useState('');
    const [inputEmail, setInputEmail] = useState('');
    const [inputAddress, setInputAddress] = useState('');

    function handleButton() {
  if (inputName.length < 2) {
            alert("Username must be at least 8 characters long.");
        } else if (inputNumber.length < 9) {
            alert("Please enter valid number.");
        } else if (inputEmail === '') {
            alert("Please enter your email.");
        } else if (inputAddress === '') {
            alert("Please enter your address.");
        } else {
            alert("Thanks for Submission!");
        } 

        // if ( !inputName || !inputNumber || !inputEmail || !inputAddress )
        // {
        //     alert("Please fill out all the fields");
        //     return;
        // }else{
        //     alert("Thanks for Submission")
        // }

        setInputName('');
        setInputNumber('');
        setInputEmail('');
        setInputAddress('');
    }
    return (
        <div>
            <div>
                <input type="text" placeholder="Username"  title="Must be at least 2 characters" value={inputName} 
                onChange={(e) => setInputName(e.target.value)}/>
                <input type="tel" placeholder="Contact Number" title="Please enter a vaild number" value={inputNumber} 
                onChange={(e) => setInputNumber(e.target.value)} />
                <input type="text" placeholder="Email" title="Please enter valid Mail (Eg. mail@gmail.com)" value={inputEmail} 
                onChange={(e) => setInputEmail(e.target.value)} />
                <input type="text" placeholder="Address" title= "Please enter valid address (Do not use - / or any special key..)" value={inputAddress}
                onChange={(e) => setInputAddress(e.target.value)} />
            </div>
            <div>
                <button onClick={()=>handleButton()}>Submit the Form</button>
            </div>

        </div>
    )
}
export default Form;