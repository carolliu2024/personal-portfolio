'use client'
import React, { useState } from 'react';
import { useMode } from './darkcontext';

// T extends ElementType = T can be any valid HTML element type (e.g. "div")
// extends React.HTMLProps<T> = DarkElementProps inherits HTML attributes for element type T (e.g. href for <a> tags)
interface DarkElementProps<T extends React.ElementType> extends React.HTMLProps<T> {
    children: React.ReactNode;
    tag: T;
}

// Generalized version of commented out functions below
export const DarkElement = <T extends React.ElementType>({ tag, children, ...props }: DarkElementProps<T>) => {
    const { colors } = useMode();
    let backgroundColor = colors.body;
    let color = colors.text;
    if (tag == "div") {
        backgroundColor = colors.div;
    } else if (tag == "a") {
        backgroundColor = colors.text;
        color = colors.div;
    }
    const style = { backgroundColor: backgroundColor, color: color };
  
    return React.createElement(tag, { style, ...props }, children);
};

// export const DarkScreen: React.FC<DarkScreenProps> = ({ children , className}) => {
//     // Add state for user preference: dark mode, or not dark mode
//     const { colors} = useMode();

//     return (
//         <body style={{backgroundColor: colors.body, color:colors.text}} className={className}>
//             {children}
//         </body>
//     )
// }

// export const DarkDiv: React.FC<DarkScreenProps> = ({ children , className, id}) => {
//     // Add state for user preference: dark mode, or not dark mode
//     const { colors} = useMode();

//     return (
//         <div style={{backgroundColor: colors.div, color:colors.text}} className={className} id={id}>
//             {children}
//         </div>
//     )
// }
