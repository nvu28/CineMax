export default function BannerSkeleton() {
    return (
        <div className="relative h-screen w-full bg-[#1a1c22] animate-pulse">
            <div className="absolute top-[32%] px-16 flex flex-col gap-4">
                <div  className="h-16 w-80 rounded bg-[#30333b]" />
                <div className="mt-10 h-4 w-48 rounded bg-[#30333b]" />
                <div className="h-4 w-64 rounded bg-[#30333b]" />
                <div className="h-4 w-96 rounded bg-[#30333b]" />
                <div className="mt-2 h-12 w-28 rounded bg-[#30333b]" />
            </div>
        </div>
    );
}