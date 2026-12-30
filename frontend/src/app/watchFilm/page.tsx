import { Suspense } from "react";
import WatchFilm from "./WatchFilm";



 async function WatchFilmData({searchParams}:{searchParams:Promise<{id:number}>}) {
     const params = await searchParams;
    if(!params.id){
        return <div>Không tìm thấy phim với id {params.id}</div>
    }
    return <WatchFilm id={params.id}/>
}

export default async function Page ({searchParams}:{searchParams:Promise<{id:number}>}) {
      return (
        <>
             <Suspense fallback={<div>Loading...</div>}>
              <WatchFilmData searchParams={searchParams} />
             </Suspense>
        </>
      )    
}