import Fimllib from "@/app/film-lib/Filmlib"
import { Suspense } from "react";
import FilmlibWrapper from "./FilmlibWrapper";


export default async function Page({searchParams}:{searchParams:Promise<{type?:string,country?:string,genre?:string}>}){
    return (
      <Suspense fallback={<div>Loading...</div>}>
                <FilmlibWrapper searchParams={searchParams}></FilmlibWrapper>
      </Suspense>
    )
}