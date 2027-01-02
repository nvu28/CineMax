import { ChevronRight, Route } from "lucide-react";
import {  useState } from "react";
import MovieListSkeleton from "../MovieSketon/MovieListSketon";
import { useRouter } from "next/navigation";
export default function MovieSection({title,movies,startIndex = 0,loading}: MovieSection){
    const route = useRouter()
 const getRating =(voteaverage:number)=>{
    if(!voteaverage) return <div>Chưa đánh giá</div>;
    const rating = Math.round(voteaverage*10)/10;
    return rating;
}
     const getDate=(date:string|null)=>{
        if(!date) return"Chưa cập nhật";
    return date?.split("-")[0]
   }
     const[currentIndex,setCurrentIndex]=useState(startIndex);
     const banner=movies.slice(currentIndex,currentIndex+6);
    
    if (loading) {
        return (
            <section className="my-12">
                <h2 className="text-white text-2xl font-bold mb-4">
                    {title}
                </h2>

                <MovieListSkeleton />
            </section>
        );
    }
    return (
        banner.length>0 && <section className="w-full box-border">
            <h2 className="text-white text-2xl font-bold mt-10">{title}</h2>
            <div className="grid grid-cols-6 box-border gap-4 relative">
 {banner?.map((movie:Media)=>(
                <div key={movie.id} className="relative mt-5 w-full flex flex-col group hover:z-50 ">
                   <div className="w-full relative flex flex-col gap-2 group">
                      <div className="relative cursor-pointer select-none">
                         <img alt={`Xem ${movie.title}`} className="h-75 rounded-sm w-full" src={`https://image.tmdb.org/t/p/w500/${movie.posterPath}`} >
                    </img>
                     <span className="absolute left-2 bottom-2 text-white/90 text-xs">{movie.numberOfEpisodes?(`Trọn bộ ${movie.numberOfEpisodes} tập`):
                (<div className="flex items-center gap-1"><img alt="icon" className="w-3 aspect-square" src="http://u8.iqiyipic.com/intl_lang/20240530/0f/e0/intl_lang_97ba4e184ac19b6e8fa47085d03c_default.png"></img><span>{getRating(movie.voteAverage)}</span></div> )}
                </span>
                      </div>   
                <h3 className="text-white/70 text-sm hover:text-green-400">{movie.title}</h3>
                   </div>
                            <div onClick={()=>route.push(`/detail?id=${movie.id}`)} className="absolute select-none cursor-pointer w-[143%] -left-10 -top-5  opacity-0 scale-[0.6]
                group-hover:opacity-100 group-hover:scale-100
                transition-transform duration-300 ease-out rounded-lg overflow-hidden z-30">
               <div className="relative">
                     <div className="absolute right-5 top-30 flex gap-3 items-center ">
                    <button onClick={(e)=>{e.stopPropagation(),route.push(`/watchFilm?id=${movie.id}`)}}>
                        <svg className="cursor-pointer select-none fill-[#1CC749] hover:fill-[#15d548]" viewBox="0 0 60 60" width="35" height="35">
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
                        <svg className="cursor-pointer select-none"
                    width="35"
                    height="35"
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
                     <img  src={`https://image.tmdb.org/t/p/w780/${movie.backdropPath}`} className="w-full h-40" alt="" />
                   <section className="bg-[rgb(26,28,34)] relative px-2 pt-3 pb-10 shadow-md">
                        
                         <h3 className="text-white/90 hover:text-green-400">{movie.title}</h3>
                          <div className="flex gap-2 items-center mt-2 ">
                            <svg className="" width="12px" height="12px" viewBox="0 0 28 27" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="V1.12.0_UI_4391_Watch-Page-Add-Rating" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="4391-6_1920_info" transform="translate(-948.000000, -906.000000)" fill="#1CC749" fillRule="nonzero"><g id="Group-10-Copy-10" transform="translate(906.000000, 880.000000)"><g id="ic/star_green" transform="translate(40.000000, 24.000000)"><path d="M16.7983826,2.56356746 L19.7968803,11.2875241 L29.1657516,11.3941138 C29.9719564,11.4033379 30.3057022,12.4128653 29.6590696,12.8853446 L22.1424877,18.3829131 L24.9344802,27.1724634 C25.17436,27.9288402 24.3014061,28.55198 23.643301,28.0938493 L16.0005215,22.7674392 L8.35669898,28.0928244 C7.69963687,28.5509551 6.82563997,27.9267904 7.06551979,27.1714385 L9.85751226,18.3818882 L2.34093036,12.8843197 C1.69429781,12.4118404 2.02804364,11.402313 2.83424842,11.3930889 L12.2031197,11.2864992 L15.2016174,2.56254256 C15.4602704,1.81231509 16.5407725,1.81231509 16.7983826,2.56356746 Z" id="Star"></path></g></g></g></g></svg>
                          <span className="text-sm font-bold text-green-500 mt-[2px]">{getRating(movie.voteAverage)}</span>
                         <span className="inline-block w-[2px]  bg-white/9 h-3"></span>
                         <span className="text-white text-xs">{getDate(movie.releaseDate||movie.firstAirDate)}</span>
                               <span className="inline-block w-[2px]  bg-white/9 h-3"></span>
                           <span className="text-white text-xs">{movie.mediaType==="TV"?(`${movie.numberOfEpisodes} tập`):(`${movie.runtimeMinutes?(`${movie.runtimeMinutes} phút`):(``)}`)}</span>    
                         </div>
                           <div className="flex flex-wrap gap-2 mt-2">
                            {movie.countries.map((i)=>(<span key={i.country.name} className="text-white bg-[#2D2F33] px-[3px] rounded-xs text-xs">{i.country.name}</span>))}
                        {movie.genres.map((i)=>( <span key={i.genre.name} className="text-white bg-[#2D2F33] px-[3px] rounded-xs text-xs">{i.genre.name}</span>))}
                         </div>
                         <p className="text-white text-xs line-clamp-5 h-20 mt-3">{movie.overview}</p>
                   <span className="text-green-400 flex items-center text-xs mt-3 float-end">Xem thêm  <ChevronRight size={14} /> </span>
                   </section>
                   </div>
                   </div>
                </div>
            ))}
              <div className="">
             {currentIndex>startIndex  &&  <button onClick={()=>setCurrentIndex((prev)=>Math.max(startIndex, prev - 6))} className="absolute group z-30 -left-8 top-40 cursor-pointer"><svg width="25px" height="35px" viewBox="0 0 29 39" transform="rotate(180)" version="1.1" xmlns="http://www.w3.org/2000/svg"><defs><path d="M1001.5057,187.169783 L1001.5057,189.489783 C1001.50581,190.042067 1001.05809,190.489783 1000.50581,190.489783 C1000.50577,190.489783 1000.50573,190.489783 1000.5057,190.489677 L987.8257,190.488343 L987.8257,190.488343 L987.8257,203.169783 C987.8257,203.722067 987.377985,204.169783 986.8257,204.169783 L984.5057,204.169783 C983.953415,204.169783 983.5057,203.722067 983.5057,203.169783 L983.5057,189.049783 L983.5057,189.049783 C983.5057,187.531502 984.680564,186.287625 986.170762,186.177682 L986.3857,186.169783 L989.447804,186.169783 L1000.5057,186.169783 C1001.05798,186.169783 1001.5057,186.617498 1001.5057,187.169783 Z" id="path-arrow-focus"></path><filter x="-61.1%" y="-61.1%" width="222.2%" height="222.2%" filterUnits="objectBoundingBox" id="filter-2"><feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology><feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset><feGaussianBlur stdDeviation="3.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur><feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix></filter></defs><g id="控件" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="Banner/1024备份" transform="translate(-982.000000, -175.000000)" fillRule="nonzero"><g id="箭头+阴影" transform="translate(992.505700, 195.169783) scale(-1, 1) rotate(-45.000000) translate(-992.505700, -195.169783) "><use fill="black" fillOpacity="1" filter="url(#filter-2)" href="#path-arrow-focus"></use><path strokeOpacity="0.157501434" stroke="#000000" strokeWidth="0.5" d="M1000.5057,185.919783 C1000.85088,185.919783 1001.16338,186.059694 1001.38958,186.285899 C1001.61579,186.512105 1001.7557,186.824605 1001.7557,187.169783 L1001.7557,187.169783 L1001.7557,189.489735 C1001.75576,189.8085 1001.63646,190.099384 1001.4401,190.320201 C1001.23827,190.547158 1000.95495,190.699931 1000.63615,190.733049 L1000.63615,190.733049 L988.0757,190.738239 L988.0757,203.169783 C988.0757,203.51496 987.935789,203.82746 987.709583,204.053666 C987.483378,204.279871 987.170878,204.419783 986.8257,204.419783 L986.8257,204.419783 L984.5057,204.419783 C984.160522,204.419783 983.848022,204.279871 983.621816,204.053666 C983.395611,203.82746 983.2557,203.51496 983.2557,203.169783 L983.2557,203.169783 L983.2557,189.049783 C983.2557,188.227768 983.57259,187.479774 984.09084,186.921263 C984.614966,186.356419 985.345098,185.985505 986.161672,185.927687 L986.161672,185.927687 Z" className="fill-white/70 group-hover:fill-white" fillRule="evenodd"></path></g></g></g></svg></button>}
            {currentIndex + 6 < movies.length&&  <button onClick={()=>setCurrentIndex((prev)=>Math.min(prev + 6, Math.max(startIndex, movies.length - 6)))} className="absolute group -right-8 top-40 z-30 cursor-pointer"><svg width="25px" height="35px" viewBox="0 0 29 39" version="1.1" xmlns="http://www.w3.org/2000/svg"><defs><path d="M1001.5057,187.169783 L1001.5057,189.489783 C1001.50581,190.042067 1001.05809,190.489783 1000.50581,190.489783 C1000.50577,190.489783 1000.50573,190.489783 1000.5057,190.489677 L987.8257,190.488343 L987.8257,190.488343 L987.8257,203.169783 C987.8257,203.722067 987.377985,204.169783 986.8257,204.169783 L984.5057,204.169783 C983.953415,204.169783 983.5057,203.722067 983.5057,203.169783 L983.5057,189.049783 L983.5057,189.049783 C983.5057,187.531502 984.680564,186.287625 986.170762,186.177682 L986.3857,186.169783 L989.447804,186.169783 L1000.5057,186.169783 C1001.05798,186.169783 1001.5057,186.617498 1001.5057,187.169783 Z" id="path-arrow-focus"></path><filter x="-61.1%" y="-61.1%" width="222.2%" height="222.2%" filterUnits="objectBoundingBox" id="filter-2"><feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology><feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset><feGaussianBlur stdDeviation="3.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur><feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix></filter></defs><g id="控件" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="Banner/1024备份" transform="translate(-982.000000, -175.000000)" fillRule="nonzero"><g id="箭头+阴影" transform="translate(992.505700, 195.169783) scale(-1, 1) rotate(-45.000000) translate(-992.505700, -195.169783) "><use fill="black" fillOpacity="1" filter="url(#filter-2)" href="#path-arrow-focus"></use><path strokeOpacity="0.157501434" stroke="#000000" strokeWidth="0.5" d="M1000.5057,185.919783 C1000.85088,185.919783 1001.16338,186.059694 1001.38958,186.285899 C1001.61579,186.512105 1001.7557,186.824605 1001.7557,187.169783 L1001.7557,187.169783 L1001.7557,189.489735 C1001.75576,189.8085 1001.63646,190.099384 1001.4401,190.320201 C1001.23827,190.547158 1000.95495,190.699931 1000.63615,190.733049 L1000.63615,190.733049 L988.0757,190.738239 L988.0757,203.169783 C988.0757,203.51496 987.935789,203.82746 987.709583,204.053666 C987.483378,204.279871 987.170878,204.419783 986.8257,204.419783 L986.8257,204.419783 L984.5057,204.419783 C984.160522,204.419783 983.848022,204.279871 983.621816,204.053666 C983.395611,203.82746 983.2557,203.51496 983.2557,203.169783 L983.2557,203.169783 L983.2557,189.049783 C983.2557,188.227768 983.57259,187.479774 984.09084,186.921263 C984.614966,186.356419 985.345098,185.985505 986.161672,185.927687 L986.161672,185.927687 Z" className="fill-white/70 group-hover:fill-white" fillRule="evenodd"></path></g></g></g></svg></button>}
                    </div>
            </div>
           </section>
   
    )
}