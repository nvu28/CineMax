export default function MovieSection({title,movies}){
        console.log("MOVIES IN SECTION:", movies);
        const imgdata=movies.slice(0,6);
    return (
        movies.length>0 && <section className="w-full box-border">
            <h2 className="text-white text-2xl font-bold mt-10">{title}</h2>
            <div className="flex w-full box-border gap-4">
 {imgdata?.map((movie)=>(
                <div key={movie.id} className="mt-5 relative flex flex-col gap-2 overflow-hidden">
                    <img alt={`Xem ${movie.title}`} className="h-78 w-screen rounded-sm" src={movie.poster} >
                    </img>
                <h3 className="text-white/70 text-sm">{movie.title}</h3>
                <span className="absolute left-2 bottom-9 text-white/90 text-xs">Trọn bộ {movie.episodes} tập</span>
                </div>
            ))}
            </div>
           </section>
   
    )
}