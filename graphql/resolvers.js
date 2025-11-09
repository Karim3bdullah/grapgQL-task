const { students, courses, enrollments } = require("./data");

const resolvers = {
  Query: {
    getAllStudents: () => students,
    getStudent: (_, { id }) => students.find(s => s.id === id),
    getAllCourses: () => courses,
    getCourse: (_, { id }) => courses.find(c => c.id === id),
    searchStudentsByMajor: (_, { major }) => students.filter(s => s.major === major)
  },
  Mutation: {
    addStudent: (_, { name, email, age, major }) => {
      const newStudent = { id: String(students.length + 1), name, email, age, major };
      students.push(newStudent);
      enrollments[newStudent.id] = [];
      return newStudent;
    },
    updateStudent: (_, { id, name, email, age, major }) => {
      const student = students.find(s => s.id === id);
      if (!student) return null;
      if (name) student.name = name;
      if (email) student.email = email;
      if (age) student.age = age;
      if (major) student.major = major;
      return student;
    },
    deleteStudent: (_, { id }) => {
      const index = students.findIndex(s => s.id === id);
      if (index === -1) return false;
      students.splice(index, 1);
      delete enrollments[id];
      return true;
    },
    addCourse: (_, { title, code, credits, instructor }) => {
      const newCourse = { id: String(courses.length + 1), title, code, credits, instructor };
      courses.push(newCourse);
      return newCourse;
    },
    updateCourse: (_, { id, title, code, credits, instructor }) => {
      const course = courses.find(c => c.id === id);
      if (!course) return null;
      if (title) course.title = title;
      if (code) course.code = code;
      if (credits) course.credits = credits;
      if (instructor) course.instructor = instructor;
      return course;
    },
    deleteCourse: (_, { id }) => {
      const index = courses.findIndex(c => c.id === id);
      if (index === -1) return false;
      courses.splice(index, 1);
      Object.keys(enrollments).forEach(sid => {
        enrollments[sid] = enrollments[sid].filter(cid => cid !== id);
      });
      return true;
    }
  },
  Student: {
    courses: (parent) => {
      const ids = enrollments[parent.id] || [];
      return courses.filter(c => ids.includes(c.id));
    }
  },
  Course: {
    students: (parent) => {
      const ids = Object.keys(enrollments).filter(sid => enrollments[sid].includes(parent.id));
      return students.filter(s => ids.includes(s.id));
    }
  }
};

module.exports = resolvers;
