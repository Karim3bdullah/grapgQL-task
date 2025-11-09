const { gql } = require("apollo-server-express");

const typeDefs = gql`
  type Student {
    id: ID!
    name: String!
    email: String!
    age: Int!
    major: String
    courses: [Course!]!
  }

  type Course {
    id: ID!
    title: String!
    code: String!
    credits: Int!
    instructor: String!
    students: [Student!]!
  }

  type Query {
    getAllStudents: [Student!]!
    getStudent(id: ID!): Student
    getAllCourses: [Course!]!
    getCourse(id: ID!): Course
    searchStudentsByMajor(major: String!): [Student!]!
  }

  type Mutation {
    addStudent(name: String!, email: String!, age: Int!, major: String): Student!
    updateStudent(id: ID!, name: String, email: String, age: Int, major: String): Student
    deleteStudent(id: ID!): Boolean

    addCourse(title: String!, code: String!, credits: Int!, instructor: String!): Course!
    updateCourse(id: ID!, title: String, code: String, credits: Int, instructor: String): Course
    deleteCourse(id: ID!): Boolean
  }
`;

module.exports = typeDefs;
