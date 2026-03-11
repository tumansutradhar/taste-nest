import menu from '../../public/menu.svg'
import beans from '../../public/beans.svg'
import barista from '../../public/barista.svg'
import image5 from '../assets/image5.png'
import star from '../../public/star.svg'

export default function Features() {
    return (
        <div className="bg-black text-white">
            <div className="w-full flex justify-center items-center flex-col gap-20 pt-[50px] pb-[70px]">
                <div className="text-center">
                    <p>FEATURES</p>
                    <h1 className='text-[36px] font-bold mb-[20px]'>Why people choose us?</h1>
                    <p className="text-[#797B78]">Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper <br /> sit enim. Turpis aliquet at ac eu donec ut. Sagittis vestibulum at quis non massa netus.</p>
                </div>
                <div className="flex gap-24">
                    <div className="flex flex-col items-center gap-10">
                        <img src={menu} alt="Menu" className='w-[40px] h-[40px]' />
                        <div className="text-center">
                            <h1>MENU FOR EVERY TASTE</h1>
                            <p className="text-[#797B78]">Lorem ipsum dolor sit amet consectetur. <br /> Felis eget sit sit scelerisque vestibulum. <br /> Urna faucibus amet massa lacus lorem. </p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-10">
                        <img src={beans} alt="Beans" className='w-[40px] h-[40px]' />
                        <div className="text-center">
                            <h1>QUALITY COFFEE BEANS</h1>
                            <p className="text-[#797B78]">Lorem ipsum dolor sit amet consectetur. <br /> Felis eget sit sit scelerisque vestibulum. <br /> Urna faucibus amet massa lacus lorem. </p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-10">
                        <img src={barista} alt="Barista" className='w-[40px] h-[40px]' />
                        <div className="text-center">
                            <h1>EXPERT BARISTAS</h1>
                            <p className="text-[#797B78]">Lorem ipsum dolor sit amet consectetur. <br /> Felis eget sit sit scelerisque vestibulum. <br /> Urna faucibus amet massa lacus lorem. </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="relative w-full h-screen">
                <img src={image5} alt="Feature" className="w-full h-full object-cover absolute" />
                <div className="relative z-10 text-white text-center flex items-center justify-between h-full px-[80px]">
                    <div>
                        <p>RESERVATION</p>
                        <h1 className="text-[36px] font-bold mb-[20px]">Working Hours</h1>
                        <div className="flex gap-[24px] justify-center mt-[20px]">
                            <button className="bg-[#D68240] px-[20px] py-[10px] rounded-[5px]">BOOK A TABLE</button>
                            <button className="border px-[20px] py-[10px] rounded-[5px]">CONTACT US</button>
                        </div>
                    </div>
                    <div className="bg-[#121A1D] rounded-[8px] p-[30px] flex flex-col gap-[50px] mt-[20px]">
                        <p>Sunday to Tuesday <br /> 09:00 AM - 10:00 PM</p>
                        <p>Friday to Saturday <br /> 09:00 AM - 10:00 PM</p>
                    </div>
                </div>
            </div>
            <div className="w-full flex justify-center items-center flex-col gap-20 pt-[50px] pb-[70px]">
                <div className="text-center">
                    <p>FEATURES</p>
                    <h1 className='text-[36px] font-bold mb-[20px]'>Why people choose us?</h1>
                    <p className="text-[#797B78]">Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper <br /> sit enim. Turpis aliquet at ac eu donec ut. Sagittis vestibulum at quis non massa netus.</p>
                </div>
                <div className="flex gap-10">
                    <div className="bg-[#10181B] text-center p-10 rounded-[8px]">
                        <p className="text-[#797B78] pb-5">“Lorem ipsum dolor sit amet consectetur. <br /> Suspendisse aliquet tellus adipiscing <br /> condimentum donec blandit. Dignissim nunc <br /> facilisi pretium id molestie lectus duis.”</p>
                        <div className="flex justify-center pb-3">
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                        </div>
                        <p>John</p>
                        <p className="text-[#797B78]">Business Man</p>
                    </div>
                    <div className="bg-[#10181B] text-center p-10 rounded-[8px]">
                        <p className="text-[#797B78] pb-5">“Lorem ipsum dolor sit amet consectetur. <br /> Suspendisse aliquet tellus adipiscing <br /> condimentum donec blandit. Dignissim nunc <br /> facilisi pretium id molestie lectus duis.”</p>
                        <div className="flex justify-center pb-3">
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                        </div>
                        <p>John</p>
                        <p className="text-[#797B78]">Business Man</p>
                    </div>
                    <div className="bg-[#10181B] text-center p-10 rounded-[8px]">
                        <p className="text-[#797B78] pb-5">“Lorem ipsum dolor sit amet consectetur. <br /> Suspendisse aliquet tellus adipiscing <br /> condimentum donec blandit. Dignissim nunc <br /> facilisi pretium id molestie lectus duis.”</p>
                        <div className="flex justify-center pb-3">
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                            <img src={star} alt="Star" className='w-[20px] h-[20px]' />
                        </div>
                        <p>John</p>
                        <p className="text-[#797B78]">Business Man</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
