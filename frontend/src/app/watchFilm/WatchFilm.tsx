'use client'
import { useEffect, useRef, useState } from "react";
import Footer from "../Component/Footer/Footer";
import Header from "../Component/Header/Header";
import axios from "axios";
import YouTube from "react-youtube";

export default function WatchFilm({id}:{id:number}){
    type Player={
       mute:()=>void
       unMute:()=>void
       playVideo:()=>void
    }
    
    const [mute,setMute]=useState(true)
    const [nav,setNav]=useState("eps")
    const playerRef = useRef<Player | null>(null);
    const [showTrailer, setShowTrailer] = useState(false);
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
     useEffect(()=>{
        setDetail(undefined)
        setMute(true)
        setShowTrailer(false)
        setTrailerKey(undefined)
        setInfo(undefined)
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
            setShowTrailer(true)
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
       {detail&& <main className="px-23 min-h-screen bg-[rgb(17,19,25)]">
             <div className="flex mt-22 ">
                 {showTrailer&& 
             <div className="w-full">
                 <YouTube key={`${id}-${trailerKey}`}
             videoId={trailerKey!}
             onReady={(e)=>{playerRef.current=e.target,e.target.mute()}}
             onEnd={()=>{setShowTrailer(false),playerRef.current=null}} 
             className="relative w-full aspect-video"
             iframeClassName="w-full h-full"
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
             </div>}
             
             <div className=" shrink-0 max-h-[636px] overflow-y-auto video-scroll bg-[rgb(26,28,34)]">
             {detail.mediaType==="TV"?(<>
               <div className=" h-fit px-4 py-3 text-white  border-b border-b-white/20">
                 <h2 className="mt-2 text-xl font-bold break-words max-w-62">{detail.title}</h2>
                 <div className="select-none text-sm w-full text-white/50 flex gap-6 mt-8">
                    <div onClick={()=>setNav("eps")} className={`relative cursor-pointer ${nav==="eps"?"text-green-500 hover:text-green-500":"hover:text-white/90"} `}><span>Chọn tập</span>
                      <span className={`absolute ${nav==="eps"?"opacity-100":"opacity-0"} -bottom-[13px] left-0 inline-block bg-green-500 w-full h-[2px] `}></span>
                    </div>

                    <div onClick={()=>setNav("nd")}  className={`relative cursor-pointer ${nav==="nd"?"text-green-500 hover:text-green-500":"hover:text-white/90"} `}><span>Nội dung đặc sắc</span>
                       <span className={`absolute ${nav==="nd"?"opacity-100":"opacity-0"} -bottom-[13px] left-0 inline-block bg-green-500 w-full h-[2px] `}></span>
                    </div>
                 </div>
             </div>
             <div className="text-white/50 text-xs p-4 gap-5 flex flex-col ">
                <span className="text-white/90 mt-2">Danh sách xem 1-{totalEpisodes}</span>
                <span>Thành viên VIP xem toàn tập</span>
                <div className="grid grid-cols-5 gap-3">
                    {episode.map((e,index)=>
                    <button className="hover:text-green-400 text-lg cursor-pointer bg-[rgb(35,37,43)] rounded-xs w-10 h-10 text-sm font-400 text-white" key={index}>
                         {e}
                    </button>
                 )}
                </div>
                 
             </div>
             </>
             ):(<>
               <div className="mt-2 h-fit text-white pt-3">
                 <h2 className="text-xl px-4 font-bold break-words max-w-62">{detail.title}</h2>
                 <div className="flex text-xs mt-5 items-center text-white/90 gap-2 px-4 py-2 hover:bg-[rgb(45,46,49)]">
                    <img className="w-28 h-16 rounded-sm" src={`https://image.tmdb.org/t/p/w1280${detail?.backdropPath}`} alt="" />
                    <span className="w-32 text-green-500">{detail.title}</span>  
                    </div>
                    <div className="text-white/60 text-xs mt-3">
                        <span className="px-4">Đề xuất liên quan</span>
                        {recommend.map((recommend)=>(
                            <div className="flex text-xs mt-2 items-center px-4 py-2 text-white/90 gap-2 hover:bg-[rgb(45,46,49)] hover:text-green-500">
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
             </div>
            
            
        </main>}
        <Footer></Footer>
        </>
    )
}