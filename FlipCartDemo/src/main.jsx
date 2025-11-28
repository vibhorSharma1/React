import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import PriceCards from './PriceCards'
import ThreeDCardEffect from './ThreeDCardEffect'
import DigitalWatch from './DigitalWatch'
import CircleEffect from './Component/CircleEffect'
import ProfileCard from './ProfileCard'
import NavBar from './NavBar'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <PriceCards></PriceCards> */}
    <CircleEffect></CircleEffect>
    
  </StrictMode>,
)
