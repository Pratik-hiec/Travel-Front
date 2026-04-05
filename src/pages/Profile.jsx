import React, { useState, useContext } from 'react'
import { Container, Row, Col, Form, FormGroup, Button } from 'reactstrap'
import { AuthContext } from '../context/AuthContext'
import { BASE_URL } from '../utils/config'
import '../styles/profile.css'
import Toast from '../components/Toast/Toast'

const Profile = () => {
   const { user, dispatch } = useContext(AuthContext)
   const [isEditing, setIsEditing] = useState(false)
   const [formData, setFormData] = useState({
      username: user?.username || '',
      email: user?.email || '',
      photo: user?.photo || '',
      address: user?.address || '',
      phone: user?.phone || '',
      dob: user?.dob || ''
   })
   const [toast, setToast] = useState({
      show: false,
      message: '',
      type: 'info'
   })

   const handleChange = e => {
      setFormData(prev => ({
         ...prev,
         [e.target.id]: e.target.value
      }))
   }

   const handleSubmit = async e => {
      e.preventDefault()
      try {
         const res = await fetch(`${BASE_URL}/users/${user._id}`, {
            method: 'PUT',
            headers: {
               'content-type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(formData)
         })

         const result = await res.json()
         if (!res.ok) {
            setToast({
               show: true,
               message: result.message,
               type: 'error'
            })
         } else {
            dispatch({ type: 'LOGIN_SUCCESS', payload: result.data })
            setToast({
               show: true,
               message: 'Profile updated successfully!',
               type: 'success'
            })
            setIsEditing(false)
         }
      } catch (err) {
         setToast({
            show: true,
            message: 'Something went wrong!',
            type: 'error'
         })
      }
   }

   const handleCloseToast = () => {
      setToast(prev => ({ ...prev, show: false }))
   }

   return (
      <section>
         <Container>
            <Row>
               <Col lg='8' className='m-auto'>
                  <div className="profile__container">
                     <div className="profile__header">
                        <h2>My Profile</h2>
                        {!isEditing && (
                           <Button 
                              className='btn primary__btn'
                              onClick={() => setIsEditing(true)}
                           >
                              Edit Profile
                           </Button>
                        )}
                     </div>

                     <div className="profile__content">
                        {isEditing ? (
                           <Form onSubmit={handleSubmit}>
                              <FormGroup>
                                 <label htmlFor="username">Username</label>
                                 <input
                                    type="text"
                                    id="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    required
                                 />
                              </FormGroup>
                              <FormGroup>
                                 <label htmlFor="email">Email</label>
                                 <input
                                    type="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                 />
                              </FormGroup>
                              <FormGroup>
                                 <label htmlFor="phone">Phone Number</label>
                                 <input
                                    type="tel"
                                    id="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                 />
                              </FormGroup>
                              <FormGroup>
                                 <label htmlFor="dob">Date of Birth</label>
                                 <input
                                    type="date"
                                    id="dob"
                                    value={formData.dob}
                                    onChange={handleChange}
                                 />
                              </FormGroup>
                              <FormGroup>
                                 <label htmlFor="address">Address</label>
                                 <textarea
                                    id="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter your address"
                                    rows="3"
                                 />
                              </FormGroup>
                              <FormGroup>
                                 <label htmlFor="photo">Photo URL</label>
                                 <input
                                    type="text"
                                    id="photo"
                                    value={formData.photo}
                                    onChange={handleChange}
                                 />
                              </FormGroup>
                              <div className="profile__actions">
                                 <Button type='submit' className='btn primary__btn'>
                                    Save Changes
                                 </Button>
                                 <Button 
                                    type='button'
                                    className='btn secondary__btn'
                                    onClick={() => {
                                       setIsEditing(false)
                                       setFormData({
                                          username: user?.username || '',
                                          email: user?.email || '',
                                          photo: user?.photo || '',
                                          address: user?.address || '',
                                          phone: user?.phone || '',
                                          dob: user?.dob || ''
                                       })
                                    }}
                                 >
                                    Cancel
                                 </Button>
                              </div>
                           </Form>
                        ) : (
                           <div className="profile__info">
                              <div className="profile__avatar">
                                 <img src={user?.photo || '/default-avatar.jpg'} alt="Profile" />
                              </div>
                              <div className="profile__details">
                                 <p><strong>Username:</strong> {user?.username}</p>
                                 <p><strong>Email:</strong> {user?.email}</p>
                                 <p><strong>Phone:</strong> {user?.phone || 'Not provided'}</p>
                                 <p><strong>Date of Birth:</strong> {user?.dob ? new Date(user.dob).toLocaleDateString() : 'Not provided'}</p>
                                 <p><strong>Address:</strong> {user?.address || 'Not provided'}</p>
                              </div>
                           </div>
                        )}
                     </div>
                  </div>
               </Col>
            </Row>
         </Container>
         <Toast 
            isOpen={toast.show}
            message={toast.message}
            type={toast.type}
            onClose={handleCloseToast}
            autoDismiss={true}
            dismissDuration={3000}
         />
      </section>
   )
}

export default Profile 