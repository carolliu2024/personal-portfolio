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

    // Background color should be different depending on certain tags
    if (tag == "div") {
        backgroundColor = colors.div;
        // console.log("BACKGROUND COLOR:",backgroundColor);
    } else if ((tag == "a") || (tag=="button")) {
        backgroundColor = colors.text;
        color = colors.div;
    }
    const style = { backgroundColor: backgroundColor, color: color };
  
    return React.createElement(tag, { style, ...props }, children);
};