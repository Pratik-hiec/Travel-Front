import React, { useState, useEffect } from 'react'
import CommonSection from '../shared/CommonSection'
// import tourData from '../assets/data/tours'
import '../styles/tour.css'
import TourCard from './../shared/TourCard'
import SearchBar from './../shared/SearchBar'
import Newsletter from './../shared/Newsletter'
import { Col, Container, Row, Button, Input, Label } from 'reactstrap'
import useFetch from '../hooks/useFetch'
import { BASE_URL } from '../utils/config'

const Tours = () => {
   const [pageCount, setPageCount] = useState(0)
   const [page, setPage] = useState(0)
   const [sortBy, setSortBy] = useState('default')
   const [priceRange, setPriceRange] = useState([0, 5000])
   const [selectedCategory, setSelectedCategory] = useState('all')
   const [loading, setLoading] = useState(false)
   const [filteredTours, setFilteredTours] = useState([])
  
   //fetchin data//
   const { data: tours, loading: toursLoading, error } = useFetch(
      `${BASE_URL}/tours?page=${page}&category=${selectedCategory}`
   )
   const { data: tourCount } = useFetch(`${BASE_URL}/tours/search/getTourCount`)

   const categories = [
      'all',
      'cultural',
      'adventure',
      'historical',
      'beach',
      'mountain'
   ]

   useEffect(() => {
      const pages = Math.ceil(tourCount / 8)
      setPageCount(pages)
      window.scrollTo(0, 0)
   }, [page, tourCount])

   useEffect(() => {
      if (tours) {
         setLoading(true)
         let filtered = [...tours]

         // Filter by price range
         filtered = filtered.filter(tour =>
            tour.price >= priceRange[0] && tour.price <= priceRange[1]
         )

         // Sort tours
         switch (sortBy) {
            case 'price-low-high':
               filtered.sort((a, b) => a.price - b.price)
               break
            case 'price-high-low':
               filtered.sort((a, b) => b.price - a.price)
               break
            case 'rating':
               filtered.sort((a, b) => b.avgRating - a.avgRating)
               break
            default:
               break
         }

         setFilteredTours(filtered)
         setLoading(false)
      }
   }, [tours, priceRange, sortBy])

   const handlePriceChange = (value) => {
      setPriceRange(value)
   }

   const handleReset = () => {
      setSelectedCategory('all')
      setPriceRange([0, 5000])
      setSortBy('default')
      setPage(0)
   }

   const handleCategoryChange = (category) => {
      setSelectedCategory(category)
      setPage(0) // Reset to first page when changing category
   }

   return (
      <>
         <CommonSection title={"All Tours"} />
         <section>
            <Container>
               <Row>
                  <SearchBar />
               </Row>
            </Container>
         </section>

         <section className='pt-0'>
            <Container>
               <Row className='mb-4'>
                  <Col lg='3'>
                     <div className="tour__sidebar">
                        <div className="tour__filter-section">
                           <h5>Categories</h5>
                           <div className="category__list">
                              {categories.map((cat, index) => (
                                 <div
                                    key={index}
                                    className={`category__item ${selectedCategory === cat ? 'active' : ''}`}
                                    onClick={() => handleCategoryChange(cat)}
                                 >
                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                 </div>
                              ))}
                           </div>
                        </div>

                        <div className="tour__filter-section">
                           <h5>Price Range</h5>
                           <div className="price__range">
                              <div className="range__values">
                                 <span>${priceRange[0]}</span>
                                 <span>${priceRange[1]}</span>
                              </div>
                              <input
                                 type="range"
                                 min="0"
                                 max="5000"
                                 value={priceRange[1]}
                                 onChange={(e) => handlePriceChange([priceRange[0], parseInt(e.target.value)])}
                                 className="range__slider"
                              />
                           </div>
                        </div>

                        <Button
                           className="reset__filters"
                           onClick={handleReset}
                        >
                           Reset Filters
                        </Button>
                     </div>
                  </Col>

                  <Col lg='9'>
                     <div className="tour__sort-section mb-4">
                        <div className="sort__wrapper d-flex align-items-center gap-3">
                           <Label for="sortSelect">Sort by:</Label>
                           <Input
                              type="select"
                              id="sortSelect"
                              value={sortBy}
                              onChange={(e) => setSortBy(e.target.value)}
                           >
                              <option value="default">Default</option>
                              <option value="price-low-high">Price: Low to High</option>
                              <option value="price-high-low">Price: High to Low</option>
                              <option value="rating">Rating</option>
                           </Input>
                        </div>
                     </div>

                     {(loading || toursLoading) && (
                        <div className="loading__spinner">
                           <div className="spinner"></div>
                           <h5>Loading tours...</h5>
                        </div>
                     )}

                     {error && <h4 className='text-center pt-5'>{error}</h4>}

                     {!loading && !toursLoading && !error && (
                        <Row>
                           {filteredTours.length === 0 ? (
                              <div className="no__tours">
                                 <h4>No tours found matching your criteria</h4>
                                 <Button onClick={handleReset}>Reset Filters</Button>
                              </div>
                           ) : (
                              filteredTours.map(tour => (
                                 <Col lg='4' md='6' sm='6' className='mb-4' key={tour._id}>
                                    <TourCard tour={tour} />
                                 </Col>
                              ))
                           )}

                           <Col lg='12'>
                              <div className="pagination d-flex align-items-center justify-content-center mt-4 gap-3">
                                 {[...Array(pageCount).keys()].map(number => (
                                    <span
                                       key={number}
                                       onClick={() => setPage(number)}
                                       className={page === number ? 'active__page' : ''}
                                    >
                                       {number + 1}
                                    </span>
                                 ))}
                              </div>
                           </Col>
                        </Row>
                     )}
                  </Col>
               </Row>
            </Container>
         </section>
         <Newsletter />
      </>
   )
}

export default Tours