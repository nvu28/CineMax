import MovieCardSkeleton from "@/app/Component/MovieSketon/MovieCardSketon";

export default function MovieListSkeleton({ count = 6 }) {
    return (
        <div className="space-y-4">
           
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {Array.from({ length: count }).map((_, index) => (
                    <MovieCardSkeleton key={index} />
                ))}
            </div>
        </div>
    );
}