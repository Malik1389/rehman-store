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
        <input className=" sm:w-[243px] h-[38px] font-sans bg-[#F5F5F5] ml-[100px] md:ml-0 border-none mt-[10px]" type="text" placeholder="    What are you looking for?"/>
           
            <img src="wow.png" alt="icon" className="h-[20px] mt-[19px] w-[20px] ml-[-20px] mr-[80px] sm:ml-[-53px]"/>
        </div>
    </div>
    <div className=" sm:border md:border-[#00000021] mt-[20px]"></div>
       <div className="flex gap-[10px] mt-[100px] ml-[70px]">
        <Link href="/">
        <p className="font-sans text-black/35">Home</p>
        </Link>
        <p>/</p>
        <p className="font-sans">About</p>
    </div>

    <p className="text-[55px] font-sans mt-[120px] ml-[60px]">Our Story</p>
    <div className="flex flex-col gap-[10px]">
        <p className="ml-[60px] mt-[50px] font-sans">Launced in 2015, Exclusive is South Asia’s premier online shopping</p>
        <p className="font-sans ml-[60px]">makterplace with an active presense in Bangladesh. Supported</p>
        <p className="font-sans ml-[60px]"> by wide range of tailored marketing, data and service solutions,</p>
        <p className="font-sans ml-[60px]"> Exclusive has 10,500 sallers and 300 brands and serves 3 </p>
        <p className="font-sans ml-[60px]">millioons customers across the region.</p>
    </div>

    <p className="ml-[60px] mt-[50px] font-sans">Exclusive has more than 1 Million products to offer, growing at a</p>
    <p className="ml-[60px] mt-[10px] font-sans"> very fast. Exclusive offers a diverse assotment in categories</p>
    <p className="ml-[60px] mt-[10px] font-sans">ranging from consumer.</p>
    <img className="w-[550px] h-[500px] ml-[700px] -mt-[450px]" src="Side Image1.png" alt="side Image"/>
    <div className="flex flex-col sm:flex sm:flex-row ml-[70px] sm:ml-0 justify-center gap-[30px] mt-[100px]">
        <div className="w-[230px] h-[210px] border border-[rgba(0,0,0,0.253)] rounded-[5px] shadow-[0_0_10px_rgba(0,0,0,0.279)] transition duration-[400ms] hover:scale-[1.05] hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img className="w-[70px] h-[70px] ml-[80px] mt-[25px]" src="Services.png" alt="serves"/>
            <p className="font-sans text-[30px] font-bold ml-[78px] mt-[15px]">10.5k </p>
            <p className="font-sans ml-[40px] mt-[15px]">Sallers active our site</p>
        </div>
        <div className="w-[230px] h-[210px] border border-[rgba(0,0,0,0.253)] rounded-[5px] bg-[#DB4444] text-white shadow-[0_0_10px_rgba(0,0,0,0.279)] transition duration-[400ms] hover:scale-[1.05] hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img className="w-[70px] h-[70px] ml-[80px] mt-[25px]" src="Services (1).png" alt="serves"/>
            <p className="font-sans text-[30px] font-bold ml-[93px] mt-[15px]">33k</p>
            <p className="font-sans ml-[30px] mt-[15px]">Mopnthly Produduct Sale</p>
        </div>
        <div className="w-[230px] h-[210px] border border-[rgba(0,0,0,0.253)] rounded-[5px] shadow-[0_0_10px_rgba(0,0,0,0.279)] transition duration-[400ms] hover:scale-[1.05] hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img className="w-[70px] h-[70px] ml-[80px] mt-[25px]" src="Services (2).png" alt="serves"/>
            <p className="font-sans text-[30px] font-bold ml-[80px] mt-[15px]">45.5k</p>
            <p className="font-sans ml-[20px] mt-[15px]">Customer active in our site</p>
        </div>
        <div className="w-[230px] h-[210px] border border-[rgba(0,0,0,0.253)] rounded-[5px] shadow-[0_0_10px_rgba(0,0,0,0.279)] transition duration-[400ms] hover:scale-[1.05] hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img className="w-[70px] h-[70px] ml-[80px] mt-[25px]" src="Services (3).png" alt="serves"/>
            <p className="font-sans text-[30px] font-bold ml-[93px] mt-[15px]">25k</p>
            <p className="font-sans ml-[20px] mt-[15px]">Anual gross sale in our site</p>
        </div>
    </div>
    <div className="flex  flex-col sm:flex sm:flex-row  justify-center gap-[30px] mt-[130px]">
        <div className="ml-[35px] sm:ml-0">
            <img className="w-[340px] h-[400px]" src="Frame 874.png" alt="freme"/>
            <p className="font-sans text-[25px] mt-[30px]">Tom Cruise</p>
            <p className="font-sans mt-[10px]">Founder & Chairman</p>
            <div className="flex gap-[20px] mt-[10px]">
                <img className="w-[24px] h-[24px]" src="Icon-Twitter.png" alt="iocn"/>
                <img className="w-[24px] h-[24px]" src="icon-instagram.png" alt="iocn"/>
                <img className="w-[24px] h-[24px]" src="Icon-Linkedin.png" alt="iocn"/>
            </div>
        </div>
        <div className="ml-[35px] sm:ml-0">
            <img className="w-[340px] h-[400px]" src="Frame 875.png" alt="freme"/>
            <p className="font-sans text-[25px] mt-[30px]">Emma Watson</p>
            <p className="font-sans mt-[10px]">Managing Director</p>
            <div className="flex gap-[20px] mt-[10px]">
                <img className="w-[24px] h-[24px]" src="Icon-Twitter.png" alt="iocn"/>
                <img className="w-[24px] h-[24px]" src="icon-instagram.png" alt="iocn"/>
                <img className="w-[24px] h-[24px]" src="Icon-Linkedin.png" alt="iocn"/>
            </div>
        </div>
        <div className="ml-[35px] sm:ml-0">
            <img className="w-[340px] h-[400px]" src="Frame 876.png" alt="freme"/>
            <p className="font-sans text-[25px] mt-[30px]">Will Smith</p>
            <p className="font-sans mt-[10px]">Product Designer</p>
            <div className="flex gap-[20px] mt-[10px]">
                <img className="w-[24px] h-[24px]" src="Icon-Twitter.png" alt="iocn"/>
                <img className="w-[24px] h-[24px]" src="icon-instagram.png" alt="iocn"/>
                <img className="w-[24px] h-[24px]" src="Icon-Linkedin.png" alt="iocn"/>
            </div>
        </div>
    </div>

     <div className="flex flex-col sm:flex sm:flex-row mt-[150px] ml-[150px] sm:ml-[260px] gap-[150px]">
        <div>
            <img className="w-[80px] h-[80px]" src="opop.png" alt="service"/>
            <p className="font-sans text-[18px] font-bold -ml-[70px] mt-[20px]">FREE AND FAST DELIVERY</p>
            <p className="font-sans -ml-[72px] mt-[15px]">Free delivery for all orders over $140</p>
        </div>
        <div>
            <img className="w-[80px] h-[80px]" src="opop1.png" alt="service"/>
            <p className="font-sans text-[18px] font-bold -ml-[70px] mt-[20px]">24/7 CUSTOMER SERVICE</p>
            <p className="font-sans -ml-[72px] mt-[15px]">Friendly 24/7 customer support</p>
        </div>
        <div>
            <img className="w-[80px] h-[80px]" src="opop2.png" alt="service"/>
            <p className="font-sans text-[18px] font-bold -ml-[70px] mt-[20px]">MONEY BACK GUARANTEE</p>
            <p className="font-sans -ml-[72px] mt-[15px]">We reurn money within 30 days</p>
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
