import Header from "../Shared/Header";
import { FaArrowRight } from "react-icons/fa";
import cardImg1 from '../../assets/Sajek.png';
import cardImg2 from '../../assets/Sreemongol.png';
import { Link, useLoaderData } from "react-router";



const Home = () => {
    const spots = useLoaderData();
    console.log(spots);
    return (
        <div className="bg-cover bg-homeBG bg-[url('/Rectangle1.png')] min-h-screen bg-blend-multiply ">
            <div className="max-w-7xl mx-auto">
                <Header></Header>
                <div className="md:pl-4 ml-2 md:ml-0">
                    {/* <div>
                        <h2 className="text-white font-bold text-6xl uppercase font-header mb-4 ">Cox's bazar</h2>
                        <p className="text-white font-description  max-w-md mb-6">Cox's Bazar is a city, fishing port, tourism centre and district headquarters in southeastern Bangladesh. It is famous mostly for its long natural sandy beach, and it ...</p>

                        <button className="btn py-3 px-5 bg-brandBTN font-bold font-header border-none shadow-none">Booking
                            <FaArrowRight></FaArrowRight>
                        </button>


                    </div> */}
                    <div className="carousel w-full h-[85vh] md:h-150">
                        {
                            spots.map(spot =><div key={spot.id} id={`slide${spot.id}`} className="carousel-item w-full grid md:grid-cols-5 md:gap-10 relative">
                            <div className="col-span-1 md:col-span-2">
                                <h2 className="text-white font-bold text-4xl md:text-6xl uppercase font-header mb-4 ">{spot.name}</h2>
                             
                                <p className="text-white font-description  max-w-md mb-6">{spot.description.slice(0, 180)}...</p>

                                <Link to={`/booking/${spot.id}`}><button className="btn py-3 px-5 bg-brandBTN font-bold font-header border-none shadow-none">Booking
                                    <FaArrowRight></FaArrowRight>
                                </button></Link>
                            </div>
                            <div className="carousel rounded-box gap-7 col-span-1 md:col-span-3">
                                 <div className="carousel-item max-w-2xs md:max-w-72 h-fit border-5 border-brandBTN rounded-4xl bg-linear-to-t from-black to-white ">
                                    <div className="relative">
                                        <img src={spot.picture}
                                            alt="Burger" className="rounded-3xl h-110" />
                                        <h4 className="absolute left-4 bottom-10 font-header text-3xl font-bold text-white">{spot.name}</h4>
                                    </div>
                                </div>
                                <div className="carousel-item max-w-2xs md:max-w-72 h-fit  rounded-4xl bg-linear-to-t from-black to-white ">
                                    <div className="relative">
                                        <img src={cardImg1}
                                            alt="Burger" className="rounded-3xl" />
                                        <h4 className="absolute left-4 bottom-10 font-header text-3xl font-bold text-white">Saint Martin</h4>
                                    </div>
                                </div>

                                <div className="carousel-item max-w-2xs md:max-w-72 h-fit  rounded-4xl bg-linear-to-t from-black to-white ">
                                    <div className="relative">
                                        <img src={cardImg2}
                                            alt="Burger" className="rounded-3xl" />
                                        <h4 className="absolute left-4 bottom-10 font-header text-3xl font-bold text-white">Kangchenjunga</h4>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-3">
                                <a href={spot.id == 1?'#slide1':`#slide${spot.id-1}`}  className="btn btn-circle">❮</a>
                                <a href={spot.id == 8?'#slide1':`#slide${spot.id+1}`} className="btn btn-circle">❯</a>
                            </div>
                        </div> )
                        }

                    </div>
                </div>
            </div>

        </div>
    );
};

export default Home;