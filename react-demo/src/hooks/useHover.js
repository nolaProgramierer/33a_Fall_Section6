// Custom hook for styling list components

import { useState } from "react";

function useHover() {
    const [isHovered, setIsHovered] = useState(false);

    const hoverHandlers = {
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
    };

    return [isHovered, hoverHandlers]
}

export default useHover;


