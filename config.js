// ตั้งค่าแอป — แก้ไขไฟล์นี้ไฟล์เดียวก่อนนำขึ้น GitHub Pages
window.APP_CONFIG = {
  // รหัสผู้จัด (ตัวเลข) ใช้เข้าหน้าใบสมัคร โปรแกรม และกรรมการ  เว้นว่าง '' = ไม่ต้องใส่รหัส
  adminPin: '2569',

  // ชื่อชุดข้อมูลของงาน  เปลี่ยนชื่อเมื่อจัดงานครั้งใหม่ ข้อมูลเก่าจะไม่ปนกัน
  eventId: 'sportsday-2569',

  // คัดลอกค่า firebaseConfig จาก Firebase Console > Project settings > Your apps > Web app
  // ถ้ายังไม่ใส่ แอปจะเก็บข้อมูลในเครื่องเท่านั้น (ใช้ทดลองได้ แต่ไม่ซิงค์ระหว่างมือถือ)
  firebase: {
    apiKey: 'AIzaSyDEW-9wxR-FgCDLS8EGZeLMmLxzhYDDwAA',
    authDomain: 'badmintoncolorsportsday.firebaseapp.com',
    projectId: 'badmintoncolorsportsday',
    storageBucket: 'badmintoncolorsportsday.firebasestorage.app',
    messagingSenderId: '328874232284',
    appId: '1:328874232284:web:7eb50f301ce0d8ac4a6719'
  }
};
