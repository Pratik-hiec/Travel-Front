import React from 'react'
import '../styles/gallery.css'
import { Container, Row, Col } from 'reactstrap'
import CommonSection from '../shared/CommonSection'
import MasonryImagesGallery from '../components/Image-gallery/MasonryImagesGallery'

const Gallery = () => {
    return (
        <div>
            <CommonSection title="Travel Gallery" />

            <section>
                <Container>
                    <Row>
                        <Col lg='12'>
                            <div className="gallery__content">
                                <h2 className="gallery__title">Visit our customers tour gallery</h2>
                                <p className="gallery__subtitle">
                                    Explore stunning moments captured by our travelers around the world.
                                    From breathtaking landscapes to cultural encounters, these images tell
                                    stories of unforgettable journeys.
                                </p>
                            </div>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg='12'>
                            <MasonryImagesGallery />
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    )
}

export default Gallery 