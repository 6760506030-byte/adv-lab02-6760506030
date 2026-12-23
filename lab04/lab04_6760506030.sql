-- ============================================================================
-- ปฏิบัติการครั้งที่ 4: SQL Database (MySQL 8)
-- รายวิชา: 05-104-223 ปฏิบัติการฮาร์ดแวร์ทางวิศวกรรมคอมพิวเตอร์
-- ชื่อ-นามสกุล: นางสาวซีฟาน บาโอะ
-- รหัสนักศึกษา: 6760506030
-- External Port (Dokploy): 27301
--   (27 = รหัส 67 เปลี่ยน 6 เป็น 2, 30 = สองตัวท้ายของรหัส, 1 = ฐานข้อมูลที่ 1)
-- ============================================================================

-- ล้างตารางเดิมหากมีอยู่ (เรียงตามลำดับการพึ่งพา)
DROP VIEW IF EXISTS v_student_enrollments;
DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS perf_test_logs;

-- ============================================================================
-- 1. สร้างตารางพร้อม Constraints (3NF: students, courses, enrollments)
-- ============================================================================

CREATE TABLE students (
    student_id VARCHAR(10) PRIMARY KEY,
    full_name  VARCHAR(100) NOT NULL,
    email      VARCHAR(100) UNIQUE NOT NULL,
    major      VARCHAR(80) NOT NULL,
    gpa        DECIMAL(3,2) NOT NULL CHECK (gpa >= 0.00 AND gpa <= 4.00),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
    course_id   VARCHAR(12) PRIMARY KEY,
    course_name VARCHAR(120) NOT NULL,
    credits     INT NOT NULL CHECK (credits BETWEEN 1 AND 6),
    department  VARCHAR(80) NOT NULL
);

CREATE TABLE enrollments (
    enrollment_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id    VARCHAR(10) NOT NULL,
    course_id     VARCHAR(12) NOT NULL,
    semester      VARCHAR(10) NOT NULL,
    grade         DECIMAL(3,2) CHECK (grade >= 0.00 AND grade <= 4.00),
    enrolled_at   DATE DEFAULT (CURRENT_DATE),
    CONSTRAINT uq_student_course_sem UNIQUE (student_id, course_id, semester),
    CONSTRAINT fk_enroll_student FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    CONSTRAINT fk_enroll_course  FOREIGN KEY (course_id)  REFERENCES courses(course_id)  ON DELETE RESTRICT
);

-- ============================================================================
-- 2. CRUD: INSERT (>= 10 แถวต่อตารางหลัก)
-- ============================================================================

INSERT INTO students (student_id, full_name, email, major, gpa) VALUES
('6760506030', 'นางสาวซีฟาน บาโอะ', 'seefan.6760506030@rmutt.ac.th', 'Computer Engineering', 3.75),
('6760506001', 'นายกิตติพงษ์ ใจดี', 'kittipong.01@rmutt.ac.th', 'Computer Engineering', 3.40),
('6760506002', 'นางสาวณัฐธิดา สุขสันต์', 'natthida.02@rmutt.ac.th', 'Computer Engineering', 3.85),
('6760506003', 'นายธนากร วงศ์ใหญ่', 'thanakorn.03@rmutt.ac.th', 'Computer Engineering', 2.95),
('6760506004', 'นางสาวปิยะนุช แก้วใส', 'piyanuch.04@rmutt.ac.th', 'Computer Engineering', 3.20),
('6760506005', 'นายภูวดล ศรีสุข', 'phuwadol.05@rmutt.ac.th', 'Electrical Engineering', 3.10),
('6760506006', 'นางสาวมณีรัตน์ ทองดี', 'maneerat.06@rmutt.ac.th', 'Computer Engineering', 3.60),
('6760506007', 'นายวรเมธ พงษ์พัฒน์', 'worameth.07@rmutt.ac.th', 'Computer Engineering', 2.75),
('6760506008', 'นางสาวศิริพร ชัยชนะ', 'siriporn.08@rmutt.ac.th', 'Information Technology', 3.50),
('6760506009', 'นายอนุชา รักเรียน', 'anucha.09@rmutt.ac.th', 'Computer Engineering', 3.30);

