
import { Suspense } from "react";
import useNearViewport from "../hooks/useNearViewport.js";

const LazyMount = ({
                       children,
                       minHeight = "100vh",
                       rootMargin = "800px",
                   }) => {
    const { ref, shouldLoad } = useNearViewport(rootMargin);

    return (
        <div
            ref={ref}
            style={{
                minHeight,
                backgroundColor: "black",
            }}
        >
            {shouldLoad && (
                <Suspense
                    fallback={
                        <div
                            style={{
                                minHeight,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "white",
                            }}
                        >
                            Loading...
                        </div>
                    }
                >
                    {children}
                </Suspense>
            )}
        </div>
    );
};

export default LazyMount;