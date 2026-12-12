import lottie from "lottie-web";
import { useEffect, useRef } from "react";

export default function LottiePlayer({ animationData, animationPath, width = "100%", height = "100%" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let instance = null;
    let cancelled = false;

    const mount = (data) => {
      if (cancelled || !el) return;
      instance = lottie.loadAnimation({
        container: el,
        renderer: "svg",
        loop: true,
        autoplay: true,
        animationData: data,
        rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
      });
    };

    if (animationData) {
      mount(structuredClone ? structuredClone(animationData) : JSON.parse(JSON.stringify(animationData)));
    } else if (animationPath) {
      fetch(encodeURI(animationPath))
        .then((res) => res.json())
        .then((resData) => mount(resData))
        .catch((err) => console.error("Error loading lottie animation:", err));
    }

    return () => {
      cancelled = true;
      if (instance) instance.destroy();
    };
  }, [animationPath, animationData]);

  return (
    <div
      ref={containerRef}
      style={{ width, height, display: "flex", alignItems: "center", justifyContent: "center" }}
    />
  );
}
