# REGHUB — Mockup V2

**Registration Service Knowledge Hub**  
All Registration Services in One Place.

ต้นแบบเว็บไซต์สำหรับแสดงแนวคิดการค้นหา จัดหมวดหมู่ แนะนำ และเชื่อมโยงไปยังข้อมูลบริการงานทะเบียนของมหาวิทยาลัยมหาสารคาม

> **สำคัญ:** นี่คือ Static Interactive Mockup เท่านั้น ยังไม่มี PHP, Backend API, MySQL, ระบบ Login จริง หรือการเชื่อมต่อฐานข้อมูลของมหาวิทยาลัย ข้อมูลบริการในชุดนี้เป็นข้อมูลตัวอย่างเพื่อทดสอบหน้าจอและ Workflow ต้องได้รับการตรวจสอบจากเจ้าหน้าที่ก่อนเผยแพร่จริง

## 1. หน้าเว็บใน Mockup

| File | หน้าที่ |
|---|---|
| `index.html` | Homepage และ Search Entry |
| `services.html` | รายการบริการ ค้นหา และตัวกรอง |
| `service-detail.html` | รายละเอียดบริการและลิงก์ต้นทาง |
| `wizard.html` | ตัวช่วยแนะนำบริการแบบ Decision Tree เบื้องต้น |
| `resources.html` | แหล่งข้อมูลทางการของมหาวิทยาลัย |
| `updates.html` | ทางเข้าสู่ประกาศและปฏิทินต้นทาง |
| `faq.html` | คำถามที่พบบ่อยตัวอย่าง |
| `admin.html` | Admin UI Preview แบบ LocalStorage เท่านั้น |

## 2. Technology

- HTML5
- CSS3 (custom design system)
- Bootstrap 5.3.3 (CDN)
- Vanilla JavaScript
- Bootstrap Icons 1.11.3 (CDN)
- IBM Plex Sans Thai (Google Fonts)
- LocalStorage สำหรับจำลองการแก้ไขข้อมูลในหน้า Admin Preview

## 3. เปิดใช้งานในเครื่อง

### วิธีง่ายที่สุด

เปิด `index.html` ด้วย Browser ได้โดยตรง แต่แนะนำให้ใช้ Local Server เพื่อให้การทำงานสม่ำเสมอ

### ใช้ VS Code Live Server

1. เปิดโฟลเดอร์ `reghub-mockup-v2` ใน VS Code
2. ติดตั้ง Extension: Live Server
3. คลิกขวา `index.html`
4. เลือก **Open with Live Server**

### ใช้ Python Local Server

```bash
python -m http.server 5500
```

เปิด `http://localhost:5500`

## 4. โครงสร้างไฟล์

```text
reghub-mockup-v2/
├── index.html
├── services.html
├── service-detail.html
├── wizard.html
├── resources.html
├── updates.html
├── faq.html
├── admin.html
├── assets/
│   ├── css/styles.css
│   └── js/
│       ├── data.js
│       ├── app.js
│       └── admin.js
└── README.md
```

## 5. ฟังก์ชันที่ทดลองได้

- ค้นหาบริการจากชื่อ คำอธิบาย หมวดหมู่ และ Keyword ที่เตรียมไว้
- รองรับคำค้นตัวอย่างและคำพ้อง เช่น `ใบเกรด`, `Transcript`, `ย้ายคณะ`, `ลาพัก`
- กรองหมวดหมู่และกลุ่มผู้ใช้งาน
- เรียงลำดับผลลัพธ์
- เปิดหน้ารายละเอียดผ่าน URL `service-detail.html?id=...`
- ใช้ Wizard เลือกประเภทความต้องการและกลุ่มผู้ใช้งาน
- เปิดลิงก์เว็บไซต์ทางการในหน้า Resources และ Service Detail
- ทดลองเพิ่ม/แก้ไข/ลบข้อมูลใน Admin Preview โดยข้อมูลถูกเก็บใน LocalStorage ของ Browser เครื่องนั้น โดยหน้า Public จะแสดงรายการที่มีสถานะ Published ใน LocalStorage
- Export ข้อมูล Demo เป็น JSON และ Reset กลับค่าเริ่มต้น

