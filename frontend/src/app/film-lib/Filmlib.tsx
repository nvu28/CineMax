'use client'
import axios from "axios";
import { useEffect, useState } from "react";
import { KhuvucBo, KhuvucLe, Personal, PhuDe, SapXep, Subscription, Thapnien } from "../film-lib";
import Footer from "../Component/Footer/Footer";
import Header from "../Component/Header/Header";
import { useRouter } from "next/navigation";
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
    const route=useRouter()
    useEffect(() => {
    setLoaiHinhBo(initialGenre);
    setType(initialType);
    setKhuvucBo(initialCountry)
}, [initialGenre,initialCountry,initialGenre]);    
    useEffect(()=>{
        const fetch=async ()=>{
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
            const searchData= await axios.get(
                "http://localhost:3001/media/allmedia",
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
            }
          
        fetch()
      
    },[Type,khuvucLe,khuvucBo,loaihinhLe,loaihinhBo,sapxep,thapnien,sub,per,phude])
    return (
        <>
      
            
         <Header media={searchdata.slice(20,29)}></Header>      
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
               {media.length>0?(<section className="grid grid-cols-6 gap-[14px] mt-8">
                    {media.map((m)=>(
                          <div key={m.id} className=" text-white/70 w-full hover:scale-105  duration-300 ease-out hover:text-[#478A1B] cursor-pointer">
                           
                           <div onClick={()=>route.push(`/detail?id=${m.id}`)} className="relative w-full group">
                                <img className="rounded-sm h-75 w-full" src={`https://image.tmdb.org/t/p/w500/${m.posterPath}`} alt="" />
                                  <span className="absolute bottom-2 left-3 text-xs text-white">{Type==="TV"?(`${m.numberOfEpisodes} tập`):""}</span>
                           <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible">
                               <div className="absolute right-[50%] translate-x-[50%] top-[50%] -translate-y-[50%] flex gap-3 items-center ">
                    <svg className="cursor-pointer select-none fill-[#1CC749] hover:fill-[#15d548]" viewBox="0 0 60 60" width="30" height="30">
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
                    width="30"
                    height="30"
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
                            <h3 className="mt-2">{m.title}</h3>
                           
                  
                  
                       </div>
                    ))}
                       
                  </section>):(<div className="flex justify-center items-center text-2xl gap-5 text-white/70 flex flex-col my-20">
                    <img src="//www.iqiyipic.com/common/fix/empty_history.png" alt="Không có nội dung liên quan"></img>
                   <p>Không có nội dung liên quan </p>
                  </div>)}   
            </main>
         <Footer></Footer>
              
        </>
    )
}