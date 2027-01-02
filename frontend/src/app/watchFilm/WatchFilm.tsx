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
     const[showFullOverview,setShowFullOverview]=useState(false)
     const [hoverIndex, setHoverIndex] = useState<number>(0);
       const[recommend,setRecommend]=useState<Media[]>([])
     const totalEpisodes = detail?.numberOfEpisodes ?? 1;
      
    const episode = [
        ...Array.from({length:Math.min(50,totalEpisodes)},(_,i)=>i+1),
        ...(totalEpisodes>50?['...',totalEpisodes]:[])
    ]
    const[currentIndexCa,setCurrentIndexCa]=useState(0);
    const[currentIndexRc,setCurrentIndexRc]=useState(0);
    const totalcast = [...(detail?.directors??[]),...(detail?.cast??[])]
    const  recommendations = recommend.slice(currentIndexRc, currentIndexRc + 6);
     const infocast=totalcast.slice(currentIndexCa,currentIndexCa+6);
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
        setPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        setSpeed(1);
        setLoading(true)
        setShowFullOverview(false)
        setHoverIndex(0)
        const fetch=async ()=>{
            try{
           const searchData = await axios.get(
            "http://localhost:3001/media/country/TV/CN"
         )
            const detailrp = await axios.get(
                `http://localhost:3001/media/detail/${id}`
            )
           
            const trailer=detailrp.data.trailers.find((item:Trailer)=>item.isPrimary)
            setDetail(detailrp.data)
            setSearchData(searchData.data)
            setTrailerKey(trailer?.key)}
            catch(e){
                console.error(e)
            }finally{
                setLoading(false)
            }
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
    return (
        <>
        <Header media={searchdata} bgColor="bg-[rgb(28,29,32)]"></Header>
       {loading?( <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-white/20 border-t-green-500 rounded-full animate-spin"></div></div>):detail&& <main className="px-23 bg-[rgb(17,19,25)]">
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
                if(muted){e.target.mute()} 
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
                        <div key={s} onClick={()=>changeSpeed(s)} className="px-22 py-4 flex justify-center hover:bg-white/40 py-1 text-xs">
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
                    <button className="hover:text-green-400 text-lg cursor-pointer bg-[rgb(35,37,43)] rounded-xs w-10 h-10 text-sm font-400 text-white" key={`${e}-${index}`}>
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
             <section className="mt-7 flex">
                   <div className="text-white w-full mr-18">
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
                            {detail.countries.map((i)=>(<span key={i.country.id} className="text-white bg-[#2D2F33] px-[4px] rounded-xs text-xs py-[2px]">{i.country.name}</span>))}
                        {detail.genres.map((i)=>( <span key={i.genre.id} className="text-white bg-[#2D2F33] px-[4px] rounded-xs text-xs py-[2px]">{i.genre.name}</span>))}
                         </div>
                         <div className="mt-3 relative w-fit pb-5 border-b border-b-white/20">
                            
                            <div className={`text-white relative text-sm flex-wrap ${!showFullOverview?"line-clamp-2":""}`}>
                              <span className="text-sm float-left text-white/70 mr-1">Miêu tả: </span>
                              <p>{detail.overview}</p>
                               <div onClick={()=>setShowFullOverview(prev=>!prev)} className={`absolute pl-10 items-center cursor-pointer flex gap-1 ${!showFullOverview?"bottom-0":"-bottom-2"} right-0 bg-[linear-gradient(90deg,rgba(17,19,25,0)_0%,rgb(17,19,25)_20%)]`}>
                                 <span className="hover:text-green-500">{showFullOverview?"Thu gọn giới thiệu":"Hiển thị thêm"}</span>  
                                        <svg className={`${showFullOverview?"rotate-180":""} transition-transform duration-300`} width="12px" height="12px" viewBox="0 0 12 12" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="UI" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="1024/tab01" transform="translate(-532.000000, -407.000000)" fillRule="nonzero"><g id="上部分" transform="translate(64.000000, 0.000000)"><g id="05-地区/配音/人员/简介" transform="translate(0.000000, 266.000000)"><g id="more" transform="translate(0.000000, 72.000000)"><g id="编组" transform="translate(468.500000, 68.000000)"><path d="M9.65685425,3.15685425 L9.65685425,4.07685425 C9.65690688,4.35299662 9.43304925,4.57685425 9.15690688,4.57685425 C9.15688933,4.57685425 9.15687179,4.57685425 9.15685425,4.57680162 L3.57685425,4.57621425 L3.57685425,4.57621425 L3.57685425,10.1568542 C3.57685425,10.4329966 3.35299662,10.6568542 3.07685425,10.6568542 L2.15685425,10.6568542 C1.88071187,10.6568542 1.65685425,10.4329966 1.65685425,10.1568542 L1.65685425,3.93685425 L1.65685425,3.93685425 C1.65685425,3.2620627 2.17901604,2.70922857 2.84132635,2.66036512 L9.15685432,2.65711181 C9.43299652,2.65671207 9.65696943,2.88045435 9.65711168,3.15659669 C9.65711173,3.15668254 9.65711175,3.15676839 9.65685425,3.15685425 Z" id="路径" fillOpacity="0.702969638" fill="#000000" transform="translate(5.656854, 6.656854) scale(-1, 1) rotate(-135.000000) translate(-5.656854, -6.656854) "></path><path d="M9.65685425,2.15685425 L9.65685425,3.07685425 C9.65690688,3.35299662 9.43304925,3.57685425 9.15690688,3.57685425 C9.15688933,3.57685425 9.15687179,3.57685425 9.15685425,3.57680162 L3.57685425,3.57621425 L3.57685425,3.57621425 L3.57685425,9.15685425 C3.57685425,9.43299662 3.35299662,9.65685425 3.07685425,9.65685425 L2.15685425,9.65685425 C1.88071187,9.65685425 1.65685425,9.43299662 1.65685425,9.15685425 L1.65685425,2.93685425 L1.65685425,2.93685425 C1.65685425,2.2620627 2.17901604,1.70922857 2.84132635,1.66036512 L9.15685432,1.65711181 C9.43299652,1.65671207 9.65696943,1.88045435 9.65711168,2.15659669 C9.65711173,2.15668254 9.65711175,2.15676839 9.65685425,2.15685425 Z" id="路径备份" fill="#1CC749" transform="translate(5.656854, 5.656854) scale(-1, 1) rotate(-135.000000) translate(-5.656854, -5.656854) "></path></g></g></g></g></g></g></svg>          
                              </div>
                            </div>
                             
                            {infocast.length>0?(
                             <div className="grid grid-cols-6 relative gap-11 mb-3 mt-10 h-fit">
                            {infocast.map((i)=>(
                                <div key={i.person.id} className="flex cursor-pointer hover:scale-110 group flex-col w-fit justify-center items-center gap-2">
                                     <img className="w-32 shrink-0 object-cover group-hover:border-2 group-hover:border-green-500 h-32 aspect-square" style={{borderRadius:"100%"}} src={i.person.profilePath?`https://image.tmdb.org/t/p/w500${i.person?.profilePath}`:"/icon/avatardefault.jpg"} alt={i.person.name} />
                                <span className="text-white group-hover:text-green-500 rounded-xs text-xs w-fit">{i.person.name}</span>
                                <span className="text-xs text-white/70">{i.department==="Directing"?"Đạo diễn":"Diễn viên chính"}</span>
                                </div>     
                           ))}
                              
                             {currentIndexCa>0  &&  <button onClick={()=>setCurrentIndexCa((prev)=>Math.max(0, prev - 6))} className="absolute group z-30 -left-12 top-[35%] -translate-y-1/2 cursor-pointer"><svg width="25px" height="35px" viewBox="0 0 29 39" transform="rotate(180)" version="1.1" xmlns="http://www.w3.org/2000/svg"><defs><path d="M1001.5057,187.169783 L1001.5057,189.489783 C1001.50581,190.042067 1001.05809,190.489783 1000.50581,190.489783 C1000.50577,190.489783 1000.50573,190.489783 1000.5057,190.489677 L987.8257,190.488343 L987.8257,190.488343 L987.8257,203.169783 C987.8257,203.722067 987.377985,204.169783 986.8257,204.169783 L984.5057,204.169783 C983.953415,204.169783 983.5057,203.722067 983.5057,203.169783 L983.5057,189.049783 L983.5057,189.049783 C983.5057,187.531502 984.680564,186.287625 986.170762,186.177682 L986.3857,186.169783 L989.447804,186.169783 L1000.5057,186.169783 C1001.05798,186.169783 1001.5057,186.617498 1001.5057,187.169783 Z" id="path-arrow-focus"></path><filter x="-61.1%" y="-61.1%" width="222.2%" height="222.2%" filterUnits="objectBoundingBox" id="filter-2"><feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology><feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset><feGaussianBlur stdDeviation="3.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur><feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix></filter></defs><g id="控件" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="Banner/1024备份" transform="translate(-982.000000, -175.000000)" fillRule="nonzero"><g id="箭头+阴影" transform="translate(992.505700, 195.169783) scale(-1, 1) rotate(-45.000000) translate(-992.505700, -195.169783) "><use fill="black" fillOpacity="1" filter="url(#filter-2)" href="#path-arrow-focus"></use><path strokeOpacity="0.157501434" stroke="#000000" strokeWidth="0.5" d="M1000.5057,185.919783 C1000.85088,185.919783 1001.16338,186.059694 1001.38958,186.285899 C1001.61579,186.512105 1001.7557,186.824605 1001.7557,187.169783 L1001.7557,187.169783 L1001.7557,189.489735 C1001.75576,189.8085 1001.63646,190.099384 1001.4401,190.320201 C1001.23827,190.547158 1000.95495,190.699931 1000.63615,190.733049 L1000.63615,190.733049 L988.0757,190.738239 L988.0757,203.169783 C988.0757,203.51496 987.935789,203.82746 987.709583,204.053666 C987.483378,204.279871 987.170878,204.419783 986.8257,204.419783 L986.8257,204.419783 L984.5057,204.419783 C984.160522,204.419783 983.848022,204.279871 983.621816,204.053666 C983.395611,203.82746 983.2557,203.51496 983.2557,203.169783 L983.2557,203.169783 L983.2557,189.049783 C983.2557,188.227768 983.57259,187.479774 984.09084,186.921263 C984.614966,186.356419 985.345098,185.985505 986.161672,185.927687 L986.161672,185.927687 Z" className="fill-white/70 group-hover:fill-white" fillRule="evenodd"></path></g></g></g></svg></button>}
                           {currentIndexCa + 6 < totalcast.length&&  <button onClick={()=>setCurrentIndexCa((prev)=>Math.min(prev + 6, Math.max(0, totalcast.length - 6)))} className="absolute group -right-12 top-[35%] -translate-y-1/2 z-30 cursor-pointer"><svg width="25px" height="35px" viewBox="0 0 29 39" version="1.1" xmlns="http://www.w3.org/2000/svg"><defs><path d="M1001.5057,187.169783 L1001.5057,189.489783 C1001.50581,190.042067 1001.05809,190.489783 1000.50581,190.489783 C1000.50577,190.489783 1000.50573,190.489783 1000.5057,190.489677 L987.8257,190.488343 L987.8257,190.488343 L987.8257,203.169783 C987.8257,203.722067 987.377985,204.169783 986.8257,204.169783 L984.5057,204.169783 C983.953415,204.169783 983.5057,203.722067 983.5057,203.169783 L983.5057,189.049783 L983.5057,189.049783 C983.5057,187.531502 984.680564,186.287625 986.170762,186.177682 L986.3857,186.169783 L989.447804,186.169783 L1000.5057,186.169783 C1001.05798,186.169783 1001.5057,186.617498 1001.5057,187.169783 Z" id="path-arrow-focus"></path><filter x="-61.1%" y="-61.1%" width="222.2%" height="222.2%" filterUnits="objectBoundingBox" id="filter-2"><feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology><feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset><feGaussianBlur stdDeviation="3.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur><feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix></filter></defs><g id="控件" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="Banner/1024备份" transform="translate(-982.000000, -175.000000)" fillRule="nonzero"><g id="箭头+阴影" transform="translate(992.505700, 195.169783) scale(-1, 1) rotate(-45.000000) translate(-992.505700, -195.169783) "><use fill="black" fillOpacity="1" filter="url(#filter-2)" href="#path-arrow-focus"></use><path strokeOpacity="0.157501434" stroke="#000000" strokeWidth="0.5" d="M1000.5057,185.919783 C1000.85088,185.919783 1001.16338,186.059694 1001.38958,186.285899 C1001.61579,186.512105 1001.7557,186.824605 1001.7557,187.169783 L1001.7557,187.169783 L1001.7557,189.489735 C1001.75576,189.8085 1001.63646,190.099384 1001.4401,190.320201 C1001.23827,190.547158 1000.95495,190.699931 1000.63615,190.733049 L1000.63615,190.733049 L988.0757,190.738239 L988.0757,203.169783 C988.0757,203.51496 987.935789,203.82746 987.709583,204.053666 C987.483378,204.279871 987.170878,204.419783 986.8257,204.419783 L986.8257,204.419783 L984.5057,204.419783 C984.160522,204.419783 983.848022,204.279871 983.621816,204.053666 C983.395611,203.82746 983.2557,203.51496 983.2557,203.169783 L983.2557,203.169783 L983.2557,189.049783 C983.2557,188.227768 983.57259,187.479774 984.09084,186.921263 C984.614966,186.356419 985.345098,185.985505 986.161672,185.927687 L986.161672,185.927687 Z" className="fill-white/70 group-hover:fill-white" fillRule="evenodd"></path></g></g></g></svg></button>}  
                         </div>
                         ):(<div className="text-white mt-3">Chưa có thông tin diễn viên</div>)}
                         </div>
                        
                        <div className="mt-10">
                            <h3 className="text-2xl font-bold">Đề xuất cho bạn</h3>
                            <div className="grid select-none relative grid-cols-6 gap-3 mt-5">
                                {recommendations.map((m)=>(
                          <div key={m.id} className=" text-white/70 w-full hover:scale-105 group duration-300 ease-out hover:text-[#478A1B] cursor-pointer">
                           
                           <div onClick={()=>router.push(`/detail?id=${m.id}`)} className="relative w-full group">
                                <img className="rounded-sm h-52 w-full" src={`https://image.tmdb.org/t/p/w500/${m.posterPath}`} alt="" />
                                  <span className="absolute bottom-2 left-3 text-xs text-white">{m.mediaType==="TV"?(`${m.numberOfEpisodes} tập`):""}</span>
                           <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible">
                               <div className="absolute right-[50%] translate-x-[50%] top-[50%] -translate-y-[50%] flex gap-3 items-center ">
                    <svg onClick={(e)=>{router.push(`/watchFilm?id=${m.id}`),e.stopPropagation()}} className="cursor-pointer select-none fill-[#1CC749] hover:fill-[#15d548]" viewBox="0 0 60 60" width="32" height="32">
                    <circle
                        cx="30"
                        cy="30"
                        r="30"
                    />

                    <path
                        d="M35.7461509,22.4942263 L45.1405996,36.5858994 C46.059657,37.9644855 45.6871354,39.8270935 44.3085493,40.7461509 C43.8157468,41.0746859 43.2367237,41.25 42.6444487,41.25 L23.8555513,41.25 C22.198697,41.25 20.8555513,39.9068542 20.8555513,38.25 C20.8555513,37.657725 21.0308654,37.078702 21.3594004,36.5858994 L30.7538491,22.4942263 C31.6729065,21.1156403 33.5355145,20.7431187 34.9141006,21.662176 C35.2436575,21.8818806 35.5264463,22.1646695 35.7461509,22.4942263 Z"
                        fill="#000000"
                        transform="translate(33.25 30) rotate(-270) translate(-33.25 -30)"
                    />
                   </svg>
                        </div>
                 <div className="absolute bottom-[2%] right-2">
                      <svg className="cursor-pointer select-none"
                    width="32"
                    height="32"
                    viewBox="0 0 60 60"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <g
                        id="Btn-Add-Normal"
                        stroke="none"
                        strokeWidth="1"
                        fill="none"
                        fillRule="evenodd"
                    >
                        <circle
                    className="transition-colors hover:fill-white"
                            id="bg"
                            fillOpacity="1"
                            fill="rgb(243, 235, 235)"
                            cx="30"
                            cy="30"
                            r="30"
                        />

                        <path
                            d="M29.3055556,17.25 C29.6890866,17.25 30,17.5609134 30,17.9444444 L30,19.3888889 C30,19.77242 29.6890866,20.0833333 29.3055556,20.0833333 L22.9166667,20.0833333 L22.9166667,39.724 L28.6396082,34.9562398 C29.3713667,34.346441 30.4106369,34.302884 31.1863257,34.8255686 L31.3603918,34.9562398 L37.0833333,39.7254167 L37.0833333,33.5277778 C37.0833333,33.1442467 37.3942467,32.8333333 37.7777778,32.8333333 L39.2222222,32.8333333 C39.6057533,32.8333333 39.9166667,33.1442467 39.9166667,33.5277778 L39.9166667,41.2376789 C39.9166667,42.4112764 38.9652794,43.3627321 37.7916667,43.3627321 C37.3655561,43.3627321 36.9510168,43.2346313 36.6007867,42.9976358 L36.4312748,42.8701491 L30,37.50975 L23.5687252,42.8701491 C22.7234861,43.574515 21.4929682,43.5114751 20.7233835,42.7579578 L20.5758631,42.5980707 C20.3030814,42.2707327 20.1360669,41.8703014 20.0939154,41.4495208 L20.0833333,41.2376789 L20.0833333,20.0833333 C20.0833333,18.5896541 21.2391602,17.3659327 22.7052117,17.2577715 L22.9166667,17.25 L29.3055556,17.25 Z M39.2222222,17.25 C39.6057533,17.25 39.9166667,17.5609134 39.9166667,17.9444444 L39.9163333,21.499 L43.4722222,21.5 C43.8557533,21.5 44.1666667,21.8109134 44.1666667,22.1944444 L44.1666667,23.6388889 C44.1666667,24.02242 43.8557533,24.3333333 43.4722222,24.3333333 L39.9163333,24.333 L39.9166667,27.8888889 C39.9166667,28.27242 39.6057533,28.5833333 39.2222222,28.5833333 L37.7777778,28.5833333 C37.3942467,28.5833333 37.0833333,28.27242 37.0833333,27.8888889 L37.0823333,24.333 L33.5277778,24.3333333 C33.1442467,24.3333333 32.8333333,24.02242 32.8333333,23.6388889 L32.8333333,22.1944444 C32.8333333,21.8109134 33.1442467,21.5 33.5277778,21.5 L37.0823333,21.499 L37.0833333,17.9444444 C37.0833333,17.5609134 37.3942467,17.25 37.7777778,17.25 L39.2222222,17.25 Z"
                            fill="#111319"
                            fillRule="nonzero"
                        />
                    </g>
                </svg>
                 </div>
                           </div>
                           </div>
                            <h3 className="mt-2 h-4 text-sm text-white/80 group-hover:text-green-500">{m.title}</h3>
                         
                       </div>
                    ))}
                     {currentIndexRc>0  &&  <button onClick={()=>setCurrentIndexRc((prev)=>Math.max(0, prev - 6))} className="absolute select-none group z-30 -left-12 top-[50%] -translate-y-1/2 cursor-pointer"><svg width="25px" height="35px" viewBox="0 0 29 39" transform="rotate(180)" version="1.1" xmlns="http://www.w3.org/2000/svg"><defs><path d="M1001.5057,187.169783 L1001.5057,189.489783 C1001.50581,190.042067 1001.05809,190.489783 1000.50581,190.489783 C1000.50577,190.489783 1000.50573,190.489783 1000.5057,190.489677 L987.8257,190.488343 L987.8257,190.488343 L987.8257,203.169783 C987.8257,203.722067 987.377985,204.169783 986.8257,204.169783 L984.5057,204.169783 C983.953415,204.169783 983.5057,203.722067 983.5057,203.169783 L983.5057,189.049783 L983.5057,189.049783 C983.5057,187.531502 984.680564,186.287625 986.170762,186.177682 L986.3857,186.169783 L989.447804,186.169783 L1000.5057,186.169783 C1001.05798,186.169783 1001.5057,186.617498 1001.5057,187.169783 Z" id="path-arrow-focus"></path><filter x="-61.1%" y="-61.1%" width="222.2%" height="222.2%" filterUnits="objectBoundingBox" id="filter-2"><feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology><feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset><feGaussianBlur stdDeviation="3.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur><feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix></filter></defs><g id="控件" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="Banner/1024备份" transform="translate(-982.000000, -175.000000)" fillRule="nonzero"><g id="箭头+阴影" transform="translate(992.505700, 195.169783) scale(-1, 1) rotate(-45.000000) translate(-992.505700, -195.169783) "><use fill="black" fillOpacity="1" filter="url(#filter-2)" href="#path-arrow-focus"></use><path strokeOpacity="0.157501434" stroke="#000000" strokeWidth="0.5" d="M1000.5057,185.919783 C1000.85088,185.919783 1001.16338,186.059694 1001.38958,186.285899 C1001.61579,186.512105 1001.7557,186.824605 1001.7557,187.169783 L1001.7557,187.169783 L1001.7557,189.489735 C1001.75576,189.8085 1001.63646,190.099384 1001.4401,190.320201 C1001.23827,190.547158 1000.95495,190.699931 1000.63615,190.733049 L1000.63615,190.733049 L988.0757,190.738239 L988.0757,203.169783 C988.0757,203.51496 987.935789,203.82746 987.709583,204.053666 C987.483378,204.279871 987.170878,204.419783 986.8257,204.419783 L986.8257,204.419783 L984.5057,204.419783 C984.160522,204.419783 983.848022,204.279871 983.621816,204.053666 C983.395611,203.82746 983.2557,203.51496 983.2557,203.169783 L983.2557,203.169783 L983.2557,189.049783 C983.2557,188.227768 983.57259,187.479774 984.09084,186.921263 C984.614966,186.356419 985.345098,185.985505 986.161672,185.927687 L986.161672,185.927687 Z" className="fill-white/70 group-hover:fill-white" fillRule="evenodd"></path></g></g></g></svg></button>}
                           {currentIndexRc + 6 < recommend.length&&  <button onClick={()=>setCurrentIndexRc((prev)=>Math.min(prev + 6, Math.max(0, recommend.length - 6)))} className="absolute select-none group -right-12 top-[50%] -translate-y-1/2 z-30 cursor-pointer"><svg width="25px" height="35px" viewBox="0 0 29 39" version="1.1" xmlns="http://www.w3.org/2000/svg"><defs><path d="M1001.5057,187.169783 L1001.5057,189.489783 C1001.50581,190.042067 1001.05809,190.489783 1000.50581,190.489783 C1000.50577,190.489783 1000.50573,190.489783 1000.5057,190.489677 L987.8257,190.488343 L987.8257,190.488343 L987.8257,203.169783 C987.8257,203.722067 987.377985,204.169783 986.8257,204.169783 L984.5057,204.169783 C983.953415,204.169783 983.5057,203.722067 983.5057,203.169783 L983.5057,189.049783 L983.5057,189.049783 C983.5057,187.531502 984.680564,186.287625 986.170762,186.177682 L986.3857,186.169783 L989.447804,186.169783 L1000.5057,186.169783 C1001.05798,186.169783 1001.5057,186.617498 1001.5057,187.169783 Z" id="path-arrow-focus"></path><filter x="-61.1%" y="-61.1%" width="222.2%" height="222.2%" filterUnits="objectBoundingBox" id="filter-2"><feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology><feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset><feGaussianBlur stdDeviation="3.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur><feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix></filter></defs><g id="控件" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="Banner/1024备份" transform="translate(-982.000000, -175.000000)" fillRule="nonzero"><g id="箭头+阴影" transform="translate(992.505700, 195.169783) scale(-1, 1) rotate(-45.000000) translate(-992.505700, -195.169783) "><use fill="black" fillOpacity="1" filter="url(#filter-2)" href="#path-arrow-focus"></use><path strokeOpacity="0.157501434" stroke="#000000" strokeWidth="0.5" d="M1000.5057,185.919783 C1000.85088,185.919783 1001.16338,186.059694 1001.38958,186.285899 C1001.61579,186.512105 1001.7557,186.824605 1001.7557,187.169783 L1001.7557,187.169783 L1001.7557,189.489735 C1001.75576,189.8085 1001.63646,190.099384 1001.4401,190.320201 C1001.23827,190.547158 1000.95495,190.699931 1000.63615,190.733049 L1000.63615,190.733049 L988.0757,190.738239 L988.0757,203.169783 C988.0757,203.51496 987.935789,203.82746 987.709583,204.053666 C987.483378,204.279871 987.170878,204.419783 986.8257,204.419783 L986.8257,204.419783 L984.5057,204.419783 C984.160522,204.419783 983.848022,204.279871 983.621816,204.053666 C983.395611,203.82746 983.2557,203.51496 983.2557,203.169783 L983.2557,203.169783 L983.2557,189.049783 C983.2557,188.227768 983.57259,187.479774 984.09084,186.921263 C984.614966,186.356419 985.345098,185.985505 986.161672,185.927687 L986.161672,185.927687 Z" className="fill-white/70 group-hover:fill-white" fillRule="evenodd"></path></g></g></g></svg></button>}  
                          </div>
                        </div>
                         
                   </div>
                   <div className="">
                      <h2 className="text-white text-2xl font-bold px-4">Bảng Xếp Hạng</h2>
                      <div className="flex flex-col mt-2 gap-2">
                         {
                            searchdata.slice(0,8).map((item,index)=>(<div key={item.id} onMouseEnter={()=>setHoverIndex(index)} onClick={()=>router.push(`/detail?id=${item.id}`)} className={`${hoverIndex===index?"bg-[#1E1F25]":""} px-5 py-2 rounded-sm`}>
                             <div   className="w-60 mb-1 group flex items-start gap-3 cursor-pointer">
                                    <div>
                                    <span className={`${index+1<=3?"text-green-500":"text-white"} text-sm font-bold`}>{index+1}</span>
                                    </div>
                                  
                                     <div className="transition-all duration-300 ease-in-out">
                                     <span className=" text-white text-sm">{item.title}</span>
                                      {hoverIndex===index&&(  <img className="w-22 h-31 rounded-sm" src={`https://image.tmdb.org/t/p/w500${item.posterPath}`} alt={item.title} />
                                  )}  
                                </div>
                                
                                </div>
                                
                            </div>
                               
                            ))
                         }
                      </div>
                   </div>
             </section>
            
             
              </div>
             
             
             
            
        </main>}
        <Footer></Footer>
        </>
    )
}