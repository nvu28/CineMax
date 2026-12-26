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
     const[searchdata,setSearchData]=useState<SearchData[]>([])
     const[recommend,setRecommend]=useState<Media[]>([])

     const route= useRouter()
        const getDate=(date:string|null)=>{
        if(!date) return"Chưa cập nhật";
    return date?.split("-")[0]
     }
        useEffect(()=>{
            setSearchData([])
            const fetch = async()=>{
                const trending = await axios.get(
            "http://localhost:3001/collections/sync/trending-week"
                )
                const chinesetv = await axios.get(
            "http://localhost:3001/media/country/TV/CN"
         )
                
                const searchData= await axios.get(
                    "http://localhost:3001/media/search",{
                        params:{
                            key:keyword
                        }
                    }
                )
                setSearchData(searchData.data)
                setTrending(trending.data)
                setRecommend(chinesetv.data)
            }
            fetch()
        },[keyword])
    return (
        
        <>
         <Header media={recommend} bgColor="bg-[rgb(26,28,34)]"></Header>
         <main className="h-full min-h-screen">
          
          {searchdata.length>0?(<div className="w-full p-7 bg-[rgb(26,28,34)] mt-15 gap-3 flex flex-col items-center justify-center text-white text-xl">
            <p className="block">Dựa theo từ khóa "<strong>{keyword}</strong>" bạn nhập, đã giúp bạn tìm thấy các kết quả tìm kiếm sau đây</p>
            <p className="text-white/50 text-[16px]">Không hài lòng với kết quả tìm kiếm <span className="text-green-500">Bấm vào đây để phản hồi</span></p>
          </div>):(<div className="w-full p-7 bg-[rgb(26,28,34)] mt-15 gap-3 flex flex-col items-center justify-center text-white text-xl">
            <p className="block">Không có video liên quan</p>
            <p className="text-white/50 text-[16px]">Không hài lòng với kết quả tìm kiếm <span className="text-green-500">Bấm vào đây để phản hồi</span></p>
          </div>)}

            {
                searchdata.length>0?( <section className="flex mt-10 items-start px-75 gap-15">
               <div className="flex flex-col ">
                  {searchdata.map((s)=>
              <div key={s.id} className="flex relative w-fit gap-4 pb-8">
                <div className="">
                    <span className="text-white/50 text-sm">{s.mediaType==="TV"?"Phim Bộ":"Phim Lẻ"}</span>
                <img className="rounded-sm w-47 mt-2 h-65" src={`https://image.tmdb.org/t/p/w500/${s.posterPath}`} alt="" />
                </div>
                  <div className="flex flex-col justify-between">
                  <div className="text-white/80 flex-col flex gap-2 w-110 mt-10">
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
                      <span className="">{s.directors.map((director)=>(
                       director.person.name 
                    )
                      ).join(", ")
                    }</span>
                      </div>
                      <div className="text-sm">
                         <span className="text-white/50 font-bold">Diễn viên chính:</span>
                         <span> {s.cast.map((cast)=>(
                        cast.person.name
                      )).join(", ")}</span>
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
             <div className="text-white flex-1">
                <h3 className="text-2xl">Tìm kiếm hot</h3>
                <div className="flex flex-col gap-2 mt-5">
                   {recommend.slice(0,10).map((m,index)=>(
                    <div className="flex gap-5 items-center">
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