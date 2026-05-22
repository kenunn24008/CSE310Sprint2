import React, { useState } from 'react';
import './styles.css';

import img1 from './Images/ECEN240FinalProject.jpg';
import img2 from './Images/Security.jfif';
import img3 from './Images/MMBoard.jfif';

function App() {
    const portfolioData = {
    name: "Keong Nunn",
    title: "Computer Engineering Student | Brigham Young University-Idaho",
    experience: [
        {
            role: "Mission Finding Specialist",
            company: "The Church of Jesus Christ of Latter-day Saints",
            period: "2026 - Present",
            description: "Assisted missionaries in online finding through social media efforts."
        },
        {
        role: "Substitute Teacher",
        company: "Weber School District",
        period: "2024 - 2026",
        description: "Assisted students with preplanned lessons during teacher absences."
        },
        {
        role: "IT Asset Engineer",
        company: "Wayfair",
        period: "2021 - 2022",
        description: "Managed and tracked IT inventory."
        }
    ],
    // carousel images
    carouselImages: [img1, img2, img3]
    };

  // State to track the current image in the carousel
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
        prevIndex === portfolioData.carouselImages.length - 1 ? 0 : prevIndex + 1
    );
    };

    const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
        prevIndex === 0 ? portfolioData.carouselImages.length - 1 : prevIndex - 1
    );
    };

    return (
    <div className="portfolio-container">
      {/* Header Section */}
        <header className="portfolio-header">
        <h1>{portfolioData.name}</h1>
        <p className="subtitle">{portfolioData.title}</p>
        </header>

        <hr className="divider" />

      {/* Experience Section */}
        <section className="portfolio-section">
        <h2>Experience</h2>
        <div className="experience-list">
            {portfolioData.experience.map((job, index) => (
            <div key={index} className="experience-item">
                <div className="job-header">
                <h3>{job.role} <span className="company">@ {job.company}</span></h3>
                <span className="job-date">{job.period}</span>
                </div>
                <p>{job.description}</p>
            </div>
            ))}
        </div>
        </section>

        <hr className="divider" />

            {/* Photo Carousel Section */}
        <section className="portfolio-section">
        <h2>Featured Projects</h2>
        <div className="carousel-container">
            <button className="carousel-btn prev" onClick={prevSlide}>&#10094;</button>

            <div className="carousel-slide">
            <img 
                src={portfolioData.carouselImages[currentIndex]} 
                alt={`Project ${currentIndex + 1}`} 
                className="carousel-image"
            />
            <div className="carousel-counter">
                {currentIndex + 1} / {portfolioData.carouselImages.length}
            </div>
            </div>

            <button className="carousel-btn next" onClick={nextSlide}>&#10095;</button>
        </div>
        </section>
    </div>
);
}

export default App;