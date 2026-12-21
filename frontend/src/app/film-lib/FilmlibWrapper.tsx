import { connection } from "next/server"
import Fimllib from "./Filmlib"
export default async function FilmlibWrapper({searchParams}:{searchParams:Promise<{
   type?:string,
   country?:string,
   genre?:string
}>
}){
           await connection()

           const params = await searchParams;
           return (
             <Fimllib  initialType={params.type || "TV"}
            initialCountry={params.country || ""} initialGenre={params.genre||""}></Fimllib>
           )

}