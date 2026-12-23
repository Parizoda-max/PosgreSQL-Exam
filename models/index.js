const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const Faculty = require("./faculties.model")(sequelize, Sequelize);
const Department = require("./departments.model")(sequelize, Sequelize);
const Building = require("./buildings.model")(sequelize, Sequelize);
const Room = require("./rooms.model")(sequelize, Sequelize);
const Teacher = require("./teachers.model")(sequelize, Sequelize);
const Program = require("./programs.model")(sequelize, Sequelize);
const Group = require("./groups.model")(sequelize, Sequelize);
const Course = require("./courses.model")(sequelize, Sequelize);
const CoursePrerequisite = require("./course_prerequisites.model")(
  sequelize,
  Sequelize,
);
const Student = require("./students.model")(sequelize, Sequelize);
const StudentProfile = require("./student_profiles.model")(sequelize, Sequelize);
const Parent = require("./parents.model")(sequelize, Sequelize);
const StudentParent = require("./student_parents.model")(sequelize, Sequelize);
const Semester = require("./semesters.model")(sequelize, Sequelize);
const Scholarship = require("./scholarships.model")(sequelize, Sequelize);
const CourseOffering = require("./course_offerings.model")(sequelize, Sequelize);
const Enrollment = require("./enrollments.model")(sequelize, Sequelize);
const Schedule = require("./schedules.model")(sequelize, Sequelize);
const Lesson = require("./lessons.model")(sequelize, Sequelize);
const Attendance = require("./attendances.model")(sequelize, Sequelize);
const Assignment = require("./assignments.model")(sequelize, Sequelize);
const Exam = require("./exams.model")(sequelize, Sequelize);
const Submission = require("./submissions.model")(sequelize, Sequelize);
const ExamResult = require("./exam_results.model")(sequelize, Sequelize);
const StudentScholarship = require("./student_scholarships.model")(
  sequelize,
  Sequelize,
);
const TuitionPayment = require("./tuition_payments.model")(sequelize, Sequelize);
const LibraryBook = require("./library_books.model")(sequelize, Sequelize);
const BookLoan = require("./book_loans.model")(sequelize, Sequelize);

Faculty.associate(sequelize.models);
Department.associate(sequelize.models);
Building.associate(sequelize.models);
Room.associate(sequelize.models);
Teacher.associate(sequelize.models);
Program.associate(sequelize.models);
Group.associate(sequelize.models);
Course.associate(sequelize.models);
CoursePrerequisite.associate(sequelize.models);
Student.associate(sequelize.models);
StudentProfile.associate(sequelize.models);
Parent.associate(sequelize.models);
StudentParent.associate(sequelize.models);
Semester.associate(sequelize.models);
Scholarship.associate(sequelize.models);
CourseOffering.associate(sequelize.models);
Enrollment.associate(sequelize.models);
Schedule.associate(sequelize.models);
Lesson.associate(sequelize.models);
Attendance.associate(sequelize.models);
Assignment.associate(sequelize.models);
Exam.associate(sequelize.models);
Submission.associate(sequelize.models);
ExamResult.associate(sequelize.models);
StudentScholarship.associate(sequelize.models);
TuitionPayment.associate(sequelize.models);
LibraryBook.associate(sequelize.models);
BookLoan.associate(sequelize.models);

module.exports = {
  Faculty,
  Department,
  Building,
  Room,
  Teacher,
  Program,
  Group,
  Course,
  CoursePrerequisite,
  Student,
  StudentProfile,
  Parent,
  StudentParent,
  Semester,
  Scholarship,
  CourseOffering,
  Enrollment,
  Schedule,
  Lesson,
  Attendance,
  Assignment,
  Exam,
  Submission,
  ExamResult,
  StudentScholarship,
  TuitionPayment,
  LibraryBook,
  BookLoan,
  sequelize,
};
