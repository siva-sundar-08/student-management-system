package com.example.studentmanagement.service;

import com.example.studentmanagement.dto.StudentRequest;
import com.example.studentmanagement.dto.StudentResponse;
import com.example.studentmanagement.entity.Course;
import com.example.studentmanagement.entity.Department;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.ResourceNotFoundException;
import com.example.studentmanagement.repository.StudentRepository;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final CourseService courseService;
    private final DepartmentService departmentService;

    public StudentService(StudentRepository studentRepository,
                          CourseService courseService,
                          DepartmentService departmentService) {
        this.studentRepository = studentRepository;
        this.courseService = courseService;
        this.departmentService = departmentService;
    }

    public List<StudentResponse> getAllStudents(String name, Long courseId, Long departmentId) {
        Specification<Student> specification = (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (name != null && !name.isBlank()) {
                predicates.add(criteriaBuilder.like(
                        criteriaBuilder.lower(root.get("name")),
                        "%" + name.toLowerCase() + "%"
                ));
            }

            if (courseId != null) {
                predicates.add(criteriaBuilder.equal(root.get("course").get("id"), courseId));
            }

            if (departmentId != null) {
                predicates.add(criteriaBuilder.equal(root.get("department").get("id"), departmentId));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };

        return studentRepository.findAll(specification)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public StudentResponse getStudentById(Long id) {
        return mapToResponse(findStudentEntity(id));
    }

    public StudentResponse createStudent(StudentRequest request) {
        Course course = courseService.getCourseById(request.getCourseId());
        Department department = departmentService.getDepartmentById(request.getDepartmentId());

        Student student = new Student();
        student.setName(request.getName());
        student.setEmail(request.getEmail());
        student.setCourse(course);
        student.setDepartment(department);

        return mapToResponse(studentRepository.save(student));
    }

    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student student = findStudentEntity(id);
        Course course = courseService.getCourseById(request.getCourseId());
        Department department = departmentService.getDepartmentById(request.getDepartmentId());

        student.setName(request.getName());
        student.setEmail(request.getEmail());
        student.setCourse(course);
        student.setDepartment(department);

        return mapToResponse(studentRepository.save(student));
    }

    public void deleteStudent(Long id) {
        Student student = findStudentEntity(id);
        studentRepository.delete(student);
    }

    private Student findStudentEntity(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id " + id));
    }

    private StudentResponse mapToResponse(Student student) {
        StudentResponse response = new StudentResponse();
        response.setId(student.getId());
        response.setName(student.getName());
        response.setEmail(student.getEmail());
        response.setCourseId(student.getCourse().getId());
        response.setCourseName(student.getCourse().getCourseName());
        response.setDepartmentId(student.getDepartment().getId());
        response.setDepartmentName(student.getDepartment().getDepartmentName());
        return response;
    }
}
