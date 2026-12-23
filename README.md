# POKOPOKO

ระบบบันทึกรายรับ-รายจ่ายแบบ Full Stack (Node.js, Express, MongoDB/Mongoose) พร้อมระบบสมัครสมาชิก/เข้าสู่ระบบด้วยอีเมลและรหัสผ่าน แยกข้อมูลตามบัญชีผู้ใช้

## การติดตั้งและรัน
1. `npm install bcryptjs express-session` (หรือ `npm install`)
2. ตั้งค่า `MONGO_URI` และ `SESSION_SECRET` (ถ้าไม่ตั้งจะใช้ค่าเริ่มต้นบนเครื่อง)
3. `npm start` แล้วเปิด `http://localhost:3000/login.html`
