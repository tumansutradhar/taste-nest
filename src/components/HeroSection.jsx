import image1 from "../assets/image1.png";

export default function Section() {
    return (
        <div className="w-full bg-black h-screen">
            <img src={image1} alt="Food" className="w-full h-full absolute opacity-50" />
            <div className="relative z-10 text-white text-center gap-[20px] flex flex-col items-center justify-center h-full">
                <p>HELLO, NEW FRIEND</p>
                <h1 className="text-[4rem]">RESERVE YOUR TABLE</h1>
                <div className="gap-[24px] flex justify-center mt-[20px]">
                    <button className="border px-[20px] py-[10px] rounded-[5px]">BOOK A TABLE</button>
                    <button className="">OPEN MENU</button>
                </div>
            </div>
        </div>
    )
}
