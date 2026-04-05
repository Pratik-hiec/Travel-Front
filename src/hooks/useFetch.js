import {useState, useEffect} from 'react'

const useFetch = (url) => {
   const [data, setData] = useState([])
   const [error, setError] = useState(null)
   const [loading, setLoading] = useState(false)

   useEffect(() => {
      const fetchData = async() => {
         setLoading(true)
         setError(null) // Reset error state before new fetch

         try {
            const res = await fetch(url, {
               credentials: 'include' // Include credentials for cross-origin requests
            })

            if(!res.ok) {
               throw new Error(`HTTP error! status: ${res.status} - ${res.statusText}`)
            }
            
            const result = await res.json()
            
            if (!result.success && result.message) {
               throw new Error(result.message)
            }
            
            setData(result.data)
            setLoading(false)
         } catch (err) {
            let errorMessage = 'Failed to fetch data'
            
            if (err instanceof TypeError && err.message === 'Failed to fetch') {
               errorMessage = 'Network error - Please check if the server is running'
            } else {
               errorMessage = err.message
            }
            
            setError(errorMessage)
            setLoading(false)
         }
      }

      fetchData()
   },[url])

   return {
      data,
      error,
      loading
   }
}

export default useFetch