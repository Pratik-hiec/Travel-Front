import React, { useContext, useState } from 'react'
import { Container, Row, Col, Form, FormGroup, Button } from 'reactstrap'
import '../styles/login.css'
import { Link, useNavigate } from 'react-router-dom'
import loginImg from '../assets/images/login.png'
import userIcon from '../assets/images/user.png'
import { AuthContext } from '../context/AuthContext.jsx'
import { BASE_URL } from '../utils/config'
import Toast from '../components/Toast/Toast'

const Login = () => {
   const [credentials, setCredentials] = useState({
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

      dispatch({type:'LOGIN_START'})

      try {
         const res = await fetch(`${BASE_URL}/auth/login`, {
            method:'post',
            headers: {
               'content-type':'application/json'
            },
            credentials:'include',
            body: JSON.stringify(credentials)
         })

         const result = await res.json()
         console.log('Login response:', result)
         if(!res.ok) {
            console.log('Login failed:', result.message)
            setToast({
               show: true,
               message: result.message,
               type: 'error'
            })
            dispatch({type:"LOGIN_FAILURE", payload: result.message})
         } else {
            console.log('Login successful')
            setToast({
               show: true,
               message: 'Login successful! Redirecting...',
               type: 'success'
            })
            const userData = {
               ...result.data,
               token: result.token,
               role: result.role
            }
            console.log('User data:', userData)
            dispatch({type:"LOGIN_SUCCESS", payload: userData})
            setTimeout(() => {
               console.log('Navigating to home')
               navigate('/home')
            }, 1500)
         }
      } catch(err) {
         dispatch({type:"LOGIN_FAILURE", payload:err.message})
         setToast({
            show: true,
            message: 'An error occurred while logging in',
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
                        <img src={loginImg} alt="" />
                     </div>

                     <div className="login__form">
                        <div className="user">
                           <img src={userIcon} alt="" />
                        </div>
                        <h2>Login</h2>

                        <Form onSubmit={handleClick}>
                           <FormGroup>
                              <input type="email" placeholder='Email' id='email' onChange={handleChange} required />
                           </FormGroup>
                           <FormGroup>
                              <input type="password" placeholder='Password' id='password' onChange={handleChange} required />
                           </FormGroup>
                           <Button className='btn secondary__btn auth__btn' type='submit'>Login</Button>
                        </Form>
                        <p>Don't have an account? <Link to='/register'>Create</Link></p>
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

export default Login