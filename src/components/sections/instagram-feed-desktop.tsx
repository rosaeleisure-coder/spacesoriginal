export default function InstagramFeedDesktop() {
  const posts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop",
      likes: "1.2K",
      comments: "24",
      type: "carousel",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?q=80&w=800&auto=format&fit=crop",
      likes: "856",
      comments: "12",
      type: "image",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=800&auto=format&fit=crop",
      likes: "2.1K",
      comments: "45",
      type: "video",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=800&auto=format&fit=crop",
      likes: "1.5K",
      comments: "32",
      type: "image",
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1616137466211-f939a420be84?q=80&w=800&auto=format&fit=crop",
      likes: "943",
      comments: "18",
      type: "carousel",
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1616486029423-aaa478965c96?q=80&w=800&auto=format&fit=crop",
      likes: "3.4K",
      comments: "89",
      type: "image",
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1595558177001-f999580e9346?q=80&w=800&auto=format&fit=crop",
      likes: "1.1K",
      comments: "22",
      type: "image",
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
      likes: "2.8K",
      comments: "56",
      type: "video",
    },
    {
      id: 9,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
      likes: "1.7K",
      comments: "29",
      type: "carousel",
    },
    {
      id: 10,
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=800&auto=format&fit=crop",
      likes: "1.3K",
      comments: "15",
      type: "image",
    },
  ];

  return (
    <section className="w-full bg-white py-12 lg:py-20 hidden md:block">
      <div className="container mx-auto px-4 sm:px-10 lg:px-[60px] max-w-[1400px]">
        {/* Instagram Header */}
        <div className="flex flex-col items-center justify-center mb-10 w-full">
          <div className="flex flex-row items-center gap-6 md:gap-10 w-full max-w-4xl justify-center">
            
            {/* User Info Group */}
            <div className="flex items-center gap-4">
              <a 
                href="https://www.instagram.com/spacesandstories.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block shrink-0 transition-opacity hover:opacity-90"
              >
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=200&auto=format&fit=crop"
                  alt="@spacesandstories.com"
                  className="w-[70px] h-[70px] rounded-full object-cover border border-border"
                />
              </a>
              <div className="flex flex-col">
                <a 
                  href="https://www.instagram.com/spacesandstories.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  <h3 className="font-sans text-xl font-bold text-[#333333] leading-tight">
                    SPACES AND STORIES | Interior Design Studio
                  </h3>
                </a>
                <a 
                  href="https://www.instagram.com/spacesandstories.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#777777] font-sans text-sm hover:underline"
                >
                  @spacesandstories.com
                </a>
              </div>
            </div>

            {/* Verticle Divider */}
            <div className="hidden md:block w-px h-10 bg-[#eeeeee]"></div>

            {/* Stats */}
            <div className="hidden md:flex items-center gap-8 text-center text-[#333333]">
              <div className="flex flex-col items-center">
                <span className="font-bold text-lg font-sans">786</span>
                <span className="text-xs text-[#777777] font-sans uppercase tracking-wide">Posts</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-bold text-lg font-sans">33.8K</span>
                <span className="text-xs text-[#777777] font-sans uppercase tracking-wide">Followers</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-bold text-lg font-sans">226</span>
                <span className="text-xs text-[#777777] font-sans uppercase tracking-wide">Following</span>
              </div>
            </div>

            {/* Verticle Divider */}
            <div className="hidden md:block w-px h-10 bg-[#eeeeee]"></div>

            {/* Follow Button */}
            <div>
              <a
                href="https://www.instagram.com/spacesandstories.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#0066FF] hover:bg-[#0052cc] text-white font-sans text-sm font-semibold px-6 py-2 rounded-[4px] transition-colors duration-200"
              >
                Follow
              </a>
            </div>

          </div>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4 lg:gap-5">
          {posts.map((post) => (
            <a
              key={post.id}
              href="https://www.instagram.com/spacesandstories.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block w-full aspect-square overflow-hidden bg-gray-100 rounded-sm cursor-pointer"
            >
              {/* Image */}
              <img
                src={post.image}
                alt="Instagram post"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              {/* Type Icon (Top Right) */}
              <div className="absolute top-2 right-2  text-white opacity-80 drop-shadow-md">
                {post.type === 'carousel' && (
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="drop-shadow-sm">
                   <path d="M21 17H23V7H21V17ZM17 19H19V5H17V19ZM15 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H15C16.1 21 17 20.1 17 19V5C17 3.9 16.1 3 15 3Z" />
                 </svg>
                )}
                {post.type === 'video' && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="drop-shadow-sm">
                    <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
                  </svg>
                )}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                <div className="flex items-center gap-2 text-white font-bold drop-shadow-sm">
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center gap-2 text-white font-bold drop-shadow-sm">
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'scaleX(-1)' }}>
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>{post.comments}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}