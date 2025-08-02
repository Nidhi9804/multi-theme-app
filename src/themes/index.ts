// src/themes/index.ts

export interface ThemeType {
    name: string;
    background: string;
    color: string;
    font: string;
    layout: 'vertical' | 'sidebar' | 'grid'; 
  }
  
  export const themes: Record<string, ThemeType> = {
    theme1: {
      name: 'theme1',
      background: '#ffffff',
      color: '#000000',
      font: 'Arial, sans-serif',
      layout: 'vertical',
      
    },
    theme2: {
      name: 'theme2',
      background: '#1e1e1e',
      color: '#ffffff',
      font: 'Georgia, serif',
      layout: 'sidebar', 
    },
    theme3: {
      name: 'theme3',
      background: '#f0e68c',
      color: '#4b0082',
      font: '"Pacifico", cursive',
      layout: 'grid',
    },
  };
  export type ThemeName = keyof typeof themes;
