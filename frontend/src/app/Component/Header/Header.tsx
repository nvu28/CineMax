"use client"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react";


export default function Header({media}:{media:Media[]}){
    const [isScrolled, setIsScrolled] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
     useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
    const router = useRouter()
    return (
        <>
             <header className={`max-w-[1880px] z-[100] transition-colors duration-700 ease-in-out ${!isScrolled?"bg-gradient-to-b from-black/80 via-black/50 to-transparent":"bg-black"} justify-between box-border flex items-center py-2 px-15 top-0 left-0 fixed w-full `}>
            
    <section className="flex gap-5 items-center"> 
        <svg onClick={()=>router.push("/")} className="cursor-pointer"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 82 26"
      width="120"
      height="30"
      fill="none"
    >
      <path
        d="M40.730699,25.553536 C40.730699,25.6709712 40.8335468,25.7660629 40.9604205,25.7660629 L46.4314792,25.7660629 C46.5583529,25.7660629 46.6612007,25.6709712 46.6612007,25.553536 L46.6612007,0.922970695 C46.6612007,0.805535552 46.5583529,0.710337902 46.4314792,0.710337902 L40.9604205,0.710337902 C40.8335468,0.710337902 40.730699,0.805535552 40.730699,0.922970695 L40.730699,25.553536 Z M0.508790868,25.553536 C0.508790868,25.6709712 0.611638638,25.7660629 0.738512321,25.7660629 L6.20957109,25.7660629 C6.33644478,25.7660629 6.43929255,25.6709712 6.43929255,25.553536 L6.43929255,10.0477555 C6.43929255,9.93032033 6.33644478,9.83522857 6.20957109,9.83522857 L0.738512321,9.83522857 C0.611638638,9.83522857 0.508790868,9.93032033 0.508790868,10.0477555 L0.508790868,25.553536 Z M24.3947744,20.3676149 C20.4314471,21.0880038 16.6121699,18.3688878 15.8809602,14.3064155 C15.1497505,10.2438372 17.7792181,6.35269945 21.7425454,5.63231056 C25.7058728,4.91202756 29.52515,7.63103764 30.2563597,11.6936159 C30.9875694,15.7560882 28.3581018,19.647226 24.3947744,20.3676149 Z M37.1201838,21.5332831 L34.4135803,19.3501966 C34.3577306,19.3051922 34.3213756,19.2433508 34.3074659,19.176956 C34.2934508,19.1104553 34.3017755,19.0394012 34.3353908,18.9758655 C35.6298395,16.5317532 36.1463967,13.6516801 35.6185642,10.7189783 C34.3684791,3.7734679 27.7362732,-0.835729119 20.8051133,0.424077827 C13.8739534,1.68377888 9.26867052,8.33554261 10.5187557,15.281053 C11.7688408,22.2264576 18.4010467,26.8356546 25.3322066,25.5759535 C27.259127,25.2256601 29.0057477,24.458043 30.4972511,23.3837603 C30.6074752,23.3044465 30.7560565,23.3068821 30.8617495,23.3921258 L33.7649861,25.7338397 C33.863408,25.8132594 34.0091441,25.7951517 34.0903897,25.6933887 L37.15127,21.8613391 C37.2325155,21.7595761 37.2186057,21.6127027 37.1201838,21.5332831 Z M81.7702785,0.710390848 L76.2992198,0.710390848 C76.1723461,0.710390848 76.0694983,0.805588498 76.0694983,0.922917749 L76.0694983,25.553589 C76.0694983,25.6709182 76.1723461,25.7661159 76.2992198,25.7661159 L81.7702785,25.7661159 C81.8971522,25.7661159 82,25.6709182 82,25.553589 L82,0.922917749 C82,0.805588498 81.8971522,0.710390848 81.7702785,0.710390848 Z M3.47406278,0.219238745 C1.55536177,0.219238745 0,1.78221685 0,3.71031342 C0,5.63840998 1.55536177,7.20138809 3.47406278,7.20138809 C5.3927638,7.20138809 6.94812556,5.63840998 6.94812556,3.71031342 C6.94812556,1.78221685 5.3927638,0.219238745 3.47406278,0.219238745 Z M73.1731639,0.710390848 L67.3432971,0.710390848 C67.242873,0.710390848 67.1504575,0.761642976 67.1032487,0.843815808 L61.6862482,10.5227377 C61.6862482,10.5227377 61.656639,10.5774628 61.6129513,10.5921373 L61.5934113,10.5956979 C61.5528675,10.594586 61.5209779,10.5541019 61.507567,10.5339293 L61.5006797,10.5227377 L61.5006797,10.5227377 L56.0836792,0.843815808 C56.0364704,0.761642976 55.9440549,0.710390848 55.8435255,0.710390848 L50.013764,0.710390848 C49.8578063,0.710390848 49.6786657,0.871877407 49.8068039,1.11288948 L58.4715178,15.7632678 C58.5544494,15.9047406 58.5981807,16.0659095 58.5981807,16.2301492 L58.5981807,25.51102 C58.5981807,25.6518575 58.7117769,25.7661159 58.8520335,25.7661159 L64.3348945,25.7661159 C64.4750456,25.7661159 64.5887472,25.6518575 64.5887472,25.51102 L64.5887472,16.2301492 C64.5887472,16.0659095 64.6324786,15.9047406 64.7154101,15.7632678 L73.380124,1.11288948 C73.5081568,0.871877407 73.3290162,0.710390848 73.1731639,0.710390848 Z"
        fill="#00DC5A"
      />
    </svg>
 <span className="font-bold text-md text-white hover:text-green-400">Đề xuất</span>
    <span className=" text-md text-[rgba(255,255,255,0.5)] hover:text-green-400">Tất cả BXH (bảng xếp hạng)</span>
    <div className="group">
        <span className="text-md text-[rgba(255,255,255,0.5)] group-hover:text-green-500">Khác <i></i></span>
    <span className="inline-block w-0 h-0 border-t-[4px] border-x-transparent group-hover:rotate-180 group-hover:border-t-green-400 border-x-[4px] text-[0px] border-t-[rgba(255,255,255,0.5)] align-middle"></span>
    </div>
    
    </section>
    <section className="flex gap-3 mr-15 items-center">
        <div className="relative w-[50%] px-3 py-[4px] bg-[rgba(255,255,255,0.2)] rounded-sm outline-none flex justify-between items-center">
            <input onBlur={()=>setShowSearch(false)} onFocus={()=>setShowSearch(true)} className="text-[rgba(255,255,255,0.2)]  placeholder:text-[rgba(255,255,255,0.2)] placeholder:text-sm w-[75%] h-[27px] outline-none caret-white"type="text" placeholder={media[0]?.title}/>
            <span className="w-[1px] h-4 text-bold absolute right-11 bg-[rgba(255,255,255,0.2)]"></span>
        <svg className="cursor-pointer fill-white hover:fill-green-400" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg"><title>icon/search</title><g id="控件" stroke="none" strokeWidth="1" fillRule="evenodd"><g id="icon/search" fillRule="nonzero"><path d="M11.5,4 C15.6421356,4 19,7.35786438 19,11.5 C19,13.2425442 18.4057323,14.8462897 17.408807,16.1196265 L20.1793786,18.890165 C20.3746408,19.0854272 20.3746408,19.4020097 20.1793786,19.5972718 L19.4722718,20.3043786 C19.2770097,20.4996408 18.9604272,20.4996408 18.765165,20.3043786 L15.9775948,17.5173134 C14.7279648,18.4487017 13.1783637,19 11.5,19 C7.35786438,19 4,15.6421356 4,11.5 C4,7.35786438 7.35786438,4 11.5,4 Z M11.5,6 C8.46243388,6 6,8.46243388 6,11.5 C6,14.5375661 8.46243388,17 11.5,17 C14.5375661,17 17,14.5375661 17,11.5 C17,8.46243388 14.5375661,6 11.5,6 Z" id="形状结合"></path></g></g></svg>
     {showSearch&&   <div  className="absolute top-12 left-0 flex flex-col gap-2 bg-[rgb(26,28,34)] w-full box-border text-white border border-[rgba(255,255,255,0.12)] rounded-sm ">
           <span className="text-xs text-[rgba(255,255,255,0.7)] mt-2 px-3 py-2 float-start">Tìm kiếm hot</span>
           {media?.map((ban,index)=>( <h3 key={index} className="group cursor-pointer flex gap-1 items-center leading-4 text-sm block hover:bg-[#2D2F33] hover:text-green-400 text-[rgba(255,255,255,0.7)] py-3 pb-4 px-3 ">
            <i className={`${index+1<4?"text-green-400":"text-white group-hover:text-green-400"} shrink-0 font-bold not-italic mr-[3px]`}>
            {index + 1}
        </i> <span className="min-w-0">{ban.title}</span></h3>))}
        </div>}
        </div>
        <div className="flex flex-col items-center group min-w-max w-fit px-2 ml-1">
            <svg width="32px" height="32px" className="group-hover:fill-green-400 fill-white" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg"><title>icon/history</title><g id="控件" stroke="none" strokeWidth="1"  fillRule="evenodd"><g id="icon/playlist/normal" ><path d="M16,6 C21.5228475,6 26,10.4771525 26,16 C26,21.5228475 21.5228475,26 16,26 C10.4771525,26 6,21.5228475 6,16 C6,10.4771525 10.4771525,6 16,6 Z M16,8 C11.581722,8 8,11.581722 8,16 C8,20.418278 11.581722,24 16,24 C20.418278,24 24,20.418278 24,16 C24,11.581722 20.418278,8 16,8 Z" id="形状结合" fillRule="nonzero"></path><path d="M15.5,11 L16.5,11 C16.7761424,11 17,11.2238576 17,11.5 L17,13.7 L17,13.7 L17,15.9 C17,16.1761424 16.7761424,16.4 16.5,16.4 L15.5,16.4 C15.2238576,16.4 15,16.1761424 15,15.9 L15,13.7 L15,13.7 L15,11.5 C15,11.2238576 15.2238576,11 15.5,11 Z" id="矩形"></path><path d="M17.0414317,14.2544733 L18.0414317,14.2544733 C18.317574,14.2544733 18.5414317,14.478331 18.5414317,14.7544733 L18.5414317,16.7544733 L18.5414317,16.7544733 L18.5414317,18.7544733 C18.5414317,19.0306157 18.317574,19.2544733 18.0414317,19.2544733 L17.0414317,19.2544733 C16.7652893,19.2544733 16.5414317,19.0306157 16.5414317,18.7544733 L16.5414317,16.7544733 L16.5414317,16.7544733 L16.5414317,14.7544733 C16.5414317,14.478331 16.7652893,14.2544733 17.0414317,14.2544733 Z" id="矩形备份" transform="translate(17.541432, 16.754473) rotate(124.000000) translate(-17.541432, -16.754473) "></path></g></g></svg>
            <span className="whitespace-nowrap group-hover:text-green-400 text-xs text-[rgba(255,255,255,0.9)]">Lịch sử xem</span>
            <div className="absolute gap-2 flex flex-col mr-[12px] items-center top-16 hidden group-hover:flex border w-[17%] border-[rgba(255,255,255,0.12)] rounded-sm py-5 before bg-[rgb(26,28,34)]
                    before:content-['']
            before:absolute
            before:-top-3
            before:right-[45%]
            before:w-4
            before-border-[rgba(255,255,255,0.12)]
            before:h-3
            before:bg-[rgb(26,28,34)]
            before:[clip-path:polygon(50%_0,0_100%,100%_100%)]
            before:drop-shadow-[0_-1px_0_rgba(255,255,255,0.5)]">
                <img className="w-20 h-20" src="https://www.iqiyipic.com/lequ/20220216/bd27268275b84813a8020a71b55f9349.png" alt="" />
                <p className="text-[rgba(255,255,255,0.7)] px-5 text-[13px] text-center ">Đăng nhập để quản lý lịch sử xem trên nhiều thiết bị khác nhau.</p>
               <button className="cursor-pointer hover:bg-green-400 text-black px-[13px] py-[7px] text-xs bg-green-500 rounded-sm">Đăng nhập</button>
              </div>
        </div>

     <div className="flex flex-col items-center group min-w-max w-fit px-2">
            <svg width="32px" className="group-hover:fill-green-400 fill-white" height="32px" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg"><title>icon/language</title><g id="控件" stroke="none" strokeWidth="1" fillRule="evenodd"><g id="icon/language/normal"  fillRule="nonzero"><path d="M16,6 C21.5228475,6 26,10.4771525 26,16 C26,21.5228475 21.5228475,26 16,26 C10.4771525,26 6,21.5228475 6,16 C6,10.4771525 10.4771525,6 16,6 Z M18.9680668,17.0011121 L13.0319332,17.0011121 C13.1651001,19.076818 13.7084377,20.9701959 14.5427894,22.369792 C14.7225839,22.6713911 15.0290354,23.0415272 15.4621438,23.4802002 L15.6554904,23.6724255 C15.8483921,23.8607887 16.1558962,23.8623025 16.350643,23.6758476 C16.8600321,23.1881472 17.2288879,22.7527954 17.4572106,22.369792 C18.2915623,20.9701959 18.8348999,19.076818 18.9680668,17.0011121 Z M11.0247076,17.0004018 L8.06201291,17.0009551 C8.40483424,19.747474 10.1399105,22.0615118 12.5386417,23.2144687 C11.7029578,21.6120929 11.1456008,19.4346566 11.0247076,17.0004018 Z M23.9379871,17.0009551 L20.9752924,17.0004018 C20.8543992,19.4346566 20.2970422,21.6120929 19.4619572,23.215239 C21.8600895,22.0615118 23.5951658,19.747474 23.9379871,17.0009551 Z M12.5380428,8.78476098 L12.5118876,8.79845221 C10.1267235,9.95585972 8.4031369,12.2633118 8.06188768,15.0000487 L11.0246578,15.0006003 C11.1454478,12.565941 11.7028432,10.3881271 12.5380428,8.78476098 Z M15.6491922,8.32463677 C15.1398884,8.81272653 14.7710874,9.24825244 14.5427894,9.63121448 C13.7084377,11.0308106 13.1651001,12.9241885 13.0319332,14.9998944 L18.9680668,14.9998944 C18.8348999,12.9241885 18.2915623,11.0308106 17.4572106,9.63121448 C17.2774372,9.32965073 16.9710365,8.95938827 16.5380086,8.5204271 L16.3447137,8.32805278 C16.1517595,8.139465 15.8439894,8.1379534 15.6491922,8.32463677 Z M19.4613583,8.78553132 L19.4839504,8.82723968 C20.3069369,10.4264914 20.8556156,12.5873744 20.9753422,15.0006003 L23.9381123,15.0000487 C23.5955885,12.2530898 21.8603818,9.93862863 19.4613583,8.78553132 Z" id="形状结合"></path></g></g></svg>
     <span className=" group-hover:text-green-400 text-xs text-[rgba(255,255,255,0.9)]">Ngôn ngữ</span>
     <div className="absolute gap-2 flex flex-col mr-3 items-center top-16 hidden group-hover:flex border w-[17%] border-[rgba(255,255,255,0.12)] rounded-sm py-3 before bg-[rgb(26,28,34)]
                    before:content-['']
            before:absolute
            before:-top-3
            before:right-[45%]
            before:w-4
            before-border-[rgba(255,255,255,0.12)]
            before:h-3
            before:bg-[rgb(26,28,34)]
            before:[clip-path:polygon(50%_0,0_100%,100%_100%)]
            before:drop-shadow-[0_-1px_0_rgba(255,255,255,0.5)]">
          <span className="flex items-center justify-center text-green-400 text-sm py-3 px-2 hover:text-green-400 hover:bg-[#2D2F33] w-full">Tiếng Việt</span>
          <span className="flex items-center justify-center text-white text-sm py-3 px-2 hover:text-green-400 hover:bg-[#2D2F33] w-full">English</span>
              </div>
     </div>
     <div className="flex flex-col items-center group min-w-max w-fit px-2">
        <svg width="36px" className="group-hover:fill-green-400 fill-white" height="36px" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg"><title>Member login</title><defs></defs><g id="页面-1" stroke="none" strokeWidth="1"  fillRule="evenodd"><g id="01-顶导航_未登入_播单浮层" transform="translate(-1737.000000, -17.000000)"><g id="Member-login" transform="translate(1737.000000, 17.000000)"><g id="icon/outlined/my-account" transform="translate(6.000000, 6.000000)"><path d="M12.0000459,2 C15.8660392,2 19.0000459,5.13400675 19.0000459,9 C19.0000459,11.4419505 17.7496387,13.5918528 15.8541707,14.8443604 C18.4388236,16.0428052 20.3621539,18.406589 20.9439813,21.2096603 L20.9930496,21.4650491 C21.0369037,21.7131229 20.8713509,21.9497772 20.6232771,21.9936313 C20.597224,21.998237 20.5708195,22.0005672 20.5443623,22.0005654 L19.4567401,22.001734 C19.1658655,22.0020433 18.9088887,21.8241649 18.8029512,21.5608641 L18.7705334,21.4583033 C18.046866,18.3692895 15.3939447,16.0121983 12.0256558,16.0000472 L12.0000459,16 L12.0000459,16 L11.976,16 L11.7270085,16.0051529 C8.56948778,16.1250104 6.16781227,18.3226241 5.39060111,21.215465 L5.3295683,21.4583033 C5.26315733,21.741903 5.03078278,21.9515558 4.74982346,21.9943309 L4.64241557,22.0023676 L3.46109122,22.0007358 C3.20608554,22.0004163 2.99964819,21.7934079 3.00000045,21.5384022 L3.00180992,21.4981976 L3.00711352,21.4583033 C3.52333182,18.5515627 5.49262239,16.0861761 8.1561862,14.8502396 C6.25484435,13.5993954 5.0000459,11.4462346 5.0000459,9 C5.0000459,5.13400675 8.13405266,2 12.0000459,2 Z M12.0000459,4 C9.23862216,4 7.0000459,6.23857625 7.0000459,9 C7.0000459,11.7553959 9.22885975,13.9902244 11.9819699,13.999968 L12.0149881,14 L12.0149881,14 L12.03,13.999 L12.2169355,13.9953805 C14.8777392,13.8818181 17.0000459,11.6887547 17.0000459,9 C17.0000459,6.23857625 14.7614697,4 12.0000459,4 Z" id="MemberLoginIconpath-1"></path></g></g></g></g></svg>
     <span className=" group-hover:text-green-400 text-xs text-[rgba(255,255,255,0.9)]">Của tôi</span>
      <div className="absolute gap-2 flex flex-col mr-[12px] items-center top-16 hidden group-hover:flex border w-[17%] border-[rgba(255,255,255,0.12)] rounded-sm py-5 before bg-[rgb(26,28,34)]
                    before:content-['']
            before:absolute
            before:-top-3
            before:right-[45%]
            before:w-4
            before-border-[rgba(255,255,255,0.12)]
            before:h-3
            before:bg-[rgb(26,28,34)]
            before:[clip-path:polygon(50%_0,0_100%,100%_100%)]
            before:drop-shadow-[0_-1px_0_rgba(255,255,255,0.5)]">
                <p className="text-[rgba(255,255,255,0.7)] px-5 text-[13px] text-center ">Đăng nhập để theo dõi các nội dung mới nhất</p>
               <button className="cursor-pointer hover:bg-green-400 text-black px-[13px] py-[7px] text-xs bg-green-500 rounded-sm">Đăng nhập</button>
              </div>
     </div>
    </section>
        </header>
        {showSearch && (
                <div
                    className="fixed inset-0 z-40 bg-black/50"
                    onClick={() => setShowSearch(false)}
                />
            )}
    
        </>
    )
}