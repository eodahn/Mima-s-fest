import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { PublicLayout } from './institutional/layout/PublicLayout'
import { Home } from './institutional/home/Home'
import { ComingSoon } from './institutional/ComingSoon'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="*" element={<ComingSoon />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}