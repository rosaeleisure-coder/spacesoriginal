export default function OnlineReviewsSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-15 lg:px-15 max-w-[1400px]">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[32px] md:text-[36px] font-[family-name:var(--font-display)] font-semibold text-foreground mb-3 tracking-wide">
            Online Reviews
          </h2>
          <p className="text-[16px] text-[#777777] font-[family-name:var(--font-body)] tracking-wide">
            Our Client Reviews Kept Us Rolling
          </p>
        </div>

        {/* Google Reviews Badge */}
        <div className="w-full max-w-[1240px] mx-auto bg-[#F9F9F9] rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between mb-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-[#eeeeee]">
          <div className="flex flex-col items-center md:items-start space-y-2 mb-6 md:mb-0">
            <div className="flex items-center space-x-2">
              <div className="flex items-center text-[22px] font-bold font-[family-name:var(--font-body)]">
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#EA4335]">o</span>
                <span className="text-[#FBBC05]">o</span>
                <span className="text-[#4285F4]">g</span>
                <span className="text-[#34A853]">l</span>
                <span className="text-[#EA4335]">e</span>
                <span className="text-[#5f6368] ml-1.5 font-normal">Reviews</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[18px] text-[#333333] font-normal">4.6</span>
              <div className="flex space-x-0.5">
                {[1, 2, 3, 4].map((star) => (
                  <svg
                    key={star}
                    className="w-5 h-5 text-[#FFB800] fill-current"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
                <svg
                  className="w-5 h-5 text-[#FFB800] fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <defs>
                    <linearGradient id="halfStar">
                      <stop offset="50%" stopColor="#FFB800" />
                      <stop offset="50%" stopColor="#ddd" />
                    </linearGradient>
                  </defs>
                  <path
                    fill="url(#halfStar)"
                    d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                  />
                </svg>
              </div>
              <span className="text-[#777777] text-sm">(140)</span>
            </div>
          </div>
          <a
            href="#"
            className="inline-block bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold py-2.5 px-6 rounded-[4px] text-[14px] transition-colors duration-200"
          >
            Review us on Google
          </a>
        </div>

        {/* Reviews Grid */}
        <div className="w-full max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Card 1 */}
          <div className="bg-[#F9F9F9] p-8 rounded-lg border border-[#f0f0f0] shadow-sm flex flex-col h-full">
            <div className="flex space-x-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-4 h-4 text-[#FFB800] fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <p className="text-[15px] leading-relaxed text-[#333333] font-[family-name:var(--font-body)] mb-4 flex-grow">
              We want to thank Aman and Vedika for creating the home of our dreams
              for us !! The design process was very detailed taking all aspects
              of our home...
            </p>
            <a href="#" className="text-[#888888] text-[14px] mb-6 inline-block hover:underline">
              Read more
            </a>
            <div className="flex items-center mt-auto">
              <div className="w-10 h-10 rounded-full bg-[#E8F0FE] text-[#1967D2] flex items-center justify-center font-bold text-lg mr-3 uppercase">
                P
              </div>
              <div className="flex flex-col">
                <span className="text-[14px] font-semibold text-[#333333]">Payal Malhotra</span>
                <span className="text-[12px] text-[#777777]">1 year ago</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#F9F9F9] p-8 rounded-lg border border-[#f0f0f0] shadow-sm flex flex-col h-full">
            <div className="flex space-x-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-4 h-4 text-[#FFB800] fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <p className="text-[15px] leading-relaxed text-[#333333] font-[family-name:var(--font-body)] mb-4 flex-grow">
              We did discussions with a few firms (designcafe, bonito). After
              having conversation with Aman, we felt confident. He was very
              professional...
            </p>
            <a href="#" className="text-[#888888] text-[14px] mb-6 inline-block hover:underline">
              Read more
            </a>
            <div className="flex items-center mt-auto">
              <div className="w-10 h-10 rounded-full bg-[#E8F0FE] text-[#1967D2] flex items-center justify-center font-bold text-lg mr-3 uppercase">
                N
              </div>
              <div className="flex flex-col">
                <span className="text-[14px] font-semibold text-[#333333]">Nishu Barolia</span>
                <span className="text-[12px] text-[#777777]">1 year ago</span>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#F9F9F9] p-8 rounded-lg border border-[#f0f0f0] shadow-sm flex flex-col h-full">
            <div className="flex space-x-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-4 h-4 text-[#FFB800] fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <p className="text-[15px] leading-relaxed text-[#333333] font-[family-name:var(--font-body)] mb-4 flex-grow">
              Spaces and Stories crafted a truly elegant interior design for my home. Purvee
              skydale. They have a very professional team and they delivered on
              time...
            </p>
            <a href="#" className="text-[#888888] text-[14px] mb-6 inline-block hover:underline">
              Read more
            </a>
            <div className="flex items-center mt-auto">
              {/* Using a placeholder visual for the user who in the screenshot might have a real photo or letter */}
              <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                <img 
                   src="https://avatar.vercel.sh/anjesh" 
                   alt="anjesh" 
                   className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[14px] font-semibold text-[#333333]">anjesh anand</span>
                <span className="text-[12px] text-[#777777]">10 months ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center space-x-3">
          <button className="w-1.5 h-1.5 rounded-full bg-[#111111]" aria-label="Go to slide 1"></button>
          <button className="w-1.5 h-1.5 rounded-full bg-[#CCCCCC] hover:bg-[#999999] transition-colors" aria-label="Go to slide 2"></button>
          <button className="w-1.5 h-1.5 rounded-full bg-[#CCCCCC] hover:bg-[#999999] transition-colors" aria-label="Go to slide 3"></button>
          <button className="w-1.5 h-1.5 rounded-full bg-[#CCCCCC] hover:bg-[#999999] transition-colors" aria-label="Go to slide 4"></button>
        </div>
      </div>
    </section>
  );
}