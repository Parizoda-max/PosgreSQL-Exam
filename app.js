const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const cors = require("cors");
const { sequelize } = require("./models");
const { setupSwagger } = require("./swagger/swagger");
const facultyRouter = require("./router/facultiesRoute");
const departmentsRouter = require("./router/departmentsRoute");
const buildingsRouter = require("./router/buildingsRoute");
const roomsRouter = require("./router/roomsRoute");
const teachersRouter = require("./router/teachersRoute");
const programsRouter = require("./router/programsRoute");
const groupsRouter = require("./router/groupsRoute");
const coursesRouter = require("./router/coursesRoute");
const coursePrerequisitesRouter = require("./router/course_prerequisitesRoute");
const studentsRouter = require("./router/studentsRoute");
const studentProfilesRouter = require("./router/student_profilesRoute");
const parentsRouter = require("./router/parentsRoute");
const studentParentsRouter = require("./router/student_parentsRoute");
const semestersRouter = require("./router/semestersRoute");
const scholarshipsRouter = require("./router/scholarshipsRoute");
const courseOfferingsRouter = require("./router/course_offeringsRoute");
const enrollmentsRouter = require("./router/enrollmentsRoute");
const schedulesRouter = require("./router/schedulesRoute");
const lessonsRouter = require("./router/lessonsRoute");
const attendanceRouter = require("./router/attendanceRoute");
const assignmentsRouter = require("./router/assignmentsRoute");
const examsRouter = require("./router/examsRoute");
const submissionsRouter = require("./router/submissionsRoute");
const examResultsRouter = require("./router/exam_resultsRoute");
const studentScholarshipsRouter = require("./router/student_scholarshipsRoute");
const tuitionPaymentsRouter = require("./router/tuition_paymentsRoute");
const libraryBooksRouter = require("./router/library_booksRoute");
const bookLoansRouter = require("./router/book_loansRoute");
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
  }),
);

// Routes
app.use("/api", facultyRouter);
app.use("/api", departmentsRouter);
app.use("/api", buildingsRouter);
app.use("/api", roomsRouter);
app.use("/api", teachersRouter);
app.use("/api", programsRouter);
app.use("/api", groupsRouter);
app.use("/api", coursesRouter);
app.use("/api", coursePrerequisitesRouter);
app.use("/api", studentsRouter);
app.use("/api", studentProfilesRouter);
app.use("/api", parentsRouter);
app.use("/api", studentParentsRouter);
app.use("/api", semestersRouter);
app.use("/api", scholarshipsRouter);
app.use("/api", courseOfferingsRouter);
app.use("/api", enrollmentsRouter);
app.use("/api", schedulesRouter);
app.use("/api", lessonsRouter);
app.use("/api", attendanceRouter);
app.use("/api", assignmentsRouter);
app.use("/api", examsRouter);
app.use("/api", submissionsRouter);
app.use("/api", examResultsRouter);
app.use("/api", studentScholarshipsRouter);
app.use("/api", tuitionPaymentsRouter);
app.use("/api", libraryBooksRouter);
app.use("/api", bookLoansRouter);
setupSwagger(app);
const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
