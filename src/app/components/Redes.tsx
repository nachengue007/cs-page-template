import { Key } from "react";
import { AiFillInstagram } from "react-icons/ai";
import { AiFillTikTok } from "react-icons/ai";
import { AiFillYoutube } from "react-icons/ai";
import { AiFillDiscord } from "react-icons/ai";


export function Redes(){
  const redes = [
    {
      "red": "instagram",
      "logo": AiFillInstagram,
      "url": process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM
    },
    {
      "red": "tiktok",
      "logo": AiFillTikTok,
      "url": process.env.NEXT_PUBLIC_SOCIAL_TIKTOK
    },
    {
      "red": "youtube",
      "logo": AiFillYoutube,
      "url": process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE
    },
    {
      "red": "discord",
      "logo": AiFillDiscord,
      "url": process.env.NEXT_PUBLIC_SOCIAL_DISCORD
    },
  ]
  
  return <>
    <div className="flex flex-col items-center justify-center w-full gap-6">
      <h1 className="text-2xl text-center">Nuestras redes</h1>
  
      <div className="flex flex-wrap justify-center items-center p-2 gap-4">
        {redes.map((e: any, i: Key) => (
          e.url && <a key={i} className="flex justify-center items-center w-20 h-20 bg-black hover:bg-red-500 hover:w-40 transition-all duration-300 rounded-lg" href={e.url} target='_blank'>
            <e.logo size={48} />
          </a>
        ))}
      </div>
    </div>
  </>
}