package com.courserecommender.dto;

import java.util.List;

public class CourseDTO {
    private Long id;
    private String title;
    private String provider;
    private String domain;
    private String difficulty;
    private Double rating;
    private Integer reviews;
    private String duration;
    private String price;
    private String description;
    private String icon;
    private String students;
    private List<String> topics;

    public CourseDTO() {}

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String title, provider, domain, difficulty, duration, price, description, icon, students;
        private Double rating;
        private Integer reviews;
        private List<String> topics;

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

        public CourseDTO build() {
            CourseDTO d = new CourseDTO();
            d.id = id; d.title = title; d.provider = provider;
            d.domain = domain; d.difficulty = difficulty; d.rating = rating;
            d.reviews = reviews; d.duration = duration; d.price = price;
            d.description = description; d.icon = icon; d.students = students;
            d.topics = topics;
            return d;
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
