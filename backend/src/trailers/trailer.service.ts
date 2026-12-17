import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prima.service";
import { TmdbService } from "../tmdb/tmdb.service";

@Injectable()
export class TrailersService{
    constructor(private readonly prisma:PrismaService,private readonly tmdb:TmdbService){
    }
     async syncTrailer(mediaId:number){
                const media = await this.prisma.media.findUnique({
                    where:{
                        id:mediaId
                    },
                    select:{
                        id:true,
                        tmdbId:true,
                        mediaType:true
                    },

                });
                if(!media){
                    throw new NotFoundException("Media not found")
                }
                const type = media.mediaType === "MOVIE"?"movie":"tv"
                try{
                    const response= await this.tmdb.getVideos(type,media.tmdbId);
                    const validVideos=response.results.filter((video)=>
                    video.site==="YouTube"&& ['Trailer','Teaser'].includes(video.type) &&
                    !!video.key
                );
                const primaryVideo = validVideos.find(
                    video=>video.type==="Trailer"&&video.official
                ) ?? validVideos.find(
                    video=>video.type==="Trailer"
                ) ?? validVideos.find(
                    video=>video.type==="Teaser" && video.official
                ) ?? validVideos[0]
                const trailerData=validVideos.map((video)=>(
                    {
                        tmdbVideoId:video.id,
                        mediaId:media.id,
                        site:video.site,
                        key:video.key,
                        type:video.type==="Trailer"?"TRAILER"as const :"TEASER" as const,
                        isOfficial :video.official,
                        isPrimary:video.id ===primaryVideo?.id,
                        publishedAt:video.published_at?new Date(video.published_at):null,
                        language:video.iso_639_1,
                        countryCode:video.iso_3166_1,
                    }
                ));
                await this.prisma.$transaction(async(tx)=>{
                    await tx.trailer.deleteMany({
                        where:{mediaId:media.id}
                    });
                    if(trailerData.length>0){
                        await tx.trailer.createMany({
                            data:trailerData
                        })
                    }
                    await tx.media.update({
                        where:{
                            id:media.id
                        },
                        data:{
                            trailerStatus:trailerData.length>0?"AVAILABLE":"NOT_FOUND"
                        },
                    });
                });
                return {
                    mediaId:media.id,
                    total:trailerData.length,
                    status:trailerData.length>0?"AVAILABLE":"NOT_FOUND"
                }
                }catch (e){
                    await this.prisma.media.update({
                        where:{id:media.id},
                        data:{
                            trailerStatus:"CHECK_ERROR"
                        }
                    })
                    throw e;
                }

            }
}