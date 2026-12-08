# MSU Registration Service Knowledge Hub

**ระบบศูนย์รวมคู่มือและขั้นตอนบริการงานทะเบียน**

A Static Interactive Web Application Prototype for Mahasarakham University.

## 1. Project Overview

Registration Service Knowledge Hub เป็นแนวคิดโครงงานสำหรับพัฒนาศูนย์กลางรวบรวมข้อมูลบริการ คู่มือ ขั้นตอน และแบบฟอร์มที่เกี่ยวข้องกับงานทะเบียนของมหาวิทยาลัยมหาสารคาม

ปัจจุบันข้อมูลบริการและคู่มือกระจายอยู่ตามหน้าเว็บไซต์และระบบต่าง ๆ ทำให้ผู้ใช้งานต้องค้นหาข้อมูลจากหลายแหล่ง และอาจไม่ทราบว่าจะเริ่มต้นใช้บริการจากช่องทางใด

โครงการนี้จึงมีแนวคิดในการพัฒนาเว็บไซต์ที่ช่วยให้ผู้ใช้งานสามารถค้นหา ทำความเข้าใจขั้นตอน และเข้าถึงช่องทางบริการที่เกี่ยวข้องได้สะดวกและรวดเร็วยิ่งขึ้น

## 2. Objectives

- รวบรวมข้อมูลบริการงานทะเบียนไว้ในศูนย์กลางเดียว
- ช่วยให้ผู้ใช้งานค้นหาบริการและเข้าถึงคู่มือได้ง่ายขึ้น
- แสดงขั้นตอน เอกสารที่ต้องเตรียม และช่องทางดำเนินการ
- ลดความสับสนและลดคำถามซ้ำซ้อนเกี่ยวกับบริการพื้นฐาน
- สนับสนุนให้เจ้าหน้าที่สามารถจัดการและปรับปรุงข้อมูลบริการได้ด้วยตนเอง

## 3. Key Features

### Public Website

| Feature | Description |
|---|---|
| Homepage | หน้าแรกพร้อมช่องค้นหาและหมวดหมู่บริการ |
| Service Search | ค้นหาบริการด้วยชื่อหรือคำสำคัญ |
| Service Categories | แยกหมวดหมู่บริการเพื่อให้ค้นหาได้ง่าย |
| Service Detail | แสดงรายละเอียด ขั้นตอน เอกสาร และแบบฟอร์มที่เกี่ยวข้อง |
| Smart Service Finder | ตัวช่วยแนะนำบริการตามความต้องการของผู้ใช้งาน |
| Information Center | รวมแหล่งข้อมูลและประกาศที่เกี่ยวข้อง |
| FAQ | คำถามที่พบบ่อยเกี่ยวกับบริการงานทะเบียน |

### Admin Panel

| Feature | Description |
|---|---|
| Dashboard | แสดงภาพรวมข้อมูลบริการ |
| Create | เพิ่มข้อมูลบริการใหม่ |
| Read | ดูรายการข้อมูลบริการ |
| Update | แก้ไขรายละเอียดบริการ |
| Delete | ลบข้อมูลบริการ |
| Publish / Draft | จัดการสถานะการเผยแพร่ |
| Export JSON | ส่งออกข้อมูลจำลองเป็นไฟล์ JSON |
| Reset Data | คืนค่าข้อมูลตัวอย่างเริ่มต้น |

## 4. Project Structure

```text
msu-registration-hub/
│
├── index.html              # Homepage
├── services.html           # Service Directory
├── service-detail.html     # Service Detail
├── wizard.html             # Smart Service Finder
├── updates.html            # Information Center
├── faq.html                # Frequently Asked Questions
├── admin.html              # Admin Panel
│
├── assets/
│   ├── css/
│   │   └── styles.css      # Global Styles & Design System
│   │
│   └── js/
│       ├── data.js         # Demo Data & Service Information
│       ├── app.js          # Main Application Logic
│       └── admin.js        # Admin CRUD Operations
│
└── README.md
```

## 5. Project Scope & Limitations

โปรเจกต์นี้เป็นเพียง **Interactive UI Prototype (Frontend Mockup)** เพื่อใช้แสดงแนวคิดและทดลองประสบการณ์ใช้งานของระบบ

**สิ่งที่มีใน Prototype**
- เว็บไซต์หลายหน้าที่เชื่อมโยงถึงกัน
- ระบบค้นหาและกรองข้อมูล
- ระบบแนะนำบริการ
- หน้ารายละเอียดคู่มือ
- ระบบจำลองจัดการข้อมูลผ่าน Admin Panel

**สิ่งที่ยังไม่มีใน Prototype**
- Backend API
- Database จริง
- ระบบ Authentication และ Authorization
- ระบบบัญชีผู้ใช้งานนิสิตและเจ้าหน้าที่
- การเชื่อมต่อฐานข้อมูลหรือ API ของระบบ REG
- การยื่นคำร้องและตรวจสอบสถานะคำร้องจริง

ข้อมูลขั้นตอน เอกสาร และระยะเวลาบางส่วนเป็นข้อมูลตัวอย่างเพื่อสาธิตแนวทางการออกแบบ จำเป็นต้องตรวจสอบกับกองทะเบียนและประมวลผลก่อนนำไปเผยแพร่หรือใช้งานจริง

## 9. Official References

เว็บไซต์และระบบที่เกี่ยวข้องกับข้อมูลบริการงานทะเบียน

- [กองทะเบียนและประมวลผล มหาวิทยาลัยมหาสารคาม](https://regpr.msu.ac.th/)
- [บริการสำหรับนิสิต](https://regpr.msu.ac.th/regpr/forstudent.php)
- [E-Service](https://regpr.msu.ac.th/regpr/eservice.php)
- [ระบบบริการการศึกษา REG](https://reg.msu.ac.th/)

## 10. Future Development

แนวทางการพัฒนาต่อในอนาคต

- รวบรวมและตรวจสอบข้อมูลบริการงานทะเบียนจากแหล่งข้อมูลทางการ
- พัฒนาระบบค้นหาที่รองรับคำค้นและคำที่เกี่ยวข้อง
- พัฒนาระบบจัดการเนื้อหา (Content Management System)
- เพิ่มระบบตรวจสอบและอนุมัติเนื้อหาก่อนเผยแพร่
- พัฒนาฐานข้อมูลและ Backend API สำหรับใช้งานจริง
- เพิ่มระบบวิเคราะห์คำค้นหาและความต้องการของผู้ใช้งาน

---

**Project:** Registration Service Knowledge Hub  
**Organization:** Mahasarakham University  
**Project Type:** Static Interactive Web Application Prototype  
**Status:** UI/UX Prototype