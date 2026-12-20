import { useContext } from 'react'
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { recipecontext } from '../context/RecipeContext';
import RecipeCard from '../components/Recipecard';
import { LazySplashCursor } from '../components/LazyPointerEffects';

import ScrollFloat from "../components/AnimateOnScroll";
import BlurCard from '@/components/BlurCard';

const aliases = {
  "high-tea": ["high-tea", "high tea", "supper"],
  supper: ["high-tea", "high tea", "supper"],
};

const normalize = (value) => String(value || "").trim().toLowerCase().replace(/_/g, "-");

const Recipes = () => {
  const navigate = useNavigate();
  const { data } = useContext(recipecontext);
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const wanted = normalize(category);
  const accepted = aliases[wanted] || [wanted];

  const recipes = wanted
    ? data.filter((recipe) => accepted.includes(normalize(recipe.category)))
    : data;

  const heading = category
    ? `${category.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} Recipes`
    : "Recipes";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-28 sm:pb-32 min-w-0">
      <title>{`${heading} | Recipe Vault`}</title>
      <meta
        name="description"
        content={
          category
            ? `Browse ${category.replace(/-/g, " ")} recipes saved in Recipe Vault.`
            : "Browse all recipes saved in your Recipe Vault cookbook."
        }
      />
      <LazySplashCursor />
      <ScrollFloat
        textClassName="text-white  font-bold"
        scrollStart="top bottom"
        scrollEnd="bottom top"
        className="text-xm p-6 sm:p-8"
      >
        <h1
          className="text-4xl sm:text-[3rem] md:text-5xl font-bold text-white text-center px-2 capitalize"
          style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}
        >
          {heading}
        </h1>
        <p className="text-white/90 text-center mt-2 font-medium text-sm sm:text-base px-2" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.8)' }}>
          Discover and share amazing recipes
        </p>
        {category && (
          <p className="text-center mt-3">
            <Link to="/recipes" className="inline-flex items-center min-h-11 text-purple-200 underline underline-offset-4">
              Show all recipes
            </Link>
          </p>
        )}
      </ScrollFloat>

      <section aria-label="Recipe list" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 justify-items-stretch">
        {recipes.length > 0 ? (
          recipes.map((recipe, index) => (
            <BlurCard
              key={recipe.id}
              delay={index * 10}
              direction="bottom"
              className="w-full flex justify-center sm:justify-start"
            >
              <RecipeCard recipe={recipe} />
            </BlurCard>
          ))
        ) : (
          <p className="text-white/80 col-span-full text-center py-12 text-sm sm:text-base">
            {category ? "No recipes in this category yet." : "No recipes yet."}
          </p>
        )}
      </section>

      <div className="Add-Button fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-9 sm:right-10 z-40">
        <button
          type="button"
          aria-label="Create recipe"
          onClick={() => navigate("/create")}
          className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-linear-to-r from-pink-500 to-purple-600 text-white
             shadow-lg hover:bg-indigo-700 focus-visible:ring-2
             focus-visible:ring-gray-50 active:scale-95 transition min-h-11 min-w-11"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-9 h-9 sm:w-10 sm:h-10"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default Recipes
