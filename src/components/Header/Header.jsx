import React from 'react'

const Header = () => {
  return (
    <div className="header min-h-[300px] sm:min-h-[400px] md:min-h-[45vw] m-auto bg-[url('/header.jpg')] bg-no-repeat bg-cover bg-center relative overflow-hidden" id='home'>
      <div className="header-contents absolute flex flex-col items-start gap-4 max-w-[90%] sm:max-w-[60%] md:max-w-[50%] bottom-[10%] sm:bottom-[10%] left-[5%] sm:left-[8vw]"style={{ animation: 'fadeIn 3s ease-in-out forwards'}}>
        <h2 className='font-semibold text-white text-2xl sm:text-3xl md:text-[4vw] max-w-[220px] sm:max-w-[300px] md:max-w-[80%]'>From Kitchen to Your Doorstep</h2>
        <p className='hidden text-white sm:block text-sm md:text-[1.2vw]'>From sizzling starters to hearty meals, we serve food that delights your taste buds and warms your heart. Order anytime, anywhere — because every meal deserves to be special.</p>
        <button><a href='#menu' className='bg-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold hover:scale-95 transition-transform duration-300 text-sm sm:text-base'>View Menu</a></button>
      </div>
    </div>
  );
};

export default Header;
