import { useState, useEffect } from 'react';
import Card from './components/Card.jsx';
import axios from 'axios';


export default function App() {

 const [popupData, setPopupData] = useState(null)
 const [tarjetas, setTarjetas] = useState([])
 useEffect(() => {
   axios.get('http://localhost:4000/tarjetas')
     .then(response => setTarjetas(response.data)) 
     .catch(error => console.error('error al obtener tarjetas'))
     
 }, [])


  return (
    <div>
      <div className='max-W-4x1 mx-auto py-10'>
        <h1 className='text-2x1 font-bold mb-6 text-center'>GALERIA DE IMAGENES</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
          {tarjetas.map((tarjetas) => (
            <Card 
              key={tarjetas.id} 
              {...tarjetas}
              onClick={() => setPopupData(tarjetas)}  
              />
          ))}
        </div>
      </div>
       {popupData && (
        <div className='fixed inset-0 bg-black/50 bg-opacityy-60 flex items-center justify-center z-50'>
          <div className='bg-white p-6 rounded-lg shadow-lg max-w-md relagtive animate-fade-in'>
            <button className='absolute top-2 right-3 rtext-gray-500 text-xl font-bold hover:text-black'onClick={() => setPopupData(null)} >&times;</button>
            <img className='w-full h-60 object-cover rounded' src={popupData.imagen} alt={popupData.titulo} />
            <h1 className='mt-4 text-xl font-bold'>{popupData.titulo}</h1>
            <p className='text-gray-700 mt-2'>{popupData.descripcion}</p>
            
          </div>
        </div>
       )}
    </div>

      
  )


}