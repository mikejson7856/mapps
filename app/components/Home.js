"use client";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useEffect } from "react";
function Home({ adminId, posterId }) {
  useEffect(() => {
    Cookies.set("adminId", adminId);
    Cookies.set("posterId", posterId);
  }, []);
  const router = useRouter();
  return (
    <div className="relative min-h-screen flex flex-col items-center p-4">
      {/* Background Map Overlay */}
      <iframe
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.5693930527423!2d144.95855721544715!3d-37.818435979751494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577f5d1f11f1c1b!2sFederation%20Square!5e0!3m2!1sen!2sau!4v1601360233956!5m2!1sen!2sau"
        style={{
          border: "0",
          filter: "blur(2px) contrast(0.8) brightness(1.1)",
          zIndex: -1,
        }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>

      {/* Main Content Area */}
      <div className="w-full max-w-md flex flex-col items-center min-h-full flex-grow">
        
        {/* Search Section (At the Very Top) */}
        <div className="w-full flex flex-col items-center gap-1 mt-6 sm:mt-10">
          <h2 className="text-gray-400 text-[15px] sm:text-[17px] font-medium tracking-wide mb-3">
            What's your area?
          </h2>
          
          <div className="relative w-full group">
            <input
              type="text"
              disabled
              placeholder="40.333453, -102.437074"
              className="w-full bg-white/75 backdrop-blur-md border-none rounded-full py-2.5 px-6 text-gray-400 placeholder:text-gray-300 shadow-sm cursor-not-allowed text-sm sm:text-base h-11"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
              <svg 
                className="w-5 h-5 text-blue-200" 
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <div className="w-px h-5 bg-gray-100"></div>
              <svg 
                className="w-4 h-4 text-gray-200" 
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>
        </div>

        {/* Action Button (Centered Vertically) */}
        <div className="flex-grow flex items-center justify-center -mt-20">
          <button
            onClick={() => router.push("/signin")}
            className="bg-[#C6E2FF] hover:bg-[#B8DAFF] transition-all px-8 py-1.5 rounded-full text-gray-600 text-[14px] sm:text-[16px] font-medium flex items-center gap-3 shadow-md active:scale-95 whitespace-nowrap h-10 sm:h-12"
          >
            <div className="flex items-center justify-center">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            </div>
            <span>Continue With Google</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .bg-white\/80 {
          background-color: rgba(255, 255, 255, 0.8);
        }
      `}</style>
    </div>
  );
}

export default Home;
