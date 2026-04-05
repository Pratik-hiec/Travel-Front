import React, { useState, useRef, useEffect, useContext } from 'react'
import '../styles/tour-details.css'
// import tourData from '../assets/data/tours'
import { Container, Row, Col, Form, ListGroup } from 'reactstrap'
import { useParams, useNavigate } from 'react-router-dom'
import calculateAvgRating from '../utils/avgRating'
import avatar from '../assets/images/avatar.jpg'
import Booking from '../components/Booking/Booking'
import Newsletter from '../shared/Newsletter'
import useFetch from '../hooks/useFetch'
import { BASE_URL } from '../utils/config'
import { AuthContext } from '../context/AuthContext.jsx'
import Toast from '../components/Toast/Toast'
import { formatDate, formatTime } from '../utils/dateFormat'
import defaultImg from '../assets/images/tour-img01.jpg'

const TourDetails = () => {
   const { id } = useParams()
   const navigate = useNavigate()
   const reviewMsgRef = useRef('')
   const [tourRating, setTourRating] = useState(null)
   const [selectedRating, setSelectedRating] = useState(0)
   const { user } = useContext(AuthContext)
   const [toast, setToast] = useState({
      show: false,
      message: '',
      type: 'error'
   })

   // fetch data from database
   const { data: tour, loading, error, refetch } = useFetch(`${BASE_URL}/tours/${id}`)

   // Handle image error
   const handleImageError = (e) => {
      e.target.src = defaultImg;
      console.log(`Failed to load image for tour: ${tour?.title}`);
   };

   // Only destructure if tour exists
   const { photo, title, desc, price, reviews, city, address, distance, maxGroupSize } = tour || {};

   const { totalRating, avgRating } = calculateAvgRating(reviews || []);

   const options = { day: 'numeric', month: 'long', year: 'numeric' }

   const handleCloseToast = () => {
      setToast(prev => ({ ...prev, show: false }))
   }

   const handleRatingClick = (rating) => {
      setSelectedRating(rating)
      setTourRating(rating)
   }

   const submitHandler = async e => {
      e.preventDefault()
      const reviewText = reviewMsgRef.current.value

      try {
         if (!user || user === undefined || user === null) {
            setToast({
               show: true,
               message: 'Please sign in to submit a review',
               type: 'error'
            })
            return navigate('/login')
         }

         if (!tourRating || tourRating < 1) {
            setToast({
               show: true,
               message: 'Please select a rating before submitting',
               type: 'error'
            })
            return
         }

         if (!reviewText.trim()) {
            setToast({
               show: true,
               message: 'Please write your review before submitting',
               type: 'error'
            })
            return
         }

         const reviewObj = {
            tourId: id,
            username: user?.username,
            reviewText,
            rating: tourRating
         }

         const res = await fetch(`${BASE_URL}/review/${id}`, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
               'Authorization': `Bearer ${user.token}`
            },
            credentials: 'include',
            body: JSON.stringify(reviewObj)
         })

         const result = await res.json()
         if (!res.ok) {
            setToast({
               show: true,
               message: result.message || 'Failed to submit review. Please try again.',
               type: 'error'
            })
         } else {
            setToast({
               show: true,
               message: 'Review submitted successfully!',
               type: 'success'
            })
            reviewMsgRef.current.value = ''
            setTourRating(null)
            setSelectedRating(0)

            // Refetch the tour data to update reviews
            await refetch()
         }
      } catch (error) {
         console.error('Review submission error:', error)
         setToast({
            show: true,
            message: 'Failed to submit review. Please try again later.',
            type: 'error'
         })
      }
   }

   useEffect(() => {
      window.scrollTo(0, 0)
   }, [tour])

   return (
      <>
         <section>
            <Container>
               {loading && <h4 className='text-center pt-5'>LOADING.........</h4>}
               {error && <h4 className='text-center pt-5'>{error}</h4>}
               {
                  !loading && !error && tour &&
                  <Row>
                     <Col lg='8'>
                        <div className="tour__content">
                           <img 
                              src={photo || defaultImg} 
                              alt={title || 'Tour'} 
                              onError={handleImageError}
                           />

                           <div className="tour__info">
                              <h2>{title}</h2>
                              <div className="d-flex align-items-center gap-5">
                                 <span className="tour__rating d-flex align-items-center gap-1">
                                    <i className='ri-star-fill' style={{ 'color': 'var(--secondary-color)' }}></i>
                                    {avgRating === 0 ? null : avgRating}
                                    {avgRating === 0 ? ('Not rated') : (<span>({reviews?.length})</span>)}
                                 </span>

                                 <span><i className='ri-map-pin-fill'></i> {address}</span>
                              </div>

                              <div className="tour__extra-details">
                                 <span><i className='ri-map-pin-2-line'></i> {city}</span>
                                 <span><i className='ri-money-dollar-circle-line'></i> {price}/ per person</span>
                                 <span><i className='ri-map-pin-time-line'></i> {distance} k/m</span>
                                 <span><i className='ri-group-line'></i> {maxGroupSize} people</span>
                              </div>
                              <h5>Description</h5>
                              <p>{desc}</p>
                           </div>

                           {/* ============ TOUR REVIEWS SECTION START ============ */}
                           <div className="tour__reviews mt-4">
                              <h4>Reviews ({reviews?.length || 0} reviews)</h4>

                              <Form onSubmit={submitHandler}>
                                 <div className="d-flex align-items-center gap-3 mb-4 rating__group">
                                    {[1, 2, 3, 4, 5].map((rating) => (
                                       <span
                                          key={rating}
                                          onClick={() => handleRatingClick(rating)}
                                          style={{
                                             cursor: 'pointer',
                                             color: rating <= selectedRating ? 'var(--secondary-color)' : 'gray'
                                          }}
                                       >
                                          {rating} <i className='ri-star-s-fill'></i>
                                       </span>
                                    ))}
                                 </div>

                                 <div className="review__input">
                                    <input
                                       type="text"
                                       ref={reviewMsgRef}
                                       placeholder='Share your thoughts'
                                       required
                                    />
                                    <button
                                       className='btn primary__btn text-white'
                                       type='submit'
                                    >
                                       Submit Review
                                    </button>
                                 </div>
                              </Form>

                              <ListGroup className='user__reviews'>
                                 {
                                    reviews?.map((review, index) => (
                                       <div className="review__item" key={index}>
                                          <img src={avatar} alt="user" />
                                          <div className="w-100">
                                             <div className="d-flex align-items-center justify-content-between">
                                                <div>
                                                   <h5>{review.username}</h5>
                                                   <p>
                                                      {review.createdDate} at {review.createdTime}
                                                   </p>
                                                </div>
                                                <span className='d-flex align-items-center'>
                                                   {review.rating}<i className='ri-star-s-fill'></i>
                                                </span>
                                             </div>
                                             <h6>{review.reviewText}</h6>
                                          </div>
                                       </div>
                                    ))
                                 }
                              </ListGroup>
                           </div>
                           {/* ============ TOUR REVIEWS SECTION END ============== */}
                        </div>
                     </Col>

                     <Col lg='4'>
                        <Booking tour={tour} avgRating={avgRating} />
                     </Col>
                  </Row>
               }
            </Container>
         </section>
         <Newsletter />
         <Toast
            isOpen={toast.show}
            message={toast.message}
            type={toast.type}
            onClose={handleCloseToast}
            autoDismiss={true}
            dismissDuration={3000}
         />
      </>
   )
}

export default TourDetails