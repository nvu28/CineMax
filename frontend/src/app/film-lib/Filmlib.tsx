'use client'
import axios from "axios";
import { useEffect, useState } from "react";
import { KhuvucBo, KhuvucLe, Personal, PhuDe, SapXep, Subscription, Thapnien } from "../film-lib";
import Footer from "../Component/Footer/Footer";
import Header from "../Component/Header/Header";
import { useRouter } from "next/navigation";
import GridData from "../Component/GridData/GridData";
export default function Fimllib({initialType,initialCountry,initialGenre}:{initialCountry:string,initialGenre:string,initialType:string}){  
    const [media,setMedia]= useState<Media[]>([])
    const [Type,setType]=useState(initialType);
    const [genreTv,setGenreTv]=useState<genre[]>([])
    const [genreMovie,setGenreMovie]=useState<genre[]>([])
    const [khuvucLe,setKhuvucLe]=useState("")
    const [khuvucBo,setKhuvucBo]=useState(initialCountry)
    const [loaihinhBo,setLoaiHinhBo]=useState(initialGenre)
    const [loaihinhLe,setLoaiHinhLe]=useState("")
    const [phude,setPhuDe]=useState('Toàn bộ phụ đề')
    const [sub,setSub]=useState('Toàn bộ các loại trả phí')
    const [thapnien,setThapnien]=useState('')
    const [sapxep,setSapXep]=useState('rating')
    const [per,setPer]=useState('Phương thức sản xuất')
    const [searchdata,setSearchData]=useState<Media[]>([])
    const [loading,setLoading]=useState(true)
    const route=useRouter()
    useEffect(() => {
    setLoaiHinhBo(initialGenre);
    setType(initialType);
    setKhuvucBo(initialCountry)
}, [initialGenre,initialCountry,initialGenre]);    
    useEffect(()=>{
        const fetch=async ()=>{
            try{
                setLoading(true)
               const media = await axios.get(
                "http://localhost:3001/media/allmedia",
                {
                  params:{
                type: Type,
                country: Type === "MOVIE" ? khuvucLe : khuvucBo,
                genre: Type==="MOVIE"?loaihinhLe:loaihinhBo,
                year:thapnien,
                sort:sapxep
                  }
                }
            )
             const searchData = await axios.get(
            "http://localhost:3001/media/country/TV/CN"
         )
            const genremovie = await axios.get(
                "http://localhost:3001/genres/getall/MOVIE"
            )
            const genretv = await axios.get(
                "http://localhost:3001/genres/getall/TV"
            )
            setSearchData(searchData.data)
            setGenreMovie(genremovie.data)
            setGenreTv(genretv.data)
            setMedia(media.data)
            }catch(e){
                console.error(e)
            }finally{
                setLoading(false)
            }
           
            }
          
        fetch()
      
    },[Type,khuvucLe,khuvucBo,loaihinhLe,loaihinhBo,sapxep,thapnien,sub,per,phude])
    return (
        <>
      
            
         <Header media={searchdata.slice(10,20)}></Header>      
            <main className="px-15 mt-20">
                  <section className="flex gap-5 mx-2 text-md ">
                    <div className="relative cursor-pointer select-none" onClick={()=>setType("TV")}><span className={Type=="TV"?"text-white":"text-white/70"}>Phim Bộ</span>{Type=="TV"&&<span className="absolute top-8 h-[2px] w-full left-0  inline-block bg-green-500"></span>}</div>
                    <div className="relative cursor-pointer select-none" onClick={()=>setType("MOVIE")}><span className={Type=="MOVIE"?"text-white":"text-white/70"}>Phim Lẻ</span>{Type=="MOVIE"&&<span className="absolute top-8 h-[2px] w-full left-0  inline-block bg-green-500"></span>}</div>
                  </section>
             {Type==="MOVIE"&&  <section className="border-t mx-2 border-t-white/20 mt-[10px]">
                  <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer">
                         <h3 className="w-32 shrink-0 text-right text-white/50 ">Khu vực</h3>
                         <div className="flex gap-2">
                             {KhuvucLe.map((i)=>(
                            <div key={i.name} onClick={()=>{setKhuvucLe(i.code)}} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={khuvucLe===i.code?"text-green-400":""} >{i.name}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                  <div className="text-white flex mt-5 gap-3 text-white/80 cursor-pointer">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Loại hình</h3>
                         <div className="flex gap-2 flex-wrap items-start">
                             <div onClick={()=>setLoaiHinhLe("")} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
  
                            <span className={loaihinhLe===""?"text-green-400":""} >Toàn bộ các loại hình</span>
                             </div>
                             {genreMovie.map((i)=>(
                            <div onClick={()=>setLoaiHinhLe(i.name)} key={i.id} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
  
                            <span className={loaihinhLe===i.name?"text-green-400":""} >{i.name}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                        <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer select-none">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Phụ đề</h3>
                         <div className="flex gap-2 flex-wrap ">
                             {PhuDe.map((i)=>(
                            <div onClick={()=>setPhuDe(i)} key={i} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={phude===i?"text-green-400":""}>{i}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                  <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer select-none">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Subcription</h3>
                         <div className="flex gap-2 flex-wrap ">
                             {Subscription.map((i)=>(
                            <div onClick={()=>setSub(i)} key={i} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={sub===i?"text-green-400":""}>{i}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                 <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer select-none">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Thập niên</h3>
                         <div className="flex gap-2 flex-wrap ">
                            <div onClick={()=>setThapnien("")} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={thapnien===""?"text-green-400":""}>Tất cả các thập niên</span>
                            </div>
                             {Thapnien.map((i)=>(
                            <div onClick={()=>setThapnien(i)} key={i} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={thapnien===i?"text-green-400":""}>{i}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                  <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer select-none">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Sắp Xếp</h3>
                         <div className="flex gap-2 flex-wrap ">
                             {SapXep.map((i)=>(
                            <div onClick={()=>setSapXep(i.en)}  key={i.en} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={sapxep===i.en?"text-green-400":""}>{i.name}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                   <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer select-none">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Persona Identity</h3>
                         <div className="flex gap-2 flex-wrap ">
                             {Personal.map((i)=>(
                            <div onClick={()=>setPer(i)}  key={i} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={per===i?"text-green-400":""}>{i}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                  
                        
                  </section>}   
             {Type==="TV"&&  <section className="border-t mx-2 border-t-white/20 mt-[10px]">
                  <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer">
                         <h3 className="w-32 shrink-0 text-right text-white/50 ">Khu vực</h3>
                         <div className="flex gap-2">
                             {KhuvucBo.map((i)=>(
                            <div key={i.code} onClick={()=>setKhuvucBo(i.code)} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={khuvucBo===i.code?"text-green-400":""} >{i.name}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                  <div className="text-white flex mt-5 gap-3 text-white/80 cursor-pointer">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Loại hình</h3>
                         <div className="flex gap-2 flex-wrap items-start">
                             <div onClick={()=>setLoaiHinhBo("")} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
  
                            <span className={loaihinhBo===""?"text-green-400":""} >Toàn bộ các loại hình</span>
                             </div>
                             {genreTv.map((i)=>(
                            <div onClick={()=>setLoaiHinhBo(i.name)} key={i.id} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
  
                            <span className={loaihinhBo===i.name?"text-green-400":""} >{i.name}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                        <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer select-none">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Phụ đề</h3>
                         <div className="flex gap-2 flex-wrap ">
                             {PhuDe.map((i)=>(
                            <div onClick={()=>setPhuDe(i)} key={i} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={phude===i?"text-green-400":""}>{i}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                  <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer select-none">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Subcription</h3>
                         <div className="flex gap-2 flex-wrap ">
                             {Subscription.map((i)=>(
                            <div onClick={()=>setSub(i)} key={i} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={sub===i?"text-green-400":""}>{i}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                  <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer select-none">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Thập niên</h3>
                         <div className="flex gap-2 flex-wrap ">
                            <div onClick={()=>setThapnien("")} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={thapnien===""?"text-green-400":""}>Tất cả các thập niên</span>
                            </div>
                             {Thapnien.map((i)=>(
                            <div onClick={()=>setThapnien(i)} key={i} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={thapnien===i?"text-green-400":""}>{i}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                  <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer select-none">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Sắp Xếp</h3>
                         <div className="flex gap-2 flex-wrap ">
                             {SapXep.map((i)=>(
                            <div onClick={()=>setSapXep(i.en)}  key={i.en} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={sapxep===i.en?"text-green-400":""}>{i.name}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                   <div className="text-white flex mt-5 gap-3 items-center text-white/70 cursor-pointer select-none">
                         <h3 className="w-32 shrink-0 text-right text-white/50">Persona Identity</h3>
                         <div className="flex gap-2 flex-wrap ">
                             {Personal.map((i)=>(
                            <div onClick={()=>setPer(i)}  key={i} className="bg-[rgb(35,37,43)] rounded-sm px-3 text-sm py-[7px]">
                            <span className={per===i?"text-green-400":""}>{i}</span>
                         </div>
                         ))}
                         </div>
                  </div>
                  
                        
                  </section>}
               {loading?(<div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-white/20 border-t-green-500 rounded-full animate-spin"></div>
        </div>):(<GridData media={media}></GridData>) }
            </main>
         <Footer></Footer>
              
        </>
    )
}