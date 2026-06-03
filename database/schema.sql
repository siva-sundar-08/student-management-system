CREATE DATABASE IF NOT EXISTS student_management_db;
USE student_management_db;

CREATE TABLE IF NOT EXISTS courses (
    id BIGINT NOT NULL AUTO_INCREMENT,
    course_name VARCHAR(255) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS departments (
    id BIGINT NOT NULL AUTO_INCREMENT,
    department_name VARCHAR(255) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS students (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    course_id BIGINT NOT NULL,
    department_id BIGINT NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_student_course FOREIGN KEY (course_id) REFERENCES courses(id),
    CONSTRAINT fk_student_department FOREIGN KEY (department_id) REFERENCES departments(id)
);
