-- ─────────────────────────────────────────────────────────────────────────────
-- Course Recommender Database Schema
-- Run: mysql -u root -p < schema.sql
-- ─────────────────────────────────────────────────────────────────────────────

CREATE DATABASE IF NOT EXISTS coursedb;
USE coursedb;

-- ─── Courses table ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS courses (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(255) NOT NULL,
    provider    VARCHAR(100),
    domain      VARCHAR(50)  NOT NULL,
    difficulty  ENUM('Beginner','Intermediate','Advanced') NOT NULL,
    rating      DECIMAL(3,1),
    reviews     INT,
    duration    VARCHAR(50),
    price       ENUM('Free','Paid'),
    description TEXT,
    icon        VARCHAR(10),
    students    VARCHAR(20),
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_domain (domain),
    INDEX idx_difficulty (difficulty),
    INDEX idx_rating (rating DESC)
);

-- ─── Course topics (one-to-many) ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS course_topics (
    course_id   BIGINT NOT NULL,
    topic       VARCHAR(100) NOT NULL,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    INDEX idx_topic (topic)
);
