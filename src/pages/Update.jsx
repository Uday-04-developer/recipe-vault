import { useEffect, useContext } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { recipecontext } from "../context/RecipeContext";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "motion/react";
import ShinyText from "@/components/ShinyText";
import ScrollFloat from "@/components/AnimateOnScroll";
import Magnet from "@/components/Magnet";
import BlurCard from "@/components/BlurCard";
import { LazyImageTrail } from "@/components/LazyPointerEffects";
import RecipeImageInput from "@/components/RecipeImageInput.jsx";
import { isValidRecipeImageRef } from "@/lib/imageUtils.js";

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

const requiredText = (message) => ({
  validate: (value) => (typeof value === "string" && value.trim() !== "") || message,
});

const fieldClass =
  "w-full p-4 min-h-11 bg-black/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/40 transition-all duration-300 backdrop-blur-sm";

const ErrorText = ({ id, message }) =>
  message ? (
    <p id={id} className="text-red-300 text-sm mt-2 text-left" role="alert">
      {message}
    </p>
  ) : null;

const Update = () => {
  const navigate = useNavigate();
  const { data, setdata } = useContext(recipecontext);
  const { id } = useParams();

  const recipeToUpdate = data.find((recipe) => recipe.id === id);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: recipeToUpdate || {
      title: "",
      image: "",
      description: "",
      instruction: "",
      category: "",
      chef: "",
      ingredients: [{ name: "", quantity: "", unit: "" }],
    },
  });

  useEffect(() => {
    if (recipeToUpdate) {
      reset(recipeToUpdate);
    }
  }, [recipeToUpdate, reset]);

  const SubmitHandler = (updatedRecipeData) => {
    updatedRecipeData.id = id;
    updatedRecipeData.ingredients = (updatedRecipeData.ingredients || []).filter((item) => item?.name?.trim());

    const updatedArray = data.map((recipe) =>
      recipe.id === id ? updatedRecipeData : recipe
    );
    setdata(updatedArray);
    localStorage.setItem("recipes", JSON.stringify(updatedArray));

    toast.success("Recipe Updated Successfully!");
    navigate(`/recipes/details/${id}`);
  };

  const { fields, append, remove } = useFieldArray({
    control,
    name: "ingredients",
    rules: {
      validate: (items) =>
        (Array.isArray(items) && items.some((item) => item?.name?.trim())) ||
        "Add at least one ingredient with a name",
    },
  });

  const ingredientError = errors.ingredients?.root?.message || errors.ingredients?.message;

  if (!recipeToUpdate) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <title>Recipe Not Found | Recipe Vault</title>
        <meta name="description" content="This recipe could not be found in Recipe Vault." />
        <h1>
          <ShinyText
            text="Recipe not found"
            speed={1}
            className="text-2xl text-white"
          />
        </h1>
        <button
          type="button"
          onClick={() => navigate("/recipes")}
          className="min-h-11 px-4 text-purple-200 underline"
        >
          Back to recipes
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-linear-to-br from-purple-900/20 via-black to-pink-900/20">
      <title>{`Update ${recipeToUpdate.title} | Recipe Vault`}</title>
      <meta name="description" content={`Edit the recipe ${recipeToUpdate.title} in Recipe Vault.`} />
      <div className="fixed inset-0 z-0 bg-linear-to-br from-purple-900/20 via-black to-pink-900/20" aria-hidden="true">
        <LazyImageTrail items={IMAGES} variant={5} />
      </div>
      <div className="relative z-10 w-full max-w-4xl px-4 py-6 sm:px-6 md:px-8 pb-24 min-w-0">
        <ScrollFloat
          textClassName="text-white font-bold"
          scrollStart="top bottom"
          scrollEnd="bottom top"
          className="text-center mb-8"
        >
          <motion.div
            className="text-center mb-8 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>
              <ShinyText
                text="Update Recipe"
                disabled={false}
                speed={3}
                className="text-3xl md:text-5xl font-bold bg-linear-to-r from-purple-500 to-pink-500 bg-clip-text block mb-2"
              />
            </h1>

            <motion.p
              className="text-gray-300 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Updating:{" "}
              <span className="text-white font-semibold">{recipeToUpdate.title}</span>
            </motion.p>
          </motion.div>
        </ScrollFloat>

        <form onSubmit={handleSubmit(SubmitHandler)} noValidate>
          <BlurCard
            delay={200}
            direction="bottom"
            className="w-full text-center mb-8 p-4 sm:p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
                  <ShinyText text="Recipe Title" speed={3} className="text-2xl" />
                </label>
                <input
                  id="title"
                  type="text"
                  {...register("title", requiredText("Title is required"))}
                  placeholder="Enter title of Recipe"
                  aria-invalid={errors.title ? "true" : "false"}
                  aria-describedby={errors.title ? "title-error" : undefined}
                  className={fieldClass}
                />
                <ErrorText id="title-error" message={errors.title?.message} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <p id="recipe-photo-label" className="block text-sm font-medium text-gray-300 mb-2 text-center sm:text-left">
                  <ShinyText text="Recipe photo" speed={3} className="text-2xl" />
                </p>
                <div aria-labelledby="recipe-photo-label">
                  <Controller
                    name="image"
                    control={control}
                    rules={{
                      required: "Add a recipe photo",
                      validate: (v) =>
                        isValidRecipeImageRef(v) ||
                        "Choose a gallery image, upload, or paste a valid image URL",
                    }}
                    render={({ field, fieldState }) => (
                      <RecipeImageInput
                        value={field.value || ""}
                        onChange={field.onChange}
                        error={fieldState.error?.message}
                      />
                    )}
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                  <ShinyText text="Description" speed={3} className="text-2xl" />
                </label>
                <textarea
                  id="description"
                  {...register("description", requiredText("Description is required"))}
                  placeholder="Describe your amazing recipe..."
                  rows="3"
                  aria-invalid={errors.description ? "true" : "false"}
                  aria-describedby={errors.description ? "description-error" : undefined}
                  className={`${fieldClass} resize-none`}
                />
                <ErrorText id="description-error" message={errors.description?.message} />
              </motion.div>

              <motion.fieldset
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-black/30 p-4 sm:p-6 rounded-2xl border border-purple-500/20"
              >
                <legend className="block text-sm font-medium text-gray-300 mb-2">
                  <ShinyText text="Ingredients" speed={3} className="text-2xl font-bold" />
                </legend>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-300">{fields.length} items</span>
                </div>

                <AnimatePresence>
                  {fields.map((field, index) => (
                    <motion.div
                      key={field.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3 p-3 bg-black/40 rounded-lg hover:bg-black/60 transition-colors"
                    >
                      <div className="flex gap-2 w-full sm:w-auto shrink-0">
                        <label htmlFor={`ingredient-qty-${index}`} className="sr-only">Quantity for ingredient {index + 1}</label>
                        <input
                          id={`ingredient-qty-${index}`}
                          {...register(`ingredients.${index}.quantity`, {
                            required: "Quantity is required",
                          })}
                          placeholder="Qty"
                          type="number"
                          aria-invalid={errors.ingredients?.[index]?.quantity ? "true" : "false"}
                          className="w-full sm:w-20 min-h-11 p-2 bg-black/50 border border-gray-600 rounded-lg text-white text-center focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30"
                        />
                        <label htmlFor={`ingredient-unit-${index}`} className="sr-only">Unit for ingredient {index + 1}</label>
                        <input
                          id={`ingredient-unit-${index}`}
                          {...register(`ingredients.${index}.unit`)}
                          placeholder="Unit"
                          className="w-full sm:w-24 min-h-11 p-2 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-300 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30"
                        />
                      </div>
                      <label htmlFor={`ingredient-name-${index}`} className="sr-only">Name for ingredient {index + 1}</label>
                      <input
                        id={`ingredient-name-${index}`}
                        {...register(`ingredients.${index}.name`)}
                        placeholder="Ingredient Name"
                        className="flex-1 min-h-11 min-w-0 p-2 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-300 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30"
                      />
                      <Magnet padding={20} magnetStrength={30}>
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="p-2.5 self-end sm:self-auto text-red-300 hover:text-red-200 hover:bg-red-500/10 rounded-lg transition-all duration-200 min-h-11 min-w-11 flex items-center justify-center"
                          aria-label={`Remove ingredient ${index + 1}`}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </Magnet>
                      {errors.ingredients?.[index]?.quantity && (
                        <p className="text-red-300 text-sm sm:basis-full" role="alert">
                          {errors.ingredients[index].quantity.message}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
                <ErrorText id="ingredients-error" message={ingredientError} />

                <Magnet padding={30} magnetStrength={20}>
                  <button
                    type="button"
                    onClick={() => append({ name: "", quantity: "", unit: "" })}
                    className="w-full p-2 py-3 min-h-11 bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Ingredient
                  </button>
                </Magnet>
              </motion.fieldset>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <label htmlFor="instruction" className="block text-sm font-medium text-gray-300 mb-2">
                  <ShinyText text="Instructions" speed={3} className="text-2xl" />
                </label>
                <textarea
                  id="instruction"
                  {...register("instruction", requiredText("Instructions are required"))}
                  placeholder="Step-by-step instructions..."
                  rows="4"
                  aria-invalid={errors.instruction ? "true" : "false"}
                  aria-describedby={errors.instruction ? "instruction-error" : undefined}
                  className={`${fieldClass} resize-none`}
                />
                <ErrorText id="instruction-error" message={errors.instruction?.message} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-2">
                  <ShinyText text="Category" speed={3} className="text-2xl" />
                </label>
                <select
                  id="category"
                  {...register("category", { required: "Category is required" })}
                  aria-invalid={errors.category ? "true" : "false"}
                  aria-describedby={errors.category ? "category-error" : undefined}
                  className={`${fieldClass} appearance-none`}
                >
                  <option value="" disabled className="bg-gray-800">Select a Category</option>
                  {recipeToUpdate.category && recipeToUpdate.category !== recipeToUpdate.category.toLowerCase() && (
                    <option value={recipeToUpdate.category} className="bg-gray-800">
                      {recipeToUpdate.category}
                    </option>
                  )}
                  <optgroup label="By Meal Type" className="bg-gray-800">
                    <option value="appetizer" className="bg-gray-800">Appetizer & Snack</option>
                    <option value="breakfast" className="bg-gray-800">Breakfast</option>
                    <option value="lunch" className="bg-gray-800">Lunch</option>
                    <option value="dinner" className="bg-gray-800">Dinner</option>
                    <option value="high-tea" className="bg-gray-800">Supper</option>
                    <option value="dessert" className="bg-gray-800">Dessert 🍰</option>
                    <option value="main-course" className="bg-gray-800">Main Course</option>
                    <option value="side-dish" className="bg-gray-800">Side Dish</option>
                  </optgroup>
                  <optgroup label="By Dish Type" className="bg-gray-800">
                    <option value="soup" className="bg-gray-800">Soup</option>
                    <option value="salad" className="bg-gray-800">Salad 🥗</option>
                    <option value="baking" className="bg-gray-800">Baking</option>
                    <option value="drink" className="bg-gray-800">Drink / Beverage 🍹</option>
                    <option value="sauce" className="bg-gray-800">Sauce / Condiment</option>
                  </optgroup>
                  <optgroup label="By Diet" className="bg-gray-800">
                    <option value="vegetarian" className="bg-gray-800">Vegetarian</option>
                    <option value="vegan" className="bg-gray-800">Vegan 🌱</option>
                    <option value="gluten-free" className="bg-gray-800">Gluten-Free</option>
                    <option value="keto" className="bg-gray-800">Keto</option>
                    <option value="healthy" className="bg-gray-800">Healthy</option>
                  </optgroup>
                  <optgroup label="By Cuisine" className="bg-gray-800">
                    <option value="indian" className="bg-gray-800">Indian</option>
                    <option value="italian" className="bg-gray-800">Italian 🍝</option>
                    <option value="mexican" className="bg-gray-800">Mexican</option>
                    <option value="chinese" className="bg-gray-800">Chinese</option>
                    <option value="american" className="bg-gray-800">American</option>
                  </optgroup>
                </select>
                <ErrorText id="category-error" message={errors.category?.message} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <label htmlFor="chef" className="block text-sm font-medium text-gray-300 mb-2">
                  <ShinyText text="Chef's Name" speed={3} className="text-2xl" />
                </label>
                <input
                  id="chef"
                  type="text"
                  {...register("chef", requiredText("Chef name is required"))}
                  placeholder="Enter name of Recipe Crafter..."
                  aria-invalid={errors.chef ? "true" : "false"}
                  aria-describedby={errors.chef ? "chef-error" : undefined}
                  className={fieldClass}
                />
                <ErrorText id="chef-error" message={errors.chef?.message} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="pt-6"
              >
                <Magnet padding={50} magnetStrength={15}>
                  <button
                    type="submit"
                    className="hover:shadow-2xl p-2 cursor-pointer hover:shadow-green-500/40 w-full py-4 min-h-11 bg-linear-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105"
                  >
                    <ShinyText
                      text="Update Recipe"
                      speed={2}
                      className="text-2xl text-white animate-pulse font-normal tracking-tighter"
                    />
                  </button>
                </Magnet>
              </motion.div>
            </div>
          </BlurCard>
        </form>
      </div>
    </div>
  );
};

export default Update;
