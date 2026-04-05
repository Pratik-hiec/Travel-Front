import React from 'react'
import { Container, Row, Col } from 'reactstrap'
import '../styles/about.css'
import experienceImg from '../assets/images/experience.png'
import heroImg from '../assets/images/hero-img01.jpg'
import heroImg02 from '../assets/images/hero-img02.jpg'
import heroVideo from '../assets/images/hero-video.mp4'
import worldImg from '../assets/images/world.png'
import Subtitle from '../shared/subtitle'

const About = () => {
   return (
      <section className="about__section">
         <Container>
            {/* ========== ABOUT HEADER ========== */}
            <Row>
               <Col lg='12'>
                  <div className="about__header">
                     <div className="about__subtitle d-flex align-items-center">
                        <Subtitle subtitle={'About Us'} />
                        <img src={worldImg} alt="" />
                     </div>
                     <h2>We help you discover the world's most amazing places</h2>
                     <p>
                        Welcome to Travel World, your gateway to extraordinary adventures and unforgettable experiences. 
                        We're passionate about making travel accessible, exciting, and enriching for everyone.
                     </p>
                  </div>
               </Col>
            </Row>

            {/* ========== ABOUT CONTENT ========== */}
            <Row>
               <Col lg='6'>
                  <div className="about__content">
                     <h3>Our Mission</h3>
                     <p>
                        Our mission is to inspire and empower travelers to explore the world's most remarkable destinations. 
                        We believe that travel has the power to transform lives, broaden perspectives, and create lasting memories.
                     </p>
                     
                     <div className="counter__wrapper d-flex align-items-center gap-5">
                        <div className="counter__box">
                           <span>12k+</span>
                           <h6>Successful Trips</h6>
                        </div>
                        <div className="counter__box">
                           <span>2k+</span>
                           <h6>Regular Clients</h6>
                        </div>
                        <div className="counter__box">
                           <span>15</span>
                           <h6>Years Experience</h6>
                        </div>
                     </div>
                  </div>
               </Col>

               <Col lg='6'>
                  <div className="about__img">
                     <img src={experienceImg} alt="" />
                  </div>
               </Col>
            </Row>

            {/* ========== WHY CHOOSE US ========== */}
            <Row className='mt-5'>
               <Col lg='12'>
                  <h3 className="why__title">Why Choose Us</h3>
               </Col>
               <Col lg='4'>
                  <div className="why__item">
                     <span className="why__icon">
                        <i className="ri-map-pin-line"></i>
                     </span>
                     <h4>Handpicked Destinations</h4>
                     <p>
                        We carefully verify all destinations to ensure you get the best travel experience possible.
                     </p>
                  </div>
               </Col>
               <Col lg='4'>
                  <div className="why__item">
                     <span className="why__icon">
                        <i className="ri-money-dollar-circle-line"></i>
                     </span>
                     <h4>Best Price Guarantee</h4>
                     <p>
                        We offer competitive prices and transparent pricing with no hidden fees or surprises.
                     </p>
                  </div>
               </Col>
               <Col lg='4'>
                  <div className="why__item">
                     <span className="why__icon">
                        <i className="ri-customer-service-2-line"></i>
                     </span>
                     <h4>24/7 Support</h4>
                     <p>
                        Our dedicated support team is always available to assist you before, during, and after your trip.
                     </p>
                  </div>
               </Col>
            </Row>

            {/* ========== GALLERY SECTION ========== */}
            <Row className='mt-5'>
               <Col lg='12'>
                  <h3 className="gallery__title">Travel Gallery</h3>
               </Col>
               <Col lg='4'>
                  <div className="gallery__item">
                     <img src={heroImg} alt="" />
                  </div>
               </Col>
               <Col lg='4'>
                  <div className="gallery__item video__item">
                     <video src={heroVideo} alt="" controls />
                  </div>
               </Col>
               <Col lg='4'>
                  <div className="gallery__item">
                     <img src={heroImg02} alt="" />
                  </div>
               </Col>
            </Row>
         </Container>
      </section>
   )
}

export default About 