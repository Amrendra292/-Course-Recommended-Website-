package com.courserecommender.controller;

import com.courserecommender.dto.ApiResponse;
import com.courserecommender.dto.CourseDTO;
import com.courserecommender.model.Course;
import com.courserecommender.service.CourseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3001"})
public class CourseController {

    private final CourseService service;

    public CourseController(CourseService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CourseDTO>>> getCourses(
            @RequestParam(required = false) String domain,
            @RequestParam(required = false) String difficulty,
            @RequestParam(required = false) List<String> topics) {
        List<CourseDTO> data = service.getRecommendations(domain, difficulty, topics);
        return ResponseEntity.ok(ApiResponse.success(data, "Courses fetched successfully", data.size()));
    }

    @GetMapping("/top")
    public ResponseEntity<ApiResponse<List<CourseDTO>>> getTopRated() {
        List<CourseDTO> data = service.getTopRated();
        return ResponseEntity.ok(ApiResponse.success(data, "Top rated courses", data.size()));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<CourseDTO>>> search(@RequestParam(required = false) String q) {
        List<CourseDTO> data = service.search(q);
        return ResponseEntity.ok(ApiResponse.success(data, "Search results", data.size()));
    }

    @GetMapping("/metadata")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getMetadata() {
        Map<String, Object> meta = service.getMetadata();
        return ResponseEntity.ok(ApiResponse.success(meta, "Metadata fetched", 1));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CourseDTO>> getCourseById(@PathVariable Long id) {
        return service.getCourseById(id)
                .map(c -> ResponseEntity.ok(ApiResponse.success(c, "Course found", 1)))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(ApiResponse.error("Course not found with id: " + id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CourseDTO>> createCourse(@Valid @RequestBody Course course) {
        CourseDTO created = service.createCourse(course);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(created, "Course created successfully", 1));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CourseDTO>> updateCourse(
            @PathVariable Long id, @Valid @RequestBody Course course) {
        return service.updateCourse(id, course)
                .map(c -> ResponseEntity.ok(ApiResponse.success(c, "Course updated successfully", 1)))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(ApiResponse.error("Course not found with id: " + id)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCourse(@PathVariable Long id) {
        if (service.deleteCourse(id)) {
            return ResponseEntity.ok(ApiResponse.success(null, "Course deleted successfully", 0));
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ApiResponse.error("Course not found with id: " + id));
    }
}
