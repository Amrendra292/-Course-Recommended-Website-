package com.courserecommender.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "courses")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Title is required")
    @Column(nullable = false)
    private String title;

    private String provider;

    @NotBlank(message = "Domain is required")
    @Column(nullable = false)
    private String domain;

    @NotBlank(message = "Difficulty is required")
    @Column(nullable = false)
    private String difficulty;

    private Double rating;
    private Integer reviews;
    private String duration;
    private String price;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String icon;
    private String students;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "course_topics", joinColumns = @JoinColumn(name = "course_id"))
    @Column(name = "topic")
    private List<String> topics = new ArrayList<>();

    public Course() {}

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String title, provider, domain, difficulty, duration, price, description, icon, students;
        private Double rating;
        private Integer reviews;
        private List<String> topics = new ArrayList<>();

        public Builder id(Long v)            { this.id = v; return this; }
        public Builder title(String v)       { this.title = v; return this; }
        public Builder provider(String v)    { this.provider = v; return this; }
        public Builder domain(String v)      { this.domain = v; return this; }
        public Builder difficulty(String v)  { this.difficulty = v; return this; }
        public Builder rating(Double v)      { this.rating = v; return this; }
        public Builder reviews(Integer v)    { this.reviews = v; return this; }
        public Builder duration(String v)    { this.duration = v; return this; }
        public Builder price(String v)       { this.price = v; return this; }
        public Builder description(String v) { this.description = v; return this; }
        public Builder icon(String v)        { this.icon = v; return this; }
        public Builder students(String v)    { this.students = v; return this; }
        public Builder topics(List<String> v){ this.topics = v; return this; }

        public Course build() {
            Course c = new Course();
            c.id = id; c.title = title; c.provider = provider;
            c.domain = domain; c.difficulty = difficulty; c.rating = rating;
            c.reviews = reviews; c.duration = duration; c.price = price;
            c.description = description; c.icon = icon; c.students = students;
            c.topics = topics != null ? topics : new ArrayList<>();
            return c;
        }
    }

    public Long getId()                   { return id; }
    public void setId(Long v)             { this.id = v; }
    public String getTitle()              { return title; }
    public void setTitle(String v)        { this.title = v; }
    public String getProvider()           { return provider; }
    public void setProvider(String v)     { this.provider = v; }
    public String getDomain()             { return domain; }
    public void setDomain(String v)       { this.domain = v; }
    public String getDifficulty()         { return difficulty; }
    public void setDifficulty(String v)   { this.difficulty = v; }
    public Double getRating()             { return rating; }
    public void setRating(Double v)       { this.rating = v; }
    public Integer getReviews()           { return reviews; }
    public void setReviews(Integer v)     { this.reviews = v; }
    public String getDuration()           { return duration; }
    public void setDuration(String v)     { this.duration = v; }
    public String getPrice()              { return price; }
    public void setPrice(String v)        { this.price = v; }
    public String getDescription()        { return description; }
    public void setDescription(String v)  { this.description = v; }
    public String getIcon()               { return icon; }
    public void setIcon(String v)         { this.icon = v; }
    public String getStudents()           { return students; }
    public void setStudents(String v)     { this.students = v; }
    public List<String> getTopics()       { return topics; }
    public void setTopics(List<String> v) { this.topics = v; }
}
