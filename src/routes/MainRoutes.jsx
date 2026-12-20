import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'

const Home = lazy(() => import('../pages/Home'))
const About = lazy(() => import('../pages/About'))
const Recipes = lazy(() => import('../pages/Recipes'))
const Create = lazy(() => import('../pages/Create'))
const SingleRecipes = lazy(() => import('../pages/SingleRecipes'))
const Update = lazy(() => import('@/pages/Update'))
const PageNotFound = lazy(() => import('@/pages/PageNotFound'))
const Favorites = lazy(() => import('@/pages/Fav'))

const MainRoutes = () => {
  return (
    <main className="min-w-0">
      <Suspense fallback={<p className="text-center text-white py-16" role="status">Loading…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/details/:id" element={<SingleRecipes />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/create" element={<Create />} />
          <Route path="/edit-recipe/:id" element={<Update />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Suspense>
    </main>
  )
}

export default MainRoutes
