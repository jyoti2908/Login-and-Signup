import { useState } from "react"
function Login() {
    const [showForm, setShowForm] = useState(false);// Form is initially hidden 
    const [showSignForm, setShowSignForm] = useState(false); //Signup form is hidden
    const [userName, setUserName] = useState("");
    const [userPassword, setUserPassword] = useState("");
    const [userFirstName, setUserFirstName] = useState("");
    const [userLastName, setUserLastName] = useState("");
    const [userNumber, setUserNumber] = useState("");
    const [userAddress, setUserAddress] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const [userPass, setUserPass] = useState("");
    const [showMessage, setShowMessage] = useState(false);
    const [registeredUser, setRegisteredUser] = useState("");
    const [registerUser, setRegisterUser] = useState("");

    //_________________________________________________________
    function handleLoginClick() {
        setShowForm(true); // Opens the form when clicked on Login button
    }
    // ________________________________________________________
    function handleFormSubmit() {
        if (!userName) {
            alert("Username not registered. Please Sign Up first");
            // setShowMessage(true);
        } else if (userPassword.length < 4) {
            alert("Password should be minimum of 8 characters")
        } else {
            // alert(`Login successful`);
            setShowMessage(true);
            const user = {
                Username: userName,
                Password: userPassword
            }
            setRegisterUser(user);
            setRegisteredUser(false)
            setTimeout(() => {
                setRegisterUser(false);
                setShowForm(false);
                setShowMessage(false);
                setUserName('')
                setUserPassword('')
            }, 2000)
        }
    }
    // _________________________________________________________
    function handleSignClick() {
        setShowForm(false);
        setShowSignForm(true); // Opens the Sign up form when clicked.
    }
    // _________________________________________________________
    function handleSignUp() {
        if (!userFirstName) {
            alert("Firstname should be in Capital letters");
        } else if (userLastName !== userLastName.toUpperCase()) {
            alert('Lastname should be in Capital letters')
        } else if (userNumber.length !== 10) {
            alert('Contact number should be of 10 digits')
        } else if (!userAddress) {
            alert('Address field is required')
        } else if (!userEmail.endsWith("@gmail.com")) {
            alert('Only gmail addresses are accepted (@gmail.com)')
        } else if (userPass.length < 4) {
            alert("Create strong Password minimum of 8 characters")
        } else {
            // alert(`Thanks for Signing up`);
            setShowMessage(true);
            const userDetails = {
                Firstname: userFirstName,
                Lastname: userLastName,
                Contact: userNumber,
                Address: userAddress,
                Email: userEmail,
                Password: userPassword
            }
            setRegisteredUser(userDetails);
            setRegisterUser(false)
            setTimeout(() => {
                setRegisteredUser(false);
                setShowSignForm(false);
                setShowMessage(false);
                setUserFirstName('')
                setUserLastName('')
                setUserNumber('')
                setUserAddress('')
                setUserEmail('')
                setUserPass('')
            }, 2000)
        }
    }
    // _________________________________________________________
    return (
        <div>

            <div>
                {!showSignForm && <button className="login" onClick={() => handleLoginClick()}>LOGIN</button>}
                <button className="signUp" onClick={() => handleSignClick()}>SIGN UP</button>
                <div className="firstContainer">
                    {showForm && (
                        <div className="loginForm">
                            <form>
                                <label className="label"> Username: </label>
                                <input className="userName" type='text' placeholder='Username' value={userName}
                                    title='Username can be your Email or Phone Number'
                                    onChange={(e) => (setUserName(e.target.value))} />

                                <label className="label"> Password: </label>
                                <input className="userPass" type='password' placeholder='Password' value={userPassword} onChange={(e) => (setUserPassword(e.target.value))} />
                            </form>
                            <br></br>
                            {showMessage && <div className="loginSuccess"> <b>Login successful!</b></div>}
                            <button className="firstSubmit" onClick={() => handleFormSubmit()}>Submit</button>
                        </div>
                    )}
                </div>
                <div>
                    {registerUser && (<div className="user">
                        <h3>User's Details</h3>
                        <p className="details"><strong>Username:</strong>{registerUser.Username}</p>
                        <p className="details"><strong>Password:</strong>{registerUser.Password}</p>
                    </div>
                    )}

                </div>
            </div>


            <div className="SecondContainer">
                <div>
                    {showSignForm && (
                        <div className="signForm">
                            <form>
                                <div>
                                    <label className="labelTwo"> Firstname: </label>
                                    <input className="passTwo" type='text' placeholder='FirstName' value={userFirstName} title='Firstname should be in Capital only' onChange={(e) => setUserFirstName(e.target.value)} />
                                </div>
                                <div>
                                    <label className="labelThree"> Lastname: </label>
                                    <input className="passThree" type='text' placeholder='LastName' value={userLastName} title='Lastname should be in capital only' onChange={(e) => setUserLastName(e.target.value)} />
                                </div>
                                <div>
                                    <label className="labelFour"> Contact No.: </label>
                                    <input className="passFour" type='number' placeholder='Contact No' value={userNumber} onChange={(e) => setUserNumber(e.target.value)} />
                                </div>
                                <div>
                                    <label className="labelFive"> Address: </label>
                                    <input className="passFive" type='text' placeholder='Address' value={userAddress} onChange={(e) => setUserAddress(e.target.value)} />
                                </div>
                                <div>
                                    <label className="labelSix"> Email: </label>
                                    <input className="passSix" type='text' placeholder='Email' value={userEmail} onChange={(e) => setUserEmail(e.target.value)} />
                                </div>
                                <div>
                                    <label className="labelSeven"> Password: </label>
                                    <input className="passSeven" type='password' placeholder='Password' value={userPass} onChange={(e) => setUserPass(e.target.value)} />
                                </div>
                            </form>
                            {showMessage && <div className="loginSuccess"><b>Signed Up Successfully!</b></div>}
                            <button className="firstSubmit" onClick={() => handleSignUp()}>Submit</button>
                        </div>
                    )}
                </div>
                <div>
                    {registeredUser && (<div className="user">
                        <h3>User's Details</h3>
                        <p className="details"><strong>Firstname:</strong>{registeredUser.Firstname}</p>
                        <p className="details"><strong>Lastname:</strong>{registeredUser.Lastname}</p>
                        <p className="details"><strong>Contact:</strong>{registeredUser.Contact}</p>
                        <p className="details"><strong>Address</strong>{registeredUser.Address}</p>
                        <p className="details"><strong>Email:</strong>{registeredUser.Email}</p>
                        <p className="details"><strong>Password:</strong>{registeredUser.Password}</p>
                    </div>
                    )}
                    {/* {JSON.stringify(registeredUser)} */}
                </div>
            </div>
        </div>
    )

}
export default Login;

