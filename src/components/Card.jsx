import { FaStar } from "react-icons/fa";
import { IoMdEye } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import Button from './Button';
import chair from '../assets/chair.png';


const Card = ({ products }) => {
    return (
        <>
            <div className="lg:w-67.5 w-45 group mx-auto">
                <div className='bg-[#F5F5F5] flex justify-center items-center rounded-sm overflow-hidden relative'>
                    <div className='flex justify-center items-center lg:h-62.5 h-45'>
                        <img src={chair} alt="#" />
                    </div>
                    <h2 className='bg-primary text-center text-xs text-white absolute lg:left-3 lg:top-3 left-1.5 top-1 lg:px-3 lg:py-1 px-1 rounded-sm'>DISCOUNT PERSENTAGE</h2>
                    <div className='absolute text-2xl right-3 top-3'>
                        <div className='bg-white h-8.5 w-8.5 rounded-full flex justify-center items-center'>
                            <CiHeart />
                        </div>
                        <div className='bg-white h-8.5 w-8.5 rounded-full mt-2 flex justify-center items-center'>
                            <IoMdEye />
                        </div>
                    </div>
                    <div className='absolute -bottom-10.5 group-hover:bottom-0 duration-300 ease-linear left-0 w-full'>
                        <Button className='lg:py-2.25 w-full'>Add To Cart</Button>
                    </div>
                </div>
                <div className="#">
                    <h2 className='font-medium pt-4'>TITLE</h2>
                    <div className='flex gap-3'>
                        <h2 className='text-primary font-bold py-2'>$100 </h2>
                        <h2 className='text-secondary font-bold py-2 line-through'>$200</h2>
                    </div>
                    <div className='flex text-[#FFAD33] text-sm items-center gap-2'>
                        <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                        <h2 className='text-secondary'>RATING</h2>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Card;
