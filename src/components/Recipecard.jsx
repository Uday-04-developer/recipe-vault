import { Link } from "react-router-dom";
import ShinyText from "./ShinyText";
import Magnet from "./Magnet";
import BlurCard from "./BlurCard";
import { unsplashSrcSet } from "@/lib/imageUtils";

const Recipecard = (props) => {
  const { id, image, title, chef, description } = props.recipe;
  const summary = description || "";
  return (
    <BlurCard
      delay={100}
      direction="bottom"
      className="w-full max-w-md mx-auto sm:mx-0"
    >
      <Magnet padding={50} disabled={false} magnetStrength={20} wrapperClassName="w-full">
        <article className="card w-full max-w-md">
          <Link
            to={`/recipes/details/${id}`}
            className="w-full p-4 sm:p-6 m-0 sm:m-1 overflow-hidden rounded-2xl
            cursor-pointer
            shadow-xl shadow-white/30
            transition-all duration-300 ease-out
            hover:scale-103
            hover:shadow-2xl hover:shadow-purple-500/40
            flex flex-col min-h-[420px] sm:h-[500px] bg-white/8 backdrop-blur-md"
          >
            <div className="shrink-0 mb-4">
              <img
                className="w-full h-[180px] object-cover object-bottom rounded-2xl"
                src={image}
                srcSet={unsplashSrcSet(image)}
                sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
                width="400"
                height="180"
                loading="lazy"
                alt={title ? `${title}` : "Recipe photo"}
              />
            </div>

            <div className="flex flex-col grow">
              <h2 className="text-xl font-bold mb-3 text-white text-center line-clamp-2 min-h-12">
                {title}
              </h2>

              <div className="grow mb-3 overflow-y-auto">
                <div className="Description-inshort text-sm text-zinc-300 leading-relaxed">
                  <ShinyText
                    text={
                      summary.slice(0, 120) +
                      (summary.length > 120 ? "..." : "")
                    }
                    disabled={false}
                    speed={3}
                    className="text-sm italic font-normal"
                  />
                  <small className="text-blue-300 hover:text-blue-200 opacity-100 font-medium cursor-alias ml-1">
                    more
                  </small>
                </div>
              </div>

              <div className="shrink-0 mt-auto">
                <p className="text-sm font-semibold text-right text-white italic">
                  {chef}
                </p>
                <p className="text-sm font-semibold text-right text-red-300 italic">
                  — Chef
                </p>
              </div>
            </div>
          </Link>
        </article>
      </Magnet>
    </BlurCard>
  );
};

export default Recipecard;
