import React from 'react'
import assets from '../../assets/assets';

const AppDownload = () => {
  return (
    <div className='app-download text-center py-16 px-4 sm:px-6 md:px8' id='appdownload'>
      <p className='text-2xl sm:text-2xl md:text-3xl font-semibold mb-6'>For Better Experience Download <br/> SwadExpress App</p>
      <div className='app-download-platforms flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8'>
        <img className='w-[60%] sm:w-[40%] md:w-[30%] max-w-[180px] cursor-pointer hover:scale-95 transition' src={assets.play_store} alt="platform-img"/>
        <img className='w-[60%] sm:w-[40%] md:w-[30%] max-w-[180px] cursor-pointer hover:scale-95 transition' src={assets.app_store} alt="platform-img"/>
      </div> 
    </div>
  );
};

export default AppDownload;
