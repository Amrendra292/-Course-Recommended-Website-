package com.courserecommender.config;

import com.courserecommender.model.Course;
import com.courserecommender.repository.CourseRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final CourseRepository repo;

    public DataSeeder(CourseRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() > 0) {
            log.info("Database already seeded ({} courses). Skipping.", repo.count());
            return;
        }
        log.info("Seeding database with sample courses...");
        repo.saveAll(getSeedData());
        log.info("Seeded {} courses successfully.", repo.count());
    }

    private List<Course> getSeedData() {
        return List.of(
            Course.builder().title("Full-Stack Web Development Bootcamp").provider("Udemy")
                .domain("Web").difficulty("Beginner").rating(4.8).reviews(12400).duration("65 hrs")
                .price("Free").icon("🌐").students("42K")
                .description("Complete bootcamp covering frontend to backend. Build real projects with React and Node.js.")
                .topics(Arrays.asList("HTML","CSS","JavaScript","React","Node.js")).build(),

            Course.builder().title("React — The Complete Guide").provider("Academind")
                .domain("Web").difficulty("Intermediate").rating(4.9).reviews(8900).duration("48 hrs")
                .price("Paid").icon("⚛️").students("28K")
                .description("Deep dive into React with Hooks, Context API, Redux, and TypeScript integration.")
                .topics(Arrays.asList("React","Hooks","Redux","TypeScript")).build(),

            Course.builder().title("Spring Boot Microservices").provider("in28minutes")
                .domain("Web").difficulty("Advanced").rating(4.7).reviews(5200).duration("55 hrs")
                .price("Paid").icon("☕").students("15K")
                .description("Build production-grade microservices using Spring Boot, Docker, and cloud deployment.")
                .topics(Arrays.asList("Spring Boot","Microservices","Docker","Kubernetes")).build(),

            Course.builder().title("Python for Data Science and ML").provider("Coursera")
                .domain("Data").difficulty("Beginner").rating(4.8).reviews(23000).duration("40 hrs")
                .price("Free").icon("📊").students("86K")
                .description("Master Python for data analysis, visualization, and machine learning fundamentals.")
                .topics(Arrays.asList("Python","Pandas","NumPy","Scikit-learn")).build(),

            Course.builder().title("Machine Learning A-Z").provider("Udemy")
                .domain("Data").difficulty("Intermediate").rating(4.7).reviews(18000).duration("44 hrs")
                .price("Paid").icon("🤖").students("64K")
                .description("Hands-on machine learning with Python and R covering supervised and unsupervised learning.")
                .topics(Arrays.asList("ML","Python","R","Statistics")).build(),

            Course.builder().title("Deep Learning Specialization").provider("DeepLearning.AI")
                .domain("AI").difficulty("Advanced").rating(4.9).reviews(9800).duration("60 hrs")
                .price("Paid").icon("🧠").students("35K")
                .description("Andrew Ng's flagship specialization. Build and train deep neural networks from scratch.")
                .topics(Arrays.asList("Neural Networks","TensorFlow","CNN","NLP")).build(),

            Course.builder().title("Docker and Kubernetes The Practical Guide").provider("Udemy")
                .domain("DevOps").difficulty("Intermediate").rating(4.8).reviews(6700).duration("38 hrs")
                .price("Paid").icon("🐳").students("19K")
                .description("Containerize apps and orchestrate with Kubernetes. Includes AWS EKS deployment.")
                .topics(Arrays.asList("Docker","Kubernetes","CI/CD","AWS")).build(),

            Course.builder().title("AWS Certified Solutions Architect").provider("A Cloud Guru")
                .domain("DevOps").difficulty("Advanced").rating(4.7).reviews(11200).duration("50 hrs")
                .price("Paid").icon("☁️").students("44K")
                .description("Prepare for AWS Solutions Architect certification with hands-on labs and mock exams.")
                .topics(Arrays.asList("AWS","Cloud","IAM","S3","EC2")).build(),

            Course.builder().title("Flutter and Dart Complete App Dev Guide").provider("Udemy")
                .domain("Mobile").difficulty("Beginner").rating(4.8).reviews(7800).duration("42 hrs")
                .price("Paid").icon("📱").students("23K")
                .description("Build cross-platform iOS and Android apps with Flutter and Firebase backend.")
                .topics(Arrays.asList("Flutter","Dart","Firebase","UI/UX")).build(),

            Course.builder().title("React Native Zero to Mastery").provider("Zero to Mastery")
                .domain("Mobile").difficulty("Intermediate").rating(4.7).reviews(4500).duration("36 hrs")
                .price("Free").icon("🚀").students("12K")
                .description("Build native mobile apps for iOS and Android using React Native and JavaScript.")
                .topics(Arrays.asList("React Native","JavaScript","APIs","Navigation")).build(),

            Course.builder().title("Node.js The Complete Guide").provider("Academind")
                .domain("Web").difficulty("Intermediate").rating(4.9).reviews(9100).duration("40 hrs")
                .price("Paid").icon("🟢").students("31K")
                .description("Master Node.js, Express, MongoDB, and GraphQL to build scalable backend applications.")
                .topics(Arrays.asList("Node.js","Express","MongoDB","REST APIs")).build(),

            Course.builder().title("SQL and Database Design Bootcamp").provider("Udemy")
                .domain("Data").difficulty("Beginner").rating(4.7).reviews(14300).duration("22 hrs")
                .price("Free").icon("🗄️").students("52K")
                .description("Learn SQL from scratch and master relational database design concepts.")
                .topics(Arrays.asList("SQL","PostgreSQL","MySQL","Database Design")).build(),

            Course.builder().title("Kubernetes for Developers").provider("Linux Foundation")
                .domain("DevOps").difficulty("Advanced").rating(4.8).reviews(3200).duration("45 hrs")
                .price("Paid").icon("⚙️").students("9K")
                .description("Advanced Kubernetes patterns for developers including Helm, RBAC, and Istio service mesh.")
                .topics(Arrays.asList("Kubernetes","Helm","Service Mesh","Istio")).build(),

            Course.builder().title("Introduction to AI and Prompt Engineering").provider("OpenAI")
                .domain("AI").difficulty("Beginner").rating(4.6).reviews(21000).duration("15 hrs")
                .price("Free").icon("✨").students("78K")
                .description("Understand AI fundamentals and master prompt engineering for LLMs.")
                .topics(Arrays.asList("AI","LLMs","Prompt Engineering","ChatGPT")).build(),

            Course.builder().title("NLP with Python and Transformers").provider("Fast.ai")
                .domain("AI").difficulty("Advanced").rating(4.8).reviews(5600).duration("35 hrs")
                .price("Free").icon("💬").students("18K")
                .description("Build NLP pipelines using Transformers, BERT, and Hugging Face libraries.")
                .topics(Arrays.asList("NLP","Transformers","BERT","Python")).build(),

            Course.builder().title("Android Development with Kotlin").provider("Google")
                .domain("Mobile").difficulty("Intermediate").rating(4.7).reviews(6800).duration("30 hrs")
                .price("Free").icon("🤖").students("27K")
                .description("Build modern Android apps with Kotlin, Jetpack Compose, and Firebase.")
                .topics(Arrays.asList("Android","Kotlin","Jetpack","Firebase")).build(),

            Course.builder().title("TypeScript The Complete Developer Guide").provider("Udemy")
                .domain("Web").difficulty("Intermediate").rating(4.8).reviews(8200).duration("27 hrs")
                .price("Paid").icon("🔷").students("22K")
                .description("TypeScript from basics to advanced generics, decorators, and design patterns.")
                .topics(Arrays.asList("TypeScript","JavaScript","OOP","Angular")).build(),

            Course.builder().title("Data Visualization with D3.js").provider("Coursera")
                .domain("Data").difficulty("Intermediate").rating(4.6).reviews(3100).duration("20 hrs")
                .price("Free").icon("📈").students("8K")
                .description("Create stunning interactive data visualizations using D3.js and SVG.")
                .topics(Arrays.asList("D3.js","SVG","JavaScript","Charts")).build(),

            Course.builder().title("CI/CD with GitHub Actions").provider("GitHub")
                .domain("DevOps").difficulty("Beginner").rating(4.7).reviews(5400).duration("18 hrs")
                .price("Free").icon("🔄").students("20K")
                .description("Automate your workflow with GitHub Actions for testing, building, and deployment.")
                .topics(Arrays.asList("GitHub Actions","CI/CD","YAML","Testing")).build(),

            Course.builder().title("iOS Development with SwiftUI").provider("Apple")
                .domain("Mobile").difficulty("Beginner").rating(4.8).reviews(7200).duration("35 hrs")
                .price("Free").icon("🍎").students("33K")
                .description("Build beautiful iOS apps using SwiftUI with Apple's official curriculum.")
                .topics(Arrays.asList("Swift","SwiftUI","Xcode","iOS")).build(),

            Course.builder().title("Generative AI with LangChain").provider("DeepLearning.AI")
                .domain("AI").difficulty("Intermediate").rating(4.9).reviews(6300).duration("25 hrs")
                .price("Paid").icon("🔗").students("14K")
                .description("Build LLM-powered applications with LangChain, vector databases, and RAG.")
                .topics(Arrays.asList("LangChain","LLMs","RAG","Python")).build(),

            Course.builder().title("GraphQL APIs with Node.js").provider("Udemy")
                .domain("Web").difficulty("Advanced").rating(4.7).reviews(4100).duration("28 hrs")
                .price("Paid").icon("🕸️").students("10K")
                .description("Design and build production GraphQL APIs with Node.js and Apollo Server.")
                .topics(Arrays.asList("GraphQL","Node.js","Apollo","Subscriptions")).build(),

            Course.builder().title("Data Engineering with Apache Spark").provider("Databricks")
                .domain("Data").difficulty("Advanced").rating(4.8).reviews(4700).duration("50 hrs")
                .price("Paid").icon("⚡").students("11K")
                .description("Process big data at scale with Apache Spark, PySpark, and Delta Lake.")
                .topics(Arrays.asList("Spark","PySpark","Hadoop","ETL")).build(),

            Course.builder().title("Terraform Infrastructure as Code").provider("HashiCorp")
                .domain("DevOps").difficulty("Intermediate").rating(4.8).reviews(5900).duration("32 hrs")
                .price("Paid").icon("🏗️").students("16K")
                .description("Provision and manage cloud infrastructure using Terraform across AWS and Azure.")
                .topics(Arrays.asList("Terraform","IaC","AWS","Azure")).build()
        );
    }
}
