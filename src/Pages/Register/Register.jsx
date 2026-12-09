import { Link, useLocation, useNavigate } from "react-router";
import Header2 from "../Shared/Header2";
import iconFacebook from "../../assets/icons/fb.png"
import iconGoogle from "../../assets/icons/google.png"
import { useContext } from "react";
import AuthContext from "../../AuthContext/AuthContext";

const Register = () => {
     const {signInUser, updateProfileDuringRegister, singInWithGoogle, singInWithFacebook} = useContext(AuthContext);
      const location = useLocation();
    const navigate = useNavigate(); 
    const handleRegister = e =>{
        e.preventDefault()
        const form = new FormData(e.currentTarget);
        const firstName = form.get('firstName');
        const lastName = form.get('lastName');

        const email = form.get('email');
        const password = form.get('password');
        const confirmPassword = form.get('confirmPassword')


        signInUser(email, password)
        .then(result =>{
            console.log(result.user);
            navigate(location?.state? location.state : '/');
            updateProfileDuringRegister(firstName+" "+lastName)
            .then(()=>console.log("User profile updated"))
            .catch(error =>console.error(error.message))
        })
        .catch(error => console.error(error.message))

        console.log(firstName, lastName, email, password, confirmPassword);
    }

    const handleLoginWithFacebook =()=>{
            singInWithFacebook()
            .then((result)=>{
                console.log(result.user);
                navigate(location?.state? location.state : '/');
            })
            .catch(error =>{ console.error(error.message)

            });
        }

    const handleLoginWithGoogle =()=>{
        singInWithGoogle()
        .then((result)=>{
            console.log(result.user);
            navigate(location?.state? location.state : '/');
        })
        .catch(error => console.error(error.message));
    }
    return (
        <div className="max-w-7xl mx-auto text-black">
            <Header2 className="text-black"></Header2>
            <div className="min-h-screen mt-10 md:mt-48 mx-4">
                <div className="bg-white text-black font-medium px-4 md:px-10 py-7 rounded-md border-2 border-border max-w-2xl mx-auto">
                    <h3 className="text-2xl mb-7">Create an account</h3>
                    <form  onSubmit={handleRegister} className="space-y-8" >

                        <input type="text" id="firstName" name="firstName" placeholder="First Name" className="outline-hidden border-b-2 border-inputBB w-full  placeholder:text-black text-black p-3" required />
                        <br />
                        <input type="text" id="lastName" name="lastName" placeholder="Email" className="outline-hidden border-b-2 border-inputBB w-full  placeholder:text-black text-black p-3" required />
                        <br />
                        <input type="email" id="email" name="email" placeholder="Email" className="outline-hidden border-b-2 border-inputBB w-full  placeholder:text-black text-black p-3" required />
                        <br />

                        <input type="password" id="password" name="password" placeholder="Password" className=" outline-hidden border-b-2 border-inputBB w-full  placeholder:text-black text-black p-3" required />
                        <br />
                        <input type="password" id="confirmPassword" name="confirmPassword" placeholder="Confirm Password" className=" outline-hidden border-b-2 border-inputBB w-full  placeholder:text-black text-black p-3" required />
                        <br />


                        <input type="submit" value="Register" className="bg-brandBTN w-full text-black font-medium p-2  md:p-4 mb-4 rounded-md" />
                    
                        <p className="text-center">Already have an account? <Link to='/login'><button className="link text-brandBTN">Login</button></Link></p>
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
                        <p className="text-black w-full text-center ">Continue with Google</p>
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Register;