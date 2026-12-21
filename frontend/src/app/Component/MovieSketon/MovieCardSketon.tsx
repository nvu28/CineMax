export default function MovieCardSkeleton() {
    return (
        <div className="animate-pulse space-y-2">
            {/* Poster */}
            <div className="aspect-[4/5] bg-[#23252b] rounded-md" />

            

            {/* Năm phát hành */}
            <div className="h-3 w-2/3 bg-[#23252b] rounded" />
        </div>
    );
}