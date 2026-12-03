// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.

import crayon from './crayon.mjs';
import nordic from './nordic.mjs';
import cosmos from './cosmos.mjs';
import chalk from './chalk.mjs';
import minimal from './minimal.mjs';

export const THEMES = Object.fromEntries([crayon, nordic, cosmos, chalk, minimal].map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'crayon';
