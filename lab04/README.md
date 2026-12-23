# ปฏิบัติการครั้งที่ 4: SQL Database (MySQL 8.4.13)

- **รายวิชา:** 05-104-223 ปฏิบัติการฮาร์ดแวร์ทางวิศวกรรมคอมพิวเตอร์
- **ชื่อ–นามสกุล:** นางสาวซีฟาน บาโอะ
- **รหัสนักศึกษา:** 6760506030
- **External Port (Dokploy):** `27301`
  - `27`: รหัสนักศึกษาขึ้นต้น `67` เปลี่ยน `6` เป็น `2`
  - `30`: รหัสนักศึกษา 2 ตัวสุดท้าย (`6760506030`)
  - `1`: ฐานข้อมูลที่ 1

---

## 1. ER Diagram และ Normalization (3NF)

```mermaid
erDiagram
    STUDENTS ||--o{ ENROLLMENTS : "enrolls"
    COURSES ||--o{ ENROLLMENTS : "has"

    STUDENTS {
        varchar(10) student_id PK
        varchar(100) full_name "NOT NULL"
        varchar(100) email "UNIQUE, NOT NULL"
        varchar(80) major "NOT NULL"
        decimal(3_2) gpa "CHECK (0.00-4.00)"
        timestamp created_at
    }

    COURSES {
        varchar(12) course_id PK
        varchar(120) course_name "NOT NULL"
        int credits "CHECK (1-6)"
        varchar(80) department "NOT NULL"
    }

    ENROLLMENTS {
        int enrollment_id PK "AUTO_INCREMENT"
        varchar(10) student_id FK "ON DELETE CASCADE"
        varchar(12) course_id FK "ON DELETE RESTRICT"
        varchar(10) semester "NOT NULL"
        decimal(3_2) grade "CHECK (0.00-4.00)"
        date enrolled_at
    }
```

### คำอธิบายการ Normalize ถึง 3NF
1. **1NF (First Normal Form):** ทุกคอลัมน์เก็บค่าเดียว (Atomic value) ไม่มีกลุ่มข้อมูลซ้ำ และทุกตารางมี Primary Key ชัดเจน
2. **2NF (Second Normal Form):** อยู่ใน 1NF แล้ว และไม่มี Partial Dependency เนื่องจากตาราง `students` และ `courses` ใช้ PK เดี่ยว ส่วน `enrollments` ใช้ `enrollment_id` เป็น Surrogate PK (พร้อม `UNIQUE(student_id, course_id, semester)`)
3. **3NF (Third Normal Form):** อยู่ใน 2NF แล้ว และไม่มี Transitive Dependency ระหว่างคอลัมน์ที่ไม่ใช่คีย์ เช่น ข้อมูล `course_name`, `credits`, `department` ขึ้นกับ `course_id` ในตาราง `courses` เท่านั้น ไม่ได้เก็บซ้ำใน `enrollments`

---

## 2. ไฟล์ SQL ในชุดปฏิบัติการ
- [`lab04_6760506030.sql`](./lab04_6760506030.sql) — สคริปต์ MySQL 8 สำหรับสร้างตาราง, Constraints, ข้อมูลตัวอย่าง 10+ แถว, CRUD, Transaction, JOIN 3 ตาราง, GROUP BY/HAVING, CTE, View, ตารางทดสอบ 1,000 แถว, `EXPLAIN ANALYZE` ก่อน/หลังสร้าง Index และกรณี `Table scan`
- [`test_violations.sql`](./test_violations.sql) — คำสั่งทดสอบ Constraint Violation 4 แบบ (`NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY`)

---

## 3. สรุปผลการทดสอบจริงบน Dokploy (MySQL 8.4.13)

- **Constraint Violations (ผ่านทั้ง 4 แบบ):**
  - `NOT NULL`: `ERROR 1048: Column 'full_name' cannot be null`
  - `UNIQUE`: `ERROR 1062: Duplicate entry 'seefan.6760506030@rmutt.ac.th' for key 'students.email'`
  - `CHECK`: `ERROR 3819: Check constraint 'students_chk_1' is violated.`
  - `FOREIGN KEY`: `ERROR 1452: Cannot add or update a child row: a foreign key constraint fails`
- **Transaction (`ROLLBACK`):** ค่า `gpa` ของ `6760506030` ก่อนเริ่มคือ `3.80` → หลัง `UPDATE` ใน Transaction เป็น `1.00` → หลัง `ROLLBACK` กลับมาเป็น `3.80`
- **EXPLAIN ANALYZE (ตาราง `perf_test_logs` 1,000 แถว):**
  - **ก่อนสร้าง Index:** `Table scan on perf_test_logs` | `cost=100` | `actual time=0.387..0.437 ms` (`rows=1000`)
  - **หลังสร้าง Index (`idx_perf_test_ref_code`):** `Index lookup on perf_test_logs using idx_perf_test_ref_code` | `cost=0.35` | `actual time=0.011..0.0121 ms` (`rows=1`)
  - **กรณีไม่ใช้ Index (`LIKE '%0850'`):** `Table scan on perf_test_logs` | `cost=100` | `actual time=0.405..0.477 ms`
  - **กรณีไม่ใช้ Index (`LOWER(ref_code) = 'ref-0850'`):** `Table scan on perf_test_logs` | `cost=100` | `actual time=0.417..0.474 ms`
