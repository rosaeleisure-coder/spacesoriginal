import React from "react";
import { Star } from "lucide-react";

const GoogleIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const reviews = [
  {
    id: 1,
    author: "anjesh anand",
    avatarInitial: "A",
    avatarColor: "bg-[#7c4dff]",
    text: "Spaces and Stories crafted a truly elegant interior design for my home. Purvee...",
    rating: 5,
    time: "10 months ago",
  },
  {
    id: 2,
    author: "Payal Malhotra",
    avatarInitial: "P",
    avatarColor: "bg-[#e040fb]",
    text: "We want to thank Aman and Vedika for creating the home of our drea...",
    rating: 5,
    time: "1 year ago",
  },
  {
    id: 3,
    author: "V R Subba Rao Nimis...",
    avatarInitial: "V",
    avatarColor: "bg-[#ff5722]",
    text: "We got our interiors done With Spaces and Stories. They had been extremely...",
    rating: 5,
    time: "10 months ago",
  },
];

export default function GoogleReviews() {
  return (
    <section className="bg-white py-20 w-full">
      <div className="container mx-auto px-4 md:px-10 max-w-[1280px]">
        <div className="text-center mb-12 flex flex-col items-center">
          <h2 className="text-[#1A1A1A] text-[36px] font-semibold mb-2 leading-[1.25]">
            Online Reviews
          </h2>
          <p className="text-[#999999] text-[16px] md:text-[18px] tracking-[0.05em] font-normal">
            Our Client Reviews Kept Us Rolling
          </p>
        </div>

        <div className="bg-[#ffffff] rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-[#f0f0f0] overflow-hidden max-w-[1100px] mx-auto">
          <div className="bg-[#fcfcfc] border-b border-[#eeeeee] p-6 md:px-6 md:py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm p-2 border border-blue-50">
                <GoogleIcon />
              </div>
              <div className="flex flex-col">
                <div className="font-medium text-[#1A1A1A] text-[16px] leading-tight">
                  Google Reviews
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[#1A1A1A] font-bold text-[15px]">4.6</span>
                  <div className="flex gap-[1px]">
                    {[1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        size={15}
                        className="fill-[#FFA500] text-[#FFA500]"
                      />
                    ))}
                    <div className="relative w-[15px] h-[15px]">
                      <Star size={15} className="text-[#e0e0e0] absolute top-0 left-0" />
                      <div className="overflow-hidden w-[60%] absolute top-0 left-0">
                        <Star size={15} className="fill-[#FFA500] text-[#FFA500]" />
                      </div>
                    </div>
                  </div>
                  <span className="text-[#888888] text-[14px] font-normal">(140)</span>
                </div>
              </div>
            </div>
            
            <a
              href="https://www.google.com/search?q=aantrik+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0066FF] hover:bg-[#0052CC] text-white px-5 py-2.5 rounded-[4px] text-[14px] font-semibold transition-colors duration-200 shadow-sm"
            >
              Review us on Google
            </a>
          </div>

          <div className="p-8 bg-[#FDFDFD]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white p-6 rounded-[8px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-[#f5f5f5] flex flex-col justify-between h-full transition-transform hover:-translate-y-1 duration-300"
                >
                  <div>
                    <div className="flex gap-[2px] mb-3">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={13}
                          className="fill-[#FFA500] text-[#FFA500]"
                        />
                      ))}
                    </div>
                    <p className="text-[#333333] text-[15px] leading-[1.6] mb-2 font-normal">
                      {review.text}
                    </p>
                    <button className="text-[#999999] hover:text-[#0066FF] text-[14px] font-normal mb-8 inline-block transition-colors">
                      Read more
                    </button>
                  </div>

                  <div className="flex items-center gap-3 mt-auto">
                    <div className={`w-9 h-9 rounded-full ${review.avatarColor} flex items-center justify-center text-white text-[14px] font-semibold select-none shadow-sm`}>
                      {review.avatarInitial}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#1A1A1A] text-[14px] font-medium leading-tight">
                        {review.author}
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[#999999] text-[12px]">
                          {review.time}
                        </span>
                      </div>
                    </div>
                    <div className="ml-auto opacity-40">
                       <svg viewBox="0 0 24 24" width="16" height="16" className="fill-[#666666]">
                           <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-1.07 3.97-2.9 5.39z"/>
                       </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-center gap-[6px]">
              <div className="w-[6px] h-[6px] rounded-full bg-[#1A1A1A]"></div>
              <div className="w-[6px] h-[6px] rounded-full bg-[#E0E0E0]"></div>
              <div className="w-[6px] h-[6px] rounded-full bg-[#E0E0E0]"></div>
              <div className="w-[6px] h-[6px] rounded-full bg-[#E0E0E0]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
