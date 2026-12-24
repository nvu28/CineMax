import { useRouter } from "next/navigation"

export default function GridData({media,Type}:{media:Media[],Type:string}){
    const route=useRouter()
    return (
         media.length>0?(<section className="grid grid-cols-6 gap-[14px] mt-8">
                    {media.map((m)=>(
                          <div key={m.id} className=" text-white/70 w-full hover:scale-105  duration-300 ease-out hover:text-[#478A1B] cursor-pointer">
                           
                           <div onClick={()=>route.push(`/detail?id=${m.id}`)} className="relative w-full group">
                                <img className="rounded-sm h-75 w-full" src={`https://image.tmdb.org/t/p/w500/${m.posterPath}`} alt="" />
                                  <span className="absolute bottom-2 left-3 text-xs text-white">{Type==="TV"?(`${m.numberOfEpisodes} tập`):""}</span>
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
                            <h3 className="mt-2">{m.title}</h3>
                           
                  
                  
                       </div>
                    ))}
                       
                  </section>):(<div className="flex justify-center items-center text-2xl gap-5 text-white/70 flex flex-col my-20">
                    <img src="//www.iqiyipic.com/common/fix/empty_history.png" alt="Không có nội dung liên quan"></img>
                   <p>Không có nội dung liên quan </p>
                  </div>)
    )
}