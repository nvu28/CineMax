# Xử lý lỗi frontend: `Module not found: Can't resolve ''` trong `globals.css`

## Tình huống

- Lỗi: `./src/app/globals.css:1044:23` -> `Error: Module not found: Can't resolve ''`, tại `background-image: url();`.
- Nguyên nhân: Tailwind v4/Turbopack đang compile class `bg-[url()]` (URL rỗng) xuất hiện ở phiên bản trước của `src/app/Component/Header/Header.tsx`. Class này bị ra thành rule `.bg-\[url\(\)\] { background-image: url(""); }`.
- Bằng chứng build hiện tại: `.next/dev/static/chunks/src_app_globals_css_1igg3k2-ikub5._.single.css` (mtime 12:07) vẫn có rule rỗng tại các dòng ~1502-1504, nằm sát rule URL thật của icon xóa lịch sử.
- Source hiện tại đã được sửa: `src/app/Component/Header/Header.tsx:151` dùng `bg-[url(https://www.iq.com/static/history_delete.png)]` (mtime 12:12, sau build CSS 12:07). Không có file source nào khác chứa `bg-[url()]` hoặc `url("")`.
- Kết luận: lỗi đang đến từ build/dev cache cũ, chưa phải source hiện tại. Cần restart/clear cache để Tailwind compile lại.

## Thay đổi cần làm (implementation agent)

1. Không revert `Header.tsx:151`; giữ URL đầy đủ. Nếu verify lại source, đảm bảo không còn `bg-[url()]`/`url("")` trong `src/**` (tức là không có URL rỗng nào được generate).
2. Stop dev server (`Ctrl+C`), xóa/rename `.next/dev` (hoặc `.next` nếu cần), start lại `npm run dev`.
3. Hard reload browser (`Ctrl+Shift+R`) và đóng overlay lỗi cũ.
4. Nếu lỗi vẫn còn: grep trong `.next/dev/static/chunks/*.css` cho `.bg-\[url\(\)\)` và `url("")`. Nếu vẫn có rule rỗng, xóa `.next` và build lại. Nếu vẫn có trong source, tìm class động/template literal sinh ra `bg-[url()]` hoặc URL rỗng; thay bằng URL đầy đủ, hoặc chuyển sang `style={{ backgroundImage: "url(...)" }}` / class CSS tĩnh.
5. Chỉ sửa source nếu bước 4 xác nhận còn class rỗng trong source; không sửa khi source đã đúng và chỉ là cache cũ.

## Validation

- `npm run dev` khởi động không log `Module not found: Can't resolve ''`.
- Console browser không có lỗi đó; nút xóa lịch sử tìm kiếm hiển thị icon.
- Tìm `.bg-\[url\(\)\)` / `url("")` trong `.next/dev/static/chunks/*.css` trả về rỗng.
- `git diff` chỉ gồm thay đổi có chủ đích (`Header.tsx`, `SearchFilm.tsx`); không commit.

## Ngoài phạm vi

- Backend, logic loading của `SearchFilm`, các lỗi khác.
- Không commit.

## Open questions

- Không có. Source đã có fix; việc còn lại là restart/clear cache và verify. Nếu sau khi build sạch vẫn còn rule rỗng, cần xem lại class động trong source trước khi thêm class CSS tĩnh.
