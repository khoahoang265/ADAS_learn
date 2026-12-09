# ADAS Master Hub — Giáo trình Tương tác ADAS

Giáo trình học **Advanced Driver Assistance Systems (ADAS)** thiết kế tối ưu cho cả **điện thoại** và **máy tính**: dễ nhớ với *Mẹo ghi nhớ*, sơ đồ *Input → Process → Output*, 4 mô phỏng trực quan SVG, *Flashcards lặp lại ngắt quãng (SRS)*, *Quiz theo phần / Đề thi 25 câu* và *Từ điển Anh–Việt*.

---

## 1. Mở học ngay (Offline trên máy tính)
Chỉ cần nháy đúp mở file `index.html` bằng Chrome, Edge, Safari hoặc Firefox. Không cần cài Node.js, không cần server, không lỗi CORS.

---

## 2. Đưa lên GitHub Pages miễn phí (Học trên iPhone / Android / PC mọi lúc)
1. Tạo một repository mới trên [GitHub](https://github.com/new) (ví dụ: `adas-master-hub`).
2. Mở terminal tại thư mục `adas-study-hub/` này và chạy:
   ```bash
   git add .
   git commit -m "Initial ADAS Master Hub PWA"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/adas-master-hub.git
   git push -u origin main
   ```
3. Vào **Settings → Pages** trên GitHub:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → bấm **Save**.
4. Sau ~1 phút, mở link `https://<USERNAME>.github.io/adas-master-hub/` trên điện thoại.

---

## 3. Cài như ứng dụng (PWA) trên điện thoại
- **iPhone / iPad (Safari)**: Mở link GitHub Pages → bấm nút **Chia sẻ (Share)** → chọn **Thêm vào Màn hình chính (Add to Home Screen)**.
- **Android (Chrome)**: Mở link → bấm menu `⋮` → **Cài đặt ứng dụng (Install app)**.
- Sau lần mở đầu tiên, Service Worker tự lưu toàn bộ giáo trình vào bộ nhớ đệm — **học offline không cần mạng**.

## 4. Đồng bộ tiến độ giữa Điện thoại và Máy tính
Vào tab **Tiến độ & Từ điển** → phần **Sao lưu / Đồng bộ JSON** để xuất file hoặc copy mã tiến độ từ thiết bị này sang thiết bị khác.
