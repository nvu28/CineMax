import { Suspense } from "react";
import Detail from "./Detail";
async function DetailContent({ searchParams }: { searchParams: Promise<{ id?: string }>}) {
    const params = await searchParams;

    if (!params.id) {
        return <div>Không tìm thấy ID phim</div>;
    }

    return <Detail id={params.id} />;
}
export default async function Page({searchParams}:{searchParams:Promise<{id:string}>}){
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#111319]" />}>

            <DetailContent searchParams={searchParams}/>
        </Suspense>    
    )
}