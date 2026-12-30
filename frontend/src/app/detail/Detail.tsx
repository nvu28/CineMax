'use client'
import { useEffect, useRef, useState } from "react";
import Footer from "../Component/Footer/Footer";
import Header from "../Component/Header/Header";
import axios from "axios";
import YouTube from "react-youtube";
import GridData from "../Component/GridData/GridData";
import { useRouter } from "next/navigation";

export default function Detail({id}:{id:string}){
    type Player = {
    mute: () => void;
    unMute: () => void;
    playVideo:()=>void;
    };
    const route=useRouter()
    const [searchData,setSearchData]=useState<Media[]>([])
    const [mute,setMute]=useState(true)
    const playerRef = useRef<Player | null>(null);
    const [showTrailer, setShowTrailer] = useState(false);
    const [trailerKey, setTrailerKey] = useState<string>();
    const [detail,setDetail]= useState<Detail>()
    const [showFullOverview, setShowFullOverview] = useState(false);
    const [nav,setNav]=useState("content");
    const [info,setInfo]=useState<Info>()
    const[recommend,setRecommend]=useState<Media[]>([])
    const getDate=(date:string|null)=>{
    if(!date) return;
    return date?.split("-")[0]
}
const getMinutes=(minutes?:number)=>{
    if (minutes == null || !Number.isFinite(minutes)) return "Chưa cập nhật";
    const hours=Math.floor(minutes/60);
    const minute = minutes%60;
    return `${hours} giờ ${minute} phút`
}
const getrating =(voteaverage:number)=>{
    if(!voteaverage) return;
    const rating = Math.round(voteaverage*10)/10;
    return rating;
}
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
    setNav("content")
    setDetail(undefined)
    setShowTrailer(false)
    setTrailerKey(undefined)
    setMute(true);
    setShowFullOverview(false);
    setInfo(undefined);
    setRecommend([]);
        const fetch=async ()=>{
            const chinesetv = await axios.get(
            "http://localhost:3001/media/country/TV/CN"
         )
            const detailrp = await axios.get(
                `http://localhost:3001/media/detail/${id}`
            )
           
            const info = await axios.get(
                `http://localhost:3001/person/getinfo/${id}`
            )
            const trailer = detailrp.data.trailers.find(
    (item: Trailer) => item.isPrimary
           );
           setInfo(info.data)
            setDetail(detailrp.data)
            setSearchData(chinesetv.data)
            setTrailerKey(trailer?.key)
            }
            
            fetch()
        },[id]
        )
        useEffect(() => {
    if (!trailerKey) return;

    const timer = setTimeout(() => {
        setShowTrailer(true);
    }, 1000);

    return () => clearTimeout(timer);
}, [trailerKey]);

    return (
        <>
        <Header media={searchData.slice(10,20)}></Header>
        <main className="w-full min-h-screen bg-[#111319]">
        {detail&&(
           
            <>
            <div className="relative w-full ">
                  <div className="relative w-full h-[82vh] min-h-[450px] max-h-[750px]  overflow-hidden bg-[#111319]">
               {showTrailer&&<div className="absolute right-15 bottom-[10%]  z-100">
                    {mute?(                   <button className="cursor-pointer border rounded-full border-white/60" onClick={()=>{playerRef.current?.unMute();setMute(false)}}><svg width="30px" height="30px" viewBox="0 0 42 42" version="1.1" xmlns="http://www.w3.org/2000/svg"><title></title><g id="页面-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="画板" transform="translate(-185.000000, -730.000000)"><g id="编组-8" transform="translate(185.000000, 730.000000)"><path d="M22.6238047,11.2653021 C22.8655592,11.5245028 23,11.8657533 23,12.2201969 L23,29.7798031 C23,30.5530018 22.3731986,31.1798031 21.6,31.1798031 C21.2455564,31.1798031 20.904306,31.0453623 20.6451053,30.8036078 L15.493,25.9991916 L11.4,26 C10.6268014,26 10,25.3731986 10,24.6 L10,17.4 C10,16.6268014 10.6268014,16 11.4,16 L15.494,15.9991916 L20.6451053,11.1963922 C21.210537,10.6690184 22.0964309,10.6998704 22.6238047,11.2653021 Z M21.499,29.548 L21.499,12.451 L16.0849293,17.4990749 L11.5,17.5 L11.5,24.5 L16.0837406,24.4990749 L21.499,29.548 Z" id="形状结合" fill="#FFFFFF" fillRule="nonzero"></path><rect id="矩形" stroke="#FFFFFF" strokeWidth="1.4" transform="translate(29.127464, 21.212132) rotate(-45.000000) translate(-29.127464, -21.212132) " x="29.0774639" y="16.312132" width="1" height="9.8" rx="0.42"></rect><rect id="矩形" stroke="#FFFFFF" strokeWidth="1.4" transform="translate(29.127464, 21.212132) rotate(-315.000000) translate(-29.127464, -21.212132) " x="29.0774639" y="16.312132" width="1" height="9.8" rx="0.42"></rect></g></g></g></svg></button>  
                ):( <button className="cursor-pointer border rounded-full border-white/60" onClick={()=>{playerRef.current?.mute();setMute(true)}}><svg width="30px" height="30px" viewBox="0 0 42 42" version="1.1" xmlns="http://www.w3.org/2000/svg"><title></title><g id="页面-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="画板" transform="translate(-100.000000, -730.000000)" fill="#FFFFFF" fillRule="nonzero"><g id="编组-7" transform="translate(100.000000, 730.000000)"><path d="M22.6536074,11.1633691 C22.8769145,11.4185772 23,11.7461631 23,12.0852755 L23,29.9147245 C23,30.6879231 22.3731986,31.3147245 21.6,31.3147245 C21.2608876,31.3147245 20.9333016,31.1916389 20.6780935,30.9683319 L15,26 L11.4,26 C10.6268014,26 10,25.3731986 10,24.6 L10,17.4 C10,16.6268014 10.6268014,16 11.4,16 L15,16 L20.6780935,11.0316681 C21.2599848,10.5225133 22.1444525,10.5814778 22.6536074,11.1633691 Z M21.5,12.304 L15.5636027,17.5 L11.5,17.499 L11.5,24.499 L15.5636027,24.5 L21.5,29.695 L21.5,12.304 Z M25.000014,13.0618955 C28.9463188,13.5539998 32,16.9203872 32,21 C32,25.0796128 28.9463188,28.4460002 25.000014,28.9381045 L25.0002665,27.4235107 C28.1152261,26.9423931 30.5,24.2496934 30.5,21 C30.5,17.7503066 28.1152261,15.0576069 25.0002665,14.5764893 L25.000014,13.0618955 Z M25,18 C26.6568542,18 28,19.3431458 28,21 C28,22.6568542 26.6568542,24 25,24 L25,18 Z" id="形状结合"></path></g></g></g></svg></button>
                )}
                </div>
                } 
             {showTrailer&&trailerKey ? (
                <>
                       <YouTube
         key={`${id}-${trailerKey}`}               
        videoId={trailerKey!}
       onReady={(e) => {
            playerRef.current = e.target;
            e.target.mute();
        }}
        onEnd={()=>{setShowTrailer(false),playerRef.current==null}}
        onError={(e) => {
        console.error("YouTube Player Error:", e.data);
        }}
        onStateChange={(e) => {
            console.log("YouTube Player State:", e.data);
        }}
        className=" absolute top-1/3 left-1/2
                w-[100%] h-[125%] ml-10
                -translate-x-1/2
                -translate-y-[44%]
                 brightness-110"
        iframeClassName="w-full h-full"
        opts={{
            width: "100%",
            height: "100%",
            playerVars: {
                autoplay: 1,
                mute: 1,
                controls: 0,
                disablekb: 1,
                fs: 0,
                rel: 0,
                playsinline: 1,
                iv_load_policy: 3,
                cc_load_policy: 0,start:0,end:60
            },
        }}
    /><div className="pointer-events-none absolute top-0 left-0 z-10 h-[68px] w-full bg-[#111319]" />
                </>
   
) : (
    <div
        className="absolute inset-0 h-[600px] bg-cover "
        style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/w1280${detail?.backdropPath})`
        }}
    />
)}

            <div
                            className="pointer-events-none absolute inset-0 z-10"
                            style={{
                                background: `
                                    linear-gradient(
                                        to right,
                                        #111319 0%,
                                        #111319 22%,
                                        rgba(17,19,25,0.99) 35%,
                                        rgba(17,19,25,0.75) 40%,
                                        rgba(17,19,25,0.25) 45%,
                                        transparent 85%
                                    )
                                `,
                            }}
                        />
                            {showTrailer&&trailerKey?(<div
                    className="absolute bottom-0 left-0 w-full h-[250px] pointer-events-none"
                    style={{
                        background: `
                            linear-gradient(
                                to bottom,
                                transparent 0%,
                                rgba(17,19,25,0.55) 65%,
                                rgba(17,19,25,0.85) 35%,
                                rgba(17,19,25,0.97) 60%,
                                #111319 85%
                            )
                        `
                    }}
                />):(<div
                    className="absolute bottom-0 left-0 w-full h-[28%] pointer-events-none"
                    style={{
                    background: `
                        linear-gradient(
                            to bottom,
                            transparent 0%,
                            rgba(17,19,25,0.25) 15%,
                            rgba(17,19,25,0.75) 35%,
                            rgba(17,19,25,0.95) 60%,
                            #111319 90%
                        )
                    `
                }}
                />)}
        
            
            </div>
             <div className="relative -mt-[calc(82vh-200px)] w-full px-15 flex flex-col z-10 gap-2">
                    
                    <div className="h-[50px] w-full max-w-[450px] flex items-end">
                       <h2 className="text-white text-[30px] font-bold break-words">{detail.title}</h2>
                    </div>
                     <div className="flex items-center gap-2 mt-3">
                                <div className="flex items-center gap-1">
            <svg width="14px" height="14px" viewBox="0 0 28 27" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="V1.12.0_UI_4391_Watch-Page-Add-Rating" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="4391-6_1920_info" transform="translate(-948.000000, -906.000000)" fill="#1CC749" fillRule="nonzero"><g id="Group-10-Copy-10" transform="translate(906.000000, 880.000000)"><g id="ic/star_green" transform="translate(40.000000, 24.000000)"><path d="M16.7983826,2.56356746 L19.7968803,11.2875241 L29.1657516,11.3941138 C29.9719564,11.4033379 30.3057022,12.4128653 29.6590696,12.8853446 L22.1424877,18.3829131 L24.9344802,27.1724634 C25.17436,27.9288402 24.3014061,28.55198 23.643301,28.0938493 L16.0005215,22.7674392 L8.35669898,28.0928244 C7.69963687,28.5509551 6.82563997,27.9267904 7.06551979,27.1714385 L9.85751226,18.3818882 L2.34093036,12.8843197 C1.69429781,12.4118404 2.02804364,11.402313 2.83424842,11.3930889 L12.2031197,11.2864992 L15.2016174,2.56254256 C15.4602704,1.81231509 16.5407725,1.81231509 16.7983826,2.56356746 Z" id="Star"></path></g></g></g></g></svg>
            <span className="text-green-500 font-bold">{getrating(detail.voteAverage)}</span>
                                </div>
                    
                <span className="w-[2px] h-3 font-bold bg-[rgba(255,255,255,0.2)] mb-[1px]"></span>
                <span className="text-white/90 text-sm">{getDate(detail?.releaseDate||detail?.firstAirDate)}</span>
                 <span className="w-[2px] h-3 font-bold bg-[rgba(255,255,255,0.2)] mb-[1px]"></span>
                <span className="text-white/90 text-sm ">{detail.numberOfEpisodes?`Trọn bộ ${detail?.numberOfEpisodes} tập`:`${getMinutes(detail.runtimeMinutes)}`}</span>

                </div>
                 <div className="mt-2 flex gap-2">
                  { detail.countries.map((item,index)=>( <span key={index} className="px-[5px] flex items-center bg-[rgba(255,255,255,0.1)] rounded-xs text-white/90 text-xs">{item.country.name}</span>))}
                  {detail.genres.map((item) => (
                   <span
                  key={item.genre.name}
                 className="px-[5px] bg-white/10 rounded-xs text-white/90 text-xs"
                   >
                   {item.genre.name}
                   </span>
                   ))}
                   
                </div>
                <div className="text-white/50 w-full mt-2 h-6 items-center gap-1 max-w-[450px] flex">
                    <span className="text-sm min-w-max">Đạo diễn: </span>
                    <div className="line-clamp-1 w-full">
                           {detail.directors.length>0?detail.directors.map((d, index) => (
        <span className="text-white text-sm " key={index}>
            {d.person.name}
            {index < detail.directors.length - 1 && ", "}
                </span>
             )):<span>Chưa cập nhật</span>}
                    </div>
          
               
                </div>
                <div className="text-white/50 text-sm h-10 w-full max-h-10 max-w-[500] line-clamp-2 box-border ">
                    <span className="float-left mr-1">Diễn viên chính:  </span>
                    {detail.cast.length>0?detail.cast.map((c,index)=>(
                        <span key={index} className="text-white">{c.person.name}
                        {index < detail.cast.length - 1 && ", "}</span>
                        
                    )):<span>Chưa cập nhật</span>}
                </div>
                <div className="text-white/50 text-sm w-full gap-2 relative max-w-[480px] ">
                    
                    <div className={`text-white text-sm leading-5 ${showFullOverview?"":"line-clamp-3"}`}><span className="float-left text-white/50 mr-1">Miêu tả: </span><p>{detail.overview}</p></div>
                   <div
        onClick={() => setShowFullOverview(prev => !prev)}
        className="flex absolute bottom-0 bg-[rgb(17,19,25)] shadow-[-15px_0_20px_15px_#111319] -right-1 gap-1 text-green-500 items-center font-bold cursor-pointer"
    >
        <span>
            {showFullOverview ? "Thu gọn giới thiệu" : "Hiển thị thêm"}
        </span>

       <svg className={`${showFullOverview?"rotate-180":""} transition-transform duration-300`} width="12px" height="12px" viewBox="0 0 12 12" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="UI" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="1024/tab01" transform="translate(-532.000000, -407.000000)" fillRule="nonzero"><g id="上部分" transform="translate(64.000000, 0.000000)"><g id="05-地区/配音/人员/简介" transform="translate(0.000000, 266.000000)"><g id="more" transform="translate(0.000000, 72.000000)"><g id="编组" transform="translate(468.500000, 68.000000)"><path d="M9.65685425,3.15685425 L9.65685425,4.07685425 C9.65690688,4.35299662 9.43304925,4.57685425 9.15690688,4.57685425 C9.15688933,4.57685425 9.15687179,4.57685425 9.15685425,4.57680162 L3.57685425,4.57621425 L3.57685425,4.57621425 L3.57685425,10.1568542 C3.57685425,10.4329966 3.35299662,10.6568542 3.07685425,10.6568542 L2.15685425,10.6568542 C1.88071187,10.6568542 1.65685425,10.4329966 1.65685425,10.1568542 L1.65685425,3.93685425 L1.65685425,3.93685425 C1.65685425,3.2620627 2.17901604,2.70922857 2.84132635,2.66036512 L9.15685432,2.65711181 C9.43299652,2.65671207 9.65696943,2.88045435 9.65711168,3.15659669 C9.65711173,3.15668254 9.65711175,3.15676839 9.65685425,3.15685425 Z" id="路径" fillOpacity="0.702969638" fill="#000000" transform="translate(5.656854, 6.656854) scale(-1, 1) rotate(-135.000000) translate(-5.656854, -6.656854) "></path><path d="M9.65685425,2.15685425 L9.65685425,3.07685425 C9.65690688,3.35299662 9.43304925,3.57685425 9.15690688,3.57685425 C9.15688933,3.57685425 9.15687179,3.57685425 9.15685425,3.57680162 L3.57685425,3.57621425 L3.57685425,3.57621425 L3.57685425,9.15685425 C3.57685425,9.43299662 3.35299662,9.65685425 3.07685425,9.65685425 L2.15685425,9.65685425 C1.88071187,9.65685425 1.65685425,9.43299662 1.65685425,9.15685425 L1.65685425,2.93685425 L1.65685425,2.93685425 C1.65685425,2.2620627 2.17901604,1.70922857 2.84132635,1.66036512 L9.15685432,1.65711181 C9.43299652,1.65671207 9.65696943,1.88045435 9.65711168,2.15659669 C9.65711173,2.15668254 9.65711175,2.15676839 9.65685425,2.15685425 Z" id="路径备份" fill="#1CC749" transform="translate(5.656854, 5.656854) scale(-1, 1) rotate(-135.000000) translate(-5.656854, -5.656854) "></path></g></g></g></g></g></g></svg>
    </div>
                
                </div>
                <div className="flex gap-2 mt-4">
                    <button onClick={()=>route.push(`/watchFilm?id=${id}`)} className="cursor-pointer flex items-center gap-2 bg-[rgb(28,199,73)] px-[10px] py-[6px] rounded-sm">
                        <svg width="24px" height="24px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" ><g id="icon/Play" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><rect x="0" y="0" width="24" height="24"></rect><path d="M14.2480754,6.37211316 L20.9452998,16.4179497 C21.4048285,17.1072427 21.2185677,18.0385468 20.5292747,18.4980754 C20.2828734,18.662343 19.9933618,18.75 19.6972244,18.75 L6.30277564,18.75 C5.47434851,18.75 4.80277564,18.0784271 4.80277564,17.25 C4.80277564,16.9538625 4.89043268,16.664351 5.0547002,16.4179497 L11.7519246,6.37211316 C12.2114532,5.68282013 13.1427573,5.49655933 13.8320503,5.95608802 C13.9968287,6.0659403 14.1382232,6.20733473 14.2480754,6.37211316 Z" id="Triangle" fill="#000000" transform="translate(13.000000, 11.625000) rotate(-270.000000) translate(-13.000000, -11.625000) "></path></g></svg>
                        <span className="font-bold text-sm">Chiếu phát</span>
                        </button>
                    <button className="cursor-pointer flex items-center gap-2 bg-[rgb(45,47,52)] px-[10px] py-[6px] rounded-sm ">
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <rect
                            x="0"
                            y="0"
                            width="24"
                            height="24"
                            fill="#D8D8D8"
                            opacity="0"
                        />
                        <path
                            d="M20.5,3 C20.7761424,3 21,3.22385763 21,3.5 L21,20.5 C21,20.7454599 20.8231248,20.9496084 20.5898756,20.9919443 L20.5,21 L3.5,21 C3.22385763,21 3,20.7761424 3,20.5 L3,3.5 C3,3.22385763 3.22385763,3 3.5,3 L20.5,3 Z M19,5 L5,5 L5,19 L19,19 L19,5 Z M12.5,7 C12.7761424,7 13,7.22385763 13,7.5 L13,13.789 L14.2101829,12.5797599 C14.4231961,12.3667467 14.7685588,12.3667467 14.9815721,12.5797599 L15.5065453,13.1047331 C15.7195586,13.3177464 15.7195586,13.6631091 15.5065453,13.8761224 L12.6513338,16.7313338 C12.3256702,17.0569974 11.8828141,17.1009732 11.46014,16.8108542 L11.3549714,16.7313338 L8.49975994,13.8761224 C8.28674669,13.6631091 8.28674669,13.3177464 8.49975994,13.1047331 L9.02473314,12.5797599 C9.23774639,12.3667467 9.58310912,12.3667467 9.79612237,12.5797599 L11,13.783 L11,7.5 C11,7.22385763 11.2238576,7 11.5,7 L12.5,7 Z"
                            fill="#FFFFFF"
                        />
                    </svg>    <span className="text-white font-bold text-sm">APP</span>
                        </button>    
                    <button className="cursor-pointer flex items-center gap-2 bg-[rgb(45,47,52)] px-[10px] py-[6px] rounded-sm ">
<svg width="24px" height="24px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" ><g id="icon/分享" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><rect x="0" y="0" width="24" height="24"></rect><path d="M8.5,10 L7.14285714,10 L7.14285714,10 L7.14285714,19 L17.8571429,19 L17.8571429,10 L16.5,10 C16.2238576,10 16,9.77614237 16,9.5 L16,8.5 C16,8.22385763 16.2238576,8 16.5,8 L18.9285714,8 L18.9285714,8 C19.5203051,8 20,8.44771525 20,9 L20,20 C20,20.5522847 19.5203051,21 18.9285714,21 L6.07142857,21 C5.47969491,21 5,20.5522847 5,20 L5,9 C5,8.44771525 5.47969491,8 6.07142857,8 L8.5,8 C8.77614237,8 9,8.22385763 9,8.5 L9,9.5 C9,9.77614237 8.77614237,10 8.5,10 Z" id="路径" fill="#FFFFFF" fillRule="nonzero"></path><path d="M12.02,4 L12.98,4 C13.2671881,4 13.5,4.23281193 13.5,4.52 L13.5,13.5 C13.5,13.7761424 13.2761424,14 13,14 L12,14 C11.7238576,14 11.5,13.7761424 11.5,13.5 L11.5,4.52 C11.5,4.23281193 11.7328119,4 12.02,4 Z" id="矩形" fill="#FFFFFF"></path><path d="M12.5319707,2.00411342 L12.6198987,2.01706646 C12.7067945,2.03756742 12.7895557,2.08073685 12.8588387,2.14679722 L12.876344,2.16430255 L12.876344,2.16430255 L15.8756351,5.30990884 C16.0671764,5.51079419 16.0671764,5.82670084 15.8756351,6.02758619 L15.1070136,6.83370353 C14.9088325,7.04155258 14.57968,7.04938998 14.3718309,6.85120885 C14.3658577,6.84551349 14.360021,6.83967673 14.3543256,6.83370353 L12.5,4.888 L10.6456744,6.83370353 C10.4474933,7.04155258 10.1183408,7.04938998 9.91049173,6.85120885 L9.8929864,6.83370353 L9.8929864,6.83370353 L9.12436493,6.02758619 C8.9328236,5.82670084 8.9328236,5.51079419 9.12436493,5.30990884 L12.123656,2.16430255 C12.2337566,2.04883085 12.3842805,1.99509115 12.5319707,2.00411342 Z" id="形状结合" fill="#FFFFFF"></path></g></svg>                        <span className="text-white font-bold text-sm">Chia sẻ</span>
                        </button>    
                    <button className="cursor-pointer flex items-center gap-2 bg-[rgb(45,47,52)] px-[10px] py-[6px] rounded-sm ">
                        <svg width="24px" height="24px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="icon/Add" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><rect x="0" y="0" width="24" height="24"></rect><path d="M11.5,3 C11.7761424,3 12,3.22385763 12,3.5 L12,4.5 C12,4.77614237 11.7761424,5 11.5,5 L7,5 L7,18.864 L11.0397234,15.4985222 C11.5562588,15.068076 12.2898613,15.0373299 12.8374063,15.4062837 L12.9602766,15.4985222 L17,18.865 L17,14.5 C17,14.2238576 17.2238576,14 17.5,14 L18.5,14 C18.7761424,14 19,14.2238576 19,14.5 L19,19.9324792 C19,20.760901 18.3284325,21.4325168 17.5,21.4325168 C17.1992161,21.4325168 16.9066001,21.3420927 16.6593788,21.1748017 L16.5397234,21.0848111 L12,17.301 L7.4602766,21.0848111 C6.86363721,21.5820106 5.99503637,21.5375119 5.45180014,21.0056172 L5.34766808,20.8927558 C5.15511629,20.6616936 5.03722367,20.3790363 5.0074697,20.0820147 L5,19.9324792 L5,5 C5,3.9456382 5.81587779,3.08183488 6.85073766,3.00548574 L7,3 L11.5,3 Z M18.5,3 C18.7761424,3 19,3.22385763 19,3.5 L18.999,6 L21.5,6 C21.7761424,6 22,6.22385763 22,6.5 L22,7.5 C22,7.77614237 21.7761424,8 21.5,8 L18.999,8 L19,10.5 C19,10.7761424 18.7761424,11 18.5,11 L17.5,11 C17.2238576,11 17,10.7761424 17,10.5 L16.999,8 L14.5,8 C14.2238576,8 14,7.77614237 14,7.5 L14,6.5 C14,6.22385763 14.2238576,6 14.5,6 L16.999,5.999 L17,3.5 C17,3.22385763 17.2238576,3 17.5,3 L18.5,3 Z" id="形状结合" fill="#FFFFFF" fillRule="nonzero"></path></g></svg>
                        <span className="text-white font-bold text-sm">Sưu tập</span>
                        </button>    
                </div>


                   <div className="mt-5 w-full">
                <div className="text-white/70 flex gap-10 text-sm">
                    <div className={`relative cursor-pointer ${nav==="content"?"text-white":""} `} onClick={()=>setNav("content")}>
                          <span>Nội dung đặc sắc</span>
                          <span className={`absolute w-2 h-1 top-8 opacity-0 ${nav=="content"?"opacity-100":""} left-0 bg-green-500 w-full`}></span>  
                    </div>
                    <div className={`relative cursor-pointer ${nav==="cast"?"text-white":""} `} onClick={()=>setNav("cast")}>
                          <span>Diễn viên</span>
                          <span className={`absolute w-2 h-1 top-8 opacity-0 ${nav=="cast"?"opacity-100":""} left-0 bg-green-500 w-full`}></span>
                    </div>
                    <div className={`relative cursor-pointer ${nav==="recommend"?"text-white":""} `}onClick={()=>setNav("recommend")}>
                          <span>Đề xuất cho bạn</span>
                          <span className={`absolute w-2 h-1 top-8 opacity-0 ${nav=="recommend"?"opacity-100":""} left-0 bg-green-500 w-full`}></span>
                    </div>
                </div>
                <div className="border-t border-t-white/50 mt-4">

                </div>
                   </div>

                 {nav==="content"&&(<div className="mt-3 group">
                  <div className="w-80 relative mb-3 cursor-pointer group hover:scale-105 transition-transform duration-300 ease-out">
                           <img className="w-full rounded-r-sm" src={`https://image.tmdb.org/t/p/w1280${detail.backdropPath}`} alt="" />
                    <span className="absolute right-0 top-0 bg-green-500 text-xs font-bold px-[4px] py-[1px] rounded-xs">Preview</span>
                    <svg className="cursor-pointer opacity-0 group-hover:opacity-100 absolute right-2 bottom-2 select-none fill-[#1CC749] hover:fill-[#15d548]" viewBox="0 0 60 60" width="30" height="30">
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
                    <span className="group-hover:text-green-400 text-white/80">{detail.title}_Trailer</span>
                  </div>)}
                 {nav==="cast"&&(
                    <div className="mt-3 grid grid-cols-3 gap-4 pb-10">
                        {[...(info?.directors??[]),...(info?.cast??[])].slice(0,6).map((i)=>(
                            <div key={`${i.id}-${i.creditType}`} className="rounded-sm bg-[rgb(26,28,34)] w-full px-3 h-full">
                                 <div className="flex py-3 items-center gap-5 border-b border-b-white/10">
                                    <img src={
                            i.profilePath
                                ? `https://image.tmdb.org/t/p/w500${i.profilePath}`
                                : "https://images.openai.com/static-rsc-4/Cgf9_fee8E9KXOGXkScZMcZuhpoy2lQ20rxT2q9muP_NDpncaFYULqWf9cYCZnDQoRB5_c1OPWRkjeNBEzfOw2wLm65inwqEGoD0Rpy3rLe-Q2seqF6oCRU41SDHrFD0FrxdSozc7TOwkBevkKxkv1s_wbeZ-uTybApSYf9_PPL9H3inS_LB2PRhxSF5ijfq?purpose=fullsize"
                        } alt={i.name} className="rounded-full object-cover w-20 h-20" />
                        <div className="flex flex-col gap-7 text-sm">
                                <h3 className="text-white font-bold">{i.name}</h3>
                                 <span className="text-white/70 text-xs">{i.department=="Acting"?"Diễn viên":"Đạo diễn"}</span>
                        </div>
                                
                                 </div>
                                 <div className=" flex gap-2 h-full mt-5">
                                      {i.relatedMovies.map((r)=>(
                                        <div key={r.id} className="flex-1 group pb-5 text-white/80 text-sm h-fit cursor-pointer hover:scale-105 transition-transform duration-300 ease-out">
                                            
                                            <div onClick={()=>route.push(`/detail?id=${r.id}`)} className="w-full h-70">
                                                
                                                <img className="w-full h-full" src={`https://image.tmdb.org/t/p/w500/${r.posterPath}`} alt="" />
                                             <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible">
                               <div className="absolute right-[50%] translate-x-[50%] top-[40%] -translate-y-[50%] flex gap-3 items-center ">
                    <svg className="cursor-pointer select-none fill-[#1CC749] hover:fill-[#15d548]" viewBox="0 0 60 60" width="32" height="32">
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
                 <div className="absolute bottom-[20%] right-2">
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
                                        <div className="h-8 mt-2 w-full flex items-start">
                                       <span className="group-hover:text-green-400 break-words">{r.title}</span>
                                          </div>
                                         
                                        </div>
                                      ))}
                                 </div>
                            </div>
                        ))}
                    </div>
                 )} 
                 {nav==="recommend"&&(
                    <GridData media={recommend}/>
                 )}
              </div>
            </div>           
            </>
            
        )}    
        </main>
        <Footer></Footer>
        </>
    )
}