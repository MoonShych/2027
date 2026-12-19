# Under The Same Sky 🌙

เว็บไซต์เซอร์ไพรส์ปีใหม่ (HTML + CSS + JavaScript ล้วน ไม่มี Backend / Database)

## โครงสร้างโปรเจกต์
under-the-same-sky/
├── index.html      โครงหน้าเว็บทั้ง 4 Scene
├── css/style.css   ธีม Dark Night Sky, กล่องของขวัญ 3D, ซองจดหมาย 3D
├── js/script.js    ดาว/ดาวตก/หัวใจ/ดอกไม้ไฟ, เพลงเปียโน, ตรรกะ Scene
└── README.md

## วิธีเปิดใช้งาน
1. ดับเบิลคลิก index.html เปิดในเบราว์เซอร์ (แนะนำ Chrome / Safari บนมือถือ)
2. หรือรันเซิร์ฟเวอร์: `python3 -m http.server 8000` แล้วเปิด http://localhost:8000
3. ส่งให้แฟนบนมือถือ: อัปโหลดทั้งโฟลเดอร์ขึ้น Netlify Drop / GitHub Pages / Vercel แล้วส่งลิงก์

## หมายเหตุ
- เพลงเปียโนสร้างด้วย Web Audio API (ไม่ต้องมีไฟล์เสียง) และเริ่มหลังกดเปิดจดหมาย
- ปุ่ม 🔊/🔇 มุมซ้ายบนใช้เปิด-ปิดเสียง
- ฟอนต์ Mali โหลดจาก Google Fonts (ถ้าออฟไลน์จะใช้ฟอนต์สำรอง)
- แก้ข้อความจดหมายได้ที่อาร์เรย์ LETTER ใน js/script.js
