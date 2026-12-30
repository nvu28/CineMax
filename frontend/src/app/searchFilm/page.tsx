import { Suspense } from "react";
import SearchFilm from "./SearchFilm";



async function  SearchData({searchParams}:{searchParams:Promise<{key:string}>}) {
    const params = await searchParams;
    if(!params.key){
          return <div>Không tìm thấy phim với từ khóa ${params.key}</div>
    }
    return <SearchFilm keyword={params.key} />
}
export default async function Page({searchParams}:{searchParams:Promise<{key:string}>}){
    return (
        <>
        <Suspense fallback={<div>Loading...</div>}>
                <SearchData searchParams={searchParams}></SearchData>
        </Suspense>
            
        </>
    )
}