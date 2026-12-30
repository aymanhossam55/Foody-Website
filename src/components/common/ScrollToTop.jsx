import { useEffect } from "react";
import { useLocation } from "react-router";

// Scroll to the top when navigating to a new route (SPA links keep the scroll).
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default ScrollToTop;
