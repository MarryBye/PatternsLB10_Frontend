import React from "react";
import throttle from "lodash.throttle";
import { Button } from "./ui/button";

const ThrottleButton: React.FC<{ onClick: () => void; wait: number; children: React.ReactNode }> = ({ onClick, wait, children }) => {
    const throttledClick = throttle(onClick, wait);

    return (
        <Button onClick={throttledClick}>
            {children}
        </Button>
    );
};

export default ThrottleButton;
