export default function Footer(){
    return (
         <footer className="bg-[rgb(10,12,15)] mt-10 w-full py-8 border-t flex flex-col items-center border-t-[rgb(45,47,52)]">
          <div className="flex flex-col items-center mb-10 gap-2">
            <h5 className="text-white/90 font-bold text-lg">Trải nghiệm tốt nhất chỉ có trên CINE APP</h5>
            <h6 className="text-white/70 text-xs align-center"><span className="text-green-500">CINE</span> Tìm kiếm trong cửa hàng ứng dụng di động</h6>
          </div>
          <div className="flex items-start gap-25 justify-between border-t border-t-[rgb(45,47,52)] py-5">
           <div className="flex gap-8 flex-1">
            <ul className="text-white text-sm w-36 flex flex-col gap-2">
            <h5 className="text-white/80">Giới thiệu về chúng tôi</h5>
            <li className="text-sm text-[rgb(153,153,153)] ">Thông tin công ty</li>
            <li className="text-sm text-[rgb(153,153,153)] ">TOP 10</li>
            <li className="text-sm text-[rgb(153,153,153)]">Giới thiệu dịch vụ sản phẩm</li>
            <li className="text-sm text-[rgb(153,153,153)]">Cách xem</li>
            <li className="text-sm text-[rgb(153,153,153)]">Quan hệ nhà đầu tư</li>
            </ul>
             <ul className="text-white flex flex-col gap-2 text-sm w-36">
            <h5 className="text-white/80">Hợp tác</h5>
            <li className="text-sm text-[rgb(153,153,153)]">Đăng quảng cáo</li>
            <li className="text-sm text-[rgb(153,153,153)]">Quan hệ kinh doanh</li>
            <li className="text-sm text-[rgb(153,153,153)]">Hợp tác cài đặt trước</li>
            <li className="text-sm text-[rgb(153,153,153)]">Nadou Pro</li>
            <li className="text-sm text-[rgb(153,153,153)]">Đăng ký làm đại lý VIP</li>
        </ul>
            <ul className="text-white text-sm w-40 flex flex-col gap-2 ">
            <h5 className="text-white/80">Hỗ trợ và giúp đỡ</h5>
            <li className="text-sm text-[rgb(153,153,153)]">Hỗ trợ và phản hồi</li>
            <li className="text-sm text-[rgb(153,153,153)]">Trung tâm phản hồi bảo mật</li>
        </ul>
           <ul className="text-white text-sm w-42 flex flex-col gap-2">
            <h5 className="text-white/80">Điều khoản dịch vụ</h5>
            <li className="text-sm text-[rgb(153,153,153)]">Điều khoản quyền riêng tư</li>
            <li className="text-sm text-[rgb(153,153,153)]">Điều khoản sử dụng</li>
            <li className="text-sm text-[rgb(153,153,153)]">Thiết lập Cookies</li>
        </ul>
          </div>
          <div className="flex relative cursor-pointer items-center shrink-0 group gap-2 px-2 py-[7px] w-fit rounded-sm border border-white ">
            <img className="w-4 h-4" alt="lang" src="//www.iqiyipic.com/common/fix/global/lang.png" rseat="lang"></img>
            <span className="text-white/90 text-xs ">Tiếng Việt</span>
            <img alt="language_down" className="w-4 h-4" src="//www.iqiyipic.com/common/fix/global/down_arrow.png" rseat="lang"></img>
          <div className="absolute cursor-pointer left-0 opacity-0 scale-y-0 group-hover:opacity-100 group-hover:scale-y-100 origin-bottom transition-all duration-300 ease-out -top-24 px-7 py-5 rounded-sm bg-[rgb(35,37,43)] text-sm">
                <span className="text-green-400 block w-16">Tiếng Việt</span>
                <span className="block text-white/70 mt-2 hover:text-green-400 ">English</span>
          </div>
          </div>
          </div>
          
         
        </footer>
    )
}