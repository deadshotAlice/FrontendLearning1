
import { useEffect, useRef, useState } from "react";

const useNearViewport = (rootMargin = "800px") => {
    const ref = useRef(null);
    const [shouldLoad, setShouldLoad] = useState(
        () => typeof window !== "undefined" && !("IntersectionObserver" in window)
    );
    useEffect(() => {
        if (shouldLoad) {
            return;
        }

        const element = ref.current;

        if (!element) {
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoad(true);


                    observer.disconnect();
                }
            },
            {
                rootMargin,
                threshold: 0,
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [rootMargin, shouldLoad]);

    return {
        ref,
        shouldLoad,
    };
};

export default useNearViewport;