## 6. Design System

Theme ใช้สีเหลืองและเทาตามแนวคิดอัตลักษณ์มหาวิทยาลัย พร้อมพื้นหลังสว่างเพื่อให้อ่านง่าย

| Token | Hex |
|---|---|
| Page Background | `#F5F6F4` |
| Surface | `#FFFFFF` |
| MSU Yellow | `#F2C300` |
| Charcoal | `#41464C` |
| Light Yellow | `#FFF3C4` |
| Light Blue | `#EAF2FA` |
| Light Green | `#E8F5EC` |
| Primary Text | `#303236` |
| Secondary Text | `#5C6268` |
| Muted Text | `#70777D` |
| Border | `#DDE1DD` |

## 7. แหล่งข้อมูลต้นทางที่เชื่อมโยง

- REGPR: https://regpr.msu.ac.th/regpr/
- ขั้นตอนบริการ: https://regpr.msu.ac.th/regpr/service.php
- แบบฟอร์มคำร้อง: https://regpr.msu.ac.th/regpr/requestform.php
- E-Service: https://regpr.msu.ac.th/regpr/eservice.php
- Calendar: https://regpr.msu.ac.th/regpr/calendar.php
- REG: https://reg.msu.ac.th/registrar/home.asp
- MSU2C Handbook: https://msu2c.msu.ac.th/Handbook_Curriculum/index.html
- คู่มือการปฏิบัติงาน: https://regpr.msu.ac.th/regpr/manual.php

ลิงก์เหล่านี้เป็นแหล่งอ้างอิงที่เชื่อมจาก Mockup ไม่ได้หมายความว่าข้อมูลใน Demo ได้รับการยืนยันครบถ้วนแล้ว

## 8. ข้อจำกัดและสิ่งที่ยังไม่ทำ

- ไม่มี PHP หรือ Backend
- ไม่มี REST API
- ไม่มี MySQL / MariaDB
- ไม่มี Authentication / Authorization จริง
- Admin Preview ใช้ LocalStorage ซึ่งแก้ไขได้จาก Browser และไม่เหมาะกับข้อมูลจริง
- Search ค้นหาเฉพาะ Dataset ที่แนบมากับ Mockup ไม่ได้ค้นข้ามเว็บไซต์ของมหาวิทยาลัยแบบสด
- ไม่ได้ดึงข่าว ปฏิทิน หรือเอกสารอัตโนมัติ
- ไม่รับคำร้องและไม่ตรวจสอบข้อมูลส่วนบุคคลของนิสิต
- เนื้อหาขั้นตอนและเงื่อนไขเป็นข้อความตัวอย่าง ต้องยืนยันกับเจ้าหน้าที่

## 9. Deploy เป็น Static Site

สามารถนำโฟลเดอร์นี้ไป Deploy เป็น Static Site ได้ เช่น Render Static Site หรือบริการ Static Hosting อื่น ๆ โดยใช้ Root Directory เป็นโฟลเดอร์ `reghub-mockup-v2` และไม่ต้องกำหนด Build Command สำหรับชุดไฟล์นี้

## 10. แนวทางพัฒนาต่อ

ก่อนนำไปพัฒนาเป็นระบบจริง ควรทำสิ่งต่อไปนี้:

1. ยืนยัน Service Inventory กับเจ้าหน้าที่
2. ตรวจสอบ URL ของคู่มือและแบบฟอร์มให้เป็นไฟล์/หน้าปลายทางที่ถูกต้อง
3. ยืนยันขั้นตอน เงื่อนไข ค่าธรรมเนียม และระยะเวลา
4. ทำ Data Dictionary และ Search Keyword/Synonym Mapping
5. สรุป Requirement และ Database Schema
6. พัฒนา Backend / Authentication / Admin CMS จริง
7. ทดสอบ Search และ User Journey กับนิสิต
