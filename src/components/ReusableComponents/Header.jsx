import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext';

const Header = ({
    title,
    subtitle,
    backgroundImage,
    showConsultationButton = true,
    showAboutButton = true
}) => {
    const { t } = useLanguage();
    const content = t.homePageHeader;
  return (
    <div 
        className='h-[80vh] md-4 bg-cover bg-bottom flex items-center w-full overflow-hidden'
        style={{backgroundImage: `url(${backgroundImage})`}}
    >

        <div className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white'>
            <h1 className='text-4xl sm:text-6xl font-[Georgia] leading-[1.2] md:leading-[1.4] inline-block font-medium pt-20 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]'>
                {title}
            </h1>

            {subtitle && (
                <h3 className='text-2xl md:text-4xl font inline-block mt-5 max-w-4xl text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]'>
                    {subtitle}        
                </h3>
            )}

            <div className='mt-10 flex flex-col gap-4 sm:flex-row justify-center items-center sm:gap-6'>
                {showConsultationButton && (
                    <Link
                        to="/consultation"
                        className="inline-flex min-h-12 min-w-50 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#39120f] bg-[#39120f] px-5 py-3 text-sm font-semibold text-[#fffaf4] transition-colors hover:bg-[#59251e] sm:px-6 sm:text-base"
                    >
                        <>
                            <span className='relative z-10'>{content.button1}</span>
                        </>
                    </Link>
                )}

                {showAboutButton && (
                    <Link
                        to="/about"
                        className="inline-flex min-h-12 min-w-50 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#39120f] bg-[#f6f4eb] px-5 py-3 text-sm font-semibold text-[#31110f] transition-colors hover:bg-[#59251e] sm:px-6 sm:text-base hover:text-white"
                    >
                        <>
                            <span className='relative z-10'>{content.button2}</span>
                        </>
                    </Link>
                )}
            </div>
        </div>
        
    </div>
  )
}

export default Header