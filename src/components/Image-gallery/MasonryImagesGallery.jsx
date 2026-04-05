import React, { useState, useEffect } from 'react'
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry'
import galleryImages from './galleryImage'

const imageDescriptions = [
   "Beautiful lagoon with traditional boat surrounded by limestone cliffs",
   "Serene sunset view over the ocean with a person relaxing on a float",
   "Mountain climber on a snowy peak with stunning mountain range backdrop",
   "Hiker overlooking a majestic mountain landscape",
   "Person enjoying a peaceful moment on a scenic viewpoint",
   "Historic cathedral in Krakow's main square with an instant camera",
   "Adventurer standing on a mountain peak with panoramic views",
   "Sunset relaxation on the ocean with calming waves"
]

const MasonryImagesGallery = () => {
   const [selectedImg, setSelectedImg] = useState(null)
   const [loadedImages, setLoadedImages] = useState([])

   useEffect(() => {
      console.log('Gallery Images:', galleryImages)
   }, [])

   const handleImageLoad = (index) => {
      setLoadedImages(prev => [...prev, index])
      console.log(`Image ${index} loaded successfully`)
   }

   if (!galleryImages || galleryImages.length === 0) {
      return <div className="no-images">No images available in the gallery</div>
   }

   return (
      <>
         <ResponsiveMasonry columnsCountBreakPoints={{350:1, 768:2, 992:4}}>
            <Masonry gutter='1rem'>
               {
                  galleryImages.map((item, index) => (
                     <div 
                        className="masonry__img-container" 
                        key={index}
                        onClick={() => setSelectedImg(index)}
                     >
                        <img 
                           className='masonry__img' 
                           src={item} 
                           alt={imageDescriptions[index]}
                           onLoad={() => handleImageLoad(index)}
                           onError={(e) => {
                              console.error(`Error loading image ${index}:`, e)
                              e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found'
                           }}
                           style={{
                              width: '100%',
                              display: 'block',
                              borderRadius: '10px',
                              opacity: loadedImages.includes(index) ? 1 : 0,
                              transition: 'opacity 0.3s ease'
                           }}
                        />
                        <div className="image__overlay">
                           <p>{imageDescriptions[index]}</p>
                        </div>
                     </div>
                  ))
               }
            </Masonry>
         </ResponsiveMasonry>

         {selectedImg !== null && (
            <div className="image__modal" onClick={() => setSelectedImg(null)}>
               <img 
                  src={galleryImages[selectedImg]} 
                  alt={imageDescriptions[selectedImg]}
                  onClick={e => e.stopPropagation()}
               />
               <p>{imageDescriptions[selectedImg]}</p>
            </div>
         )}
      </>
   )
}

export default MasonryImagesGallery