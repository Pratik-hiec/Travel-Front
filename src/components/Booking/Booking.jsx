import React, { useState, useContext } from 'react'
import './booking.css'
import { Form, FormGroup, ListGroup, ListGroupItem, Button } from 'reactstrap'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext.jsx'
import { BASE_URL } from '../../utils/config'
import Toast from '../Toast/Toast'
import { formatDate, formatTime } from '../../utils/dateFormat'

const Booking = ({ tour, avgRating }) => {
   const { price, reviews, title } = tour
   const navigate = useNavigate()
   const { user } = useContext(AuthContext)
   const [toast, setToast] = useState({
      show: false,
      message: '',
      type: 'error'
   })

   const [booking, setBooking] = useState({
      userId: user && user._id,
      userEmail: user && user.email,
      tourName: title,
      fullName: '',
      phone: '',
      guestSize: 1,
      bookAt: '',
      bookDate: '',
      bookTime: ''
   })

   const handleChange = e => {
      if (e.target.id === 'bookAt') {
         const date = new Date(e.target.value);
         setBooking(prev => ({ 
            ...prev, 
            [e.target.id]: e.target.value,
            bookDate: formatDate(date),
            bookTime: formatTime(date)
         }));
      } else {
         setBooking(prev => ({ ...prev, [e.target.id]: e.target.value }));
      }
   }

   const serviceFee = 10
   const totalAmount = Number(price) * Number(booking.guestSize) + Number(serviceFee)

   const handleCloseToast = () => {
      setToast(prev => ({ ...prev, show: false }))
   }

   const handleClick = async e => {
      e.preventDefault()

      try {
         if (!user || user === undefined || user === null) {
            setToast({
               show: true,
               message: 'Please sign in to book a tour',
               type: 'error'
            })
            return navigate('/login')
         }

         // Validate required fields
         if (!booking.fullName.trim()) {
            setToast({
               show: true,
               message: 'Please enter your full name',
               type: 'error'
            })
            return
         }

         if (!booking.phone.trim()) {
            setToast({
               show: true,
               message: 'Please enter your phone number',
               type: 'error'
            })
            return
         }

         if (!booking.bookAt) {
            setToast({
               show: true,
               message: 'Please select a booking date',
               type: 'error'
            })
            return
         }

         if (booking.guestSize < 1) {
            setToast({
               show: true,
               message: 'Guest size must be at least 1',
               type: 'error'
            })
            return
         }

         const res = await fetch(`${BASE_URL}/booking`, {
            method: 'post',
            headers: {
               'Content-Type': 'application/json',
               'Authorization': `Bearer ${user.token}`
            },
            credentials: 'include',
            body: JSON.stringify(booking)
         })

         const result = await res.json()

         if (!res.ok) {
            throw new Error(result.message || 'Something went wrong')
         }

         setToast({
            show: true,
            message: 'Booking successful! Redirecting to thank you page...',
            type: 'success'
         })
         
         setTimeout(() => {
            navigate('/thank-you')
         }, 1500)
      } catch (error) {
         console.error('Booking error:', error)
         setToast({
            show: true,
            message: error.message || 'Failed to book tour. Please try again.',
            type: 'error'
         })
      }   
   }

   return (
      <div className="booking">
         <div className="booking__top d-flex align-items-center justify-content-between">
            <h3>
               ${price} <span>/per person</span>
            </h3>
            <span className="tour__rating d-flex align-items-center gap-1">
               <i className='ri-star-fill' style={{ 'color': 'var(--secondary-color)' }}></i>
               {avgRating === 0 ? null : avgRating}
               {avgRating === 0 ? ('Not rated') : (<span>({reviews?.length})</span>)}
            </span>
         </div>

         {/* =============== BOOKING FORM START=============== */}
         <div className="booking__form">
            <h5>Information</h5>
            <Form className='booking__info-form' onSubmit={handleClick}>
               <FormGroup>
                  <input
                     type="text"
                     placeholder='Full Name'
                     id='fullName'
                     required
                     onChange={handleChange}
                  />
               </FormGroup>
               <FormGroup>
                  <input
                     type="tel"
                     placeholder='Phone'
                     id='phone'
                     required
                     onChange={handleChange}
                  />
               </FormGroup>
               <FormGroup className='d-flex align-items-center gap-3'>
                  <input
                     type="datetime-local"
                     placeholder=''
                     id='bookAt'
                     required
                     onChange={handleChange}
                  />
                  <input
                     type="number"
                     placeholder='Guest'
                     id='guestSize'
                     required
                     min="1"
                     onChange={handleChange}
                  />
               </FormGroup>
            </Form>
         </div>
         {/* =============== BOOKING FORM END=============== */}

         {/* =============== BOOKING BOTTOM =============== */}
         <div className="booking__bottom">
            <ListGroup>
               <ListGroupItem className='border-0 px-0'>
                  <h5 className='d-flex align-items-center gap-1'>
                     ${price} <i className='ri-close-line'></i> {booking.guestSize} person
                  </h5>
                  <span>${price * booking.guestSize}</span>
               </ListGroupItem>
               <ListGroupItem className='border-0 px-0'>
                  <h5>Service charge</h5>
                  <span>${serviceFee}</span>
               </ListGroupItem>
               <ListGroupItem className='border-0 px-0 total'>
                  <h5>Total</h5>
                  <span>${totalAmount}</span>
               </ListGroupItem>
            </ListGroup>

            <Button className='btn primary__btn w-100 mt-4' onClick={handleClick}>
               Book Now
            </Button>
         </div>

         <Toast 
            isOpen={toast.show}
            message={toast.message}
            type={toast.type}
            onClose={handleCloseToast}
            autoDismiss={true}
            dismissDuration={3000}
         />
      </div>
   )
}

export default Booking