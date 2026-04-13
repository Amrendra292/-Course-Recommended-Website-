package com.courserecommender.service;

import com.courserecommender.dto.CourseDTO;
import com.courserecommender.model.Course;
import com.courserecommender.repository.CourseRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class CourseService {

    private static final Logger log = LoggerFactory.getLogger(CourseService.class);

    private final CourseRepository repo;

    public CourseService(CourseRepository repo) {
        this.repo = repo;
    }

    private CourseDTO toDTO(Course c) {
        return CourseDTO.builder()
                .id(c.getId())
                .title(c.getTitle())
                .provider(c.getProvider())
                .domain(c.getDomain())
                .difficulty(c.getDifficulty())
                .rating(c.getRating())
                .reviews(c.getReviews())
                .duration(c.getDuration())
                .price(c.getPrice())
                .description(c.getDescription())
                .icon(c.getIcon())
                .students(c.getStudents())
                .topics(c.getTopics())
                .build();
    }

    public List<CourseDTO> getAllCourses() {
        return repo.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    public Optional<CourseDTO> getCourseById(Long id) {
        return repo.findById(id).map(this::toDTO);
    }

    public List<CourseDTO> getRecommendations(String domain, String difficulty, List<String> topics) {
        log.debug("Getting recommendations: domain={}, difficulty={}, topics={}", domain, difficulty, topics);

        List<Course> results;
        boolean hasDomain     = domain != null && !domain.isBlank() && !domain.equalsIgnoreCase("All");
        boolean hasDifficulty = difficulty != null && !difficulty.isBlank() && !difficulty.equalsIgnoreCase("All");
        boolean hasTopics     = topics != null && !topics.isEmpty();

        if (hasTopics) {
            results = repo.findByTopicsIn(topics);
            if (hasDomain) {
                final String d = domain;
                results = results.stream().filter(c -> c.getDomain().equalsIgnoreCase(d)).collect(Collectors.toList());
            }
            if (hasDifficulty) {
                final String diff = difficulty;
                results = results.stream().filter(c -> c.getDifficulty().equalsIgnoreCase(diff)).collect(Collectors.toList());
            }
        } else if (hasDomain && hasDifficulty) {
            results = repo.findByDomainIgnoreCaseAndDifficultyIgnoreCase(domain, difficulty);
        } else if (hasDomain) {
            results = repo.findByDomainIgnoreCaseOrderByRatingDesc(domain);
        } else if (hasDifficulty) {
            results = repo.findByDifficultyIgnoreCase(difficulty);
        } else {
            results = repo.findAll();
        }

        return results.stream()
                .distinct()
                .sorted(Comparator.comparingDouble(c -> -(c.getRating() != null ? c.getRating() : 0)))
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<CourseDTO> search(String keyword) {
        if (keyword == null || keyword.isBlank()) return getAllCourses();
        return repo.searchByKeyword(keyword.trim()).stream().map(this::toDTO).collect(Collectors.toList());
    }

    public List<CourseDTO> getTopRated() {
        return repo.findTop10ByOrderByRatingDesc().stream().map(this::toDTO).collect(Collectors.toList());
    }

    public Map<String, Object> getMetadata() {
        List<Course> all = repo.findAll();
        Map<String, Long> byDomain = all.stream()
                .collect(Collectors.groupingBy(Course::getDomain, Collectors.counting()));
        Map<String, Long> byDifficulty = all.stream()
                .collect(Collectors.groupingBy(Course::getDifficulty, Collectors.counting()));
        List<String> allTopics = all.stream()
                .flatMap(c -> c.getTopics().stream())
                .distinct().sorted().collect(Collectors.toList());

        Map<String, Object> meta = new LinkedHashMap<>();
        meta.put("total", all.size());
        meta.put("byDomain", byDomain);
        meta.put("byDifficulty", byDifficulty);
        meta.put("allTopics", allTopics);
        return meta;
    }

    @Transactional
    public CourseDTO createCourse(Course course) {
        return toDTO(repo.save(course));
    }

    @Transactional
    public Optional<CourseDTO> updateCourse(Long id, Course updated) {
        return repo.findById(id).map(existing -> {
            existing.setTitle(updated.getTitle());
            existing.setProvider(updated.getProvider());
            existing.setDomain(updated.getDomain());
            existing.setDifficulty(updated.getDifficulty());
            existing.setRating(updated.getRating());
            existing.setReviews(updated.getReviews());
            existing.setDuration(updated.getDuration());
            existing.setPrice(updated.getPrice());
            existing.setDescription(updated.getDescription());
            existing.setTopics(updated.getTopics());
            return toDTO(repo.save(existing));
        });
    }

    @Transactional
    public boolean deleteCourse(Long id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            return true;
        }
        return false;
    }
}
