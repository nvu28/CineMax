'use client'
import { useEffect, useRef, useState } from "react";
import Footer from "../Component/Footer/Footer";
import Header from "../Component/Header/Header";
import axios from "axios";
import YouTube,{YouTubePlayer} from "react-youtube";
import { useRouter } from "next/navigation";


export default function WatchFilm({id}:{id:number}){
    const playerRef = useRef<YouTubePlayer | null>(null);
    const containerRef=useRef<HTMLDivElement>(null);
    const seekingRef = useRef(false);
    const seekTimeRef=useRef(0)
    const pendingRef = useRef<{ time: number; at: number } | null>(null);
    const [ready, setReady] = useState(false);

    const [playing, setPlaying] = useState(false);

    const [currentTime, setCurrentTime] = useState(0);

    const [duration, setDuration] = useState(0);

    const [seeking, setSeeking] = useState(false);
    const [seekTime, setSeekTime] = useState(0);
    const displayTime = seeking ? seekTime : currentTime;

    const [volume, setVolume] = useState(100);

    const [speed, setSpeed] = useState(1);

    const [speeds, setSpeeds] = useState<number[]>([1]);

    const [fullscreen, setFullscreen] = useState(false);

    const [muted,setMuted]=useState(true)
    
    const progress = duration > 0
    ? Math.min(
        100,
        Math.max(0, (displayTime / duration) * 100)
    )
    : 0;
        
    const THUMB_SIZE = 12;
   const fill =
    progress <= 0 ? "0%"
    : progress >= 99.9 ? "100%"
    : `calc(${progress}% + ${THUMB_SIZE * (0.5 - progress / 100)}px)`;
    const shownVolume = muted ? 0 : volume;
    const volumeFill = `calc(${shownVolume}% + ${THUMB_SIZE * (0.5 - shownVolume / 100)}px)`;
    const router = useRouter()
    const [nav,setNav]=useState("eps")
    const [trailerKey, setTrailerKey] = useState<string>();
     const [searchdata,setSearchData]=useState<Media[]>([])
     const [loading ,setLoading]=useState(true)
     const [detail,setDetail]= useState<Detail>()
     const [info,setInfo]=useState<Info>()
       const[recommend,setRecommend]=useState<Media[]>([])
     const totalEpisodes = detail?.numberOfEpisodes ?? 1;
    const episode = [
        ...Array.from({length:Math.min(50,totalEpisodes)},(_,i)=>i+1),
        ...(totalEpisodes>50?['...',totalEpisodes]:[])
    ]
    const formatTime = (seconds?:number)=>{
          const total = Math.floor(seconds||0)
        const minutes = Math.floor((total % 3600) / 60);
        const secs = total % 60;
        return `${minutes}:${String(secs).padStart(2,"0")}`;
    }
    const togglePlay=()=>{
        const player = playerRef.current;
        if(!player) return;
        if(playing){
            player.pauseVideo();
        }
        else{
            player.playVideo();
        }
    }
    const seek=(seconds:number)=>{
        const player = playerRef.current;
        if(!player) return;
        const nextTime=Math.max(0,Math.min(player.getCurrentTime()+seconds,player.getDuration()))
        player.seekTo(nextTime,true);
        setCurrentTime(nextTime)
    }
    const changeVolume=(value:number)=>{
        const player = playerRef.current;
        if(!player) return;
        setVolume(value);
        player.setVolume(value);
        if(value===0){
            player.mute();
            setMuted(true)
        }else{
            player.unMute();
            setMuted(false)
        }
    }
    const toggleMute=()=>{
         const player = playerRef.current;
        if(!player) return;
        if(muted){
             player.unMute();
            setMuted(false);
        }
        else{
            player.mute();
            setMuted(true)
        }
    } 
    const changeSpeed=(value:number)=>{
        playerRef.current?.setPlaybackRate(value);
    }
    const toggleFullscreen = async ()=>{
        try{
            if(document.fullscreenElement){
                await document.exitFullscreen();
            }else{
                await containerRef.current?.requestFullscreen()
            }
        }catch(e){
            console.error("Thiết bị không hỗ trợ toàn màn hình",e)
        }
    }
     const getRating =(vote:number)=>{
        const rating = Math.round(vote*10)/10;
        return rating;
    }
     const getDate=(date:string|null)=>{
        if(!date) return"Chưa cập nhật";
    return date?.split("-")[0]
   }

useEffect(() => {
    const interval = setInterval(() => {
        const player = playerRef.current;
        if (!player || seekingRef.current) return;

        const total = player.getDuration();
          const now = player.getCurrentTime();
          const pending = pendingRef.current;
          if (pending) {
    if (Math.abs(now - pending.time) > 1.5 && Date.now() - pending.at < 3000) return;
    pendingRef.current = null;
}
        const ended = player.getPlayerState() === 0;

        setCurrentTime(ended ? total : now);
        setDuration(total);
    }, 200);

    return () => clearInterval(interval);
}, [trailerKey]);

     useEffect(()=>{
        playerRef.current=null;
        seekingRef.current=false;
        seekTimeRef.current=0;
        setSeeking(false);
        setSeekTime(0)
        setDetail(undefined)
        setMuted(true)
        setTrailerKey(undefined)
        setInfo(undefined)
        setReady(false);
        setPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        setSpeed(1);
        const fetch=async ()=>{
        //     const chinesetv = await axios.get(
        //     "http://localhost:3001/media/country/TV/CN"
        //  )
            const detailrp = await axios.get(
                `http://localhost:3001/media/detail/${id}`
            )
           
            const info = await axios.get(
                `http://localhost:3001/person/getinfo/${id}`
            )
            const trailer=detailrp.data.trailers.find((item:Trailer)=>item.isPrimary)
            setInfo(info.data)
            setDetail(detailrp.data)
            setTrailerKey(trailer?.key)
        }
        fetch()
     },[id])
     useEffect(()=>{
    setRecommend([])
   const getRecommend=async()=>{
     if (!detail?.genres?.length) return;
    const genreIds= detail.genres.map((g)=>g.genre.id);
    const res=await axios.get( "http://localhost:3001/media/recommend",{
        params:{
            genres:genreIds.join(","),
            mediaId:detail.id
        }
    })
    setRecommend(res.data)
}
getRecommend()  
},[detail])
useEffect(()=>{
    const handlefullscreen = ()=>{
        setFullscreen(Boolean(document.fullscreenElement))
    };
    document.addEventListener("fullscreenchange",handlefullscreen)
    return ()=>{
        document.removeEventListener("fullscreenchange",handlefullscreen)
    }
},[])
     useEffect(()=>{
        const fetch=async ()=>{
            try{
                setLoading(true)
             const searchData = await axios.get(
            "http://localhost:3001/media/country/TV/CN"
         )
            setSearchData(searchData.data)
            }catch(e){
                console.error(e)
            }finally{
                setLoading(false)
            }
           
            }
          
        fetch()
        },[])
    return (
        <>
        <Header media={searchdata} bgColor="bg-[rgb(28,29,32)]"></Header>
       {detail&& <main className="px-23 bg-[rgb(17,19,25)]">
            {loading?(<div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-white/20 border-t-green-500 rounded-full animate-spin"></div></div>):
              <div className="mt-22">
                   <section className="flex ">
                  
             <div className="w-full">
                <div className="relative w-full group" ref={containerRef}>
            <div className="absolute group-hover:visible invisible transition top-5 left-5 text-2xl font-bold text-white z-20">
                <h2>{detail?.title}</h2>
            </div>
                       <YouTube key={`${id}-${trailerKey}`}
             videoId={trailerKey!}
             onReady={(e)=>{playerRef.current=e.target,setDuration(e.target.getDuration()||0),
                setSpeeds(e.target.getAvailablePlaybackRates()),e.target.setVolume(volume)
                if(muted){e.target.mute()} setReady(true)
             }}
            onStateChange={(e)=>{
                setPlaying(e.data===1);
            }}
            onPlaybackRateChange={(e)=>{
                setSpeed(e.data)
            }}
             className="relative w-full aspect-video overflow-hidden"
             iframeClassName="absolute -top-1/2 left-0 w-full h-[200%]"
             opts={{
                width:"100%",
                height:"100%",
                playerVars:{
                    autoplay:1,
                    mute:1,
                    controls:0,
                    disablekb:0,
                    fs:1,
                    rel:0,
                    playsinline:1,
                    iv_load_policy:3,
                    cc_load_policy:0
                }

             }}>
             
              </YouTube>
              <div className="absolute bottom-0 opacity-0 group-hover:opacity-100 left-0 w-full 
             ">
                <div className="progress-wrapper">
                     <input style={{
                        background: `linear-gradient(
            to right,
            #60df17 0%,
            #4bc58a ${fill},
            #303030 ${fill},
            #303030 100%
        )`
                    }} className="w-full video-progress appearance-none  cursor-pointer " type="range" min={0} max={duration||1} step="any" value={Math.min(displayTime, duration || 1)}
                    onPointerDown={() => {
                    seekingRef.current = true;
                    setSeeking(true);
                }}

                onChange={(e) => {
                    const time = Number(e.currentTarget.value);
                    seekTimeRef.current = time;
                    setSeekTime(time);
                }}
                onPointerDownCapture={(e) => {
                const value = Number(e.currentTarget.value);
                seekTimeRef.current = value;
                setSeekTime(value);
                seekingRef.current = true;
                setSeeking(true);
       }}

                onPointerUp={() => {
                     if (!seekingRef.current) return;
                    const player = playerRef.current;
                    const time = seekTimeRef.current;

                    pendingRef.current = { time, at: Date.now() };
                    player?.seekTo(time, true);
                    player?.playVideo();         
                    setCurrentTime(time);

                    seekingRef.current = false;
                    setSeeking(false);
                }}

                onPointerCancel={() => {
                    seekingRef.current = false;
                    setSeeking(false);
                }}/>
                </div>
                <div className="flex items-center px-5 justify-between mt-1">
                    <div className="flex gap-7">
                 <button onClick={togglePlay} className="  text-white   rounded-full cursor-pointer">
        {playing ? (
            <svg className="" width="25" height="25" viewBox="0 0 24 24" fill="currentColor">
                <rect x="5" y="4" width="5" height="16" rx="1" />
                <rect x="14" y="4" width="5" height="16" rx="1" />
            </svg>
        ) : (
            <svg className="" width="25" height="25" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.5 11.134C19.1667 11.519 19.1667 12.481 18.5 12.866L6.5 19.794C5.8333 20.179 5 19.698 5 18.928L5 5.072C5 4.302 5.8333 3.821 6.5 4.206L18.5 11.134Z" />
            </svg>
        )}
            </button>
            <button onClick={() => seek(-5)} className="text-white cursor-pointer">
                <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.25C17.3848 2.25 21.75 6.615 21.75 12C21.75 17.385 17.3848 21.75 12 21.75C6.6152 21.75 2.25 17.385 2.25 12C2.25 11.495 2.2883 10.994 2.3643 10.502C2.3831 10.38 2.4182 10.201 2.4492 10.048C2.4826 9.883 2.6461 9.78 2.8096 9.818C2.9387 9.849 3.083 9.884 3.1826 9.907C3.3244 9.941 3.5025 9.983 3.7168 10.033C3.818 10.057 3.9939 10.099 4.1455 10.135C4.304 10.172 4.4034 10.329 4.3721 10.489C4.3435 10.635 4.312 10.806 4.2959 10.923C4.2469 11.277 4.2217 11.637 4.2217 12C4.2217 16.296 7.7043 19.778 12 19.778C16.2957 19.778 19.7783 16.296 19.7783 12C19.7783 7.704 16.2957 4.222 12 4.222C11.0565 4.222 10.1388 4.39 9.2803 4.71L8.9268 4.852L10.208 5.968C10.3329 6.077 10.346 6.266 10.2373 6.391L9.3359 7.425C9.2271 7.55 9.038 7.563 8.9131 7.454L6.4756 5.331L6.0762 4.982C5.8265 4.765 5.8536 4.369 6.1309 4.188L6.668 3.836C8.2408 2.807 10.0803 2.25 12 2.25Z" />
                    <text x="12" y="15.2" textAnchor="middle" fontSize="9" fontWeight="bold">5</text>
                </svg>
            </button>
            <button onClick={() => seek(5)} className="text-white cursor-pointer">
        <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.25C6.6152 2.25 2.25 6.615 2.25 12C2.25 17.385 6.6152 21.75 12 21.75C17.3848 21.75 21.75 17.385 21.75 12C21.75 11.495 21.7115 10.995 21.6355 10.502C21.6177 10.387 21.5856 10.22 21.556 10.073C21.52 9.894 21.3431 9.783 21.1659 9.825C21.0434 9.854 20.9111 9.885 20.8177 9.907C20.6758 9.941 20.4975 9.983 20.283 10.033C20.187 10.056 20.0242 10.095 19.8784 10.129C19.7066 10.17 19.5987 10.34 19.6324 10.513C19.6598 10.654 19.689 10.813 19.7042 10.923C19.7533 11.277 19.7781 11.637 19.7781 12C19.7781 16.296 16.2957 19.778 12 19.778C7.7043 19.778 4.2219 16.296 4.2219 12C4.2219 7.704 7.7043 4.222 12 4.222C12.9435 4.222 13.8612 4.39 14.7198 4.71L15.0729 4.852L13.8107 5.951C13.6753 6.069 13.6612 6.274 13.7791 6.41L14.6475 7.406C14.7654 7.542 14.9707 7.556 15.106 7.438L17.5246 5.331L17.8824 5.019C18.1531 4.783 18.1236 4.354 17.8231 4.157L17.3321 3.836C15.7592 2.807 13.9197 2.25 12 2.25Z" />
                <text x="12" y="15.2" textAnchor="middle" fontSize="9" fontWeight="bold">5</text>
        </svg>
            </button>
            <div className="text-md"><span className="text-white">{formatTime(displayTime)} </span><span className="text-white/70">/ {formatTime(duration)}</span></div>
                </div>
                <div className="flex gap-7 items-center">
                    <div className="relative cursor-pointer group/speed">
                <span className="text-green-400">{speed}X</span>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 pb-5 z-20 invisible opacity-0 group-hover/speed:visible group-hover/speed:opacity-100">
                     <div className="bg-black/80 text-white/80 rounded-sm">
                           {speeds.toReversed().filter((s)=>[0.75, 1, 1.25, 1.5, 2].includes(s)).map((s, index) => (
                        <div key={index} onClick={()=>changeSpeed(s)} className="px-22 py-4 flex justify-center hover:bg-white/40 py-1 text-xs">
                            {s===speed?<span className="text-green-400">{s}X</span>:<span>{s}X</span>}
                        </div>
                    ))}
                     </div>
                    
                </div>
                </div> 
                <div className="relative group/volume mt-1">
                       <button onClick={toggleMute} className="text-white cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.4004 3.7C11.8421 3.369 12.4684 3.458 12.7998 3.9C12.9296 4.073 13 4.284 13 4.5V19.5C12.9999 20.052 12.5522 20.5 12 20.5C11.7837 20.5 11.5734 20.43 11.4004 20.3L7 17H3C2.4478 17 2.0001 16.552 2 16V8C2.0001 7.448 2.4478 7 3 7H7L11.4004 3.7ZM7.667 9H4V15H7.667L11 17.5V6.5L7.667 9Z" />
                {muted ? (
                    <path d="M15.5 9.5L20.5 14.5M20.5 9.5L15.5 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                ) : (
                    <path d="M15 4.651C18.4232 5.346 20.9999 8.372 21 12C20.9998 15.628 18.4231 18.655 15 19.35V17.291C17.308 16.638 18.9998 14.517 19 12C18.9999 9.483 17.3081 7.362 15 6.709V4.651ZM15 8.837C16.1823 9.399 16.9999 10.604 17 12C16.9999 13.396 16.1822 14.601 15 15.163V8.837Z" />
                )}
            </svg>
           </button>
           <div className="absolute pb-5 group-hover/volume:opacity-100 opacity-0 group-hover/volume:visible invisible -translate-x-1/2 left-1/2 bottom-full ">
            <div className="flex flex-col justify-center bg-black px-3 py-4 z-20  items-center gap-2 rounded-sm ">
                 <span className="text-white/90 text-sm  text-center   shrink-0 w-8">{shownVolume}%</span>
               <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={shownVolume}
        onChange={(e) => changeVolume(Number(e.target.value))}
        className="volume-vertical cursor-pointer"
        style={{
            writingMode: "vertical-lr",
            direction: "rtl",
            background: `linear-gradient(to top, #4bc58a ${volumeFill}, #303030 ${volumeFill})`
        }}
    />
            </div>
          
           </div>
                </div>  
              
           <button onClick={toggleFullscreen} className="text-white cursor-pointer">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        {fullscreen ? (
            <path
                d="M9 4.5V9H4.5M15 4.5V9H19.5M9 19.5V15H4.5M15 19.5V15H19.5"
                fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"
            />
        ) : (
            <>
                <path d="M5.5 14C5.7761 14 6 14.224 6 14.5V18H9.5C9.7761 18 10 18.224 10 18.5V19.5C10 19.776 9.7761 20 9.5 20H5C4.4477 20 4 19.552 4 19V14.5C4 14.224 4.2239 14 4.5 14H5.5Z" />
                <path d="M19.5 14C19.7761 14 20 14.224 20 14.5V19C20 19.552 19.5523 20 19 20H14.5C14.2239 20 14 19.776 14 19.5V18.5C14 18.224 14.2239 18 14.5 18H18V14.5C18 14.224 18.2239 14 18.5 14H19.5Z" />
                <path d="M9.5 4C9.7761 4 10 4.224 10 4.5V5.5C10 5.776 9.7761 6 9.5 6H6V9.5C6 9.776 5.7761 10 5.5 10H4.5C4.2239 10 4 9.776 4 9.5V5C4 4.448 4.4477 4 5 4H9.5Z" />
                <path d="M19 4C19.5523 4 20 4.448 20 5V9.5C20 9.776 19.7761 10 19.5 10H18.5C18.2239 10 18 9.776 18 9.5V6H14.5C14.2239 6 14 5.776 14 5.5V4.5C14 4.224 14.2239 4 14.5 4H19Z" />
            </>
        )}
    </svg>
        </button>
                </div>
                </div>
              

                  
                    
              </div>
                </div>
              

              <div className="bg-[rgb(26,28,34)] px-10 py-[10px] text-white/60 text-sm flex justify-between gap-5">
                   <div className="flex items-center gap-5">
                    <div className="flex items-center gap-1 cursor-pointer">
                    <img className="w-6 h-6" alt="img" src="https://pic1.iqiyipic.com/lequ/intl/explorer/test/20220309/icon_watch_gray@2x.png"></img>
                   <span>Sưu tập</span>
                   </div>
                   <div className="flex items-center gap-1">
                      <svg className="fill:white/20" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" ><g id="icon/分享" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><rect x="0" y="0" width="24" height="24"></rect><path d="M8.5,10 L7.14285714,10 L7.14285714,10 L7.14285714,19 L17.8571429,19 L17.8571429,10 L16.5,10 C16.2238576,10 16,9.77614237 16,9.5 L16,8.5 C16,8.22385763 16.2238576,8 16.5,8 L18.9285714,8 L18.9285714,8 C19.5203051,8 20,8.44771525 20,9 L20,20 C20,20.5522847 19.5203051,21 18.9285714,21 L6.07142857,21 C5.47969491,21 5,20.5522847 5,20 L5,9 C5,8.44771525 5.47969491,8 6.07142857,8 L8.5,8 C8.77614237,8 9,8.22385763 9,8.5 L9,9.5 C9,9.77614237 8.77614237,10 8.5,10 Z" id="路径" fill="#acacac" fillRule="nonzero"></path><path d="M12.02,4 L12.98,4 C13.2671881,4 13.5,4.23281193 13.5,4.52 L13.5,13.5 C13.5,13.7761424 13.2761424,14 13,14 L12,14 C11.7238576,14 11.5,13.7761424 11.5,13.5 L11.5,4.52 C11.5,4.23281193 11.7328119,4 12.02,4 Z" id="矩形" fill="#acacac"></path><path d="M12.5319707,2.00411342 L12.6198987,2.01706646 C12.7067945,2.03756742 12.7895557,2.08073685 12.8588387,2.14679722 L12.876344,2.16430255 L12.876344,2.16430255 L15.8756351,5.30990884 C16.0671764,5.51079419 16.0671764,5.82670084 15.8756351,6.02758619 L15.1070136,6.83370353 C14.9088325,7.04155258 14.57968,7.04938998 14.3718309,6.85120885 C14.3658577,6.84551349 14.360021,6.83967673 14.3543256,6.83370353 L12.5,4.888 L10.6456744,6.83370353 C10.4474933,7.04155258 10.1183408,7.04938998 9.91049173,6.85120885 L9.8929864,6.83370353 L9.8929864,6.83370353 L9.12436493,6.02758619 C8.9328236,5.82670084 8.9328236,5.51079419 9.12436493,5.30990884 L12.123656,2.16430255 C12.2337566,2.04883085 12.3842805,1.99509115 12.5319707,2.00411342 Z" id="形状结合" fill="#acacac"></path></g></svg>   
                   <span>Chia sẻ</span>
                   </div>
                   </div>
                   <div className="flex items-center gap-5">
                    <div className="flex gap-1 items-center">
                     <img className="w-6 h-6" alt="img" src="https://pic2.iqiyipic.com/lequ/intl/explorer/prod/20220511/TV-normal@2x.png" ></img>
                     <span>Xem trên tivi</span>
                   </div>
                   <div className="flex items-center gap-1">
                    <img className="w-6 h-6" alt="img" src="https://pic1.iqiyipic.com/lequ/intl/explorer/test/20220309/icon_download_gray@2x.png"></img>
                     <span>Chiếu ở thiết bị đầu cuối khách hàng</span>
                   </div>
                   </div>
              </div>
             </div>
             
             <div className=" shrink-0  bg-[rgb(26,28,34)]">
             {detail.mediaType==="TV"?(<>
               <div className=" h-fit px-4 py-3 text-white  border-b border-b-white/20">
                 <h2 className="mt-2 text-xl font-bold break-words max-w-62">{detail.title}</h2>
                 <div className="select-none text-sm w-full text-white/50 flex gap-6 mt-8">
                    <div onClick={()=>setNav("eps")} className={`relative flex items-center cursor-pointer ${nav==="eps"?"text-green-500 hover:text-green-500":"hover:text-white/90"} `}>
                        
                    <span
                className={`inline-flex w-5 h-5 items-end justify-center gap-[3px] transition-colors duration-300 ${
                    nav === "eps" ? "text-[#1CC749]" : "text-white"
                }`}
                >
                <svg
                    className="w-4 h-4 "
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 40 40"
                    width={20}
                    height={20}
                    preserveAspectRatio="xMidYMid meet"
                >
                    <g transform="translate(10, 24)">
                    <path
                        className='sound-bar sound-bar-1'
                        style={{
                        transformBox: "fill-box",
                        transformOrigin: "center bottom",
                        }}
                        fill="currentColor"
                        d="M-2,-8.604133605957031 C-2.552999973297119,-8.604133605957031 -3,-8.156133651733398 -3,-7.604133129119873 L-3,7 C-3,7.552999973297119 -2.552999973297119,8 -2,8 L2,8 C2.552000045776367,8 3,7.552999973297119 3,7 L3,-7.604133129119873 C3,-8.156133651733398 2.552000045776367,-8.604133605957031 2,-8.604133605957031 Z"
                    />
                    </g>

                    
                    <g transform="translate(20, 20)">
                    <path
                        className="sound-bar sound-bar-2"
                        style={{
                        transformBox: "fill-box",
                        transformOrigin: "center bottom",
                        }}
                        fill="currentColor"
                        d="M-2,0.3472760021686554 C-2.552999973297119,0.3472760021686554 -3,0.7952759861946106 -3,1.347275972366333 L-3,11 C-3,11.553000450134277 -2.552999973297119,12 -2,12 L2,12 C2.552000045776367,12 3,11.553000450134277 3,11 L3,1.347275972366333 C3,0.7952759861946106 2.552000045776367,0.3472760021686554 2,0.3472760021686554 Z"
                    />
                    </g>

                
                    <g transform="translate(30, 28)">
                    <path
                        className="sound-bar sound-bar-3"
                        style={{
                        transformBox: "fill-box",
                        transformOrigin: "center bottom",
                        }}
                        fill="currentColor"
                        d="M-2,-15.650142669677734 C-2.552999973297119,-15.650142669677734 -3,-15.202142715454102 -3,-14.650142669677734 L-3,3 C-3,3.552999973297119 -2.552999973297119,4 -2,4 L2,4 C2.552000045776367,4 3,3.552999973297119 3,3 L3,-14.650142669677734 C3,-15.202142715454102 2.552000045776367,-15.650142669677734 2,-15.650142669677734 Z"
                    />
                    </g>
                </svg>
                </span>
                      <span>Chọn tập</span>
                      <span className={`absolute ${nav==="eps"?"opacity-100":"opacity-0"} -bottom-[13px] left-0 inline-block bg-green-500 w-full h-[2px] `}></span>
                    </div>

                    <div onClick={()=>setNav("nd")}  className={`relative cursor-pointer ${nav==="nd"?"text-green-500 hover:text-green-500":"hover:text-white/90"} `}><span>Nội dung đặc sắc</span>
                       <span className={`absolute ${nav==="nd"?"opacity-100":"opacity-0"} -bottom-[13px] left-0 inline-block bg-green-500 w-full h-[2px] `}></span>
                    </div>
                 </div>
             </div>
             {nav=="eps"?(<div className="text-white/50 max-h-[500px] overflow-y-auto video-scroll text-xs p-4 gap-5 flex flex-col ">
                <span className="text-white/90 mt-2">Danh sách xem 1-{totalEpisodes}</span>
                <span>Thành viên VIP xem toàn tập</span>
                <div className="grid grid-cols-5 gap-3">
                    {episode.map((e,index)=>
                    <button className="hover:text-green-400 text-lg cursor-pointer bg-[rgb(35,37,43)] rounded-xs w-10 h-10 text-sm font-400 text-white" key={index}>
                         {e}
                    </button>
                 )}
                </div>
                 
             </div>):(<>
             <div className="px-4 py-3 text-white/80 text-sm  flex items-center gap-2">
                <img className="w-28 h-16 rounded-sm" src={`https://image.tmdb.org/t/p/w1280/${detail.backdropPath}`} alt="" />
               <span className="w-33">{detail.title}</span>
             </div>
             </>)}
             </>
             ):(<>
               <div className="mt-2 h-fit  max-h-[600px] overflow-y-auto video-scroll text-white pt-3">
                 <h2 className="text-xl px-4 font-bold break-words max-w-62">{detail.title}</h2>
                 <div className="flex text-xs mt-5 items-center text-white/90 gap-2 px-4 py-2 hover:bg-[rgb(45,46,49)]">
                    <img className="w-28 h-16 rounded-sm" src={`https://image.tmdb.org/t/p/w1280${detail?.backdropPath}`} alt="" />
                    <span className="w-32 text-green-500">{detail.title}</span>  
                    </div>
                    <div className="text-white/60 text-xs mt-3">
                        <span className="px-4">Đề xuất liên quan</span>
                        {recommend.map((recommend)=>(
                            <div key={recommend.id} onClick={()=>router.push(`/watchFilm?id=${recommend.id}`)} className="cursor-pointer flex text-xs mt-2 items-center px-4 py-2 text-white/90 gap-2 hover:bg-[rgb(45,46,49)] hover:text-green-500">
                                <img className="w-28 h-16 rounded-sm" src={`https://image.tmdb.org/t/p/w1280${recommend?.backdropPath}`} alt="" />
                                 <span className="w-32">{recommend.title}</span>    
                            </div>
                        ))}
                    </div>
               
                 <div>

                 </div>
             </div>
             </>)}  
             </div>
             
             </section>
             <section className="mt-5">
                   <div className="text-white">
                      <h2 className="text-2xl font-bold">{detail.title}</h2>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                            <svg className="" width="16px" height="16px" viewBox="0 0 28 27" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="V1.12.0_UI_4391_Watch-Page-Add-Rating" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="4391-6_1920_info" transform="translate(-948.000000, -906.000000)" fill="#1CC749" fillRule="nonzero"><g id="Group-10-Copy-10" transform="translate(906.000000, 880.000000)"><g id="ic/star_green" transform="translate(40.000000, 24.000000)"><path d="M16.7983826,2.56356746 L19.7968803,11.2875241 L29.1657516,11.3941138 C29.9719564,11.4033379 30.3057022,12.4128653 29.6590696,12.8853446 L22.1424877,18.3829131 L24.9344802,27.1724634 C25.17436,27.9288402 24.3014061,28.55198 23.643301,28.0938493 L16.0005215,22.7674392 L8.35669898,28.0928244 C7.69963687,28.5509551 6.82563997,27.9267904 7.06551979,27.1714385 L9.85751226,18.3818882 L2.34093036,12.8843197 C1.69429781,12.4118404 2.02804364,11.402313 2.83424842,11.3930889 L12.2031197,11.2864992 L15.2016174,2.56254256 C15.4602704,1.81231509 16.5407725,1.81231509 16.7983826,2.56356746 Z" id="Star"></path></g></g></g></g></svg>
                        <span className="text-lg font-bold text-green-500 mt-[2px]">{getRating(detail.voteAverage)}</span>
                        </div>
                         <span className="inline-block w-[2px]  bg-white/9 h-3"></span>
                         <span className="text-white text-sm">{getDate(detail.releaseDate||detail.firstAirDate)}</span>
                               <span className="inline-block w-[2px]  bg-white/9 h-3"></span>
                           <span className="text-white text-sm">{detail.mediaType==="TV"?(`${detail.numberOfEpisodes} tập`):(`${detail.runtimeMinutes?(`${detail.runtimeMinutes} phút`):(``)}`)}</span>    
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                            {detail.countries.map((i)=>(<span key={i.country.name} className="text-white bg-[#2D2F33] px-[4px] rounded-xs text-xs py-[2px]">{i.country.name}</span>))}
                        {detail.genres.map((i)=>( <span key={i.genre.name} className="text-white bg-[#2D2F33] px-[4px] rounded-xs text-xs py-[2px]">{i.genre.name}</span>))}
                         </div>
                         <div className="mt-3">
                            
                            <p className="text-white text-sm line-clamp-1">
                              <span className="text-sm float-left text-white/70 mr-1">Miêu tả: </span>
                              <span>{detail.overview}</span>  </p>
                         </div>
                         <div className="flex gap-3">
                            {[...detail.directors,...detail.cast].map((i)=>(
                                <div key={i.person.id} className="flex flex-col items-center">
                                     <img src={`https://image.tmdb.org/t/p/w500${i.person?.profilePath}`} alt={i.person.name} />
                                <span className="text-white bg-[#2D2F33] px-[4px] rounded-xs text-xs py-[2px]">{i.person.name}</span>
                                </div>
                                
                            ))}
                         </div>
                   </div>
             </section>
              </div>
             
             
             
             }
           
            
            
        
        </main>}
        <Footer></Footer>
        </>
    )
}