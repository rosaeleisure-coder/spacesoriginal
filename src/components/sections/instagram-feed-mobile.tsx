import React from "react";
import Image from "next/image";
import { Heart, MessageCircle } from "lucide-react";

const INSTAGRAM_PROFILE = {
  name: "SPACES AND STORIES",
  username: "@spacesandstories.com",
  avatar: "https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Fscontent-sea5-1.cdninstagram.com%2Fv%2Ft51.2885-19%2F428501867_918222129947403_193474195329591480_n.jpg%3Fstp%3Ddst-jpg_e0_s150x150_tt6%26efg%3DeyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby40NjcuYzIifQ%26_nc_ht%3Dscontent-sea5-1.cdninstagram.com%26_nc_cat%3D103%26_nc_oc%3DQ6cZ2QHbPDN4yFCi3GX8fAWK_wVsOuh763T4SeUlCRGZCGT4WNsS8z9XrOr4syImewJ5h5g%26_nc_ohc%3D5k8IUDummIoQ7kNvwH5somP%26_nc_gid%3Dv6b-fywlnQYwurAxpjEXXQ%26edm%3DAO4kU9EBAAAA%26ccb%3D7-5%26ig_cache_key%3DGGtrihkLY_E-HkMDALgo023BW68CbkULAAAB1501500j-ccb7-5%26oh%3D00_AflghWe5gK3mgDNuBQ293Id4ky93-7YoEP9ZeseBpUjg9Q%26oe%3D694094AD%26_nc_sid%3D164c1d",
  posts: "786",
  followers: "33.8K",
  following: "226",
  url: "https://www.instagram.com/spacesandstories.com",
};

const POSTS = [
  {
    id: "DOIb1iYEsTm",
    url: "https://www.instagram.com/p/DOIb1iYEsTm",
    image: "https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Fscontent-vie1-1.cdninstagram.com%2Fv%2Ft51.82787-15%2F540557303_18406514923114014_3145959582435816324_n.jpg%3Fstp%3Ddst-jpg_e35_tt6%26_nc_cat%3D107%26ig_cache_key%3DMzcxMzM0MDMwNjM5MDkzMzk4MA%253D%253D.3-ccb7-5%26ccb%3D7-5%26_nc_sid%3D58cdad%26efg%3DeyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTM0Ni5zZHIuQzMifQ%253D%253D%26_nc_ohc%3DI9MDvxhshKsQ7kNvwELWo_R%26_nc_oc%3DAdmU-BaRW5PGNygU2K5PXqNQ90JtJx8NYApPZemMJG0F0Wzomhem5hwsLKcsAnGRv3k%26_nc_ad%3Dz-m%26_nc_cid%3D0%26_nc_zt%3D23%26se%3D7%26_nc_ht%3Dscontent-vie1-1.cdninstagram.com%26_nc_gid%3D7v7KrMGbLf9i9jUOl8QnWA%26oh%3D00_Aflfob7z_ySiFlmeZqQN-jkx3fUoVhwp-PFIoRVpOaZgcQ%26oe%3D69409534",
    likes: "1.3K",
    comments: "4",
    caption: "Big moment for Spaces and Stories! Our Wabi-Sabi inspired Bengaluru villa just got featured in Architectural Digest with the line — “This Bengaluru villa reimagines Wabi Sabi through a contemporary lens” Check out the full story — link in bio! . . . . #ArchitecturalDigest #FeaturedInAD #Spaces and StoriesInteriors",
    type: "video"
  },
  {
    id: "DL_uwjqSQMc",
    url: "https://www.instagram.com/p/DL_uwjqSQMc",
    image: "https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Fscontent-vie1-1.cdninstagram.com%2Fv%2Ft51.82787-15%2F519675949_18399197911114014_7436704078240036303_n.jpg%3Fstp%3Ddst-jpg_e35_p1080x1080_tt6%26_nc_cat%3D100%26ig_cache_key%3DMzY3NDg2MTQ2NzkyMjQwMDAyOA%253D%253D.3-ccb7-5%26ccb%3D7-5%26_nc_sid%3D58cdad%26efg%3DeyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%253D%253D%26_nc_ohc%3DXi8_S6vLNFMQ7kNvwFiQTMb%26_nc_oc%3DAdmdhCyBIrdWJeBGBjpPWKF-14q7lmfHPsNHolq__fdsBmijinHbbVZ_etrRBuUKkIs%26_nc_ad%3Dz-m%26_nc_cid%3D0%26_nc_zt%3D23%26_nc_ht%3Dscontent-vie1-1.cdninstagram.com%26_nc_gid%3D7v7KrMGbLf9i9jUOl8QnWA%26oh%3D00_AfmqjnFoeB7rE4iv8eDR__GufjilOKkIe81zq7onsSyx3g%26oe%3D6940752C",
    likes: "856",
    comments: "12",
    caption: "Hello from @amanthakur.xyz and @vedika_modi5 …… What design vibe catches your attention the most?",
    type: "image"
  },
  // Duplicate posts to simulate carousel behavior for demo purposes
  {
    id: "DOIb1iYEsTm_copy",
    url: "https://www.instagram.com/p/DOIb1iYEsTm",
    image: "https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Fscontent-vie1-1.cdninstagram.com%2Fv%2Ft51.82787-15%2F540557303_18406514923114014_3145959582435816324_n.jpg%3Fstp%3Ddst-jpg_e35_tt6%26_nc_cat%3D107%26ig_cache_key%3DMzcxMzM0MDMwNjM5MDkzMzk4MA%253D%253D.3-ccb7-5%26ccb%3D7-5%26_nc_sid%3D58cdad%26efg%3DeyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTM0Ni5zZHIuQzMifQ%253D%253D%26_nc_ohc%3DI9MDvxhshKsQ7kNvwELWo_R%26_nc_oc%3DAdmU-BaRW5PGNygU2K5PXqNQ90JtJx8NYApPZemMJG0F0Wzomhem5hwsLKcsAnGRv3k%26_nc_ad%3Dz-m%26_nc_cid%3D0%26_nc_zt%3D23%26se%3D7%26_nc_ht%3Dscontent-vie1-1.cdninstagram.com%26_nc_gid%3D7v7KrMGbLf9i9jUOl8QnWA%26oh%3D00_Aflfob7z_ySiFlmeZqQN-jkx3fUoVhwp-PFIoRVpOaZgcQ%26oe%3D69409534",
    likes: "1.3K",
    comments: "4",
    caption: "Big moment for Spaces and Stories! Our Wabi-Sabi inspired Bengaluru villa just got featured in Architectural Digest...",
    type: "video"
  },
  {
    id: "DL_uwjqSQMc_copy",
    url: "https://www.instagram.com/p/DL_uwjqSQMc",
    image: "https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Fscontent-vie1-1.cdninstagram.com%2Fv%2Ft51.82787-15%2F519675949_18399197911114014_7436704078240036303_n.jpg%3Fstp%3Ddst-jpg_e35_p1080x1080_tt6%26_nc_cat%3D100%26ig_cache_key%3DMzY3NDg2MTQ2NzkyMjQwMDAyOA%253D%253D.3-ccb7-5%26ccb%3D7-5%26_nc_sid%3D58cdad%26efg%3DeyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%253D%253D%26_nc_ohc%3DXi8_S6vLNFMQ7kNvwFiQTMb%26_nc_oc%3DAdmdhCyBIrdWJeBGBjpPWKF-14q7lmfHPsNHolq__fdsBmijinHbbVZ_etrRBuUKkIs%26_nc_ad%3Dz-m%26_nc_cid%3D0%26_nc_zt%3D23%26_nc_ht%3Dscontent-vie1-1.cdninstagram.com%26_nc_gid%3D7v7KrMGbLf9i9jUOl8QnWA%26oh%3D00_AfmqjnFoeB7rE4iv8eDR__GufjilOKkIe81zq7onsSyx3g%26oe%3D6940752C",
    likes: "856",
    comments: "12",
    caption: "Hello from @amanthakur.xyz and @vedika_modi5 …… What design vibe catches your attention the most?",
    type: "image"
  }
];

