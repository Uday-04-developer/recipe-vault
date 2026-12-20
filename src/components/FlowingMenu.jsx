import React from "react";
import { Link } from "react-router-dom";

const animationOptions = {
  duration: 600,
  easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  fill: "forwards",
};

function FlowingMenu({ items = [] }) {
  return (
    <div className="w-full h-full overflow-hidden">
      <nav className="flex flex-col h-full m-0 p-0">
        {items.map((item, idx) => (
          <MenuItem key={idx} {...item} />
        ))}
      </nav>
    </div>
  );
}

function MenuItem({ link, text, image }) {
  const itemRef = React.useRef(null);
  const marqueeRef = React.useRef(null);
  const marqueeInnerRef = React.useRef(null);
  const runningRef = React.useRef([]);

  const play = (pairs) => {
    runningRef.current.forEach((animation) => animation.cancel());
    runningRef.current = pairs.map(([element, frames]) =>
      element.animate(frames, animationOptions)
    );
  };

  const findClosestEdge = (mouseX, mouseY, width, height) => {
    const topEdgeDist = (mouseX - width / 2) ** 2 + mouseY ** 2;
    const bottomEdgeDist = (mouseX - width / 2) ** 2 + (mouseY - height) ** 2;
    return topEdgeDist < bottomEdgeDist ? "top" : "bottom";
  };

  const handleMouseEnter = (ev) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current)
      return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(
      ev.clientX - rect.left,
      ev.clientY - rect.top,
      rect.width,
      rect.height
    );

    const from = edge === "top" ? "-101%" : "101%";
    const innerFrom = edge === "top" ? "101%" : "-101%";

    play([
      [marqueeRef.current, [{ transform: `translateY(${from})` }, { transform: "translateY(0%)" }]],
      [marqueeInnerRef.current, [{ transform: `translateY(${innerFrom})` }, { transform: "translateY(0%)" }]],
    ]);
  };

  const handleMouseLeave = (ev) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current)
      return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(
      ev.clientX - rect.left,
      ev.clientY - rect.top,
      rect.width,
      rect.height
    );

    const to = edge === "top" ? "-101%" : "101%";
    const innerTo = edge === "top" ? "101%" : "-101%";

    play([
      [marqueeRef.current, [{ transform: getComputedStyle(marqueeRef.current).transform }, { transform: `translateY(${to})` }]],
      [marqueeInnerRef.current, [{ transform: getComputedStyle(marqueeInnerRef.current).transform }, { transform: `translateY(${innerTo})` }]],
    ]);
  };

  const repeatedMarqueeContent = Array.from({ length: 4 }).map((_, idx) => (
    <React.Fragment key={idx}>
      <span className="text-[#060010] uppercase font-normal leading-[1.2] py-1 px-2 sm:px-3 text-[clamp(0.875rem,3.5vw,2.5rem)]">
        {text}
      </span>
      <div
        className="w-[min(200px,42vw)] h-[min(7vh,52px)] my-4 sm:my-8 mx-2 sm:mx-[2vw] p-[1em_0] rounded-[50px] bg-cover bg-center shrink-0"
        style={{ backgroundImage: `url(${image})` }}
      />
    </React.Fragment>
  ));

  return (
    <div
      className="flex-1 relative overflow-hidden text-center shadow-[0_-1px_0_0_#fff]"
      ref={itemRef}
    >
      <Link
        className="flex items-center justify-center h-full min-h-[3.25rem] sm:min-h-[3.5rem] relative cursor-pointer uppercase no-underline font-semibold text-white text-[clamp(0.95rem,3.8vw,2.75rem)] px-2 hover:text-[#060010] focus:text-white focus-visible:text-[#060010] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
        to={link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {text}
      </Link>

      <div
        className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none bg-white"
        style={{ transform: "translateY(101%)" }}
        aria-hidden="true"
        ref={marqueeRef}
      >
        <div className="h-full w-[200%] flex" ref={marqueeInnerRef}>
          <div className="flex items-center relative h-full w-[200%] will-change-transform animate-[marquee_15s_linear_infinite]">
            {repeatedMarqueeContent}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlowingMenu;
