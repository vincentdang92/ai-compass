# AI Compass 🧭

**AI Compass** (toolradar.vn) là hệ thống tổng hợp & phân loại các công cụ Trí tuệ nhân tạo (AI Tools) chất lượng cao dành cho cộng đồng công nghệ tại Việt Nam.

Dự án hiện đang trong quá trình phát triển (Phase 1).

## 🚀 Tính năng

- Giao diện **Dark Mode** mặc định với màu sắc rực rỡ, thiết kế tối ưu trải nghiệm (modern & sleek UI).
- Cho phép khám phá, tìm kiếm và lọc các bộ công cụ AI theo 9 danh mục chuyên biệt (Coding, Writing, Design, v.v.).
- Hiển thị đánh giá/badge trending, hot, new.
- Backend tích hợp tự động phân loại, crawler và xếp hạng AI trong các phase tiếp theo.

## 🛠 Tech Stack

- **Frontend:** Next.js 16 (App Router), React, TypeScript.
- **Styling:** Tailwind CSS v4, `shadcn/ui`, `lucide-react`.
- **Fonts:** Syne (Heading) & DM Sans (Body).
- **Backend (Dự kiến):** NestJS, MongoDB (Mongoose), Redis & BullMQ.
- **DevOps:** Docker & Docker Compose (`node:22-alpine`).

## 📁 Kiến trúc hiện tại (Phase 1.1 - Static MVP)

1. **Theme & CSS Variables:** 
   - Cấu hình trực tiếp bên trong `frontend/src/app/globals.css`. Dải màu chính bao gồm `Primary: #6c5ce7`, `Background: #0a0a0f`, và các dải màu Gradient, Success, Warning, Danger phù hợp.
2. **Data Mock (Static):**
   - Khởi tạo thư viện Model Type tại `frontend/src/types/tool.ts`.
   - Danh sách Mockup Data được đặt tĩnh tại `frontend/src/lib/data.ts` cùng với Category Variables tại `frontend/src/constants/categories.ts`.
3. **Core Components:**
   - Đã triển khai xong `Navbar`, `HeroSection`, `FilterBar`, `ToolCard`, và `ToolGrid`.
   - Tích hợp Shadcn UI Components cơ bản: `button`, `badge`, `input`, `card`.

---

## 💻 Hướng dẫn chạy môi trường phát triển cục bộ

Hệ thống được gói gọn trong cấu trúc Docker. Để chạy dự án bạn cần có Docker & Docker Compose cài sẵn:

```bash
# Khởi động toàn bộ cụm Frontend và (chuẩn bị sẵn) Backend, MongoDB, Redis
docker compose up -d --build -V

# Truy cập ứng dụng tại:
# 👉 Frontend: http://localhost:3004
# 👉 Backend: http://localhost:3005
```

Mọi chỉnh sửa trong mã nguồn Frontend sẽ được tự động Reload lại trên trình duyệt ở port `3004`.
