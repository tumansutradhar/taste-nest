import image2 from '../assets/image2.png'
import image3 from '../assets/image3.png'
import image4 from '../assets/image4.png'

export default function AboutUs() {
    return (
        <div className="bg-black">
            <div className="text-white pt-[100px] pl-[20px] pr-[20px] flex w-[80%] mx-auto gap-[50px]">
                <div className="flex flex-col justify-center">
                    <p className="">ABOUT US</p>
                    <h1 className="text-[36px] font-bold mb-[20px]">We Invite You to Visit Our Coffee House</h1>
                    <p>Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim. Turpis aliquet at ac eu donec ut. Sagittis vestibulum at quis non massa netus.</p>
                    <div className="">
                        <button className="bg-[#D68240] px-[20px] py-[10px] rounded-[5px] mt-[20px]">READ MORE</button>
                    </div>
                </div>
                <div className="">
                    <img src={image2} alt="" />
                </div>
            </div>
            <div className="text-white pl-[20px] pr-[20px] flex w-[80%] mx-auto gap-[50px]">
                <div className="">
                    <img src={image3} alt="" />
                </div>
                <div className="flex flex-col justify-center">
                    <p className="">COFFEE MENU</p>
                    <h1 className="text-[36px] font-bold mb-[20px]">Quality Kava Beans</h1>
                    <p>Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim. Turpis aliquet at ac eu donec ut. Sagittis vestibulum at quis non massa netus.</p>
                    <div className="">
                        <button className="bg-[#D68240] px-[20px] py-[10px] rounded-[5px] mt-[20px]">READ MORE</button>
                    </div>
                </div>
            </div>
            <div className="text-white pb-[100px] pl-[20px] pr-[20px] flex w-[80%] mx-auto gap-[50px]">
                <div className="flex flex-col justify-center">
                    <p className="">OUR TEAM</p>
                    <h1 className="text-[36px] font-bold mb-[20px]">Use the Tips & Recipes of Our Barista</h1>
                    <p>Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim. Turpis aliquet at ac eu donec ut. Sagittis vestibulum at quis non massa netus.</p>
                    <div className="">
                        <button className="bg-[#D68240] px-[20px] py-[10px] rounded-[5px] mt-[20px]">READ MORE</button>
                    </div>
                </div>
                <div className="">
                    <img src={image4} alt="" />
                </div>
            </div>
        </div>
    )
}