INSERT INTO courses (course_id, course_name, credits, department) VALUES
('05-104-223', 'Hardware Lab in Computer Engineering', 1, 'Computer Engineering'),
('05-104-221', 'Advanced Computer Engineering Lab 2', 1, 'Computer Engineering'),
('05-104-201', 'Database Systems', 3, 'Computer Engineering'),
('05-104-202', 'Data Structures and Algorithms', 3, 'Computer Engineering'),
('05-104-203', 'Computer Networks', 3, 'Computer Engineering'),
('05-104-204', 'Operating Systems', 3, 'Computer Engineering'),
('05-104-205', 'Computer Architecture', 3, 'Computer Engineering'),
('05-104-206', 'Software Engineering', 3, 'Computer Engineering'),
('05-104-207', 'Embedded Systems', 3, 'Computer Engineering'),
('05-104-208', 'Artificial Intelligence', 3, 'Computer Engineering');

INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES
('6760506030', '05-104-223', '2/2569', 4.00),
('6760506030', '05-104-201', '2/2569', 3.50),
('6760506030', '05-104-202', '2/2569', 4.00),
('6760506001', '05-104-223', '2/2569', 3.50),
('6760506001', '05-104-201', '2/2569', 3.00),
('6760506002', '05-104-223', '2/2569', 4.00),
('6760506002', '05-104-203', '2/2569', 3.50),
('6760506003', '05-104-201', '2/2569', 2.50),
('6760506004', '05-104-202', '2/2569', 3.00),
('6760506005', '05-104-204', '2/2569', 3.00),
('6760506006', '05-104-205', '2/2569', 3.50),
('6760506007', '05-104-206', '2/2569', 2.50);

-- ============================================================================
-- 3. CRUD: SELECT, UPDATE, DELETE (มีเงื่อนไขครบ)
-- ============================================================================

-- SELECT มีเงื่อนไข
SELECT student_id, full_name, major, gpa
FROM students
WHERE gpa >= 3.50
ORDER BY gpa DESC;

-- UPDATE มีเงื่อนไข
UPDATE students
SET gpa = 3.80
WHERE student_id = '6760506030';

-- DELETE มีเงื่อนไข
DELETE FROM enrollments
WHERE student_id = '6760506007' AND course_id = '05-104-206';

-- ============================================================================
-- 4. Transaction: BEGIN / UPDATE / SELECT / ROLLBACK / SELECT และ COMMIT
-- ============================================================================

-- 4.1 ทดลอง ROLLBACK (ดูค่าก่อน-หลัง ROLLBACK)
SELECT student_id, full_name, gpa FROM students WHERE student_id = '6760506030';

BEGIN;
UPDATE students SET gpa = 1.00 WHERE student_id = '6760506030';
SELECT student_id, full_name, gpa FROM students WHERE student_id = '6760506030';
ROLLBACK;

SELECT student_id, full_name, gpa FROM students WHERE student_id = '6760506030';

-- 4.2 ทดลอง COMMIT
BEGIN;
UPDATE enrollments
SET grade = 4.00
WHERE student_id = '6760506030' AND course_id = '05-104-201';
COMMIT;

-- ============================================================================
-- 5. JOIN (>= 3 ตาราง), GROUP BY/HAVING, CTE (>= 1) และ VIEW (>= 1)
-- ============================================================================

-- 5.1 INNER JOIN 3 ตาราง
SELECT
    s.student_id,
    s.full_name,
    c.course_id,
    c.course_name,
    e.semester,
    e.grade
FROM enrollments e
INNER JOIN students s ON e.student_id = s.student_id
INNER JOIN courses c ON e.course_id = c.course_id
ORDER BY s.student_id, c.course_id;

