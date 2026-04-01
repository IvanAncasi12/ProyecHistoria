import axios from 'axios'

const clean = (value) => value?.trim() || ''

const API_BASE = clean(import.meta.env.VITE_API_V2_ADMIN) || 'https://apiadministrador.upea.bo/api/v2'
const API_TOKEN = clean(import.meta.env.VITE_TOKEN_ADMIN)
const UPLOADS_URL = clean(import.meta.env.VITE_UPLOADS_URL) || 'https://apiadministrador.upea.bo'
const INSTITUCION_ID = clean(import.meta.env.VITE_ID_SERVICIO_ADMIN) || '40'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
})

api.interceptors.request.use(config => {  
  if (API_TOKEN) {
    config.headers.Authorization = `Bearer ${API_TOKEN}`
  }    
  return config
})

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      console.error('Token API inválido - Revisar VITE_TOKEN_ADMIN en .env')
    } 
    else if (error.response?.status === 403) {
      console.error('[API 403] Acceso denegado - Permisos insuficientes')
    } else if (error.response?.status === 404) {
      console.warn('Endpoint no encontrado:', error.config.url)
    } else if (error.response?.status >= 500) {
      console.error('Error del servidor API:', error.response.status)
    }
    else if (error.code === 'ERR_NETWORK') {
      console.error('[API Network] Error de red - Verifica tu conexión o CORS:', error.config.url)
    }
    return Promise.reject(error)
  }
)

api.uploadsUrl = UPLOADS_URL
api.institucionId = INSTITUCION_ID
api.clean = clean

api.getImageUrl = (filename) => {
  if (!filename) return ''
  const base = UPLOADS_URL.endsWith('/') ? UPLOADS_URL.slice(0, -1) : UPLOADS_URL
  const file = filename.startsWith('/') ? filename : `/${filename}`
  return `${base}${file}`
}

export default api