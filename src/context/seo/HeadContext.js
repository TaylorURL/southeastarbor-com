import { createContext } from 'react';

/** Filled by the build while it renders a page; absent in the browser. */
export const HeadContext = createContext(null);