export default function InstagramFeedMobile() {
  return (
    <section className="bg-background py-16 px-4 md:px-8 lg:hidden block">
      <div className="max-w-md mx-auto w-full bg-white rounded-xl shadow-sm border border-border overflow-hidden">
        {/* Header Section */}
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 shrink-0">
                <div className="absolute inset-0 rounded-full border border-gray-100 overflow-hidden">
                  <Image
                    src={INSTAGRAM_PROFILE.avatar}
                    alt={INSTAGRAM_PROFILE.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <a 
                  href={INSTAGRAM_PROFILE.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-foreground text-sm hover:underline decoration-1 underline-offset-2"
                >
                  {INSTAGRAM_PROFILE.name}
                </a>
                <a 
                  href={INSTAGRAM_PROFILE.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-secondary-foreground"
                >
                  {INSTAGRAM_PROFILE.username}
                </a>
              </div>
            </div>
            
            <a
              href={INSTAGRAM_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0095f6] hover:bg-[#0085db] text-white px-5 py-1.5 rounded-lg text-sm font-semibold transition-colors duration-200 flex items-center gap-1.5"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="opacity-90">
                <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Follow
            </a>
          </div>

          <div className="flex justify-between items-center px-2 py-3 border-t border-b border-gray-100">
            <div className="text-center">
              <div className="font-bold text-foreground text-sm">{INSTAGRAM_PROFILE.posts}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">Posts</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-foreground text-sm">{INSTAGRAM_PROFILE.followers}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">Followers</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-foreground text-sm">{INSTAGRAM_PROFILE.following}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">Following</div>
            </div>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="pb-6">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 px-4 pb-4 -mx-0 hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {POSTS.map((post) => (
              <a 
                href={post.url} 
                key={post.id}
                target="_blank"
                rel="noopener noreferrer"
                className="relative shrink-0 w-[80%] aspect-[4/5] rounded-lg overflow-hidden snap-center group border border-gray-100/50"
              >
                <Image
                  src={post.image}
                  alt={post.caption}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 80vw, 300px"
                />
                
                {/* Type Indicator Icon */}
                <div className="absolute top-3 right-3 z-10">
                  {post.type === 'video' && (
                     <svg className="w-6 h-6 text-white drop-shadow-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                       <path d="M23 7l-7 5 7 5V7z" fill="currentColor" fillOpacity="0.5"/>
                       <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                     </svg>
                  )}
                  {post.type === 'carousel' && (
                     <svg className="w-6 h-6 text-white drop-shadow-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                       <rect x="2" y="2" width="16" height="16" rx="2" stroke="white" />
                       <path d="M6 6L22 22" stroke="transparent" /> 
                       <path d="M22 6L22 22L6 22" stroke="white" strokeLinejoin="round" fill="currentColor" fillOpacity="0.5"/>
                     </svg>
                  )}
                </div>

                {/* Hover/Touch Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <Heart className="w-6 h-6 fill-white" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white font-bold">
                    <MessageCircle className="w-6 h-6 fill-white" />
                    <span>{post.comments}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
          
          <div className="flex justify-center gap-1.5 mt-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary/40"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-primary/20"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-primary/20"></div>
          </div>
        </div>
      </div>
    </section>
  );
}