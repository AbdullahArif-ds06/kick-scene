import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'

/**
 * All pages live here. Navbar + Footer come from <Layout>, so every
 * new page gets them automatically.
 *
 * To add a page later:
 *   1. create src/pages/About.jsx
 *   2. import it above
 *   3. add <Route path="about" element={<About />} /> below
 *   4. change the link in src/config/site.js from '/#about' to '/about'
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        {/* <Route path="services" element={<Services />} /> */}
        {/* <Route path="collection" element={<Collection />} /> */}
        {/* <Route path="contact" element={<Contact />} /> */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
