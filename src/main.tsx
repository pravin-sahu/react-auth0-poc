import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Auth0Provider } from '@auth0/auth0-react'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
  <Auth0Provider
      domain="dev-f61fvtyov51l4g6w.us.auth0.com"
      clientId="tGEujAdVPTodD7JCUlk1iK2YXK55ZOt8"
      
      authorizationParams={{ redirect_uri: window.location.origin,
             audience: "https://my-api",
       
       }}
    >
      <App />
    </Auth0Provider>
    </BrowserRouter>
  </StrictMode>,
)
