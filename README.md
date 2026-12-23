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
