import React from 'react'
import ServiceCard from './ServiceCard'
import { Col } from 'reactstrap'
import weatherImg from '../assets/images/weather.png'
import guideImg from '../assets/images/guide.png'
import customizationImg from '../assets/images/customization.png'

const servicesData = [
   {
      imgUrl: weatherImg,
      title: `Calculate Weather`,
      desc: `Stay prepared with accurate weather forecasts for your destination. Plan your activities and pack appropriately for your journey.`,
   },
   {
      imgUrl: guideImg,
      title: `Best Tour Guide`,
      desc: `Experience destinations like a local with our expert guides. Discover hidden gems and fascinating stories about each location.`,
   },
   {
      imgUrl: customizationImg,
      title: 'Customization',
      desc: `Create your perfect trip with our personalized travel planning. Tailor every detail to match your interests and preferences.`,
   },
]

const ServiceList = () => {
   return <>
      {
         servicesData.map((item, index) => (
            <Col lg='3' md='6' sm='12' className='mb-4' key={index}>
               <ServiceCard item={item} />
            </Col>))
      }
   </>

}

export default ServiceList