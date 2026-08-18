import { Student } from './models/student';
import { Instructor } from './models/instructor';
import { Course } from './models/course';

console.log('=== HỆ THỐNG QUẢN LÝ KHÓA HỌC (TYPESCRIPT 5.9.3) ===\n');

const instructor = new Instructor(
    'INS001',
    'TS. Nguyễn Văn Minh',
    'Khoa học Máy tính'
);

const studentA = new Student('SV001', 'Trần Thị Anh', 3.6);
const studentB = new Student('SV002', 'Lê Hoàng Bách', 3.9);
const studentC = new Student('SV003', 'Phạm Quốc Cường', 3.2);

const course = new Course(
    'CS201',
    'Lập trình TypeScript Nâng cao',
    3,
    instructor
);

console.log('--- ĐĂNG KÝ HỌC VIÊN ---');

console.log(`Đăng ký ${studentA.name}:`, course.enrollStudent(studentA));
console.log(`Đăng ký ${studentB.name}:`, course.enrollStudent(studentB));
console.log(`Đăng ký ${studentC.name}:`, course.enrollStudent(studentC));
console.log(
    `Đăng ký trùng lặp ${studentA.name}:`,
    course.enrollStudent(studentA)
);

const topStudent = course.getTopStudent();

if (topStudent) {
    console.log(`\nSinh viên có GPA cao nhất: ${topStudent.getDetails()}`);
}

console.log('\n--- THỐNG KÊ KHÓA HỌC BAN ĐẦU ---');
console.log(course.getCourseStats());

console.log('\n--- XÓA SINH VIÊN SV003 ---');

const removed = course.removeStudent('SV003');

if (removed) {
    console.log(`Đã xóa thành công: ${removed.getDetails()}`);
}

console.log('\n--- THỐNG KÊ SAU KHI XÓA ---');
console.log(course.getCourseStats());