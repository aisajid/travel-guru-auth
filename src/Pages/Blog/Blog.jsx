
import { useLoaderData } from 'react-router';
import Header2 from '../Shared/Header2';
import ratingIcon from "../../assets/icons/star_1_.png"
import SimpleMap from '../Shared/googleMaps';

const Blog = () => {

    const cards = useLoaderData();


  
    return (
       <div className="max-w-7xl mx-auto text-black">
        <div className='border-b-2 border-border mb-7'>
            <Header2></Header2>
        </div>
        <p className='text-xl font-medium text-inputBB px-4'>252 stays Apr 13-17 3 guests</p>
        <div className='px-4'>
            <h3 className='text-3xl font-semibold font-header mb-7'>Stay in Cox’s Bazar</h3>
            <div className='grid grid-cols-1 md:grid-cols-2 md:gap-12'>
                <div className='col-span-1'>
                   {
                    cards.map(card => <div key={card.id} className='flex flex-col md:flex-row gap-4 md:gap-7 mb-10' >
                        <img src={card.image} alt="" className='md:max-w-2xs' />
                        <div>
                            <h2 className='text-xl font-semibold mb-4'>{card.title}</h2>
                            <p className='text-cardDescription flex gap-2 mb-3'>
                                <span>{card.guests} guests</span>
                                <span>{card.bedrooms} bedrooms</span>
                                <span>{card.beds} beds</span>
                                <span>{card.bathrooms} baths</span>
                            </p>
                            <ul className='text-cardDescription flex gap-2 mb-3 list-none'>
                                {
                                    card.amenities.map((a, indx)=> <li key={indx}>{a}</li>)
                                }
                            </ul>
                            <p className='text-cardDescription  mb-3 '>{card.cancellation}</p>
                            <ul className='list-none flex justify-between'>
                                <li className='flex gap-1 items-center'><img src={ratingIcon} className='w-4 h-4' alt="" /> {card.rating} ({card.reviews})</li>

                                <li><span>${card.price_per_night}/</span>night </li>
                                <li>{card.total} total</li>
                            </ul>
                        </div>
                    </div>)
                   }

                </div>
                <div className='md:col-span-1 rounded-lg w-full'>
                    <SimpleMap></SimpleMap>
                </div>
            </div>
        </div>
       
       </div>
    );
};

export default Blog;