import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function useScrollRestoration() {
  const scrollRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    // use the url pathname as a unique storage key per page
    const scrollKey = `scroll-pos-${location.pathname}`;

    // restore the scroll position smoothly
    const savedScroll = sessionStorage.getItem(scrollKey);
    if (savedScroll) {
      setTimeout(() => {
        container.scrollTo({
          top: parseInt(savedScroll, 10),
          behavior: 'smooth' // smooth scroll applied here
        });
      }, 50);
    } else {
      container.scrollTo({ 
        top: 0, 
        behavior: 'smooth' 
      });
    }

    // save scroll position in real-time (debounced)
    let timeoutId;
    const handleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        sessionStorage.setItem(scrollKey, container.scrollTop.toString());
      }, 100);
    };

    container.addEventListener('scroll', handleScroll);

    // clean up the event listener when unmounting
    return () => {
      container.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [location.pathname]);

  // return the ref to attach to the scrollable div
  return scrollRef; 
}