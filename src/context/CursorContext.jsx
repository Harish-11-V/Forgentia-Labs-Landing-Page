import React, { createContext, useContext, useState } from 'react';

const CursorContext = createContext();

export const CursorProvider = ({ children }) => {
    // 'default' = Orange (for Dark bg), 'light' = Navy (for White bg)
    const [cursorVariant, setCursorVariant] = useState('default');

    return (
        <CursorContext.Provider value={{ cursorVariant, setCursorVariant }}>
            {children}
        </CursorContext.Provider>
    );
};

export const useCursor = () => useContext(CursorContext);
