import { useContext } from "react";
import { recipecontext } from "../context/RecipeContext";
import { useNavigate, useParams } from "react-router-dom";
import FreeSplitText from "../components/FreeSplitText";
import ScrollFloat from "../components/AnimateOnScroll";
import { LazySplashCursor } from "../components/LazyPointerEffects";
import ShinyText from "../components/ShinyText";
import AnimateOnLoad from "@/components/AnimateOnLoad";
import GlareHover from "@/components/GlareHover";
import { toast } from "react-toastify";
import LikeButton from "@/components/LikeButton";
import Magnet from "@/components/Magnet";
import { unsplashSrcSet } from "@/lib/imageUtils";

const SingleRecipes = () => {
  const { data, setdata } = useContext(recipecontext);
  const param = useParams();
  const navigate = useNavigate();

  if (!data || !Array.isArray(data)) {
    return (
      <div className="text-white text-center mt-10 px-4 py-12 text-sm sm:text-base">
        <title>Loading Recipe | Recipe Vault</title>
        Loading…
      </div>
    );
  }

  const recipe = data.find((r) => r.id == param.id);

  if (!recipe) {
    return (
      <div className="text-white text-center mt-10 px-4 py-12 space-y-4">
        <title>Recipe Not Found | Recipe Vault</title>
        <meta name="description" content="This recipe could not be found in Recipe Vault." />
        <h1 className="text-2xl font-bold">Recipe not found.</h1>
        <button
          type="button"
          onClick={() => navigate("/recipes")}
          className="min-h-11 text-purple-300 hover:text-white underline text-sm sm:text-base"
        >
          Back to recipes
        </button>
      </div>
    );
  }

  const handleUpdateClick = () => {
    navigate(`/edit-recipe/${recipe.id}`);
  };

  const handleDeleteClick = () => {
    const filter = data.filter((r) => r.id !== recipe.id);
    localStorage.setItem("recipes", JSON.stringify(filter));
    setdata(filter);
    toast.success("Recipe Deleted Successfully!");
    navigate("/recipes");
  };

  const ingredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    image: recipe.image ? [recipe.image] : undefined,
    description: recipe.description || undefined,
    recipeIngredient: ingredients
      .filter((ing) => ing?.name)
      .map((ing) => [ing.quantity, ing.unit, ing.name].filter(Boolean).join(" ")),
    recipeInstructions: recipe.instruction || "",
    recipeCategory: recipe.category || undefined,
    author: {
      "@type": "Person",
      name: recipe.chef || "Recipe Vault",
    },
  };

  return (
    <article className="flex flex-col lg:flex-row justify-center mt-4 sm:mt-5 pt-4 sm:pt-5 px-4 pb-24 max-w-7xl mx-auto gap-8 lg:gap-10 min-w-0">
      <title>{`${recipe.title} | Recipe Vault`}</title>
      <meta
        name="description"
        content={recipe.description || `View the recipe for ${recipe.title} in Recipe Vault.`}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="leftpart w-full lg:w-1/2 flex flex-col gap-3 justify-start items-center p-2 lg:sticky lg:top-24 lg:self-start min-w-0">
        <Magnet padding={50} magnetStrength={30}>
          <div className="relative w-full max-w-md lg:max-w-none lg:w-full aspect-[4/5] max-h-[min(70vh,32rem)] m-2 sm:m-5 rounded-2xl overflow-hidden shadow-2xl group">
            <img
              className="w-full h-full object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
              src={recipe.image}
              srcSet={unsplashSrcSet(recipe.image)}
              sizes="(min-width: 1024px) 50vw, 100vw"
              width="800"
              height="1000"
              loading="lazy"
              alt={recipe.title ? `${recipe.title}` : "Recipe photo"}
            />

            <div className="absolute top-4 right-4 z-50">
              <LikeButton recipe={recipe} />
            </div>
          </div>
        </Magnet>

        <FreeSplitText
          tag="h1"
          text={recipe.title || "Untitled recipe"}
          className="italic text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 text-white text-center p-2 sm:p-3 tracking-tight leading-snug max-w-full"
          delay={50}
          from={{ opacity: 0, y: 50 }}
        />
      </div>

      <div className="rightpart flex flex-col gap-6 w-full lg:w-1/2 p-4 sm:p-8 lg:p-10 min-w-0">
        <LazySplashCursor />

        <section className="description">
          <h2 className="w-fit rounded-4xl border mb-3 border-white/20 bg-white/10 px-4 text-white backdrop-blur-lg">
            <ShinyText text="Description" speed={3} className="text-xl italic font-normal" />
          </h2>
          <ScrollFloat
            textClassName="text-white font-bold"
            scrollStart="top bottom"
            scrollEnd="bottom top"
            className="text-xm"
          >
            {recipe.description}
          </ScrollFloat>
        </section>

        <section className="ingredients">
          <h2 className="w-fit rounded-4xl border mb-4 border-white/20 bg-white/10 px-4 text-white backdrop-blur-lg">
            <ShinyText text="Ingredients" speed={3} className="text-xl italic font-normal" />
          </h2>
          <div className="opacity-90 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <AnimateOnLoad
              delay={0.5}
              from={{ opacity: 0, y: 30 }}
              duration={0.8}
            >
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-6 border border-white/20 overflow-x-auto">
                <table className="w-full text-left min-w-[280px] text-sm sm:text-base">
                  <caption className="sr-only">Ingredients for {recipe.title}</caption>
                  <thead>
                    <tr className="border-b border-white/20">
                      <th scope="col" className="p-2 text-white/90 font-semibold">Ingredient</th>
                      <th scope="col" className="p-2 text-white/90 font-semibold">Quantity</th>
                      <th scope="col" className="p-2 text-white/90 font-semibold">Unit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ingredients.map((ing, index) => (
                      <tr key={index} className="border-b border-white/10">
                        <td className="p-2 text-white">{ing.name}</td>
                        <td className="p-2 text-white">{ing.quantity}</td>
                        <td className="p-2 text-white">{ing.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AnimateOnLoad>
          </div>
        </section>

        <section className="instruction">
          <h2 className="w-fit rounded-4xl border mb-4 border-white/20 bg-white/10 px-4 text-white backdrop-blur-lg">
            <ShinyText text="Instructions" speed={3} className="text-xl italic font-normal" />
          </h2>
          <AnimateOnLoad delay={0.8} from={{ opacity: 0, y: 20 }} duration={0.6}>
            <div className="backdrop-blur-md rounded-2xl">
              <FreeSplitText
                tag="p"
                text={recipe.instruction || ""}
                splitBy="words"
                className="text-base sm:text-lg text-white/90 leading-relaxed"
                delay={30}
                from={{ opacity: 0, y: 20 }}
              />
            </div>
          </AnimateOnLoad>
        </section>

        <section className="recipecrafter">
          <h2 className="w-fit rounded-4xl border mb-4 border-white/20 bg-white/10 px-4 text-white backdrop-blur-lg">
            <ShinyText text="Recipe Crafter" speed={3} className="text-xl italic font-normal" />
          </h2>
          <FreeSplitText
            tag="p"
            text={`Chef. ${recipe.chef || "Unknown"} .`}
            splitBy="words"
            className="font-['Dancing_Script'] text-2xl sm:text-3xl text-white bg-clip-text font-bold mb-4 break-words"
            delay={200}
            from={{ opacity: 1, y: 20 }}
          />
        </section>

        <div className="buttons flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-6 w-full max-w-xl">
          <div className="w-full sm:w-[min(100%,180px)]">
            <GlareHover
              width="100%"
              height="48px"
              background="#059669"
              glareColor="#ffffff"
              borderRadius="8px"
              onClick={handleUpdateClick}
              ariaLabel="Update recipe"
            >
              <span className="text-white font-semibold text-sm sm:text-base px-2 text-center">Update Recipe</span>
            </GlareHover>
          </div>

          <div className="w-full sm:w-[min(100%,180px)]">
            <GlareHover
              width="100%"
              height="48px"
              background="#ff4e57db"
              glareColor="#ffffff"
              borderRadius="8px"
              onClick={handleDeleteClick}
              ariaLabel="Delete recipe"
            >
              <span className="text-white font-semibold text-sm sm:text-base px-2 text-center">Delete Recipe</span>
            </GlareHover>
          </div>
        </div>
      </div>
    </article>
  );
};

export default SingleRecipes;
