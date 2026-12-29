'use client'
import axios from "axios"
import { useEffect, useState } from "react"
import Header from "../Component/Header/Header"
import Footer from "../Component/Footer/Footer"
import { ChevronRight } from "lucide-react"
import { useRouter } from "next/navigation"
import MovieSection from "../Component/MovieSection/MovieSection"



export default function SearchFilm({keyword}:{keyword:string}){
     const[trending,setTrending]=useState<Media[]>([])
     const [loading,setLoading]=useState(true)
     const[searchresult,setSearchResult]=useState<SearchResult>({
         people:[],
        movies:[]
     }      
     )
     const[recommend,setRecommend]=useState<Media[]>([])

     const route= useRouter()
        const getDate=(date:string|null)=>{
        if(!date) return"Chưa cập nhật";
    return date?.split("-")[0]
     }
     const formatBirthday = (birthday: string | null) => {
    if (!birthday) return "";

    return birthday.slice(0, 10);
    };
    const getDepartment = (department: string | null) => {
    switch (department) {
        case "Acting":
            return "Diễn viên";
        case "Directing":
            return "Đạo diễn";
        case "Writing":
            return "Biên kịch";
        case "Production":
            return "Sản xuất";
        case "Camera":
            return "Quay phim";
        case "Sound":
            return "Âm thanh";
        case "Editing":
            return "Dựng phim";
        case "Art":
            return "Mỹ thuật";
        case "Crew":
            return "Đoàn phim";
        default:
            return "Khác";
    }
    };

const getCountry = (placeOfBirth: string | null) => {
    if (!placeOfBirth) return "";

    return placeOfBirth.split(",").pop()?.trim() ?? "";
};
        useEffect(()=>{
           
            const fetch = async()=>{
                 setSearchResult(
                {
                    movies:[],
                    people:[]
                }
            )
            setLoading(true);
            try{
                const [trending,chineseTv,searchData]=await Promise.all(
                    [
                           axios.get(
                    "http://localhost:3001/collections/sync/trending-week"
                ),
                axios.get(
                    "http://localhost:3001/media/country/TV/CN"
                ),
                axios.get(
                    "http://localhost:3001/media/search",
                    {
                        params: {
                            key: keyword
                        }
                    }
                )
                    ]
                )
            
                setSearchResult(searchData.data)
                setTrending(trending.data)
                setRecommend(chineseTv.data)}
                catch(e){
                   console.log("Lỗi tìm kiếm:",e)
                }finally{
                    setLoading(false)
                }
            }
            fetch()
        },[keyword])
    return (
        
        <>
         <Header media={recommend} keyword={keyword} bgColor="bg-[rgb(26,28,34)]"></Header>
         <main className="h-full min-h-screen">
          
          {loading?(<div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-white/20 border-t-green-500 rounded-full animate-spin"></div>
        </div>):(searchresult.movies.length>0||searchresult.people.length>0)?(<div className="w-full p-7 bg-[rgb(26,28,34)] mt-15 gap-3 flex flex-col items-center justify-center text-white text-xl">
            <p className="block">Dựa theo từ khóa "<strong>{keyword}</strong>" bạn nhập, đã giúp bạn tìm thấy các kết quả tìm kiếm sau đây</p>
            <p className="text-white/50 text-[16px]">Không hài lòng với kết quả tìm kiếm <span className="text-green-500">Bấm vào đây để phản hồi</span></p>
          </div>):(<div className="w-full p-7 bg-[rgb(26,28,34)] mt-15 gap-3 flex flex-col items-center justify-center text-white text-xl">
            <p className="block">Không có kết quả tìm kiếm liên quan</p>
            <p className="text-white/50 text-[16px]">Không hài lòng với kết quả tìm kiếm <span className="text-green-500">Bấm vào đây để phản hồi</span></p>
          </div>)}

            {
              loading?(<div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-white/20 border-t-green-500 rounded-full animate-spin"></div>
        </div>) : searchresult.movies.length>0||searchresult.people.length>0?( 
                     <section className="flex mt-10 px-77 gap-10  items-start">
                      {searchresult.movies.length>0?(
                         <div className="flex flex-col flex-3/4">
                  {searchresult.movies.map((s)=>
              <div key={s.id} className="flex relative w-full gap-4 pb-8">
                <div className="shrink-0 cursor-pointer" >
                    <span className="text-white/50 text-sm">{s.mediaType==="TV"?"Phim Bộ":"Phim Lẻ"}</span>
                <img className="rounded-sm w-47 mt-2 h-65" onClick={()=>route.push(`/detail?id=${s.id}`)} src={`https://image.tmdb.org/t/p/w500/${s.posterPath}`} alt="" />
                </div>
                  <div className="flex flex-col min-w-0 justify-between">
                  <div className="text-white/80 flex-col flex gap-2 mt-10">
                  <div className="group cursor-pointer"onClick={()=>route.push(`/detail?id=${s.id}`)} >
                       <h2 className="text-[22px]" >{s.title.split(" ").map((word,index)=>(
                        <span key={index} className={`group-hover:text-green-500 ${
                    keyword.trim() &&
                    keyword
                        .toLowerCase()
                        .trim()
                        .split(/\s+/)
                        .some(k => word.toLowerCase().includes(k))
                        ? "text-green-500"
                        : "text-white"}
                `}>{word}{" "}</span>
                    ))}</h2>
                  </div>
                        
                    <div className="text-sm">
                        <span className="text-white/50 font-bold">Năm: </span>
                        <span>{getDate(s.firstAirDate||s.releaseDate)}</span>
                    </div>
                      <div className="text-sm">
                        <span className="text-white/50 font-bold">Đạo diễn:
                      </span>
                      <span className="">{s.directors.length>0?s.directors.map((director)=>(
                      director.person.name 
                    )
                      ).join(", "):"Chưa cập nhật"
                    }</span>
                      </div>
                      <div className="text-sm">
                         <span className="text-white/50 font-bold">Diễn viên chính:</span>
                         <span> {s.cast.length>0?s.cast.map((cast)=>(
                        cast.person.name
                      )).join(", "):"Chưa cập nhật"}</span>
                      </div>
                  </div>
                   
                      <div className="bg-[rgb(0,204,54)] cursor-pointer hover:bg-[rgb(68,193,101)] w-fit px-4 rounded-sm text-black font-bold py-[9px]">
                          Xem ngay
                      </div>
                      
                  </div>
         <span onClick={()=>route.push(`/detail?id=${s.id}`)} className="text-[rgb(0,204,54)] absolute bottom-0 right-0 flex items-center text-sm cursor-pointer">Hiển thị thêm  <ChevronRight size={18} /> </span>

              </div>
           )}
             </div>
             
                      ):
              
             searchresult.people.length>0?(<div className="flex flex-col gap-25 flex-3/4">
                {searchresult.people.map((p)=>(
                    <section className="" key={p.id}>
                         <div className="flex text-white items-center gap-5 border-b border-b-white/10 pb-8">
                        <div>
                         <img src={
                            p.profilePath
                                ? `https://image.tmdb.org/t/p/w500${p.profilePath}`
                                : "https://images.openai.com/static-rsc-4/Cgf9_fee8E9KXOGXkScZMcZuhpoy2lQ20rxT2q9muP_NDpncaFYULqWf9cYCZnDQoRB5_c1OPWRkjeNBEzfOw2wLm65inwqEGoD0Rpy3rLe-Q2seqF6oCRU41SDHrFD0FrxdSozc7TOwkBevkKxkv1s_wbeZ-uTybApSYf9_PPL9H3inS_LB2PRhxSF5ijfq?purpose=fullsize"
                        } alt={p.name} className="rounded-full object-cover w-35 h-35" />
                    
                    </div>
                  
                    <div className="flex flex-col gap-10">
                          <h3 className="text-2xl">{p.name}</h3>
                          <div className="text-sm text-white/80 flex gap-2 items-center">
                         <div className="flex gap-2 items-center ">
                              <span>{p.gender===2?"Nam":p.gender===1?"Nữ":"Không xác định"}</span>
                          </div>
                          
                         {p.knownForDepartment&&(
                            <div className="flex gap-2 items-center ">
                                 <span className="w-[2px] h-[12px] bg-white/20 inline-block"></span>
                                  <span>{getDepartment(p.knownForDepartment)}</span>
                           </div>
                         )}  
                         {p.birthday&&(
                            <div className="flex gap-2 items-center ">
                                 <span className="w-[2px] h-[12px] bg-white/20 inline-block"></span>
                                <span>{formatBirthday(p.birthday)}</span>
                            </div>
                         )}
                         {p.placeOfBirth&&(
                            <div className="flex gap-2 items-center ">
                                <span className="w-[2px] h-[12px] bg-white/20 inline-block"></span>
                                <span>{getCountry(p.placeOfBirth)}</span>
                                </div>
                         )}
                        
                          </div>
                    </div>
                    </div>
                    <div className="py-5 text-white  border-b border-b-white/10">
                      <h3 className="text-xl">{p.name}</h3>
                       <div className="grid grid-cols-4 gap-4 mt-3">
                         {p.credits.map((cre)=>(
                            <div key={cre.media.id} className=" text-white/70 w-full hover:scale-105  duration-300 ease-out hover:text-[#478A1B] cursor-pointer">
                           
                           <div onClick={()=>route.push(`/detail?id=${cre.media.id}`)} className="relative w-full group">
                                <img className="rounded-sm h-50 max-w-40 w-full" src={`https://image.tmdb.org/t/p/w500/${cre.media.posterPath}`} alt="" />
                                  <span className="absolute bottom-2 left-3 text-xs text-white">{cre.media.mediaType==="TV"?(`${cre.media.numberOfEpisodes} tập`):""}</span>
                           <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible">
                               <div className="absolute right-[50%] translate-x-[50%] top-[50%] -translate-y-[50%] flex gap-3 items-center ">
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
                            <h3 className="mt-2">{cre.media.title}</h3>
                           
                  
                  
                       </div>
                         ))}
                       </div>
                    </div>
                    </section>
                    
                   
                    
                ))}
                 
             </div>):(<></>)}
             <div className="text-white flex-1/4">
                <h3 className="text-2xl px-3">Tìm kiếm hot</h3>
                <div className="flex flex-col gap-2 mt-5">
                   {recommend.slice(0,10).map((m,index)=>(
                    <div onClick={()=>route.push(`/detail?id=${m.id}`)} key={m.id} className="flex hover:text-green-500 cursor-pointer gap-2 items-center">
                        <span className={`text-2xl shrink-0 w-8 flex justify-center  ${index+1==1?"text-red-500":index+1==2?"text-orange-500":index+1===3?"text-yellow-500":"text-[rgb(107,121,153)]"}`}>{index+1}</span>
                   <span className="line-clamp-1">{m.title}</span>
                    </div>
                   
                ))}
                </div>
               
             </div>
            </section>):(
                <div className="mt-10 px-15">
                     <MovieSection movies={trending} title="Tìm kiếm hot" ></MovieSection>
                     <MovieSection movies={recommend} title="Đề xuất cho bạn" ></MovieSection>
                </div>
            )
            }
          
           
             
           
         </main>
            <Footer></Footer>
        </>
    )
}