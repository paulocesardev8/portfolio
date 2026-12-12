import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';

export const display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--ff-display', display: 'swap' });
export const body = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--ff-body', display: 'swap' });
export const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--ff-mono', display: 'swap' });

export const fontVars = `${display.variable} ${body.variable} ${mono.variable}`;
