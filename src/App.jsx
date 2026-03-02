import { BrowserRouter } from 'react-router-dom'
import Toast from './components/global/Toast'
import AppRouter from './router'

export default function App() {
  return (
    <BrowserRouter>
      <Toast position="bottom-center"/>
      <AppRouter />
    </BrowserRouter>
  )
}