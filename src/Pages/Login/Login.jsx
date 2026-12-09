import { Link, useNavigate, useLocation  } from "react-router";
import Header2 from "../Shared/Header2";
import iconFacebook from "../../assets/icons/fb.png"
import iconGoogle from "../../assets/icons/google.png"
import { useContext } from "react";
import AuthContext from "../../AuthContext/AuthContext";
import { ToastContainer, toast } from 'react-toastify';

const Login = () => {

    const {logInUser, singInWithGoogle, singInWithFacebook} = useContext(AuthContext);

    const location = useLocation();
    const navigate = useNavigate(); 

    console.log('location state: ', location.state);
   
    const handleLogin = e =>{
        e.preventDefault()
        const form = new FormData(e.currentTarget);
        const email = form.get('email');
        const password = form.get('password');
        console.log(email, password);

        logInUser(email, password)
        .then(result => {
            console.log(result.user);
            navigate(location?.state? location.state : '/');

        })
        .catch(error => {console.log(error.message)
            const notify = () => toast.error(error.message);
            notify();
        });
    }

    const handleLoginWithGoogle =()=>{
        singInWithGoogle()
        .then((result)=>{
            console.log(result.user);
            navigate(location?.state? location.state : '/');
        })
        .catch(error =>{ console.error(error.message)
            const notify = () => toast.error(error.message);

            notify();

        });
    }

    const handleLoginWithFacebook =()=>{
        singInWithFacebook()
        .then((result)=>{
            console.log(result.user);
            navigate(location?.state? location.state : '/');
        })
        .catch(error =>{ console.error(error.message)
            const notify = () => toast.error(error.message);

            notify();

        });
    }
    return (

        <div className="max-w-7xl mx-auto text-black">
            <Header2></Header2>
            <ToastContainer/>
            <div className="min-h-screen mt-20 md:mt-48 mx-4">
                <div className="bg-white text-black font-medium px-5 md:px-10 py-7 rounded-md border-2 border-border max-w-2xl mx-auto">
                    <h3 className="text-2xl mb-7">Login</h3>
                    <form  onSubmit={handleLogin} className="space-y-8" >

                        <input type="email" id="email" name="email" placeholder="Username or Email" className="outline-hidden border-b-2 border-inputBB w-full  placeholder:text-black text-black p-3" required />
                        <br />

                        <input type="password" id="password" name="password" placeholder="Password" className=" outline-hidden border-b-2 border-inputBB w-full  placeholder:text-black text-black p-3" required />
                        <br />

                        <div className="flex justify-between">
                            <div>
                                <input type="checkbox" name="remember" id="" className="mr-4" />
                                <label htmlFor="remember">Remember Me</label>
                            </div>

                            <p className="link text-brandBTN">Forget Password</p>
                        </div>
                        <input type="submit" value="Login" className="bg-brandBTN w-full text-black font-medium p-2 md:p-4 mb-4 rounded-md" />
                    
                        <p className="text-center">Don't you have an account? <Link to='/register'><button className="link text-brandBTN">Create An Account</button></Link></p>
                    </form>                      
                </div>

                <div className="max-w-lg mx-auto mt-7">
                    <div className="divider">OR</div>
                    <button onClick={handleLoginWithFacebook} className="flex rounded-full border-2 border-border p-2 font-medium items-center w-full mt-7">
                        <img src={iconFacebook} alt="" className="w-9" />
                        <p className="text-black w-full text-center">Continue with Facebook</p>
                    </button>
                    <button onClick={handleLoginWithGoogle} className="flex rounded-full border-2 border-border p-2 font-medium items-center w-full mt-3">
                        <img src={iconGoogle} alt="" className="w-9" />
                        <p className="text-black w-full text-center">Continue with Google</p>
                    </button>
                </div>

            </div>
        </div>

    );
};

export default Login;