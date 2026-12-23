# POKOPOKO กระปุกออมสินหมูอัจฉริยะ — ระบบบันทึกรายรับ-รายจ่าย (Expense Tracker)

เว็บแอปพลิเคชันบันทึกรายรับ-รายจ่ายแบบ Full Stack พัฒนาด้วย Node.js, Express, MongoDB (Mongoose) และหน้าเว็บ HTML, CSS, Bootstrap, JavaScript รองรับการทำงานครบทั้งการเพิ่ม ดู แก้ไข และลบข้อมูล (CRUD)

## โครงสร้างไฟล์ในโปรเจกต์
- `server.js` — เซิร์ฟเวอร์หลัก Node.js / Express และการเชื่อมต่อฐานข้อมูล MongoDB
- `Transaction.js` — โครงสร้างข้อมูล (Mongoose Schema & Model) ของรายการธุรกรรม
- `index.html` — หน้าแรกของระบบ (ภาพรวมและเมนูนำทาง)
- `form.html` — หน้าฟอร์มสำหรับเพิ่มและแก้ไขข้อมูลรายรับ-รายจ่าย
- `transactions.html` — หน้าแสดงรายการข้อมูลทั้งหมด พร้อมจัดการแก้ไขและลบรายการ
- `style.css` — ไฟล์ตกแต่งหน้าตาและธีมของระบบ
- `tab-marquee.js` — สคริปต์จัดการแสดงผลฝั่ง Frontend

## วิธีติดตั้งและรันระบบ

1. **โคลนหรือดาวน์โหลดโปรเจกต์**
   ```bash
   git clone [https://github.com/wasineesaa/POKOPOKO-.git](https://github.com/wasineesaa/POKOPOKO-.git)
   cd POKOPOKO-
## หน้าที่ ทีมเดี่ยว วศินี สอาด
หน้าที่รับผิดชอบ: Full Stack Development, Frontend UI, Backend REST API, Database (MongoDB) & API Testing
## รายการ REST API (http://localhost:3000/api/transactions)
-POST /api/transactions — สร้างรายการรายรับ-รายจ่ายใหม่
-GET /api/transactions — ดึงข้อมูลรายการทั้งหมด
-GET /api/transactions/:id — ดึงข้อมูลรายการตาม _id
-PUT /api/transactions/:id — แก้ไขข้อมูลรายการตาม _id
-DELETE /api/transactions/:id — ลบรายการตาม _id
