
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
    <div className=" flex justify-center sm:flex-row  sm:justify-between flex-col sm:mt-[40px]">
        <div>
            <p className="font-bold font-sans text-[24px] ml-[145px] mr-auto sm:ml-[150px] mt-[13px]">Exclusive</p>
        </div>
        <div className="flex sm:flex sm:flex-row justify-center items-center gap-[40px] font-sans mt-[10px]  flex-col">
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
           
            <img src="wow.png" alt="icon" className="h-[20px] mt-[19px] w-[20px] ml-[-20px] sm:mr-0 mr-[80px] sm:ml-[-53px]"/>
            <Link href="notfound">
            <img src="Vector (1).png" alt="Cart Icon" className="h-[20px] mt-[19px] w-[20px]"/></Link>
            <Link href="notfound">
            <img src="Cart1.png" alt="User Icon" className="h-[28px] mt-[15px] w-[25px]"/></Link>
        </div>
    </div>
    <div className=" border border-[#fd7a7a21] mt-[20px]"></div>

    <div className="flex flex-row sm:flex sm:flex-col font-sans mt-[30px] ml-[20px] sm:ml-0 sm:mt-0">
        <p className=" sm:mt-[20px] ml-0 sm:ml-[150px]">Woman’s Fashion</p>
        <img className="w-0 h-0 sm:h-[24px] sm:w-[24px] ml-0 sm:ml-[300px] mt-[-22px]" src="DropDown.png"/>
        <p className=" sm:mt-[25px] ml-0 sm:ml-[150px]">Men’s Fashion</p>
        <img className="w-0 h-0 sm:h-[24px] sm:w-[24px] ml-0 sm:ml-[300px] mt-[-22px]" src="DropDown.png"/>
        <p className=" sm:mt-[25px] ml-0 sm:ml-[150px]">Electronics</p>
        <p className="sm:mt-[25px] ml-[30px] sm:ml-[150px]">Home & Lifestyle</p>
        <div className=' flex mt-[85px] ml-[-380px] sm:ml-0 sm:mt-0  sm:flex  sm:flex-col'>
        <p className="mt-[25px] ml-0 sm:ml-[150px]">Sports & Outdoor</p>
        <p className="mt-[25px] ml-0 sm:ml-[150px]">Baby’s & Toys</p>
        <p className="mt-[25px] ml-0 sm:ml-[150px]">Groceries & Pets</p>
        <p className="mt-[25px] ml-0 sm:ml-[150px]">Health & Beauty</p>
        </div>
    </div>
    <div className=" sm:w-[2px] sm:h-[390px] bg-[rgba(0,0,0,0.178)] sm:mt-[-390px] sm:ml-[340px]"></div>

    <div className="border border-[#00000028] w-[390px] sm:w-[765px] h-[343px] ml-0 sm:ml-[380px] mt-[40px] sm:mt-[-345px] bg-black shadow-[0_0_50px_rgba(0,0,0,0.397)]">
        <img src="apple.png" alt="apple" className="h-[49px] w-[40px] sm:ml-[50px] mt-[50px]"/>
        <p className="text-white font-sans ml-[50px] sm:ml-[110px] mt-[-35px]">iPhone 14 Series</p>
        <p className="text-white font-sans mt-[40px] text-[30px] sm:text-[45px] ml-[10px] sm:ml-[55px]">Up to 10% <br/>off Voucher</p>
        <img src="arrow.png" alt="arrow" className="h-[25px] w-[25px] mt-[24px] ml-[95px] sm:ml-[145px]"/>
        <p className="text-white font-sans mt-[-28px] ml-[10px] sm:ml-[60px] underline">Shop Now</p>
        <img src="iphone.jpg" alt="iPhone" className="h-[150px] w-[200px] sm:h-[250px] sm:w-[400px] mt-[-150px] ml-[180px] sm:ml-[365px] sm:mt-[-250px]"/>
    </div>

    <div className="flex flex-row">
        <div className="w-[20px] h-[45px] bg-[#DB4444] mt-[110px] rounded-[5px] ml-[20px] sm:ml-[150px]"></div>
        <p className="mt-[123px] ml-[20px] font-sans text-[#DB4444] font-bold">Today’s</p>
    </div>
    <div className="flex ">
        <p className="text-[30px] font-bold font-sans mt-[-60px] sm:mt-[35px] ml-[150px]">Flash Sales</p>
        <div className='mt-[80px] sm:mt-0 ml-[-270px] sm:ml-0'>
            <div className="flex gap-[55px] ml-[60px] mt-[5px]">
                <p className="font-bold font-sans">Days</p>
                <p className="font-bold font-sans">Hours</p>
                <p className="font-bold font-sans">Minutes</p>
                <p className="font-bold font-sans">Seconds</p>
            </div>
            <div className="flex gap-[32px] mt-[15px] ml-[60px]">
                <p className="font-bold font-sans text-[30px]">03</p>
                <p className="font-bold text-[30px] text-[#e07575]">:</p>
                <p className="font-bold font-sans text-[30px]">23</p>
                <p className="font-bold text-[30px] text-[#e07575]">:</p>
                <p className="font-bold font-sans text-[30px]">19</p>
                <p className="font-bold text-[30px] text-[#e07575]">:</p>
                <p className="font-bold font-sans text-[30px]">56</p>
            </div>
        </div>
        <img src="Fill With Left Arrow.png" alt="arrow rigth Image" className="w-0 h-0 sm:w-[46px] sm:h-[46px] ml-[300px] mt-[25px]"/>
        <img src="Fill with Right Arrow.png" alt="arrow left Image" className="w-0 h-0 sm:w-[46px] sm:h-[46px] mt-[25px] ml-[10px]"/>
    </div>
     <div className="flex flex-col sm:flex sm:flex-row ml-[20px] sm:ml-0 gap-[120px] sm:gap-[30px]">
        <div className="w-[230px] h-[230px] mt-[50px] ml-[60px] sm:ml-[150px] bg-[#F5F5F5] rounded-[5px] transition-all duration-400 shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)] border-none">
            <div className="w-[55px] h-[26px] bg-[#DB4444] ml-[10px] mt-[10px] rounded-[5px] border border-[#ff0000]">
                <p className="text-[13px] font-sans text-white ml-[14px] mt-[6px]">- 40%</p>
            </div>
            <img src="Fill Heart.png" alt="Heart" className="w-[34px] h-[34px] ml-[185px] -mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="w-[34px] h-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="play.png" alt="play" className="w-[120px] h-[120px] ml-[45px] -mt-[35px]"/>
            <div className="relative bg-black rounded-[5px] h-[30px] w-[229px] mt-[30px] overflow-hidden opacity-0 transition-opacity duration-500 ease-in-out hover:opacity-100 border-none">
                <p className="font-sans text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>
        <div className="w-[230px] h-[230px] ml-[60px] sm:ml-0 mt-[50px] bg-[#F5F5F5] rounded-[5px] transition-all duration-400 shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)] border-none">


            <div className="w-[55px] h-[26px] bg-[#DB4444] ml-[10px] mt-[10px] rounded-[5px] border border-[#ff0000]">
                <p className="text-[13px] font-sans text-white ml-[14px] mt-[6px]">- 35%</p>
            </div>
            <img src="Fill Heart.png" alt="Heart" className="w-[34px] h-[34px] ml-[185px] -mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="w-[34px] h-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="keybord.png" alt="keybord" className="w-[161px] h-[67px] ml-[25px] -mt-[20px]"/>
            <div className="relative bg-black rounded-[5px] h-[30px] w-[229px] mt-[69px] overflow-hidden opacity-0 transition-opacity duration-500 ease-in-out hover:opacity-100 border-none">
                <p className="font-sans text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>



        <div className="w-[230px] h-[230px] ml-[60px] sm:ml-0 mt-[50px] bg-[#F5F5F5] rounded-[5px] transition-all duration-400 shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)] border-none">
            <div className="op48">
                <p className="op49">- 30%</p>
            </div>
            <img src="Fill Heart.png" alt="Heart" className="w-[34px] h-[34px] ml-[185px] -mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="w-[34px] h-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="pc.png" alt="pc" className="w-[151px] h-[110px] ml-[25px] -mt-[30px]"/>
            <div className="relative bg-black rounded-[5px] h-[30px] w-[229px] mt-[35px] overflow-hidden opacity-0 transition-opacity duration-500 ease-in-out hover:opacity-100 border-none">
                <p className="font-sans text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>

        <div className="ml-[60px] sm:ml-0 w-[230px] h-[230px] mt-[50px] bg-[#F5F5F5] rounded-[5px] transition-all duration-400 shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)] border-none">
            <div className="w-[55px] h-[26px] bg-[#DB4444] ml-[10px] mt-[10px] rounded-[5px] border border-[#ff0000]">
                <p className="text-[13px] font-sans text-white ml-[14px] mt-[6px]">- 25%</p>
            </div>
            <img src="Fill Heart.png" alt="Heart" className="w-[34px] h-[34px] ml-[185px] -mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="w-[34px] h-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="achaa.png" alt="achaa" className="ml-[60px] -mt-[55px]"/>
            <div className="relative bg-black rounded-[5px] h-[30px] w-[229px] -mt-[10px] overflow-hidden opacity-0 transition-opacity duration-500 ease-in-out hover:opacity-100 border-none">
                <p className="font-sans text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>
    </div>
    <div className="flex flex-col sm:flex sm:flex-row mt-[-1200px] sm:mt-0 gap-[296px] ml-[30px] sm:ml-0 sm:gap-[78px]">
        <div className="op59">
            <p className="font-sans text-[16px] font-bold ml-[60px] sm:ml-[155px] mt-[15px]">HAVIT HV-G92 Gamepad</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-sans text-[16px] ml-[60px] sm:ml-[155px] text-[#DB4444]">$120</p>
                <p className="font-sans text-[16px] text-gray-500 line-through">$160</p>
            </div>
            <img src="Frame 566.png" alt="arrow Image" className="w-[140px] h-[20px] ml-[60px] sm:ml-[155px] mt-[10px]"/>
        </div>
        <div className="op60">
            <p className="font-sans text-[16px] ml-[60px] sm:ml-0 mt-[15px] font-bold">AK-900 Wired Keyboard</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-sans text-[16px] ml-[60px] sm:ml-0 text-[#DB4444]">$960</p>
                <p className="font-sans text-[16px] text-gray-500 line-through">$1160</p>
            </div>
            <img src="Frame4.png" alt="arrow Image" className="w-[140px] ml-[60px] sm:ml-0 h-[20px] mt-[10px]"/>
        </div>
        <div className="op60">
            <p className="font-sans text-[16px] ml-[60px] sm:ml-0 mt-[15px] font-bold">IPS LCD Gaming Monitor</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-sans text-[16px] ml-[60px] sm:ml-0 text-[#DB4444]">$370</p>
                <p className="font-sans text-[16px] text-gray-500 line-through">$400</p>
            </div>
            <img src="Frame3.png" alt="arrow Image" className="w-[140px] h-[20px] ml-[60px] sm:ml-0 mt-[10px]"/>
        </div>
        <div className="op60">
            <p className="font-sans text-[16px] ml-[60px] sm:ml-0 mt-[15px] font-bold">S-Series Comfort Chair </p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-sans text-[16px] ml-[60px] sm:ml-0 text-[#DB4444]">$375</p>
                <p className="font-sans text-[16px] text-gray-500 line-through">$400</p>
            </div>
            <img src="frame2.png" alt="arrow Image" className="w-[140px] h-[20px] ml-[60px] sm:ml-0 mt-[10px]"/>
        </div>
    </div>
    <div className="flex justify-center ml-[5px] sm:ml-0 items-center">
        <button className="bg-[#DB4444] text-white w-[190px] h-[50px] rounded-[5px] mt-[75px] border-none">View All Products</button>
    </div>
    <div className="border border-black/29 mt-[60px] sm:ml-[150px] sm:mr-[100px]"></div>
    <div className="flex flex-row mt-[60px] sm:mt-0">
        <div className="w-[20px] h-[45px] bg-[#DB4444] mt-0 sm:mt-[110px] rounded-[5px] ml-[20px] sm:ml-[150px]"></div>
        <p className=" mt-[10px] sm:mt-[123px] ml-[20px] font-sans text-[#DB4444] font-bold">Categories</p>
    </div>
     <div className="flex">
         <p className="text-[30px] font-bold font-sans mt-[-55px] sm:mt-[35px] ml-[170px] sm:ml-[150px]">BrowseBy Category</p>
          <div>
            
            <img src="Fill With Left Arrow.png" alt="arrow rigth Image" className=" w-0 h-0 sm:w-[46px] sm:h-[46px] ml-[605px] mt-[25px]"/>
            <img src="Fill with Right Arrow.png" alt="arrow left Image" className=" w-0 h-0 sm:w-[46px] sm:h-[46px] mt-[-47px] ml-[665px]"/>
            <div className=" flex flex-col sm:flex sm:flex-row gap-[20px] ml-[-200px] sm:-ml-[295px] mt-[140px] sm:mt-[40px]">
                <div className='flex gap-[20px] ml-[-75px] sm:ml-0'>
                <div className="w-[155px] h-[130px] rounded-[5px] border border-black/36 transition-all duration-400 hover:bg-[#DB4444] hover:text-white hover:scale-105 hover:border-none">
                    <img src="phone (2).png" alt="phone Image" className="ml-[50px] mt-[25px]"/>
                    <p className="ml-[50px] mt-[10px] font-sans">Phones</p>
                </div>
                <div className="w-[155px] h-[130px] rounded-[5px] border border-black/36 transition-all duration-400 hover:bg-[#DB4444] hover:text-white hover:scale-105 hover:border-none">
                    <img src="Category-Computer.png" alt="phone Image" className="ml-[50px] mt-[25px]"/>
                    <p className="ml-[40px] mt-[10px] font-sans">Computers</p>
                </div></div>
                <div className='flex gap-[20px] ml-[-75px] sm:ml-0'>
                <div className="w-[155px] h-[130px] rounded-[5px] border border-black/36 transition-all duration-400 hover:bg-[#DB4444] hover:text-white hover:scale-105 hover:border-none">
                    <img src="Category-SmartWatch.png" alt="phone Image" className="ml-[50px] mt-[25px]"/>
                    <p className="ml-[35px] mt-[10px] font-sans">Smart Watch</p>
                </div>
                <div className="w-[155px] h-[130px] rounded-[5px] border text-white bg-[#DB4444] border-black/36 transition-all duration-400 hover:bg-[#DB4444] hover:text-white hover:scale-105 hover:border-none">
                    <img src="Category-Camera.png" alt="phone Image" className="ml-[50px] mt-[25px]"/>
                    <p className="ml-[50px] mt-[10px] font-sans">Camera</p>
                </div></div>
                <div className='flex gap-[20px] ml-[-75px] sm:ml-0'>
                <div className="w-[155px] h-[130px] rounded-[5px] border border-black/36 transition-all duration-400 hover:bg-[#DB4444] hover:text-white hover:scale-105 hover:border-none">
                    <img src="Category-Headphone.png" alt="phone Image" className="ml-[50px] mt-[25px]"/>
                    <p className="ml-[35px] mt-[10px] font-sans">Head Phones</p>
                </div>
                <div className="w-[155px] h-[130px] rounded-[5px] border border-black/36 transition-all duration-400 hover:bg-[#DB4444] hover:text-white hover:scale-105 hover:border-none">
                    <img src="Category-Gamepad.png" alt="phone Image" className="ml-[50px] mt-[25px]"/>
                    <p className="ml-[50px] mt-[10px] font-sans">Gaming</p>
                </div></div>
            </div>
        </div>
    </div>   
    <div className="border-[0.5px] border-[#00000049] mt-[60px] sm:ml-[140px] sm:mr-[100px]"></div>  
     <div className="flex flex-row sm:gap-0 gap-[15px] mt-[45px] ml-[30px] sm:mt-0 sm:ml-0">
        <div className="w-[20px] h-[45px] bg-[#DB4444] sm:mt-[110px] sm:ml-[150px] rounded-[5px]"></div>
        <p className="sm:mt-[123px] mt-[10px] sm:ml-[20px] font-[Arial,Helvetica,sans-serif] text-[#DB4444] font-bold">This Month</p>
     </div>
     <div className="flex sm:flex-row sm:flex flex-col">
        <p className="text-[30px] font-bold font-[Arial,Helvetica,sans-serif] mt-[-45px] sm:mt-[35px] ml-[170px] sm:ml-[150px]">Best Selling Products</p>
       <button className="bg-[#DB4444] text-white w-[180px] h-[40px] border-none rounded-[5px] mt-[40px] sm:mt-[30px] ml-[170px] sm:ml-[520px]">View All</button>
    </div>
      <div className="flex flex-col sm:flex sm:flex-row ml-[50px] gap-[65px] sm:ml-0  sm:gap-[30px]">
        <div className="w-[230px] h-[230px] mt-[50px] sm:ml-[150px] bg-[#F5F5F5] rounded-[5px] transition duration-[400ms] shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[20px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="shite.png" alt="play" className="w-[120px] h-[120px] ml-[50px] mt-[-40px]"/>
            <div className="relative bg-black border-none rounded-[5px] h-[30px] w-[229px] mt-[27px] overflow-hidden opacity-0 transition-opacity duration-[500ms] ease-in-out hover:opacity-100">
                <p className="font-[Arial,Helvetica,sans-serif] text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-[500ms] ease-in-out">Add To Cart</p>
            </div>
        </div>
        <div className="w-[230px] h-[230px] mt-[50px] bg-[#F5F5F5] border-none rounded-[5px] transition duration-[400ms] shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[20px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="bag.png" alt="keybord" className="w-[161px] h-[100px] ml-[25px] mt-[-20px]"/>
            <div className="relative bg-black border-none rounded-[5px] h-[30px] w-[229px] mt-[26px] overflow-hidden opacity-0 transition-opacity duration-[500ms] ease-in-out hover:opacity-100">
                <p className="font-[Arial,Helvetica,sans-serif] text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-[500ms] ease-in-out">Add To Cart</p>
            </div>
        </div>



        <div className="w-[230px] h-[230px] mt-[50px] bg-[#F5F5F5] border-none rounded-[5px] transition duration-[400ms] shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[20px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="gamemax.png" alt="pc" className="w-[170px] h-[100px] ml-[25px] mt-[-30px]"/>
            <div className="relative bg-black border-none rounded-[5px] h-[30px] w-[229px] mt-[37px] overflow-hidden opacity-0 transition-opacity duration-[500ms] ease-in-out hover:opacity-100">
                <p className="font-[Arial,Helvetica,sans-serif] text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-[500ms] ease-in-out">Add To Cart</p>
            </div>
        </div>

        <div className="w-[230px] h-[230px] mt-[50px] bg-[#F5F5F5] border-none rounded-[5px] transition duration-[400ms] shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[20px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="koibhi.png" alt="achaa" className="ml-[30px] mt-[-65px]"/>
            <div className="relative bg-black border-none rounded-[5px] h-[30px] w-[229px] mt-[-5px] overflow-hidden opacity-0 transition-opacity duration-[500ms] ease-in-out hover:opacity-100">
                <p className="absolute ml-[80px] mt-[4px] text-white text-[14px] font-sans transition-opacity duration-[500ms] ease-in-out">Add To Cart</p>
            </div>
        </div>
    </div>
    <div className="flex flex-col sm:flex sm:flex-row mt-[-1040px] gap-[240px] sm:mt-0 sm:ml-0 sm:gap-[120px]">
        <div className=' ml-[-100px] sm:ml-0'>
            <p className="font-sans text-[16px] ml-[155px] mt-[15px] font-bold">The north coat</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-[Arial] text-[16px] ml-[155px] text-[#DB4444]">$260</p>
                <p className="font-[Arial] text-[16px] text-gray-500 line-through">$360</p>
            </div>
            <img src="Frame 566.png" alt="arrow Image" className="w-[140px] h-[20px] ml-[155px] mt-[10px]"/>
        </div>
        <div className=' ml-[55px] sm:ml-0'>
            <p className="font-sans text-[16px] mt-[15px] font-bold">Gucci duffle bag</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-[Arial,Helvetica,sans-serif] text-[16px] text-[#DB4444]">$960</p>
                <p className="font-[Arial,Helvetica,sans-serif] text-[16px] text-grey-500 line-through">$1160</p>
            </div>
            <img src="Frame4.png" alt="arrow Image" className="w-[140px] h-[20px] mt-[10px]"/>
        </div>
        <div className=' ml-[55px] sm:ml-0'>
            <p className="font-sans text-[16px] mt-[15px] font-bold">RGB liquid CPU Cooler</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-[Arial,Helvetica,sans-serif] text-[16px] text-[#DB4444]">$160</p>
                <p className="font-[Arial,Helvetica,sans-serif] text-[16px] text-grey-500 line-through">$170</p>
            </div>
            <img src="Frame3.png" alt="arrow Image" className="w-[140px] h-[20px] mt-[10px]"/>
        </div>
        <div className="sm:ml-[-30px] ml-[55px] ">
            <p className="font-sans text-[16px] mt-[15px] font-bold">Small BookSelf </p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-[Arial,Helvetica,sans-serif] text-[16px] text-[#DB4444]">$360</p>
                <p className="font-[Arial,Helvetica,sans-serif] text-[16px] text-grey-500 line-through">$400</p>
            </div>
            <img src="frame2.png" alt="arrow Image" className="w-[140px] h-[20px] mt-[10px]"/>
        </div>
   </div>
    <div className="border-[0.5px] border-[#00000049] mt-[60px] sm:ml-[150px] sm:mr-[100px]"></div> 

  <div className="flex justify-center items-center font-sans ml-[43px] mt-[100px]">
        <div className="border border-black sm:w-[1000px] ml-[-45px] sm:ml-[0] h-[470px] sm:h-[420px] flex flex-col text-white bg-black">
            <p className="text-[#00FF66] ml-[20px] sm:ml-[120px] mt-[35px]">Categories</p>
            <div className="flex mt-[10px] sm:mt-[35px]">
                <p className=" text-[24px] sm:text-[45px] font-sans ml-[20px] sm:ml-[120px]">Enhance Your <br/> Music Experience</p>
                <img className=" sm:w-[350px] w-[275px] h-[250px] -mt-[10px] ml-[10px] sm:ml-[90px]" src="Frame 694.png" alt="Frame"/>
            </div>
            <div className="flex -mt-[80px] ml-[10px] sm:ml-[120px] gap-[20px]">
                <div className="w-[65px] h-[65px] rounded-[100px] bg-white text-black font-sans border-none">
                    <p className="ml-[25px] mt-[15px] font-bold">23</p>
                    <p className="ml-[17px] mt-[-5px] text-[13px]">Hours</p>
                </div>
                <div className="w-[65px] h-[65px] rounded-[100px] bg-white text-black font-sans border-none">
                    <p className="ml-[25px] mt-[15px] font-bold">05</p>
                    <p className="ml-[19px] mt-[-5px] text-[13px]">Days</p>
                </div>
                <div className='mt-[70px] ml-[-169px] sm:ml-0 flex sm:mt-0 sm:flex sm: flex-row gap-[20px] sm:gap-[20px]'>
                <div className="w-[65px] h-[65px] rounded-[100px] bg-white text-black font-sans border-none">
                    <p className="ml-[25px] mt-[15px] font-bold">59</p>
                    <p className="ml-[10px] mt-[-5px] text-[13px]">Minutes</p>
                </div>
                <div className="w-[65px] h-[65px] rounded-[100px] bg-white text-black font-sans border-none">
                    <p className="ml-[25px] mt-[15px] font-bold">35</p>
                    <p className="ml-[9px] mt-[-5px] text-[13px]">Seconds</p>
                </div></div>
            </div>
            <button className="bg-[#00FF66] w-[180px] h-[50px] ml-[10px] mt-[25px] sm:ml-[120px] sm:mt-[20px] rounded-[5px] border-none text-white">Buy Now!</button>
        </div>
    </div>
    <div className="flex flex-row">
        <div className="w-[20px] h-[45px] bg-[#DB4444] sm:mt-[110px] mt-[70px] ml-[30px] rounded-[5px] sm:ml-[150px]"></div>
        <p className=" sm:mt-[123px] mt-[76px] ml-[15px] sm:ml-[20px] font-sans text-[#DB4444] font-bold">Our Products</p>
    </div>
    <div className="flex">
        <p className="text-[30px] font-bold font-sans sm:mt-[35px] mt-[-55px] ml-[200px] sm:ml-[150px]">Explore Our Products</p>
        <img src="Fill With Left Arrow.png" alt="arrow rigth Image" className="w-0 h-0 sm:w-[46px] sm:h-[46px] sm:ml-[600px] mt-[25px]"/>
        <img src="Fill with Right Arrow.png" alt="arrow left Image" className="w-0 h-0 sm:w-[46px] sm:h-[46px] sm:mt-[25px] sm:ml-[10px]"/>
    </div>
    <div className="flex flex-col ml-[40px] sm:ml-0 sm:flex sm:flex-row gap-[80px] sm:gap-[30px]">
        <div className="w-[230px] h-[230px] mt-[50px] sm:ml-[150px] bg-[#F5F5F5] rounded-[5px] transition duration-[400ms] shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)] border-none">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="71RdoeXxtrL 1.png" alt="play" className="w-[120px] h-[160px] ml-[50px] -mt-[55px]"/>
            <div className="relative bg-black border-none rounded-[5px] h-[30px] w-[229px] mt-[-4px] transition-opacity duration-500 ease-in-out overflow-hidden opacity-0 hover:opacity-100">
                <p className="font-sans text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>
        <div className="w-[230px] h-[230px] mt-[50px] bg-[#F5F5F5] rounded-[5px] border border-red-500 border-none transition duration-400 shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="eos-250d-03-500x500 1.png" alt="keybord" className="w-[140px] h-[130px] ml-[35px] mt-[-45px]"/>
            <div className="relative bg-black border border-[#ff0000] rounded-[5px] border-none h-[30px] w-[229px] mt-[17px] transition-opacity duration-500 ease-in-out overflow-hidden opacity-0 hover:opacity-100">
                <p className="font-sans text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>



        <div className="w-[230px] h-[230px] mt-[50px] bg-[#F5F5F5] rounded-[5px] border border-red-500 border-none transition duration-400 shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="ideapad-gaming-3i-01-500x500 1.png" alt="pc" className="w-[130px] h-[110px] ml-[45px] mt-[-30px]"/>
            <div className="relative bg-black border border-[#ff0000] rounded-[5px] border-none h-[30px] w-[229px] mt-[22px] transition-opacity duration-500 ease-in-out overflow-hidden opacity-0 hover:opacity-100">
                <p className="font-sans text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>

        <div className="w-[230px] h-[230px] mt-[50px] bg-[#F5F5F5] rounded-[5px] border border-red-500 border-none transition duration-400 shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="achaa.png" alt="achaa" className="ml-[60px] mt-[-65px]"/>
            <div className="relative bg-black border border-[#ff0000] rounded-[5px] border-none h-[30px] w-[229px] mt-[-14px] transition-opacity duration-500 ease-in-out overflow-hidden opacity-0 hover:opacity-100">
                <p className="font-sans text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>
    </div>
    <div className="flex flex-col sm:flex mt-[-1080px] sm:mt-0 sm:flex-row gap-[260px] sm:gap-[75px]">
        <div className="op59">
            <p className="font-sans text-[16px] ml-[50px] sm:ml-[155px] mt-[15px] font-bold">Breed Dry Dog Food</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-sans text-[16px] ml-[50px] sm:ml-[155px] text-[#DB4444]">$120</p>
            </div>
            <img src="Frame 566.png" alt="arrow Image" className="w-[140px] h-[20px] ml-[50px] sm:ml-[155px] mt-[10px]"/>
        </div>
        <div className="sm:ml-[32px] ml-[50px]">
            <p className="font-sans text-[16px] mt-[15px] font-bold">CANON EOS DSLR Camera</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-sans text-[16px] text-[#DB4444]">$960</p>
            </div>
            <img src="Frame4.png" alt="arrow Image" className="w-[140px] h-[20px] mt-[10px]"/>
        </div>
        <div className="ml-[50px] sm:-ml-[10px]">
            <p className="font-sans text-[16px] mt-[15px] font-bold">ASUS FHD Gaming Laptop</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-sans text-[16px] text-[#DB4444]">$370</p>
            </div>
            <img src="Frame3.png" alt="arrow Image" className="w-[140px] h-[20px] mt-[10px]"/>
        </div>
        <div className="ml-[50px] sm:-ml-[15px]">
            <p className="font-sans text-[16px] mt-[15px] font-bold">S-Series Comfort Chair </p>
            <div className="flex gap-[10px] mt-[10px">
                <p className="font-sans text-[16px] text-[#DB4444]">$400</p>
            </div>
            <img src="frame2.png" alt="arrow Image" className="w-[140px] h-[20px] mt-[10px]"/>
        </div>
    </div>
    <div className="flex flex-col sm:flex sm:flex-row ml-[45px] sm:ml-0 gap-[90px] sm:gap-[30px] sm:mt-0 mt-[10px]">
        <div className="w-[230px] h-[230px] mt-[50px] sm:ml-[150px] bg-[#F5F5F5] rounded-[5px] border-none transition duration-400 shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="car.png" alt="play" className="mt-[-55px] ml-[20px] w-[160px] h-[150px]"/>
            <div className="relative bg-black border-none rounded-[5px] h-[30px] w-[229px] mt-[7px] transition-opacity duration-500 ease-in-out overflow-hidden opacity-0 hover:opacity-100">
                <p className="font-sans text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>
        <div className="w-[230px] h-[230px] mt-[50px] bg-[#F5F5F5] rounded-[5px] border border-red-500 border-none transition duration-400 shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="Copa_Sense 1.png" alt="keybord" className="w-[140px] h-[130px] ml-[35px] mt-[-45px]"/>
            <div className="relative bg-black border-none rounded-[5px] h-[30px] w-[229px] mt-[17px] transition-opacity duration-500 ease-in-out overflow-hidden opacity-0 hover:opacity-100">
                <p className="font-sans text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>



        <div className="w-[230px] h-[230px] mt-[50px] bg-[#F5F5F5] rounded-[5px] border border-red-500 border-none transition duration-400 shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="GP11_PRD3 1.png" alt="pc" className="w-[130px] h-[110px] ml-[45px] -mt-[30px]"/>
            <div className="relative bg-black border-none rounded-[5px] h-[30px] w-[229px] mt-[22px] transition-opacity duration-500 ease-in-out overflow-hidden opacity-0 hover:opacity-100">
                <p className="font-sans text-white ml-[80px] mt-[5px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>

        <div className="w-[230px] h-[230px] mt-[50px] bg-[#F5F5F5] rounded-[5px] border border-red-500 border-none transition duration-400 shadow-[0_0_10px_rgba(0,0,0,0.279)] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.32)]">
            <img src="Fill Heart.png" alt="Heart" className="h-[34px] w-[34px] ml-[185px] mt-[25px]"/>
            <div>
                <img src="Fill Eye.png" alt="Eye" className="h-[34px] w-[34px] ml-[185px] mt-[5px]"/>
            </div>
            <img src="tshit.png" alt="achaa" className="mt-[-55px] ml-[35px] w-[150px] h-[150px]"/>
            <div className="relative bg-black border border-[#ff0000] rounded-[5px] border-none h-[30px] w-[229px] mt-[8px] transition-opacity duration-500 ease-in-out overflow-hidden opacity-0 hover:opacity-100">
                <p className="font-sans text-white ml-[80px] mt-[7px] text-[14px] absolute transition-opacity duration-500 ease-in-out">Add To Cart</p>
            </div>
        </div>
    </div>
    <div className="flex flex-col sm:flex sm:flex-row mt-[-1100px] sm:mt-0 gap-[260px] sm:gap-[75px]">
        <div className="op59">
            <p className="font-sans text-[16px] ml-[50px] sm:ml-[155px] mt-[15px] font-bold">Kids Electric Car</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-sans text-[16px] ml-[50px] sm:ml-[155px] text-[#DB4444]">$960</p>
            </div>
            <img src="Frame 566.png" alt="arrow Image" className="w-[140px] h-[20px] ml-[50px] sm:ml-[155px] mt-[10px]"/>
        </div>
        <div className="ml-[50px] sm:ml-[42px]">
            <p className="font-sans text-[16px] mt-[15px] font-bold">Jr. Zoom Soccer Cleats</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-sans text-[16px] text-[#DB4444]">$1160</p>
            </div>
            <img src="Frame4.png" alt="arrow Image" className="w-[140px] h-[20px] mt-[10px]"/>
        </div>
        <div className="ml-[50px] sm:-ml-[-19px]">
            <p className="font-sans text-[16px] mt-[15px] font-bold">GP11 Shooter USB Gamepad</p>
            <div className="flex gap-[10px] mt-[10px]">
                <p className="font-sans text-[16px] text-[#DB4444]">$660</p>
            </div>
            <img src="Frame3.png" alt="arrow Image" className="w-[140px] h-[20px] mt-[10px]"/>
        </div>
        <div className="ml-[50px] sm:-ml-[29px]">
            <p className="font-sans text-[16px] mt-[15px] font-bold">Quilted Satin Jacket </p>
            <div className="flex gap-[10px] mt-[10px">
                <p className="font-sans text-[16px] text-[#DB4444]">$400</p>
            </div>
            <img src="frame2.png" alt="arrow Image" className="w-[140px] h-[20px] mt-[10px]"/>
        </div>
    </div>
   
    <div className="flex justify-center items-center">
        <button className="bg-[#DB4444] text-white w-[190px] h-[50px] ml-[-30px] sm:ml-0 border-none rounded-[5px] mt-[75px]">View All Products</button>
    </div>
    <div className=" border-[0.5px] border-black/29 mt-[60px] sm:ml-[150px] sm:mr-[100px]"></div>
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
            <Link href="Login">
            <p>Login / Register</p></Link>
            <p>Cart</p>
            <p>Wishlist</p>
            <p>Shop</p>
        </div>
        <div className="ml-[80px] sm:ml-0  flex flex-col gap-[20px] mt-[33px] font-[Arial,Helvetica,sans-serif]">
            <p className="font-bold">Quick Link</p>
            <p>Privacy Policy</p>
            <p>Terms Of Use</p>
            <p>FAQ</p>
            <Link href="cantact">
            <p>Contact</p></Link>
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
   
  );
};
export default page






