import { useLoaderData, useParams } from "react-router";
import Header from "../Shared/Header";
import Calender from "../Shared/Calender";

const Booking = () => {
    const spots = useLoaderData();
    const { id } = useParams()

    const bookingSpot = spots.find(spot => spot.id == id);
    console.log(bookingSpot);

    return (
        <div className="bg-cover bg-homeBG bg-[url('/Rectangle1.png')] min-h-screen bg-blend-multiply ">
            <div className="max-w-7xl mx-auto">
                <Header></Header>
                <div className="flex flex-col md:flex-row md:gap-10 px-7 py-10">
                    <div>
                        <h2 className="text-white font-bold text-4xl md:text-7xl uppercase font-header mb-4 ">{bookingSpot.name}</h2>
                        <p className="text-white font-description mb-6 text-base md:text-lg">{bookingSpot.description}</p>

                    </div>

                    <div className="bg-white text-label font-medium p-6 rounded-md">
                        <div  className="space-y-8">
                            <label htmlFor="origin">Origin</label> <br />
                            <input type="text" id="origin" placeholder="Origin" className="outline-hidden border-hidden w-full rounded-md bg-inputBG2 text-black p-3" />
                            <br />
                            <label htmlFor="origin">Destination</label><br />
                            <input type="text" id="origin" placeholder="Destination" className=" outline-hidden border-hidden rounded-md w-full bg-inputBG2 text-black p-3" />
                            <br />

                            <div className="flex flex-col md:flex-row items-center gap-6">
                                <div>
                                    <label htmlFor="origin">from</label><br />
                            <Calender></Calender>
                                </div>
                            <div>
                                 <label htmlFor="origin">to</label><br />
                             <Calender></Calender>
                             
                            </div>
                            </div>
                            <button  className="bg-brandBTN w-full text-black font-medium p-5">Start Booking</button>
                            
                            
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Booking;

