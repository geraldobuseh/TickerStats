// src/ScrollToAnchor.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToAnchor = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        // Wait for DOM to render before scrolling
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
        }, 100); 
      }
    }
  }, [location]);

  return null;
};

export default ScrollToAnchor;
// defaults