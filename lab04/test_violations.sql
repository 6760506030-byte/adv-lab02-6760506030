-- ============================================================================
-- ทดสอบ Constraint Violation (สำหรับรันทีละคำสั่งใน psql เพื่อจับภาพ Error)
-- ชื่อ-นามสกุล: นางสาวซีฟาน บาโอะ | รหัสนักศึกษา: 6760506030
-- ============================================================================

-- 1. ทดสอบ NOT NULL Violation (full_name เป็น NULL)
INSERT INTO students (student_id, full_name, email, major, gpa)
VALUES ('6760506099', NULL, 'test99@rmutt.ac.th', 'Computer Engineering', 3.00);

-- 2. ทดสอบ UNIQUE Violation (email ซ้ำกับ 6760506030)
INSERT INTO students (student_id, full_name, email, major, gpa)
VALUES ('6760506098', 'ทดสอบ ซ้ำ', 'seefan.6760506030@rmutt.ac.th', 'Computer Engineering', 3.00);

-- 3. ทดสอบ CHECK Violation (gpa มากกว่า 4.00)
INSERT INTO students (student_id, full_name, email, major, gpa)
VALUES ('6760506097', 'ทดสอบ เกรดเกิน', 'test97@rmutt.ac.th', 'Computer Engineering', 4.50);

-- 4. ทดสอบ FOREIGN KEY Violation (student_id ไม่มีอยู่ในตาราง students)
INSERT INTO enrollments (student_id, course_id, semester, grade)
VALUES ('9999999999', '05-104-223', '2/2569', 3.50);
