import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
      <div className="h-[50px]  sm:bg-black">
           <div className="flex justify-between items-center text-white font-sans">
            <p className="mt-[15px] ml-[360px] text-[14px]">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
            <p className="mt-[15px] ml-[-200px] text-[14px] font-bold underline"> ShopNow</p>
            <p className="mt-[15px] mr-[-200px] text-[14px]">English</p>
            <img src="Vector.png" alt="Language Icon" className="mt-[16px] mr-[110px]"/>

        </div>
    </div>
    <div className=" flex sm:flex-row  sm:justify-between flex-col sm:mt-[40px]">
        <div>
            <p className="font-bold font-sans text-[24px] ml-[145px] mr-auto sm:ml-[150px] mt-[13px]">Exclusive</p>
        </div>
        <div className="flex md:flex-row justify-center items-center gap-[40px] font-sans mt-[10px] md:[200px] flex-col">
            <Link href="/">
            <p className=" mr-auto sm:mr-0 md:ml-0 transition duration-[0.4s] opacity-[0px] hover:scale-[1.0] hover:opacity-[1px] hover:underline">Home</p></Link>
            <Link href="cantact">
            <p className=" sm:ml-0 transition duration-[0.4s] opacity-[0px] hover:scale-[1.0] hover:opacity-[1px] hover:underline">Contact</p></Link>
            <Link href="About">
            <p className="sm:ml-0 transition duration-[0.4s] opacity-[0px] hover:scale-[1.0] hover:opacity-[1px] hover:underline">About</p></Link>
            <Link href="signup">
            <p className="sm:ml-0 transition duration-[0.4s] opacity-[0px] hover:scale-[1.0] hover:opacity-[1px] hover:underline">Sign Up</p></Link>
            <Link href="Login">
            <p className=" sm:ml-0 transition duration-[0.4s] opacity-[0px] hover:scale-[1.0] hover:opacity-[1px] hover:underline">Login</p></Link>
        </div>
         <div className="flex gap-[25px]">
        <input className=" sm:w-[243px] h-[38px] font-sans bg-[#F5F5F5] ml-[100px] md:ml-0 border-none mt-[10px]" type="text" placeholder="     What are you looking for?"/>
           
            <img src="wow.png" alt="icon" className="h-[20px] mt-[19px] w-[20px] ml-[-20px] mr-[80px] sm:ml-[-53px]"/>
        </div>
    </div>
    <div className=" sm:border md:border-[#00000021] mt-[20px]"></div>
       <div className="flex mt-[100px] ml-[130px] gap-[10px] font-[Arial]">
        <Link href="/">
        <p className="text-[rgba(0,0,0,0.37)]">Home</p></Link>
        <p>/</p>
        <p>Cantact</p>
     </div>
     <div className="flex flex-col sm:flex sm:flex-row gap-[50px] mt-[100px] sm:ml-[100px]">
         <div className="flex flex-col ml-[22px] sm:ml-0 w-[350px] h-[460px] rounded-[5px] shadow-[0_0_10px_rgba(0,0,0,0.279)] border-none">
            <div className="flex ml-[45px] gap-[20px]">
            <img className="h-[40px] w-[40px] mt-[30px]" src="icons-phone.png" alt="call"/>
            <p className="mt-[41px] font-[Arial] font-bold">Call To Us</p></div>
            <p className="font-[Arial] mt-[20px] ml-[40px]">We are available 24/7, 7 days a week.</p>
            <p className="font-[Arial] mt-[20px] ml-[40px]">Phone: +8801611112222</p>
            <p className="border border-[rgba(0,0,0,0.358)] mt-[35px] ml-[40px] mr-[40px]"></p>
            <div className="flex ml-[50px] gap-[20px]">
            <img className="h-[40px] w-[40px] mt-[30px]" src="icons-mail.png" alt="message"/>
            <p className="font-[Arial] mt-[40px]">Write To US</p></div>
            <p className="font-[Arial] mt-[20px] ml-[45px]">Fill out our form and we will contact </p>
            <p className="font-[Arial] mt-[7px] ml-[45px]">you within 24 hours.</p>
            <p className="font-[Arial] mt-[20px] ml-[45px]">Emails: customer@exclusive.com</p>
            <p className="font-[Arial] mt-[20px] ml-[45px]">Emails: support@exclusive.com</p>
         </div>
         <div className="w-[700px]  h-[460px] sm:flex sm:flex-col shadow-[0_0_10px_rgba(0,0,0,0.279)] border-none">
            <div className=" sm:flex sm:flex-row flex flex-col gap-[20px] ml-[25px] mt-[50px]">
                <input className="w-[200px] h-[35px] bg-[#F5F5F5] rounded-[5px] border-none" type="Name" placeholder="   Your Name *"/>
                <input className="w-[200px] h-[35px] bg-[#F5F5F5] rounded-[5px] border-none" type="email" placeholder="   Your Email *"/>
                <input className="w-[200px] h-[35px] bg-[#F5F5F5] rounded-[5px] border-none" type="phone" placeholder="   Your Phone *"/>
            </div>
            <div className='flex flex-col sm:gap-0 gap-[15px] sm:mt-0 mt-[15px]'>
            <input className="w-[300px] h-[170px] sm:w-[648px] sm:h-[200px] mt-[-px] sm:mt-[30px] ml-[25px] rounded-[5px] border-none bg-[#F5F5F5]" type="text"/>
            <button className="w-[215px] h-[45px] rounded-[5px] border-none bg-[#DB4444] text-white ml-[25px] sm:ml-[463px] mt-[px] sm:mt-[40px]">Send message</button></div>
        </div>
    </div>
     <div className="flex flex-col  sm:flex-row text-white bg-black  sm:h-[350px] gap-[30px] sm:gap-[80px] mt-[150px]">
        <div className=" flex flex-col gap-[20px] mt-[40px] ml-[80px] sm:ml-[80px] font-[Arial,Helvetica,sans-serif]">
            <p className="font-bold">Exclusive</p>
            <p>Subscribe</p>
            <p>Get 10% off your first order</p>
            <input className="w-[170px] h-[40px] text-[rgb(99,99,99)] bg-black border border-white rounded-[5px]" type="email" placeholder="  Enter your email"/>
        </div>
        <div className="ml-[80px] sm:ml-0 flex flex-col mt-[18px] font-[Arial,Helvetica,sans-serif]">
            <p className="font-bold mt-[20px]">Support</p>
            <p className="mt-[20px]">111 Bijoy sarani, Dhaka,</p>
            <p className="mt-[5px]"> DH 1515, Bangladesh.</p>
            <p className="mt-[20px]">exclusive@gmail.com</p>
            <p className="mt-[20px]">+88015-88888-9999</p>
        </div>
        <div className="ml-[80px] sm:ml-0  flex flex-col gap-[20px] mt-[34px] font-[Arial,Helvetica,sans-serif]">
            <p className="font-bold">Account</p>
            <p>My Account</p>
            <p>Login / Register</p>
            <p>Cart</p>
            <p>Wishlist</p>
            <p>Shop</p>
        </div>
        <div className="ml-[80px] sm:ml-0  flex flex-col gap-[20px] mt-[33px] font-[Arial,Helvetica,sans-serif]">
            <p className="font-bold">Quick Link</p>
            <p>Privacy Policy</p>
            <p>Terms Of Use</p>
            <p>FAQ</p>
            <p>Contact</p>
        </div>
         <div className="ml-[80px] sm:ml-0  flex flex-col mt-[30px] gap-[15px] font-[Arial,Helvetica,sans-serif]">
        <p className="font-[Arial,Helvetica,sans-serif]">Download App</p>
        <p className="text-[rgba(128,128,128,0.505)]">Save $3 with App New User Only</p>
           <div className="flex gap-[5px]">
            <img className="w-[80px] h-[80px]" src="Qr Code.png" alt="qr Code"/>
            <div className="flex flex-col">
            <img className="w-[110px] h-[40px]" src="GooglePlay.png" alt=" GooglePlay"/>
            <img className="w-[110px] h-[40px]" src="AppStore.png" alt="AppStore"/></div></div>
        <div className="flex gap-[15px]">
        <img className="w-[24px] h-[24px]" src="Icon-Facebook.png" alt="icon"/>
        <img className="w-[24px] h-[24px]" src="icon-instagram2.png" alt="icon"/>
        <img className="w-[24px] h-[24px]" src="Icon-Twitter1.png" alt="icon"/>
        <img className="w-[24px] h-[24px]" src="Icon-Linkedin3.png" alt="icon"/>
        </div>
         </div>
          </div>
         <div className="flex justify-center items-center bg-black h-[50px]">
            <img className="w-[200px] sm:w-[337px] h-[24px]" src="Frame 67.png" alt="Frame"/>
         </div>
    </div>
  )
}

export default page
