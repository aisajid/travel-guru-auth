import { Link, NavLink } from 'react-router';
import brandLogo2 from '../../assets/logo2.png';
import { FaSearch } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import AuthContext from '../../AuthContext/AuthContext';
import { useContext } from 'react';

const Header2 = () => {
    const notify = () => toast("Logged Out Successfully");
    
        const {user, logOutUser} = useContext(AuthContext);
    
        const handleLogOut = () =>{
            logOutUser()
            .then(()=>{
                console.log(console.log('Logged Out Successfully"'))
               notify();
            })
        }

    const navLinks = <>
        <li><NavLink to="/"><button>News</button></NavLink></li>
        <li><Link><button>Destination</button></Link></li>
        <li><NavLink to ="/blog"><button>Blog</button></NavLink></li>
        <li><Link><button>Contact</button></Link></li>
    </>
    return (
        <div className='px-4'>



            <div className="max-lg:collapse bg-transparent w-full rounded-md font-description text-black">
                <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />
                <label htmlFor="navbar-1-toggle" className="fixed inset-0 hidden max-lg:peer-checked:block"></label>
                <div className="collapse-title navbar">
                    <div className="navbar-start">
                        <label htmlFor="navbar-1-toggle" className="btn-ghost lg:hidden">
                            <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                        </label>

                        <img src={brandLogo2} alt="" className="ml-10 md:ml-0 w-16 md:w-auto bg-transparent border-hidden outline-hidden text-xl" />

                    </div>
                    <div className="navbar-center hidden lg:flex items-center justify-center">

                        <ul className="menu menu-horizontal px-1 gap-10 items-center  font-medium ">

                         <li className='relative bg-inputBG rounded-md'>
                                <FaSearch className='font-bold text-3xl absolute top-1.5 w-fit hover:bg-transparent hover:text-black'></FaSearch>
                                
                                <input type="search" placeholder='Search your Destination...' name="search" className=" pl-8  outline-hidden w-64 lg:w-auto font-semibold text-black bg-gray-300 py-3"/>
                                
                            </li>
                
                           
                            {navLinks}
                        </ul>
                    </div>
                    <div className="navbar-end">
                       {
                        user? <div className='flex flex-col md:flex-row  items-center gap-1 md:gap-4'>
                        <h3 className='font-bold text-black'>{user.displayName}</h3>
                        <button className='btn text-black bg-brandBTN px-6 rounded-md border-hidden shadow-none' onClick={handleLogOut}>Logout</button></div>
                        : <Link to='/login'><button className='btn text-black bg-brandBTN rounded-md px-6 border-hidden shadow-none'>Login</button></Link>
                         
                       }
                    </div>
                    <ToastContainer  className="mt-32"/>
                </div>

                <div className="collapse-content lg:hidden z-1">
                    <ul className="menu">
                        {navLinks}
                    </ul>
                </div>
            </div>

        </div>
    );
};

export default Header2;