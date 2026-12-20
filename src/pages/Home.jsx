import { Link, useNavigate } from "react-router-dom";
import { LazyImageTrail } from "../components/LazyPointerEffects";
import FlowingMenu from "../components/FlowingMenu";
import { motion } from "motion/react";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import GradientText from "@/components/GradientText";

const IMAGES = [
  "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&h=300&fit=crop",
];

const recipeCategories = [
  {
    link: "/recipes?category=breakfast",
    text: "Breakfast",
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&h=400&fit=crop",
  },
  {
    link: "/recipes?category=lunch",
    text: "Lunch",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
  },
  {
    link: "/recipes?category=high-tea",
    text: "Supper",
    image:
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&h=400&fit=crop",
  },
  {
    link: "/recipes?category=dinner",
    text: "Dinner",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop",
  },
];

const cards = [
  {
    to: "/recipes",
    icon: "📖",
    title: "Browse Recipes",
    text: "Explore the recipes saved in your cookbook",
  },
  {
    to: "/create",
    icon: "✨",
    title: "Add Your Recipes",
    text: "Write down your own recipes and keep them in one place",
  },
  {
    to: "/favorites",
    icon: "❤️",
    title: "Saved in Favorites ❤️",
    text: "Keep track of recipes you love",
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen">
      <title>Recipe Vault | Save and Cook Your Favorite Recipes</title>
      <meta
        name="description"
        content="Recipe Vault is a personal cookbook where you can save, browse, and organize your favorite recipes by meal."
      />

      <div className="fixed inset-0 z-0" aria-hidden="true">
        <LazyImageTrail items={IMAGES} variant={5} />
      </div>

      <div id="ui-content" className="relative z-10 px-4 py-6 sm:p-6 md:p-9 pb-28">
        <header>
          <div className="max-w-7xl mx-auto px-4 py-6 p-6 pt-0">
            <div className="z-20 font-bold text-white/80 text-center">
              <h1
                className="font-normal text-4xl sm:text-5xl md:text-6xl flex flex-col items-center justify-center gap-2 sm:gap-4 text-center italic pb-2 sm:pb-3"
                style={{ fontFamily: `'Pacifico', cursive` }}
              >
                <span>Welcome</span>
                <span className="text-white/80">to</span>
              </h1>

              <motion.div className="relative text-3xl sm:text-5xl md:text-6xl mx-2 sm:mx-4 flex flex-col items-center justify-center gap-3 text-center tracking-tighter max-w-full px-1">
                <LayoutTextFlip
                  text=""
                  words={["HomeChef Vault", "Tastebook", "The Flavor Room", "Daily Recipe Studio"]}
                />
              </motion.div>
              <div className="mt-1">
                <GradientText
                  colors={["#7639e8", "#878787", "#8b6cf5", "#fff", "#7639e8"]}
                  animationSpeed={8}
                  showBorder={false}
                  className="text-[0.65rem] sm:text-xs p-2 md:text-sm font-medium tracking-widest uppercase max-w-lg mx-auto leading-relaxed"
                >
                  A comforting space to save, cook, and craft your favorite recipes.
                </GradientText>
              </div>
            </div>
          </div>
        </header>

        <section
          aria-label="Recipe categories"
          className="w-full min-h-[260px] h-[38vh] sm:h-[44vh] md:h-[50vh] max-h-[520px] bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-6 border border-white/20 hover:bg-white/15"
        >
          <FlowingMenu items={recipeCategories} />
        </section>

        <section className="max-w-7xl mx-auto px-2 sm:px-4 py-10 sm:py-12" aria-label="Get started">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {cards.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="block cursor-pointer bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all hover:scale-105 hover:shadow-2xl"
              >
                <article>
                  <div className="text-4xl mb-4" aria-hidden="true">{card.icon}</div>
                  <h2 className="text-xl font-semibold text-white mb-2">{card.title}</h2>
                  <p className="text-white/80">{card.text}</p>
                </article>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/20 max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
                Start Your Culinary Journey
              </h2>
              <p className="text-white/80 mb-6 text-sm sm:text-base">
                Save your favorite recipes in your own cookbook and come back to them whenever you cook.
              </p>
              <button
                type="button"
                onClick={() => navigate("/create")}
                className="w-full sm:w-auto px-8 py-3.5 min-h-12 bg-linear-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-pink-500/50 transition-all hover:scale-105 active:scale-[0.98]"
              >
                Add Your First Recipe
              </button>
            </div>
          </div>
        </section>
      </div>

      <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:right-8 z-40">
        <button
          type="button"
          aria-label="Add Recipe"
          onClick={() => navigate("/create")}
          className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-linear-to-r from-pink-500 to-purple-600 text-white shadow-2xl hover:shadow-pink-500/50 focus-visible:ring-4 focus-visible:ring-pink-400/50 active:scale-95 transition-all duration-200 hover:scale-110"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7 sm:w-8 sm:h-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Home;
