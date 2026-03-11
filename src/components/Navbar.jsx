export default function Navbar() {
  return (
    <div className="absolute top-0 left-0 z-50 w-full h-[114px] flex items-center justify-between px-[100px]">
      <div className="">
        <img src="/logo.svg" alt="TasteNest" />
      </div>
      <div className="text-white">
        <ul className="flex gap-[50px]">
          <a href="#home">Home</a>
          <a href="#pages">Pages</a>
          <a href="#menu">Menu</a>
          <a href="#order">Order</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
          <a href="#shop">Shop</a>
        </ul>
      </div>
      <div className="bg-[#D68240] text-white px-[20px] py-[10px] rounded-[5px]">
        <button>RESERVATION</button>
      </div>
    </div>
  )
}