-- 5.2 LEFT JOIN 3 ตาราง (แสดงนักศึกษาทุกคนแม้ยังไม่ลงทะเบียน)
SELECT
    s.student_id,
    s.full_name,
    c.course_name,
    e.grade
FROM students s
LEFT JOIN enrollments e ON s.student_id = e.student_id
LEFT JOIN courses c ON e.course_id = c.course_id
ORDER BY s.student_id;

-- 5.3 GROUP BY และ HAVING (นักศึกษาที่ลงทะเบียน >= 2 วิชา และเกรดเฉลี่ย >= 3.50)
SELECT
    s.student_id,
    s.full_name,
    COUNT(e.enrollment_id) AS total_courses,
    ROUND(AVG(e.grade), 2) AS avg_grade
FROM students s
INNER JOIN enrollments e ON s.student_id = e.student_id
GROUP BY s.student_id, s.full_name
HAVING COUNT(e.enrollment_id) >= 2 AND AVG(e.grade) >= 3.50;

-- 5.4 CTE (Common Table Expression)
WITH student_credit_summary AS (
    SELECT
        s.student_id,
        s.full_name,
        COALESCE(SUM(c.credits), 0) AS total_credits,
        ROUND(AVG(e.grade), 2) AS avg_grade
    FROM students s
    LEFT JOIN enrollments e ON s.student_id = e.student_id
    LEFT JOIN courses c ON e.course_id = c.course_id
    GROUP BY s.student_id, s.full_name
)
SELECT *
FROM student_credit_summary
WHERE total_credits > 0
ORDER BY avg_grade DESC;

-- 5.5 VIEW
CREATE OR REPLACE VIEW v_student_enrollments AS
SELECT
    s.student_id,
    s.full_name,
    s.major,
    c.course_id,
    c.course_name,
    c.credits,
    e.semester,
    e.grade
FROM enrollments e
INNER JOIN students s ON e.student_id = s.student_id
INNER JOIN courses c ON e.course_id = c.course_id;

SELECT * FROM v_student_enrollments WHERE student_id = '6760506030';

-- ============================================================================
-- 6. ตารางทดสอบ 1,000 แถว และ EXPLAIN ANALYZE + Index
-- ============================================================================

CREATE TABLE perf_test_logs (
    log_id     INT AUTO_INCREMENT PRIMARY KEY,
    ref_code   VARCHAR(20) NOT NULL,
    student_id VARCHAR(10) NOT NULL,
    action     VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SET SESSION cte_max_recursion_depth = 2000;

INSERT INTO perf_test_logs (ref_code, student_id, action)
WITH RECURSIVE seq AS (
    SELECT 1 AS gs
    UNION ALL
    SELECT gs + 1 FROM seq WHERE gs < 1000
)
SELECT
    CONCAT('REF-', LPAD(gs, 4, '0')),
    '6760506030',
    IF(gs % 2 = 0, 'LOGIN', 'ENROLL')
FROM seq;

-- 6.1 EXPLAIN ANALYZE ก่อนสร้าง Index (คาดหวัง Table scan)
EXPLAIN ANALYZE
SELECT * FROM perf_test_logs WHERE ref_code = 'REF-0850';

-- 6.2 สร้าง Index
CREATE INDEX idx_perf_test_ref_code ON perf_test_logs(ref_code);

-- 6.3 EXPLAIN ANALYZE หลังสร้าง Index (คาดหวัง Index lookup)
EXPLAIN ANALYZE
SELECT * FROM perf_test_logs WHERE ref_code = 'REF-0850';

-- 6.4 กรณีที่ SQL ไม่เลือกใช้ Index (ยังคงเป็น Table scan)
-- กรณีที่ 1: ใช้ LIKE ขึ้นต้นด้วย %
EXPLAIN ANALYZE
SELECT * FROM perf_test_logs WHERE ref_code LIKE '%0850';

-- กรณีที่ 2: ใช้ฟังก์ชันครอบคอลัมน์ที่มี Index
EXPLAIN ANALYZE
SELECT * FROM perf_test_logs WHERE LOWER(ref_code) = 'ref-0850';
