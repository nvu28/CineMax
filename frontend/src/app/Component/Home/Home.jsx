"use client"
import { use, useEffect, useState } from "react"
import axios from "axios"
import MovieSection from "@/app/Component/MovieSection/MovieSection.jsx"


export default function Home(){
const[currentIndex,setCurrentIndex]=useState(0);
const [hotMovies, setHotMovies] = useState([]);
const [koreanMovies, setKoreanMovies] = useState([]);
const [chineseTv,setChineseTv]=useState([])
const [animeMovies, setAnimeMovies] = useState([]);
const [adventure,setAdventure]=useState([])
const[romaneMovie,setRomaneMovie]=useState([]);
const [topRatedMovies, setTopRatedMovies] = useState([]);
const [isScrolled, setIsScrolled] = useState(false);
const [showSearch, setShowSearch] = useState(false);
const [trending,setTrending]=useState([])
const [tvmedia,setTvMedia]= useState([]);
const [moviemedia,setMovieMedia]= useState([])
const [koreanTv,setKoreanTv]= useState([])

const banner=hotMovies.slice(8,16);
   useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        // Kiểm tra vị trí cuộn ban đầu
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);


// useEffect(()=>{
//     async function fetchPopularMovie(params) {
//         let bannerMovie=[]
       
//         try{
//              const genreResponse = await axios.get(
//     "https://api.themoviedb.org/3/genre/tv/list",
//     {
//         params: {
//             api_key: API_KEY,
//             language: "vi-VN"
//         }
//     }
// );
// const genreList = genreResponse.data.genres;
//             let page=1;
//             while(bannerMovie.length<12){
//             const response= await axios.get("https://api.themoviedb.org/3/tv/popular",
//                 {params:{
//                     api_key:API_KEY,
//                     language:"vi-VN",
//                     page:page
//                 }}
//             )
//             const movies=response.data.results;
//             const checkedMovies=await Promise.all(
//                 movies.map(async (movie)=>{
//                     const videoResponse = await axios.get(
//                         `https://api.themoviedb.org/3/tv/${movie.id}/videos`,{
//                             params:{
//                                 api_key:API_KEY,
//                                 language:"vi-VN"
//                             }
//                         }
//                     );
//                     const trailer = videoResponse.data.results.find(
//                         video=>{
//                            return video.site==="YouTube"&&video.type==="Trailer"
//                         }
//                     )
//                     return trailer? {...movie,trailer}:null;
//                 })
//             )
//             const filterMovie = checkedMovies.filter(Boolean);
//             bannerMovie.push(...filterMovie)
             
         
//             page++;

//         }
//         const formatMovie=bannerMovie.slice(0,6).map(filterMovie=>({
//         id:filterMovie.id,
//         backdrop:filterMovie.backdrop_path,
//         genres:filterMovie.genre_ids.map(id=>
//             genreList.find(genre=>genre.id===id)
//         ).filter(Boolean),
//         title:filterMovie.name,
//         poster: filterMovie.poster_path,
//         overview:filterMovie.overview,
//         vote:filterMovie.vote_average,
//         year:filterMovie.first_air_date.split("-")[0],
//         episode:filterMovie.number_of_episodes,
//         country:getCountryName(filterMovie.origin_country)
//         }))
      
//         setPopularmovie(formatMovie)
        
//     }
//         catch(error){
//             console.log(error)
//         }
//     }
//     fetchPopularMovie()
// },[])
// useEffect(()=>{
//     if(!popularmovie[currentIndex]) return;
//     const movie = popularmovie[currentIndex];
//     async function fetchMovieDetail(params) {
//          const response =await axios.get(`https://api.themoviedb.org/3/tv/${movie.id}`,{
//         params:{
//             api_key:API_KEY,
//             language:"vi-VN"
//         }
//     });
//     setMovieDetail(response.data)
//     }
//    fetchMovieDetail()
// },[currentIndex,popularmovie])

