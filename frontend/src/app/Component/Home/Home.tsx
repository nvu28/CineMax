"use client"
import { use, useEffect, useState } from "react"
import axios from "axios"
import MovieSection from "@/app/Component/MovieSection/MovieSection"
import Footer from "@/app/Component/Footer/Footer"
import { useRouter } from "next/navigation"
import BannerSkeleton from "../MovieSketon/BannerSketon"
import Header from "../Header/Header"


export default function Home(){
const router = useRouter();
const [loadingMS, setLoadingMS] = useState(true);
const [loadingBanner, setLoadingBanner] = useState(true);
const[currentIndex,setCurrentIndex]=useState(0);
const [hotMovies, setHotMovies] = useState<Media[]>([]);
const [koreanMovies, setKoreanMovies] = useState([]);
const [chineseTv,setChineseTv]=useState<Media[]>([])
const [animeMovies, setAnimeMovies] = useState<Media[]>([]);
const [adventure,setAdventure]=useState<Media[]>([])
const [romaneMovie,setRomaneMovie]=useState<Media[]>([]);
const [topRatedMovies, setTopRatedMovies] = useState<Media[]>([]);
const [trending,setTrending]=useState<Media[]>([])
const [tvmedia,setTvMedia]= useState<Media[]>([]);
const [moviemedia,setMovieMedia]= useState<Media[]>([])
const [secret,setSecret]=useState<Media[]>([])
const banner=topRatedMovies.slice(18,24);
  

const getDate=(date:string|null)=>{
    if(!date) return;
    return date?.split("-")[0]
}
const getMinutes=(hour?:number)=>{
    if(!hour) return "Chưa cập nhật";
    const hours=Math.floor(hour/60);
    const minute = hour%60;
    return `${hours} giờ ${minute} phút`
}
const getrating = (voteAverage?: number | null) => {
  if (
    typeof voteAverage !== "number" ||
    !Number.isFinite(voteAverage)
  ) {
    return "Chưa đánh giá";
  }

  return Math.round(voteAverage * 10) / 10;
};
useEffect(()=>{
const fetchPopular = async () => {
    try {

        const popular = await axios.get(
            "http://localhost:3001/collections/sync/popular-movies"
        );
        const top_rated= await axios.get(
             "http://localhost:3001/collections/sync/top-rated-movies"
        )
        const romane=await axios.get(
            "http://localhost:3001/media/genre/Lãng Mạn"
        )
        const trending = await axios.get(
            "http://localhost:3001/collections/sync/trending-week"
        )
        const anime = await axios.get(
            "http://localhost:3001/media/genre/Hoạt Hình"
        )
        const adventure= await axios.get(
            "http://localhost:3001/media/genre/Phiêu Lưu"
        )
        const chinesetv = await axios.get(
            "http://localhost:3001/media/country/TV/CN"
         )
        const tvmedia = await axios.get(
            "http://localhost:3001/media/type/TV"
        )
        const moviemedia = await axios.get(
            "http://localhost:3001/media/type/MOVIE"
        )
      
        const koreanmovie=await axios.get(
            "http://localhost:3001/media/country/MOVIE/KR"
        )
        const sec= await axios.get(
            "http://localhost:3001/media/genre/Bí Ẩn"
        )
        setSecret(sec.data)
        setKoreanMovies(koreanmovie.data)
        setTvMedia(tvmedia.data)
        setMovieMedia(moviemedia.data)
        setTrending(trending.data)
        setHotMovies(popular.data);
        setTopRatedMovies(top_rated.data);
        setRomaneMovie(romane.data)
        setAnimeMovies(anime.data)
        setAdventure(adventure.data)
        setChineseTv(chinesetv.data)
    } catch (error) {
        console.error(error);
    }
    finally{
        setLoadingMS(false)
        setLoadingBanner(false)
    }
};
fetchPopular()
},[])

   console.log(tvmedia)
    return (
        <>
        <Header media={topRatedMovies.slice(18,24)}></Header>
             {loadingBanner?(<BannerSkeleton/>):banner.length>0 &&  (
           <div key={currentIndex} className="relative cursor-pointer select-none h-full bg-cover bg-no-repeat w-full bg-gradient-to-b from-[rgba(0,0,0,0.72)_0%] to-[rgba(0,0,0,0)_35%] animate-fade"
        style={{
          backgroundImage:`linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 35%), url(https://image.tmdb.org/t/p/w1280${banner[currentIndex]?.backdropPath})`
        }}>
            
              <section className="w-[30%] h-screen  bg-[linear-gradient(269deg,rgba(51,34,20,0)_1%,rgba(51,34,20,0.02)_10%,rgba(51,34,20,0.05)_18%,rgba(51,34,20,0.12)_25%,rgba(51,34,20,0.2)_32%,rgba(51,34,20,0.29)_38%,rgba(51,34,20,0.39)_44%,rgba(51,34,20,0.5)_50%,rgba(51,34,20,0.61)_57%,rgba(51,34,20,0.71)_63%,rgba(51,34,20,0.8)_69%,rgba(51,34,20,0.88)_76%,rgba(51,34,20,0.95)_83%,rgba(51,34,20,0.98)_91%,rgb(51,34,20)_100%)]"></section>
              <div
  className="pointer-events-none absolute inset-x-0 bottom-0 h-56
    bg-[linear-gradient(to_bottom,rgba(18,18,20,0)_0%,rgba(18,18,20,0.25)_35%,rgba(18,18,20,0.75)_75%,#121214_100%)]"
/>
              <button onClick={()=>setCurrentIndex((currentIndex)=>(currentIndex-1+banner.length)%banner.length)} className="absolute z-30 left-5 top-[40%] cursor-pointer"><svg className="group" width="29px" height="39px" viewBox="0 0 29 39" transform="rotate(180)" version="1.1" xmlns="http://www.w3.org/2000/svg"><defs><path d="M1001.5057,187.169783 L1001.5057,189.489783 C1001.50581,190.042067 1001.05809,190.489783 1000.50581,190.489783 C1000.50577,190.489783 1000.50573,190.489783 1000.5057,190.489677 L987.8257,190.488343 L987.8257,190.488343 L987.8257,203.169783 C987.8257,203.722067 987.377985,204.169783 986.8257,204.169783 L984.5057,204.169783 C983.953415,204.169783 983.5057,203.722067 983.5057,203.169783 L983.5057,189.049783 L983.5057,189.049783 C983.5057,187.531502 984.680564,186.287625 986.170762,186.177682 L986.3857,186.169783 L989.447804,186.169783 L1000.5057,186.169783 C1001.05798,186.169783 1001.5057,186.617498 1001.5057,187.169783 Z" id="path-arrow-focus"></path><filter x="-61.1%" y="-61.1%" width="222.2%" height="222.2%" filterUnits="objectBoundingBox" id="filter-2"><feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology><feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset><feGaussianBlur stdDeviation="3.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur><feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix></filter></defs><g id="控件" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="Banner/1024备份" transform="translate(-982.000000, -175.000000)" fillRule="nonzero"><g id="箭头+阴影" transform="translate(992.505700, 195.169783) scale(-1, 1) rotate(-45.000000) translate(-992.505700, -195.169783) "><use fill="black" fillOpacity="1" filter="url(#filter-2)" href="#path-arrow-focus"></use><path strokeOpacity="0.157501434" stroke="#000000" strokeWidth="0.5" d="M1000.5057,185.919783 C1000.85088,185.919783 1001.16338,186.059694 1001.38958,186.285899 C1001.61579,186.512105 1001.7557,186.824605 1001.7557,187.169783 L1001.7557,187.169783 L1001.7557,189.489735 C1001.75576,189.8085 1001.63646,190.099384 1001.4401,190.320201 C1001.23827,190.547158 1000.95495,190.699931 1000.63615,190.733049 L1000.63615,190.733049 L988.0757,190.738239 L988.0757,203.169783 C988.0757,203.51496 987.935789,203.82746 987.709583,204.053666 C987.483378,204.279871 987.170878,204.419783 986.8257,204.419783 L986.8257,204.419783 L984.5057,204.419783 C984.160522,204.419783 983.848022,204.279871 983.621816,204.053666 C983.395611,203.82746 983.2557,203.51496 983.2557,203.169783 L983.2557,203.169783 L983.2557,189.049783 C983.2557,188.227768 983.57259,187.479774 984.09084,186.921263 C984.614966,186.356419 985.345098,185.985505 986.161672,185.927687 L986.161672,185.927687 Z" className="fill-white/70 group-hover:fill-white" fillRule="evenodd"></path></g></g></g></svg></button>
              <button onClick={()=>setCurrentIndex((currentIndex)=>(currentIndex+1)%banner.length)} className="absolute right-5 top-[40%] z-30 cursor-pointer"><svg className="group" width="29px" height="39px" viewBox="0 0 29 39" version="1.1" xmlns="http://www.w3.org/2000/svg"><defs><path d="M1001.5057,187.169783 L1001.5057,189.489783 C1001.50581,190.042067 1001.05809,190.489783 1000.50581,190.489783 C1000.50577,190.489783 1000.50573,190.489783 1000.5057,190.489677 L987.8257,190.488343 L987.8257,190.488343 L987.8257,203.169783 C987.8257,203.722067 987.377985,204.169783 986.8257,204.169783 L984.5057,204.169783 C983.953415,204.169783 983.5057,203.722067 983.5057,203.169783 L983.5057,189.049783 L983.5057,189.049783 C983.5057,187.531502 984.680564,186.287625 986.170762,186.177682 L986.3857,186.169783 L989.447804,186.169783 L1000.5057,186.169783 C1001.05798,186.169783 1001.5057,186.617498 1001.5057,187.169783 Z" id="path-arrow-focus"></path><filter x="-61.1%" y="-61.1%" width="222.2%" height="222.2%" filterUnits="objectBoundingBox" id="filter-2"><feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology><feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset><feGaussianBlur stdDeviation="3.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur><feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix></filter></defs><g id="控件" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="Banner/1024备份" transform="translate(-982.000000, -175.000000)" fillRule="nonzero"><g id="箭头+阴影" transform="translate(992.505700, 195.169783) scale(-1, 1) rotate(-45.000000) translate(-992.505700, -195.169783) "><use fill="black" fillOpacity="1" filter="url(#filter-2)" href="#path-arrow-focus"></use><path strokeOpacity="0.157501434" stroke="#000000" strokeWidth="0.5" d="M1000.5057,185.919783 C1000.85088,185.919783 1001.16338,186.059694 1001.38958,186.285899 C1001.61579,186.512105 1001.7557,186.824605 1001.7557,187.169783 L1001.7557,187.169783 L1001.7557,189.489735 C1001.75576,189.8085 1001.63646,190.099384 1001.4401,190.320201 C1001.23827,190.547158 1000.95495,190.699931 1000.63615,190.733049 L1000.63615,190.733049 L988.0757,190.738239 L988.0757,203.169783 C988.0757,203.51496 987.935789,203.82746 987.709583,204.053666 C987.483378,204.279871 987.170878,204.419783 986.8257,204.419783 L986.8257,204.419783 L984.5057,204.419783 C984.160522,204.419783 983.848022,204.279871 983.621816,204.053666 C983.395611,203.82746 983.2557,203.51496 983.2557,203.169783 L983.2557,203.169783 L983.2557,189.049783 C983.2557,188.227768 983.57259,187.479774 984.09084,186.921263 C984.614966,186.356419 985.345098,185.985505 986.161672,185.927687 L986.161672,185.927687 Z" className="fill-white/70 group-hover:fill-white" fillRule="evenodd"></path></g></g></g></svg></button>
                
              
               <div className="absolute right-16 bottom-[26%] flex gap-[5px] items-center">
                {banner.map((movie,index)=>(
                 <span  key={movie.id} onClick={()=>setCurrentIndex(index)} className={(currentIndex===index)?("bg-white/80  inline-block w-[12px] h-[6px] z-30 rounded-[1px]"):("bg-white/50 inline-block w-[6px] z-30 aspect-square rounded-[1px]")}></span>
                ))}
           </div>
                 <div className="w-full absolute top-[32%] box-border px-16">
                <section>
                    <div className="flex min-h-[180px] w-full max-w-[500px] py-5 items-end">
                <h2 className={`items-end text-[45px] leading-[1.5] font-bree line-clamp-2 whitespace-normal break-words text-white`}>{banner[currentIndex].title}</h2>
                    </div>
                <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1">
            <svg width="14px" height="14px" viewBox="0 0 28 27" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="V1.12.0_UI_4391_Watch-Page-Add-Rating" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="4391-6_1920_info" transform="translate(-948.000000, -906.000000)" fill="#1CC749" fillRule="nonzero"><g id="Group-10-Copy-10" transform="translate(906.000000, 880.000000)"><g id="ic/star_green" transform="translate(40.000000, 24.000000)"><path d="M16.7983826,2.56356746 L19.7968803,11.2875241 L29.1657516,11.3941138 C29.9719564,11.4033379 30.3057022,12.4128653 29.6590696,12.8853446 L22.1424877,18.3829131 L24.9344802,27.1724634 C25.17436,27.9288402 24.3014061,28.55198 23.643301,28.0938493 L16.0005215,22.7674392 L8.35669898,28.0928244 C7.69963687,28.5509551 6.82563997,27.9267904 7.06551979,27.1714385 L9.85751226,18.3818882 L2.34093036,12.8843197 C1.69429781,12.4118404 2.02804364,11.402313 2.83424842,11.3930889 L12.2031197,11.2864992 L15.2016174,2.56254256 C15.4602704,1.81231509 16.5407725,1.81231509 16.7983826,2.56356746 Z" id="Star"></path></g></g></g></g></svg>
            <span className="text-green-400 ">{getrating(banner[currentIndex].voteAverage)}</span>
                                </div>
                    
                <span className="w-[2px] h-3 font-bold bg-[rgba(255,255,255,0.2)] mb-[1px]"></span>
                <span className="text-white/90">{getDate(banner[currentIndex].releaseDate||banner[currentIndex].firstAirDate)}</span>
                 <span className="w-[2px] h-3 font-bold bg-[rgba(255,255,255,0.2)] mb-[1px]"></span>
                <span className="text-white/90">{banner[currentIndex].numberOfEpisodes?`Trọn bộ ${banner[currentIndex].numberOfEpisodes} tập`:`${getMinutes(banner[currentIndex].runtimeMinutes)}`}</span>

                </div>
                <div className="mt-4 flex gap-2">
                  { banner[currentIndex].countries.map((item,index)=>( <span key={index} className="px-[5px] flex items-center bg-[rgba(255,255,255,0.1)] rounded-xs text-white/90 text-sm">{item.country.name}</span>))}
                  {banner[currentIndex].genres.map((item) => (
                   <span
                  key={item.genre.name}
                 className="px-[5px] bg-white/10 rounded-xs text-white/90 text-sm"
                   >
                   {item.genre.name}
                   </span>
                   ))}
                   
                </div>
                <div className="mt-4 h-10">
                    <p className="text-white text-sm w-120 line-clamp-2">{banner[currentIndex].overview}</p>
                </div>
               <div className="flex gap-5 mt-5">
                  <button onClick={()=>router.push(`/watchFilm?id=${banner[currentIndex].id}`)}>
                     <svg className="relative cursor-pointer select-none fill-[#1CC749] hover:fill-[#15d548]" viewBox="0 0 60 60" width="55" height="55">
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
                    </button>  
                   
                                <svg className="cursor-pointer select-none group"
                    width="55"
                    height="55"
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
                    className="transition-colors group-hover:fill-white"
                            id="bg"
                            fillOpacity="1"
                            fill="rgb(239, 229, 229)"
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
               </section>
                    
          <MovieSection movies={trending} loading={loadingMS} title="Phim thịnh hành tuần này"></MovieSection>
          
            
              </div>
                </div>)}
            
         
        <main className="mt-70 px-16">
        <section className="my-12">
           <ul className="text-white/70 text-sm flex flex-wrap gap-3">
             <li onClick={()=>router.push("/film-lib")} className="cursor-pointer flex items-center hover:text-white gap-2 text-white/70 text-sm bg-[rgb(35,37,43)] py-2 px-4 rounded-sm">
            <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><g transform="translate(-12 -7)" fill="none" fillRule="evenodd"><g fill="#FFF"><path d="M24.685 9c.358 0 .648.288.648.644v8.046c0 .355-.29.643-.648.643h-11.37a.646.646 0 01-.648-.643V9.644c0-.356.29-.644.648-.644h11.37zm-.352 1H13.667v7.333h10.666V10z"></path><path d="M26.639 19.631V11H27c.368 0 .667.298.667.667V20a.667.667 0 01-.667.667H16a.667.667 0 01-.667-.667v-.369H26.64z" fillRule="nonzero"></path></g></g></svg>
             <span >Toàn bộ mục video</span>
             </li>
             <li onClick={()=>router.push("/film-lib/?type=TV&country=CN")} className=" cursor-pointer flex items-center hover:text-white gap-2 text-white/70 text-sm bg-[rgb(35,37,43)] py-2 px-4 rounded-sm">
             <span  >Trung Quốc đại lục</span>
             </li>
             <li onClick={()=>router.push("/film-lib/?type=TV&country=KR")} className=" cursor-pointer flex items-center hover:text-white gap-2 text-white/70 text-sm bg-[rgb(35,37,43)] py-2 px-4 rounded-sm">
             <span >Hàn Quốc</span>
             </li>
             <li onClick={()=>router.push("/film-lib/?type=TV&country=TH")} className=" cursor-pointer flex items-center hover:text-white gap-2 text-white/70 text-sm bg-[rgb(35,37,43)] py-2 px-4 rounded-sm">
             <span>Thái Lan</span>
             </li>
             <li onClick={()=>router.push("/film-lib/?type=TV&country=JP")} className=" cursor-pointer flex items-center hover:text-white gap-2 text-white/70 text-sm bg-[rgb(35,37,43)] py-2 px-4 rounded-sm">
             <span>Nhật Bản</span>
             </li>
             <li onClick={()=>router.push("/film-lib/?type=TV&country=MY")} className=" cursor-pointer flex items-center hover:text-white gap-2 text-white/70 text-sm bg-[rgb(35,37,43)] py-2 px-4 rounded-sm">
             <span>Malaysia</span>
             </li>
             <li onClick={()=>router.push("/film-lib/?type=TV&country=TW")} className=" cursor-pointer flex items-center hover:text-white gap-2 text-white/70 text-sm bg-[rgb(35,37,43)] py-2 px-4 rounded-sm">
             <span>Đài Loan</span>
             </li>
             <li onClick={()=>router.push("/film-lib/?type=TV&country=US")} className=" cursor-pointer flex items-center hover:text-white gap-2 text-white/70 text-sm bg-[rgb(35,37,43)] py-2 px-4 rounded-sm">
             <span>Mỹ</span>
             </li>
             <li  onClick={()=>router.push("/film-lib/?type=TV&country=GB")} className=" cursor-pointer flex items-center hover:text-white gap-2 text-white/70 text-sm bg-[rgb(35,37,43)] py-2 px-4 rounded-sm">
             <span>Anh</span>
             </li>
               <li onClick={()=>router.push("/film-lib/?type=TV&genre=Hoạt Hình")} className=" cursor-pointer flex items-center hover:text-white gap-2 text-white/70 text-sm bg-[rgb(35,37,43)] py-2 px-4 rounded-sm">
             <span >Hoạt Hình</span>
             </li>
               <li onClick={()=>router.push("/film-lib/?type=TV&genre=Bí Ẩn")} className=" cursor-pointer flex items-center hover:text-white gap-2 text-white/70 text-sm bg-[rgb(35,37,43)] py-2 px-4 rounded-sm">
             <span >Bí Ẩn</span>
             </li>
             </ul>
          </section>
             <MovieSection movies={hotMovies} startIndex={5} loading={loadingMS} title="Đề xuất hot"></MovieSection>
             <MovieSection movies={topRatedMovies} loading={loadingMS} title="Top phim được yêu thích"></MovieSection>
             <MovieSection movies={adventure} loading={loadingMS} title="Phim hành động phiêu lưu"></MovieSection>
             <MovieSection movies={romaneMovie} loading={loadingMS} title="Phim tình yêu lãng mạn"></MovieSection>
             <MovieSection movies={animeMovies} loading={loadingMS} title="Hoạt hình chọn lọc"></MovieSection>
             <MovieSection movies={tvmedia} loading={loadingMS} title="Phim truyền hình đặc sắc"></MovieSection>
             <MovieSection movies={chineseTv} loading={loadingMS} startIndex={4} title="Phim truyền hình Trung Quốc "></MovieSection>
             <MovieSection movies={moviemedia} loading={loadingMS} title="Phim điện ảnh nổi bật"></MovieSection>
             <MovieSection movies={koreanMovies} loading={loadingMS} title="Phim điện ảnh Hàn Quốc"></MovieSection>
             <MovieSection movies={secret} loading={loadingMS} startIndex={2} title="Phim bí ẩn kịch tính "></MovieSection>

        </main>
        <Footer></Footer>
        </>
       
                          
       
    )
}