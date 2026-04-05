import React from 'react'
import './footer.css'
import { Container, Row, Col } from 'reactstrap'
import { Link } from 'react-router-dom'
import Logo from '../Logo/Logo'

const Footer = () => {
   return (
      <footer className="footer">
         <Container>
            <Row>
               <Col lg='4' md='6'>
                  <div className="footer__section">
                     <Link to="/" className="footer__logo">
                        <Logo />
                     </Link>
                     <p className="footer__description">
                        Join our community of adventurers and explore the world's most 
                        incredible destinations. Experience authentic local cultures and 
                        discover hidden gems across the globe. Your journey to unforgettable 
                        travel moments begins here.
                     </p>
                  </div>
               </Col>

               <Col lg='3' md='6'>
                  <div className="footer__section">
                     <h5 className="footer__section-title">Discover</h5>
                     <ul className="footer__link-list">
                        <li><Link to="/home" className="footer__link">Home</Link></li>
                        <li><Link to="/about" className="footer__link">About</Link></li>
                        <li><Link to="/tours" className="footer__link">Tours</Link></li>
                     </ul>
                  </div>
               </Col>

               <Col lg='2' md='6'>
                  <div className="footer__section">
                     <h5 className="footer__section-title">Quick Links</h5>
                     <ul className="footer__link-list">
                        <li><Link to="/gallery" className="footer__link">Gallery</Link></li>
                        <li><Link to="/login" className="footer__link">Login</Link></li>
                        <li><Link to="/register" className="footer__link">Register</Link></li>
                     </ul>
                  </div>
               </Col>

               <Col lg='3' md='6'>
                  <div className="footer__section">
                     <h5 className="footer__section-title">Contact</h5>
                     <div className="footer__contact-info">
                        <div className="contact__item">
                           <i className="ri-map-pin-line"></i>
                           <span>Biratnagar, Nepal</span>
                        </div>
                        <div className="contact__item">
                           <i className="ri-mail-line"></i>
                           <span>support@traveljournal.com</span>
                        </div>
                        <div className="contact__item">
                           <i className="ri-phone-line"></i>
                           <span>+977 9865436098</span>
                        </div>
                     </div>
                  </div>
               </Col>
            </Row>
         </Container>
      </footer>
   )
}

export default Footer