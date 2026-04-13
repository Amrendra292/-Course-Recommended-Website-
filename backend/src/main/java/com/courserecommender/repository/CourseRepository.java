package com.courserecommender.repository;

import com.courserecommender.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    // Filter by domain
    List<Course> findByDomainIgnoreCase(String domain);

    // Filter by difficulty
    List<Course> findByDifficultyIgnoreCase(String difficulty);

    // Filter by domain AND difficulty
    List<Course> findByDomainIgnoreCaseAndDifficultyIgnoreCase(String domain, String difficulty);

    // Filter by price
    List<Course> findByPriceIgnoreCase(String price);

    // Full-text search across title, provider, description
    @Query("SELECT c FROM Course c WHERE " +
           "LOWER(c.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(c.provider) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(c.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Course> searchByKeyword(@Param("keyword") String keyword);

    // Filter by topics (any match)
    @Query("SELECT DISTINCT c FROM Course c JOIN c.topics t WHERE t IN :topics")
    List<Course> findByTopicsIn(@Param("topics") List<String> topics);

    // Advanced recommendation: domain + difficulty + topics
    @Query("SELECT DISTINCT c FROM Course c JOIN c.topics t WHERE " +
           "(:domain IS NULL OR LOWER(c.domain) = LOWER(:domain)) AND " +
           "(:difficulty IS NULL OR LOWER(c.difficulty) = LOWER(:difficulty)) AND " +
           "(:topics IS NULL OR t IN :topics)")
    List<Course> findRecommended(
            @Param("domain") String domain,
            @Param("difficulty") String difficulty,
            @Param("topics") List<String> topics
    );

    // Get top rated courses
    List<Course> findTop10ByOrderByRatingDesc();

    // Get courses by domain ordered by rating
    List<Course> findByDomainIgnoreCaseOrderByRatingDesc(String domain);

    // Check if title exists
    boolean existsByTitleIgnoreCase(String title);
}