// async function fetchMovie(type,endpoint) {
//     try{
//         const response = await axios.get( `https://api.themoviedb.org/3/${type}/${endpoint}`,{
//             params:{
//                 api_key:API_KEY,
//                 language:"vi-VN",
//                 page:1
//             }
//         })
//         return response.data.results;
//     }catch(e){
//         console.log("lỗi fetch :",e);
//     }
// }
const getDate=(date)=>{
    return date?.split("-")[0]
}
const getMinutes=(hour)=>{
    const hours=Math.floor(hour/60);
    const minute = hour%60;
    return `${hours} giờ ${minute} phút`
}
const getrating =(voteaverage)=>{
    const rating = Math.round(voteaverage*10)/10;
    return rating;
}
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
            "http://localhost:3001/media/country/tv/CN"
         )
        const tvmedia = await axios.get(
            "http://localhost:3001/media/type/tv"
        )
        const moviemedia = await axios.get(
            "http://localhost:3001/media/type/movie"
        )
        const koreantv= await axios.get(
            "http://localhost:3001/media/country/tv/KR"
        )
        const koreanmovie=await axios.get(
            "http://localhost:3001/media/country/movie/KR"
        )
        setKoreanMovies(koreanmovie.data)
        setKoreanTv(koreantv.data)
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
};
fetchPopular()
},[])

   
    return (
        <>
        {banner.length>0 &&  (
            <div key={currentIndex} className="relative cursor-pointer select-none h-full bg-cover bg-no-repeat w-full bg-gradient-to-b from-[rgba(0,0,0,0.72)_0%] to-[rgba(0,0,0,0)_35%] animate-fade"
        style={{
            backgroundImage:`linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 35%), url(https://image.tmdb.org/t/p/w1280${banner[currentIndex].backdropPath})`
        }}>
            
              <section className="w-[30%] h-screen  bg-[linear-gradient(269deg,rgba(51,34,20,0)_1%,rgba(51,34,20,0.02)_10%,rgba(51,34,20,0.05)_18%,rgba(51,34,20,0.12)_25%,rgba(51,34,20,0.2)_32%,rgba(51,34,20,0.29)_38%,rgba(51,34,20,0.39)_44%,rgba(51,34,20,0.5)_50%,rgba(51,34,20,0.61)_57%,rgba(51,34,20,0.71)_63%,rgba(51,34,20,0.8)_69%,rgba(51,34,20,0.88)_76%,rgba(51,34,20,0.95)_83%,rgba(51,34,20,0.98)_91%,rgb(51,34,20)_100%)]"></section>
              <div
  className="pointer-events-none absolute inset-x-0 bottom-0 h-56
    bg-[linear-gradient(to_bottom,rgba(18,18,20,0)_0%,rgba(18,18,20,0.25)_35%,rgba(18,18,20,0.75)_75%,#121214_100%)]"
/>
              <button onClick={()=>setCurrentIndex((currentIndex)=>(currentIndex-1+banner.length)%banner.length)} className="absolute z-30 left-5 top-[40%] cursor-pointer"><svg className="group" width="29px" height="39px" viewBox="0 0 29 39" transform="rotate(180)" version="1.1" xmlns="http://www.w3.org/2000/svg"><defs><path d="M1001.5057,187.169783 L1001.5057,189.489783 C1001.50581,190.042067 1001.05809,190.489783 1000.50581,190.489783 C1000.50577,190.489783 1000.50573,190.489783 1000.5057,190.489677 L987.8257,190.488343 L987.8257,190.488343 L987.8257,203.169783 C987.8257,203.722067 987.377985,204.169783 986.8257,204.169783 L984.5057,204.169783 C983.953415,204.169783 983.5057,203.722067 983.5057,203.169783 L983.5057,189.049783 L983.5057,189.049783 C983.5057,187.531502 984.680564,186.287625 986.170762,186.177682 L986.3857,186.169783 L989.447804,186.169783 L1000.5057,186.169783 C1001.05798,186.169783 1001.5057,186.617498 1001.5057,187.169783 Z" id="path-arrow-focus"></path><filter x="-61.1%" y="-61.1%" width="222.2%" height="222.2%" filterUnits="objectBoundingBox" id="filter-2"><feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology><feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset><feGaussianBlur stdDeviation="3.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur><feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix></filter></defs><g id="控件" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="Banner/1024备份" transform="translate(-982.000000, -175.000000)" fillRule="nonzero"><g id="箭头+阴影" transform="translate(992.505700, 195.169783) scale(-1, 1) rotate(-45.000000) translate(-992.505700, -195.169783) "><use fill="black" fillOpacity="1" filter="url(#filter-2)" href="#path-arrow-focus"></use><path strokeOpacity="0.157501434" stroke="#000000" strokeWidth="0.5" d="M1000.5057,185.919783 C1000.85088,185.919783 1001.16338,186.059694 1001.38958,186.285899 C1001.61579,186.512105 1001.7557,186.824605 1001.7557,187.169783 L1001.7557,187.169783 L1001.7557,189.489735 C1001.75576,189.8085 1001.63646,190.099384 1001.4401,190.320201 C1001.23827,190.547158 1000.95495,190.699931 1000.63615,190.733049 L1000.63615,190.733049 L988.0757,190.738239 L988.0757,203.169783 C988.0757,203.51496 987.935789,203.82746 987.709583,204.053666 C987.483378,204.279871 987.170878,204.419783 986.8257,204.419783 L986.8257,204.419783 L984.5057,204.419783 C984.160522,204.419783 983.848022,204.279871 983.621816,204.053666 C983.395611,203.82746 983.2557,203.51496 983.2557,203.169783 L983.2557,203.169783 L983.2557,189.049783 C983.2557,188.227768 983.57259,187.479774 984.09084,186.921263 C984.614966,186.356419 985.345098,185.985505 986.161672,185.927687 L986.161672,185.927687 Z" className="fill-white/70 group-hover:fill-white" fillRule="evenodd"></path></g></g></g></svg></button>
              <button onClick={()=>setCurrentIndex((currentIndex)=>(currentIndex+1)%banner.length)} className="absolute right-5 top-[40%] z-30 cursor-pointer"><svg className="group" width="29px" height="39px" viewBox="0 0 29 39" version="1.1" xmlns="http://www.w3.org/2000/svg"><defs><path d="M1001.5057,187.169783 L1001.5057,189.489783 C1001.50581,190.042067 1001.05809,190.489783 1000.50581,190.489783 C1000.50577,190.489783 1000.50573,190.489783 1000.5057,190.489677 L987.8257,190.488343 L987.8257,190.488343 L987.8257,203.169783 C987.8257,203.722067 987.377985,204.169783 986.8257,204.169783 L984.5057,204.169783 C983.953415,204.169783 983.5057,203.722067 983.5057,203.169783 L983.5057,189.049783 L983.5057,189.049783 C983.5057,187.531502 984.680564,186.287625 986.170762,186.177682 L986.3857,186.169783 L989.447804,186.169783 L1000.5057,186.169783 C1001.05798,186.169783 1001.5057,186.617498 1001.5057,187.169783 Z" id="path-arrow-focus"></path><filter x="-61.1%" y="-61.1%" width="222.2%" height="222.2%" filterUnits="objectBoundingBox" id="filter-2"><feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology><feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset><feGaussianBlur stdDeviation="3.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur><feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix></filter></defs><g id="控件" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="Banner/1024备份" transform="translate(-982.000000, -175.000000)" fillRule="nonzero"><g id="箭头+阴影" transform="translate(992.505700, 195.169783) scale(-1, 1) rotate(-45.000000) translate(-992.505700, -195.169783) "><use fill="black" fillOpacity="1" filter="url(#filter-2)" href="#path-arrow-focus"></use><path strokeOpacity="0.157501434" stroke="#000000" strokeWidth="0.5" d="M1000.5057,185.919783 C1000.85088,185.919783 1001.16338,186.059694 1001.38958,186.285899 C1001.61579,186.512105 1001.7557,186.824605 1001.7557,187.169783 L1001.7557,187.169783 L1001.7557,189.489735 C1001.75576,189.8085 1001.63646,190.099384 1001.4401,190.320201 C1001.23827,190.547158 1000.95495,190.699931 1000.63615,190.733049 L1000.63615,190.733049 L988.0757,190.738239 L988.0757,203.169783 C988.0757,203.51496 987.935789,203.82746 987.709583,204.053666 C987.483378,204.279871 987.170878,204.419783 986.8257,204.419783 L986.8257,204.419783 L984.5057,204.419783 C984.160522,204.419783 983.848022,204.279871 983.621816,204.053666 C983.395611,203.82746 983.2557,203.51496 983.2557,203.169783 L983.2557,203.169783 L983.2557,189.049783 C983.2557,188.227768 983.57259,187.479774 984.09084,186.921263 C984.614966,186.356419 985.345098,185.985505 986.161672,185.927687 L986.161672,185.927687 Z" className="fill-white/70 group-hover:fill-white" fillRule="evenodd"></path></g></g></g></svg></button>
               <header className={`max-w-[1880px] transition-colors duration-700 ease-in-out ${!isScrolled?"bg-gradient-to-b from-black/80 via-black/50 to-transparent":"bg-black"} justify-between box-border flex items-center py-2 px-15 top-0 left-0 z-[100] fixed w-full `}>
            
    <section className="flex gap-5 items-center"> 
        <svg className=""
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 82 26"
      width="120"
      height="30"
      fill="none"
    >
      <path
        d="M40.730699,25.553536 C40.730699,25.6709712 40.8335468,25.7660629 40.9604205,25.7660629 L46.4314792,25.7660629 C46.5583529,25.7660629 46.6612007,25.6709712 46.6612007,25.553536 L46.6612007,0.922970695 C46.6612007,0.805535552 46.5583529,0.710337902 46.4314792,0.710337902 L40.9604205,0.710337902 C40.8335468,0.710337902 40.730699,0.805535552 40.730699,0.922970695 L40.730699,25.553536 Z M0.508790868,25.553536 C0.508790868,25.6709712 0.611638638,25.7660629 0.738512321,25.7660629 L6.20957109,25.7660629 C6.33644478,25.7660629 6.43929255,25.6709712 6.43929255,25.553536 L6.43929255,10.0477555 C6.43929255,9.93032033 6.33644478,9.83522857 6.20957109,9.83522857 L0.738512321,9.83522857 C0.611638638,9.83522857 0.508790868,9.93032033 0.508790868,10.0477555 L0.508790868,25.553536 Z M24.3947744,20.3676149 C20.4314471,21.0880038 16.6121699,18.3688878 15.8809602,14.3064155 C15.1497505,10.2438372 17.7792181,6.35269945 21.7425454,5.63231056 C25.7058728,4.91202756 29.52515,7.63103764 30.2563597,11.6936159 C30.9875694,15.7560882 28.3581018,19.647226 24.3947744,20.3676149 Z M37.1201838,21.5332831 L34.4135803,19.3501966 C34.3577306,19.3051922 34.3213756,19.2433508 34.3074659,19.176956 C34.2934508,19.1104553 34.3017755,19.0394012 34.3353908,18.9758655 C35.6298395,16.5317532 36.1463967,13.6516801 35.6185642,10.7189783 C34.3684791,3.7734679 27.7362732,-0.835729119 20.8051133,0.424077827 C13.8739534,1.68377888 9.26867052,8.33554261 10.5187557,15.281053 C11.7688408,22.2264576 18.4010467,26.8356546 25.3322066,25.5759535 C27.259127,25.2256601 29.0057477,24.458043 30.4972511,23.3837603 C30.6074752,23.3044465 30.7560565,23.3068821 30.8617495,23.3921258 L33.7649861,25.7338397 C33.863408,25.8132594 34.0091441,25.7951517 34.0903897,25.6933887 L37.15127,21.8613391 C37.2325155,21.7595761 37.2186057,21.6127027 37.1201838,21.5332831 Z M81.7702785,0.710390848 L76.2992198,0.710390848 C76.1723461,0.710390848 76.0694983,0.805588498 76.0694983,0.922917749 L76.0694983,25.553589 C76.0694983,25.6709182 76.1723461,25.7661159 76.2992198,25.7661159 L81.7702785,25.7661159 C81.8971522,25.7661159 82,25.6709182 82,25.553589 L82,0.922917749 C82,0.805588498 81.8971522,0.710390848 81.7702785,0.710390848 Z M3.47406278,0.219238745 C1.55536177,0.219238745 0,1.78221685 0,3.71031342 C0,5.63840998 1.55536177,7.20138809 3.47406278,7.20138809 C5.3927638,7.20138809 6.94812556,5.63840998 6.94812556,3.71031342 C6.94812556,1.78221685 5.3927638,0.219238745 3.47406278,0.219238745 Z M73.1731639,0.710390848 L67.3432971,0.710390848 C67.242873,0.710390848 67.1504575,0.761642976 67.1032487,0.843815808 L61.6862482,10.5227377 C61.6862482,10.5227377 61.656639,10.5774628 61.6129513,10.5921373 L61.5934113,10.5956979 C61.5528675,10.594586 61.5209779,10.5541019 61.507567,10.5339293 L61.5006797,10.5227377 L61.5006797,10.5227377 L56.0836792,0.843815808 C56.0364704,0.761642976 55.9440549,0.710390848 55.8435255,0.710390848 L50.013764,0.710390848 C49.8578063,0.710390848 49.6786657,0.871877407 49.8068039,1.11288948 L58.4715178,15.7632678 C58.5544494,15.9047406 58.5981807,16.0659095 58.5981807,16.2301492 L58.5981807,25.51102 C58.5981807,25.6518575 58.7117769,25.7661159 58.8520335,25.7661159 L64.3348945,25.7661159 C64.4750456,25.7661159 64.5887472,25.6518575 64.5887472,25.51102 L64.5887472,16.2301492 C64.5887472,16.0659095 64.6324786,15.9047406 64.7154101,15.7632678 L73.380124,1.11288948 C73.5081568,0.871877407 73.3290162,0.710390848 73.1731639,0.710390848 Z"
        fill="#00DC5A"
      />
    </svg>
 <span className="font-bold text-md text-white hover:text-green-400">Đề xuất</span>
    <span className=" text-md text-[rgba(255,255,255,0.5)] hover:text-green-400">Tất cả BXH (bảng xếp hạng)</span>
    <div className="group">
        <span className="text-md text-[rgba(255,255,255,0.5)] group-hover:text-green-500">Khác <i></i></span>
    <span className="inline-block w-0 h-0 border-t-[4px] border-x-transparent group-hover:rotate-180 group-hover:border-t-green-400 border-x-[4px] text-[0px] border-t-[rgba(255,255,255,0.5)] align-middle"></span>
    </div>
    
    </section>
    <section className="flex gap-7 mr-15 items-center">
        <div className="relative w-[50%] px-3 py-[4px] bg-[rgba(255,255,255,0.2)] rounded-md outline-none flex justify-between items-center">
            <input onBlur={()=>setShowSearch(false)} onFocus={()=>setShowSearch(true)} className="text-[rgba(255,255,255,0.2)] placeholder:text-[rgba(255,255,255,0.2)] placeholder:text-sm w-[75%] h-7 outline-none caret-white"type="text" placeholder={banner[0].title}/>
            <span className="w-[1px] h-4 text-bold absolute right-11 bg-[rgba(255,255,255,0.2)]"></span>
        <svg className="cursor-pointer fill-white hover:fill-green-400" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg"><title>icon/search</title><g id="控件" stroke="none" strokeWidth="1" fillRule="evenodd"><g id="icon/search" fillRule="nonzero"><path d="M11.5,4 C15.6421356,4 19,7.35786438 19,11.5 C19,13.2425442 18.4057323,14.8462897 17.408807,16.1196265 L20.1793786,18.890165 C20.3746408,19.0854272 20.3746408,19.4020097 20.1793786,19.5972718 L19.4722718,20.3043786 C19.2770097,20.4996408 18.9604272,20.4996408 18.765165,20.3043786 L15.9775948,17.5173134 C14.7279648,18.4487017 13.1783637,19 11.5,19 C7.35786438,19 4,15.6421356 4,11.5 C4,7.35786438 7.35786438,4 11.5,4 Z M11.5,6 C8.46243388,6 6,8.46243388 6,11.5 C6,14.5375661 8.46243388,17 11.5,17 C14.5375661,17 17,14.5375661 17,11.5 C17,8.46243388 14.5375661,6 11.5,6 Z" id="形状结合"></path></g></g></svg>
     {showSearch&&   <div className="absolute top-12 left-0 flex flex-col gap-2 bg-[rgb(26,28,34)] w-full box-border text-white border border-[rgba(255,255,255,0.12)] rounded-sm ">
           <span className="text-xs text-[rgba(255,255,255,0.7)] mt-2 px-3 py-2 float-start">Tìm kiếm hot</span>
           {banner.map((ban,index)=>( <h3 key={index} className="group leading-4 text-sm block hover:bg-[#2D2F33] hover:text-green-400 text-[rgba(255,255,255,0.7)] p-3 break-all">
            <i className={`${index+1<4?"text-green-400":"text-white group-hover:text-green-400"} font-bold not-italic mr-[3px]`}>
            {index + 1}
        </i> {ban.title}</h3>))}
        </div>}
        </div>
        <div className="flex flex-col items-center group">
            <svg width="32px" height="32px" className="group-hover:fill-green-400 fill-white" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg"><title>icon/history</title><g id="控件" stroke="none" strokeWidth="1"  fillRule="evenodd"><g id="icon/playlist/normal" ><path d="M16,6 C21.5228475,6 26,10.4771525 26,16 C26,21.5228475 21.5228475,26 16,26 C10.4771525,26 6,21.5228475 6,16 C6,10.4771525 10.4771525,6 16,6 Z M16,8 C11.581722,8 8,11.581722 8,16 C8,20.418278 11.581722,24 16,24 C20.418278,24 24,20.418278 24,16 C24,11.581722 20.418278,8 16,8 Z" id="形状结合" fillRule="nonzero"></path><path d="M15.5,11 L16.5,11 C16.7761424,11 17,11.2238576 17,11.5 L17,13.7 L17,13.7 L17,15.9 C17,16.1761424 16.7761424,16.4 16.5,16.4 L15.5,16.4 C15.2238576,16.4 15,16.1761424 15,15.9 L15,13.7 L15,13.7 L15,11.5 C15,11.2238576 15.2238576,11 15.5,11 Z" id="矩形"></path><path d="M17.0414317,14.2544733 L18.0414317,14.2544733 C18.317574,14.2544733 18.5414317,14.478331 18.5414317,14.7544733 L18.5414317,16.7544733 L18.5414317,16.7544733 L18.5414317,18.7544733 C18.5414317,19.0306157 18.317574,19.2544733 18.0414317,19.2544733 L17.0414317,19.2544733 C16.7652893,19.2544733 16.5414317,19.0306157 16.5414317,18.7544733 L16.5414317,16.7544733 L16.5414317,16.7544733 L16.5414317,14.7544733 C16.5414317,14.478331 16.7652893,14.2544733 17.0414317,14.2544733 Z" id="矩形备份" transform="translate(17.541432, 16.754473) rotate(124.000000) translate(-17.541432, -16.754473) "></path></g></g></svg>
            <span className=" group-hover:text-green-400 text-xs text-[rgba(255,255,255,0.9)]">Lịch sử xem</span>
            <div className="absolute gap-2 flex flex-col mr-[12px] items-center top-16 hidden group-hover:flex border w-[17%] border-[rgba(255,255,255,0.12)] rounded-sm py-5 before bg-[rgb(26,28,34)]
                    before:content-['']
            before:absolute
            before:-top-3
            before:right-[45%]
            before:w-4
            before-border-[rgba(255,255,255,0.12)]
            before:h-3
            before:bg-[rgb(26,28,34)]
            before:[clip-path:polygon(50%_0,0_100%,100%_100%)]
            before:drop-shadow-[0_-1px_0_rgba(255,255,255,0.5)]">
                <img className="w-20 h-20" src="https://www.iqiyipic.com/lequ/20220216/bd27268275b84813a8020a71b55f9349.png" alt="" />
                <p className="text-[rgba(255,255,255,0.7)] px-5 text-[13px] text-center ">Đăng nhập để quản lý lịch sử xem trên nhiều thiết bị khác nhau.</p>
               <button className="cursor-pointer hover:bg-green-400 text-black px-[13px] py-[7px] text-xs bg-green-500 rounded-sm">Đăng nhập</button>
              </div>
        </div>

     <div className="flex flex-col items-center group">
            <svg width="32px" className="group-hover:fill-green-400 fill-white" height="32px" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg"><title>icon/language</title><g id="控件" stroke="none" strokeWidth="1" fillRule="evenodd"><g id="icon/language/normal"  fillRule="nonzero"><path d="M16,6 C21.5228475,6 26,10.4771525 26,16 C26,21.5228475 21.5228475,26 16,26 C10.4771525,26 6,21.5228475 6,16 C6,10.4771525 10.4771525,6 16,6 Z M18.9680668,17.0011121 L13.0319332,17.0011121 C13.1651001,19.076818 13.7084377,20.9701959 14.5427894,22.369792 C14.7225839,22.6713911 15.0290354,23.0415272 15.4621438,23.4802002 L15.6554904,23.6724255 C15.8483921,23.8607887 16.1558962,23.8623025 16.350643,23.6758476 C16.8600321,23.1881472 17.2288879,22.7527954 17.4572106,22.369792 C18.2915623,20.9701959 18.8348999,19.076818 18.9680668,17.0011121 Z M11.0247076,17.0004018 L8.06201291,17.0009551 C8.40483424,19.747474 10.1399105,22.0615118 12.5386417,23.2144687 C11.7029578,21.6120929 11.1456008,19.4346566 11.0247076,17.0004018 Z M23.9379871,17.0009551 L20.9752924,17.0004018 C20.8543992,19.4346566 20.2970422,21.6120929 19.4619572,23.215239 C21.8600895,22.0615118 23.5951658,19.747474 23.9379871,17.0009551 Z M12.5380428,8.78476098 L12.5118876,8.79845221 C10.1267235,9.95585972 8.4031369,12.2633118 8.06188768,15.0000487 L11.0246578,15.0006003 C11.1454478,12.565941 11.7028432,10.3881271 12.5380428,8.78476098 Z M15.6491922,8.32463677 C15.1398884,8.81272653 14.7710874,9.24825244 14.5427894,9.63121448 C13.7084377,11.0308106 13.1651001,12.9241885 13.0319332,14.9998944 L18.9680668,14.9998944 C18.8348999,12.9241885 18.2915623,11.0308106 17.4572106,9.63121448 C17.2774372,9.32965073 16.9710365,8.95938827 16.5380086,8.5204271 L16.3447137,8.32805278 C16.1517595,8.139465 15.8439894,8.1379534 15.6491922,8.32463677 Z M19.4613583,8.78553132 L19.4839504,8.82723968 C20.3069369,10.4264914 20.8556156,12.5873744 20.9753422,15.0006003 L23.9381123,15.0000487 C23.5955885,12.2530898 21.8603818,9.93862863 19.4613583,8.78553132 Z" id="形状结合"></path></g></g></svg>
     <span className=" group-hover:text-green-400 text-xs text-[rgba(255,255,255,0.9)]">Ngôn ngữ</span>
     <div className="absolute gap-2 flex flex-col mr-[11px] items-center top-16 hidden group-hover:flex border w-[17%] border-[rgba(255,255,255,0.12)] rounded-sm py-3 before bg-[rgb(26,28,34)]
                    before:content-['']
            before:absolute
            before:-top-3
            before:right-[45%]
            before:w-4
            before-border-[rgba(255,255,255,0.12)]
            before:h-3
            before:bg-[rgb(26,28,34)]
            before:[clip-path:polygon(50%_0,0_100%,100%_100%)]
            before:drop-shadow-[0_-1px_0_rgba(255,255,255,0.5)]">
          <span className="flex items-center justify-center text-green-400 text-sm py-3 px-2 hover:text-green-400 hover:bg-[#2D2F33] w-full">Tiếng Việt</span>
          <span className="flex items-center justify-center text-white text-sm py-3 px-2 hover:text-green-400 hover:bg-[#2D2F33] w-full">English</span>
              </div>
     </div>
     <div className="flex flex-col items-center group">
        <svg width="36px" className="group-hover:fill-green-400 fill-white" height="36px" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg"><title>Member login</title><defs></defs><g id="页面-1" stroke="none" strokeWidth="1"  fillRule="evenodd"><g id="01-顶导航_未登入_播单浮层" transform="translate(-1737.000000, -17.000000)"><g id="Member-login" transform="translate(1737.000000, 17.000000)"><g id="icon/outlined/my-account" transform="translate(6.000000, 6.000000)"><path d="M12.0000459,2 C15.8660392,2 19.0000459,5.13400675 19.0000459,9 C19.0000459,11.4419505 17.7496387,13.5918528 15.8541707,14.8443604 C18.4388236,16.0428052 20.3621539,18.406589 20.9439813,21.2096603 L20.9930496,21.4650491 C21.0369037,21.7131229 20.8713509,21.9497772 20.6232771,21.9936313 C20.597224,21.998237 20.5708195,22.0005672 20.5443623,22.0005654 L19.4567401,22.001734 C19.1658655,22.0020433 18.9088887,21.8241649 18.8029512,21.5608641 L18.7705334,21.4583033 C18.046866,18.3692895 15.3939447,16.0121983 12.0256558,16.0000472 L12.0000459,16 L12.0000459,16 L11.976,16 L11.7270085,16.0051529 C8.56948778,16.1250104 6.16781227,18.3226241 5.39060111,21.215465 L5.3295683,21.4583033 C5.26315733,21.741903 5.03078278,21.9515558 4.74982346,21.9943309 L4.64241557,22.0023676 L3.46109122,22.0007358 C3.20608554,22.0004163 2.99964819,21.7934079 3.00000045,21.5384022 L3.00180992,21.4981976 L3.00711352,21.4583033 C3.52333182,18.5515627 5.49262239,16.0861761 8.1561862,14.8502396 C6.25484435,13.5993954 5.0000459,11.4462346 5.0000459,9 C5.0000459,5.13400675 8.13405266,2 12.0000459,2 Z M12.0000459,4 C9.23862216,4 7.0000459,6.23857625 7.0000459,9 C7.0000459,11.7553959 9.22885975,13.9902244 11.9819699,13.999968 L12.0149881,14 L12.0149881,14 L12.03,13.999 L12.2169355,13.9953805 C14.8777392,13.8818181 17.0000459,11.6887547 17.0000459,9 C17.0000459,6.23857625 14.7614697,4 12.0000459,4 Z" id="MemberLoginIconpath-1"></path></g></g></g></g></svg>
     <span className=" group-hover:text-green-400 text-xs text-[rgba(255,255,255,0.9)]">Của tôi</span>
      <div className="absolute gap-2 flex flex-col mr-[12px] items-center top-16 hidden group-hover:flex border w-[17%] border-[rgba(255,255,255,0.12)] rounded-sm py-5 before bg-[rgb(26,28,34)]
                    before:content-['']
            before:absolute
            before:-top-3
            before:right-[45%]
            before:w-4
            before-border-[rgba(255,255,255,0.12)]
            before:h-3
            before:bg-[rgb(26,28,34)]
            before:[clip-path:polygon(50%_0,0_100%,100%_100%)]
            before:drop-shadow-[0_-1px_0_rgba(255,255,255,0.5)]">
                <p className="text-[rgba(255,255,255,0.7)] px-5 text-[13px] text-center ">Đăng nhập để theo dõi các nội dung mới nhất</p>
               <button className="cursor-pointer hover:bg-green-400 text-black px-[13px] py-[7px] text-xs bg-green-500 rounded-sm">Đăng nhập</button>
              </div>
     </div>
    </section>
               </header>
               <div className="absolute right-16 bottom-[26%] z-100 flex gap-[5px] items-center">
                {banner.map((movie,index)=>(
                 <span  key={movie.id} onClick={()=>setCurrentIndex(index)} className={(currentIndex===index)?("bg-white/80  inline-block w-[12px] h-[6px] z-30 rounded-[1px]"):("bg-white/50 inline-block w-[6px] z-30 aspect-square rounded-[1px]")}></span>
                ))}
           </div>
                 <div className="w-full absolute top-[32%] box-border px-16">
                <section>
                <h2 className="text-[80px] font-qwigley text-white">{banner[currentIndex].title}</h2>
                <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1">
            <svg width="14px" height="14px" viewBox="0 0 28 27" version="1.1" xmlns="http://www.w3.org/2000/svg"><g id="V1.12.0_UI_4391_Watch-Page-Add-Rating" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"><g id="4391-6_1920_info" transform="translate(-948.000000, -906.000000)" fill="#1CC749" fillRule="nonzero"><g id="Group-10-Copy-10" transform="translate(906.000000, 880.000000)"><g id="ic/star_green" transform="translate(40.000000, 24.000000)"><path d="M16.7983826,2.56356746 L19.7968803,11.2875241 L29.1657516,11.3941138 C29.9719564,11.4033379 30.3057022,12.4128653 29.6590696,12.8853446 L22.1424877,18.3829131 L24.9344802,27.1724634 C25.17436,27.9288402 24.3014061,28.55198 23.643301,28.0938493 L16.0005215,22.7674392 L8.35669898,28.0928244 C7.69963687,28.5509551 6.82563997,27.9267904 7.06551979,27.1714385 L9.85751226,18.3818882 L2.34093036,12.8843197 C1.69429781,12.4118404 2.02804364,11.402313 2.83424842,11.3930889 L12.2031197,11.2864992 L15.2016174,2.56254256 C15.4602704,1.81231509 16.5407725,1.81231509 16.7983826,2.56356746 Z" id="Star"></path></g></g></g></g></svg>
            <span className="text-green-400 ">{getrating(banner[currentIndex].voteAverage)}</span>
                                </div>
                    
                <span className="w-[2px] h-3 font-bold bg-[rgba(255,255,255,0.2)] mb-[1px]"></span>
                <span className="text-white/90">{getDate(banner[currentIndex].releaseDate)||getDate(banner[currentIndex].firstAirDate)}</span>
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
                <div className="mt-4">
                    <p className="text-white text-sm w-120 line-clamp-2">{banner[currentIndex].overview}</p>
                </div>
               <div className="flex gap-5 mt-5">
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
                    
          <MovieSection movies={trending} title="Phim thịnh hành tuần này"></MovieSection>
             
               
           </section> 
              </div>
                </div>)}
         
        <main className="mt-50 px-16">
             <MovieSection movies={hotMovies} title="Đề xuất hot"></MovieSection>
             <MovieSection movies={topRatedMovies} title="Top phim được yêu thích"></MovieSection>
             <MovieSection movies={adventure} title="Phim hành động phiêu lưu"></MovieSection>
             <MovieSection movies={romaneMovie} title="Phim tình yêu lãng mạn"></MovieSection>
             <MovieSection movies={animeMovies} title="Hoạt hình chọn lọc"></MovieSection>
             <MovieSection movies={tvmedia} title="Phim truyền hình đặc sắc"></MovieSection>
             <MovieSection movies={koreanTv} title="Phim truyền hình Hàn Quốc"></MovieSection>
             <MovieSection movies={chineseTv} title="Phim truyền hình Trung Quốc "></MovieSection>
             <MovieSection movies={moviemedia} title="Phim điện ảnh nổi bật"></MovieSection>
             <MovieSection movies={koreanMovies} title="Phim điện ảnh Hàn Quốc"></MovieSection>


        </main>
        <footer className="bg-[rgb(10,12,15)] mt-10 w-full py-8 border-t flex flex-col items-center border-t-[rgb(45,47,52)]">
          <div className="flex flex-col items-center mb-10 gap-2">
            <h5 className="text-white/90 font-bold text-lg">Trải nghiệm tốt nhất chỉ có trên CINE APP</h5>
            <h6 className="text-white/70 text-xs align-center"><span className="text-green-500">CINE</span> Tìm kiếm trong cửa hàng ứng dụng di động</h6>
          </div>
          <div className="flex items-start gap-25 justify-between border-t border-t-[rgb(45,47,52)] py-5">
           <div className="flex gap-8 flex-1">
            <ul className="text-white text-sm w-36 flex flex-col gap-2">
            <h5 className="text-white/80">Giới thiệu về chúng tôi</h5>
            <li className="text-sm text-[rgb(153,153,153)] ">Thông tin công ty</li>
            <li className="text-sm text-[rgb(153,153,153)] ">TOP 10</li>
            <li className="text-sm text-[rgb(153,153,153)]">Giới thiệu dịch vụ sản phẩm</li>
            <li className="text-sm text-[rgb(153,153,153)]">Cách xem</li>
            <li className="text-sm text-[rgb(153,153,153)]">Quan hệ nhà đầu tư</li>
            </ul>
             <ul className="text-white flex flex-col gap-2 text-sm w-36">
            <h5 className="text-white/80">Hợp tác</h5>
            <li className="text-sm text-[rgb(153,153,153)]">Đăng quảng cáo</li>
            <li className="text-sm text-[rgb(153,153,153)]">Quan hệ kinh doanh</li>
            <li className="text-sm text-[rgb(153,153,153)]">Hợp tác cài đặt trước</li>
            <li className="text-sm text-[rgb(153,153,153)]">Nadou Pro</li>
            <li className="text-sm text-[rgb(153,153,153)]">Đăng ký làm đại lý VIP</li>
        </ul>
            <ul className="text-white text-sm w-40 flex flex-col gap-2 ">
            <h5 className="text-white/80">Hỗ trợ và giúp đỡ</h5>
            <li className="text-sm text-[rgb(153,153,153)]">Hỗ trợ và phản hồi</li>
            <li className="text-sm text-[rgb(153,153,153)]">Trung tâm phản hồi bảo mật</li>
        </ul>
           <ul className="text-white text-sm w-42 flex flex-col gap-2">
            <h5 className="text-white/80">Điều khoản dịch vụ</h5>
            <li className="text-sm text-[rgb(153,153,153)]">Điều khoản quyền riêng tư</li>
            <li className="text-sm text-[rgb(153,153,153)]">Điều khoản sử dụng</li>
            <li className="text-sm text-[rgb(153,153,153)]">Thiết lập Cookies</li>
        </ul>
          </div>
          <div className="flex relative cursor-pointer items-center shrink-0 group gap-2 px-2 py-[7px] w-fit rounded-sm border border-white ">
            <img className="w-4 h-4" alt="lang" src="//www.iqiyipic.com/common/fix/global/lang.png" rseat="lang"></img>
            <span className="text-white/90 text-xs ">Tiếng Việt</span>
            <img alt="language_down" className="w-4 h-4" src="//www.iqiyipic.com/common/fix/global/down_arrow.png" rseat="lang"></img>
          <div className="absolute cursor-pointer left-0 opacity-0 scale-y-0 group-hover:opacity-100 group-hover:scale-y-100 origin-bottom transition-all duration-300 ease-out -top-24 px-7 py-5 rounded-sm bg-[rgb(35,37,43)] text-sm">
                <span className="text-green-400 block w-16">Tiếng Việt</span>
                <span className="block text-white/70 mt-2 hover:text-green-400 ">English</span>
          </div>
          </div>
          </div>
          
         
        </footer>
        </>
       
                          
       
    )
}