import React, { useState, useContext } from 'react'
import { Container, Row, Col, Form, FormGroup, Button } from 'reactstrap'
import '../styles/login.css'
import { Link, useNavigate } from 'react-router-dom'
import registerImg from '../assets/images/login.png'
import userIcon from '../assets/images/user.png'
import { AuthContext } from '../context/AuthContext.jsx'
import { BASE_URL } from '../utils/config'
import Toast from '../components/Toast/Toast'

const Register = () => {
   const [credentials, setCredentials] = useState({
      username: undefined,
      email: undefined,
      password: undefined
   })
   const [toast, setToast] = useState({
      show: false,
      message: '',
      type: 'error'
   })

   const {dispatch} = useContext(AuthContext)
   const navigate = useNavigate()

   const handleChange = e => {
      setCredentials(prev => ({ ...prev, [e.target.id]: e.target.value }))
   }

   const handleClick = async e => {
      e.preventDefault()

      try {
         const res = await fetch(`${BASE_URL}/auth/register`, {
            method:'post',
            headers: {
               'content-type':'application/json'
            },
            body: JSON.stringify(credentials)
         })
         const result = await res.json()

         if(!res.ok) {
            setToast({
               show: true,
               message: result.message,
               type: 'error'
            })
         } else {
            setToast({
               show: true,
               message: 'Registration successful! Redirecting to login...',
               type: 'success'
            })
            dispatch({type:'REGISTER_SUCCESS'})
            setTimeout(() => {
               navigate('/login')
            }, 1500)
         }
      } catch(err) {
         setToast({
            show: true,
            message: 'An error occurred during registration',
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
                  <div className="login__container d-flex justify-content-between">
                     <div className="login__img">
                        <img src={registerImg} alt="" />
                     </div>

                     <div className="login__form">
                        <div className="user">
                           <img src={userIcon} alt="" />
                        </div>
                        <h2>Register</h2>

                        <Form onSubmit={handleClick}>
                           <FormGroup>
                              <input type="text" placeholder='Username' id='username' onChange={handleChange} required />
                           </FormGroup>
                           <FormGroup>
                              <input type="email" placeholder='Email' id='email' onChange={handleChange} required />
                           </FormGroup>
                           <FormGroup>
                              <input type="password" placeholder='Password' id='password' onChange={handleChange} required />
                           </FormGroup>
                           <Button className='btn secondary__btn auth__btn' type='submit'>Create Account</Button>
                        </Form>
                        <p>Already have an account? <Link to='/login'>Login</Link></p>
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

export default Register