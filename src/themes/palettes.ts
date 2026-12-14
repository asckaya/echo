import type { ThemeSpec } from './engine'

// prettier-ignore
export const palettes: Record<string, ThemeSpec> = {
  'ayu-dark': {
    accents: { 'data': ['#c2d94c', '#86b300'], 'healthcare': ['#f07178', '#f07171'], 'nlp': ['#ff8f40', '#ff7733'], 'robotics': ['#39bae6', '#41a6d9'], 'tooling': ['#95e6cb', '#4cbf99'], 'web-app': ['#e6b450', '#f29718'] },
    dark: {
      article: 0.15,
      cat: {
        'data': { bg: 'rgba(186,230,126,0.05)', border: '#c2d94c', color: '#c2d94c', glow: 'rgba(186,230,126, 0.15)' },
        'healthcare': { bg: 'rgba(242,135,121,0.05)', border: '#f07178', color: '#f07178', glow: 'rgba(242,135,121, 0.15)' },
        'nlp': { bg: 'rgba(255,167,89,0.05)', border: '#ff8f40', color: '#ff8f40', glow: 'rgba(255,167,89, 0.15)' },
        'robotics': { bg: 'rgba(115,208,255,0.05)', border: '#59c2ff', color: '#59c2ff', glow: 'rgba(115,208,255, 0.15)' },
        'tooling': { bg: 'rgba(149,230,203,0.05)', border: '#95e6cb', color: '#95e6cb', glow: 'rgba(149,230,203, 0.15)' },
        'web-app': { bg: 'rgba(255,204,102,0.05)', border: '#e6b450', color: '#e6b450', glow: 'rgba(255,204,102, 0.15)' },
      },
      // prettier-ignore
      colors: ['#0b0e14', 'rgba(255,255,255,0.1)', '#ff8f40', '#ff3333', '#3d424d', '#e1d6b0', '#59c2ff', '#3d424d', '#ffee99', '#39bae6', '#626a73', '#c2d94c', '#1a2026', '#b3b1ad', '#151a1e', '#ffb454'],
      pub: {
        'conference': { bg: 'rgba(89,194,255,0.15)', fg: '#59c2ff' },
        'default': { bg: 'rgba(144,153,171,0.15)', fg: '#626a73' },
        'demo': { bg: 'rgba(255,180,84,0.15)', fg: '#ffb454' },
        'journal': { bg: 'rgba(255,238,153,0.15)', fg: '#ffee99' },
        'preprint': { bg: 'rgba(194,217,76,0.15)', fg: '#c2d94c' },
        'workshop': { bg: 'rgba(255,238,153,0.15)', fg: '#ffee99' },
      },
      vars: { '--accent-color': '#e6b450', '--accent-light': 'rgba(230,180,80,0.15)', '--card-bg': '#0f131a', '--header-bg': '#0f131a', '--hover-color': '#151a24' },
    },
    light: {
      article: 0.1,
      cat: {
        'data': { bg: '#f7fee7', border: '#c2d94c', color: '#c2d94c', glow: 'rgba(186,230,126, 0.08)' },
        'healthcare': { bg: '#fef2f2', border: '#f07178', color: '#f07178', glow: 'rgba(242,135,121, 0.08)' },
        'nlp': { bg: '#fff7ed', border: '#ff8f40', color: '#ff8f40', glow: 'rgba(255,167,89, 0.08)' },
        'robotics': { bg: '#f0f9ff', border: '#59c2ff', color: '#59c2ff', glow: 'rgba(115,208,255, 0.08)' },
        'tooling': { bg: '#f0fdf9', border: '#95e6cb', color: '#95e6cb', glow: 'rgba(149,230,203, 0.08)' },
        'web-app': { bg: '#fffbeb', border: '#e6b450', color: '#e6b450', glow: 'rgba(255,204,102, 0.08)' },
      },
      // prettier-ignore
      colors: ['#fafafa', '#e0e0e0', '#ff7733', '#ff3333', '#f0f0f0', '#e6ba7e', '#399ee6', '#8a9199', '#a37acc', '#41a6d9', '#abb0b6', '#86b300', '#fafafa', '#5c6773', '#f5f5f5', '#f29718'],
      pub: {
        'conference': { bg: 'rgba(57,158,230,0.1)', fg: '#399ee6' },
        'default': { bg: 'rgba(85,101,130,0.1)', fg: '#abb0b6' },
        'demo': { bg: 'rgba(242,151,24,0.1)', fg: '#f29718' },
        'journal': { bg: 'rgba(230,186,126,0.1)', fg: '#e6ba7e' },
        'preprint': { bg: 'rgba(134,179,0,0.1)', fg: '#86b300' },
        'workshop': { bg: 'rgba(163,122,204,0.1)', fg: '#a37acc' },
      },
      vars: { '--accent-color': '#f29718', '--accent-light': 'rgba(242,151,24,0.1)', '--card-bg': '#ffffff' },
    },
    name: 'Ayu Dark',
    // prettier-ignore
    rainbow: ['#ff3333', '#f29718', '#ff7733', '#86b300', '#41a6d9', '#399ee6', '#a37acc'],
  },
  'ayu-mirage': {
    accents: { 'data': ['#c2d94c', '#86b300'], 'healthcare': ['#f07178', '#f07171'], 'nlp': ['#ff8f40', '#ff7733'], 'robotics': ['#39bae6', '#41a6d9'], 'tooling': ['#95e6cb', '#4cbf99'], 'web-app': ['#e6b450', '#f29718'] },
    dark: {
      article: 0.15,
      cat: {
        'data': { bg: 'rgba(186,230,126,0.05)', border: '#bae67e', color: '#bae67e', glow: 'rgba(186,230,126, 0.15)' },
        'healthcare': { bg: 'rgba(242,135,121,0.05)', border: '#f28779', color: '#f28779', glow: 'rgba(242,135,121, 0.15)' },
        'nlp': { bg: 'rgba(255,167,89,0.05)', border: '#ffa759', color: '#ffa759', glow: 'rgba(255,167,89, 0.15)' },
        'robotics': { bg: 'rgba(115,208,255,0.05)', border: '#73d0ff', color: '#73d0ff', glow: 'rgba(115,208,255, 0.15)' },
        'tooling': { bg: 'rgba(149,230,203,0.05)', border: '#95e6cb', color: '#95e6cb', glow: 'rgba(149,230,203, 0.15)' },
        'web-app': { bg: 'rgba(255,204,102,0.05)', border: '#ffcc66', color: '#ffcc66', glow: 'rgba(255,204,102, 0.15)' },
      },
      // prettier-ignore
      colors: ['#1f2430', 'rgba(255,255,255,0.1)', '#ffa759', '#ff3333', '#707a8c', '#ffe6b3', '#73d0ff', '#707a8c', '#d4bfff', '#5ccfe6', '#5c6773', '#bae67e', '#1a2026', '#cbccc6', '#151a1e', '#ffcc66'],
      pub: {
        'conference': { bg: 'rgba(89,194,255,0.15)', fg: '#59c2ff' },
        'default': { bg: 'rgba(144,153,171,0.15)', fg: '#626a73' },
        'demo': { bg: 'rgba(255,180,84,0.15)', fg: '#ffb454' },
        'journal': { bg: 'rgba(255,238,153,0.15)', fg: '#ffee99' },
        'preprint': { bg: 'rgba(194,217,76,0.15)', fg: '#c2d94c' },
        'workshop': { bg: 'rgba(255,238,153,0.15)', fg: '#ffee99' },
      },
      vars: { '--accent-color': '#ffcc66', '--accent-light': 'rgba(255,204,102,0.15)', '--card-bg': '#242936', '--header-bg': '#242936', '--hover-color': '#2a313d' },
    },
    light: {
      article: 0.1,
      cat: {
        'data': { bg: '#f7fee7', border: '#bae67e', color: '#bae67e', glow: 'rgba(186,230,126, 0.08)' },
        'healthcare': { bg: '#fef2f2', border: '#f28779', color: '#f28779', glow: 'rgba(242,135,121, 0.08)' },
        'nlp': { bg: '#fff7ed', border: '#ffa759', color: '#ffa759', glow: 'rgba(255,167,89, 0.08)' },
        'robotics': { bg: '#f0f9ff', border: '#73d0ff', color: '#73d0ff', glow: 'rgba(115,208,255, 0.08)' },
        'tooling': { bg: '#f0fdf9', border: '#95e6cb', color: '#95e6cb', glow: 'rgba(149,230,203, 0.08)' },
        'web-app': { bg: '#fffbeb', border: '#ffcc66', color: '#ffcc66', glow: 'rgba(255,204,102, 0.08)' },
      },
      // prettier-ignore
      colors: ['#fafafa', '#e0e0e0', '#ff7733', '#ff3333', '#f0f0f0', '#e6ba7e', '#399ee6', '#8a9199', '#a37acc', '#41a6d9', '#abb0b6', '#86b300', '#fafafa', '#5c6773', '#f5f5f5', '#f29718'],
      pub: {
        'conference': { bg: 'rgba(57,158,230,0.1)', fg: '#399ee6' },
        'default': { bg: 'rgba(85,101,130,0.1)', fg: '#abb0b6' },
        'demo': { bg: 'rgba(242,151,24,0.1)', fg: '#f29718' },
        'journal': { bg: 'rgba(230,186,126,0.1)', fg: '#e6ba7e' },
        'preprint': { bg: 'rgba(134,179,0,0.1)', fg: '#86b300' },
        'workshop': { bg: 'rgba(163,122,204,0.1)', fg: '#a37acc' },
      },
      vars: { '--accent-color': '#f29718', '--accent-light': 'rgba(242,151,24,0.1)', '--card-bg': '#ffffff' },
    },
    name: 'Ayu Mirage',
    // prettier-ignore
    rainbow: ['#ff3333', '#f29718', '#ff7733', '#86b300', '#41a6d9', '#399ee6', '#a37acc'],
  },
  'catppuccin-frappe': {
    accents: { 'data': ['#a6d189', '#40a02b'], 'healthcare': ['#e78284', '#d20f39'], 'nlp': ['#f4b8e4', '#ea76cb'], 'robotics': ['#ca9ee6', '#8839ef'], 'tooling': ['#81c8be', '#179299'], 'web-app': ['#ef9f76', '#fe640b'] },
    dark: {
      article: 0.15,
      cat: { bg: 0.12, border: 0.55, glow: 0.28 },
      // prettier-ignore
      colors: ['#303446', '#51576d', '#99d1db', '#e78284', '#292c3c', '#e5c890', '#85c1dc', '#838ba7', '#ca9ee6', '#a6d189', '#b5bfe2', '#a6d189', '#292c3c', '#c6d0f5', '#232634', '#ef9f76'],
      pub: {
        'conference': { bg: 'rgba(153, 209, 219, 0.15)', fg: '#99d1db' },
        'default': { bg: 'rgba(148, 156, 187, 0.15)', fg: '#949cbb' },
        'demo': { bg: 'rgba(239, 159, 118, 0.15)', fg: '#ef9f76' },
        'journal': { bg: 'rgba(229, 200, 144, 0.15)', fg: '#e5c890' },
        'preprint': { bg: 'rgba(166, 209, 137, 0.15)', fg: '#a6d189' },
        'workshop': { bg: 'rgba(202, 158, 230, 0.15)', fg: '#ca9ee6' },
      },
      vars: { '--accent-color': '#8caaee', '--accent-light': 'rgba(140, 170, 238, 0.15)', '--hover-color': '#414559', '--secondary-text': '#a5adce' },
    },
    light: {
      article: 0.15,
      cat: { bg: 0.08, border: 0.45, glow: 0.14 },
      // prettier-ignore
      colors: ['#eff1f5', '#bcc0cc', '#04a5e5', '#d20f39', '#e6e9ef', '#df8e1d', '#209fb5', '#8c8fa1', '#8839ef', '#40a02b', '#5c5f77', '#40a02b', '#e6e9ef', '#4c4f69', '#dce0e8', '#fe640b'],
      pub: {
        'conference': { bg: 'rgba(4, 165, 229, 0.15)', fg: '#04a5e5' },
        'default': { bg: 'rgba(124, 127, 147, 0.15)', fg: '#7c7f93' },
        'demo': { bg: 'rgba(254, 100, 11, 0.15)', fg: '#fe640b' },
        'journal': { bg: 'rgba(223, 142, 29, 0.15)', fg: '#df8e1d' },
        'preprint': { bg: 'rgba(64, 160, 43, 0.15)', fg: '#40a02b' },
        'workshop': { bg: 'rgba(136, 57, 239, 0.15)', fg: '#8839ef' },
      },
      vars: { '--accent-color': '#1e66f5', '--accent-light': 'rgba(30, 102, 245, 0.1)', '--hover-color': '#ccd0da', '--secondary-text': '#6c6f85' },
    },
    name: 'Catppuccin Frappé',
    pubLabels: { 'conference': 'CONF', 'default': 'PUB', 'demo': 'DEMO' },
    // prettier-ignore
    rainbow: ['#e78284', '#ef9f76', '#e5c890', '#a6d189', '#99d1db', '#8caaee', '#ca9ee6'],
  },
  'catppuccin-macchiato': {
    accents: { 'data': ['#a6da95', '#40a02b'], 'healthcare': ['#ed8796', '#d20f39'], 'nlp': ['#f5bde6', '#ea76cb'], 'robotics': ['#c6a0f6', '#8839ef'], 'tooling': ['#8bd5ca', '#179299'], 'web-app': ['#f5a97f', '#fe640b'] },
    dark: {
      article: 0.15,
      cat: { bg: 0.12, border: 0.55, glow: 0.28 },
      // prettier-ignore
      colors: ['#24273a', '#494d64', '#91d7e3', '#ed8796', '#1e2030', '#eed49f', '#7dc4e4', '#8087a2', '#c6a0f6', '#a6da95', '#b8c0e0', '#a6da95', '#1e2030', '#cad3f5', '#181926', '#f5a97f'],
      pub: {
        'conference': { bg: 'rgba(145, 215, 227, 0.15)', fg: '#91d7e3' },
        'default': { bg: 'rgba(147, 154, 183, 0.15)', fg: '#939ab7' },
        'demo': { bg: 'rgba(245, 169, 127, 0.15)', fg: '#f5a97f' },
        'journal': { bg: 'rgba(238, 212, 159, 0.15)', fg: '#eed49f' },
        'preprint': { bg: 'rgba(166, 218, 149, 0.15)', fg: '#a6da95' },
        'workshop': { bg: 'rgba(198, 160, 246, 0.15)', fg: '#c6a0f6' },
      },
      vars: { '--accent-color': '#8aadf4', '--accent-light': 'rgba(138, 173, 244, 0.15)', '--hover-color': '#363a4f', '--secondary-text': '#a5adcb' },
    },
    light: {
      article: 0.15,
      cat: { bg: 0.08, border: 0.45, glow: 0.14 },
      // prettier-ignore
      colors: ['#eff1f5', '#bcc0cc', '#04a5e5', '#d20f39', '#e6e9ef', '#df8e1d', '#209fb5', '#8c8fa1', '#8839ef', '#40a02b', '#5c5f77', '#40a02b', '#e6e9ef', '#4c4f69', '#dce0e8', '#fe640b'],
      pub: {
        'conference': { bg: 'rgba(4, 165, 229, 0.15)', fg: '#04a5e5' },
        'default': { bg: 'rgba(124, 127, 147, 0.15)', fg: '#7c7f93' },
        'demo': { bg: 'rgba(254, 100, 11, 0.15)', fg: '#fe640b' },
        'journal': { bg: 'rgba(223, 142, 29, 0.15)', fg: '#df8e1d' },
        'preprint': { bg: 'rgba(64, 160, 43, 0.15)', fg: '#40a02b' },
        'workshop': { bg: 'rgba(136, 57, 239, 0.15)', fg: '#8839ef' },
      },
      vars: { '--accent-color': '#1e66f5', '--accent-light': 'rgba(30, 102, 245, 0.1)', '--hover-color': '#ccd0da', '--secondary-text': '#6c6f85' },
    },
    name: 'Catppuccin Macchiato',
    pubLabels: { 'conference': 'CONF', 'default': 'PUB', 'demo': 'DEMO' },
    // prettier-ignore
    rainbow: ['#ed8796', '#f5a97f', '#eed49f', '#a6da95', '#91d7e3', '#8aadf4', '#c6a0f6'],
  },
  'catppuccin-mocha': {
    accents: { 'data': ['#a6e3a1', '#40a02b'], 'healthcare': ['#f38ba8', '#d20f39'], 'nlp': ['#f5c2e7', '#ea76cb'], 'robotics': ['#cba6f7', '#8839ef'], 'tooling': ['#94e2d5', '#179299'], 'web-app': ['#fab387', '#fe640b'] },
    dark: {
      article: 0.15,
      cat: { bg: 0.12, border: 0.55, glow: 0.28 },
      // prettier-ignore
      colors: ['#1e1e2e', '#45475a', '#89dceb', '#f38ba8', '#181825', '#f9e2af', '#74c7ec', '#7f849c', '#cba6f7', '#a6e3a1', '#bac2de', '#a6e3a1', '#181825', '#cdd6f4', '#11111b', '#fab387'],
      pub: {
        'conference': { bg: 'rgba(137, 220, 235, 0.15)', fg: '#89dceb' },
        'default': { bg: 'rgba(147, 153, 178, 0.15)', fg: '#9399b2' },
        'demo': { bg: 'rgba(250, 179, 135, 0.15)', fg: '#fab387' },
        'journal': { bg: 'rgba(249, 226, 175, 0.15)', fg: '#f9e2af' },
        'preprint': { bg: 'rgba(166, 227, 161, 0.15)', fg: '#a6e3a1' },
        'workshop': { bg: 'rgba(203, 166, 247, 0.15)', fg: '#cba6f7' },
      },
      vars: { '--accent-color': '#89b4fa', '--accent-light': 'rgba(137, 180, 250, 0.15)', '--hover-color': '#313244', '--secondary-text': '#a6adc8' },
    },
    light: {
      article: 0.15,
      cat: { bg: 0.08, border: 0.45, glow: 0.14 },
      // prettier-ignore
      colors: ['#eff1f5', '#bcc0cc', '#04a5e5', '#d20f39', '#e6e9ef', '#df8e1d', '#209fb5', '#8c8fa1', '#8839ef', '#40a02b', '#5c5f77', '#40a02b', '#e6e9ef', '#4c4f69', '#dce0e8', '#fe640b'],
      pub: {
        'conference': { bg: 'rgba(4, 165, 229, 0.15)', fg: '#04a5e5' },
        'default': { bg: 'rgba(124, 127, 147, 0.15)', fg: '#7c7f93' },
        'demo': { bg: 'rgba(254, 100, 11, 0.15)', fg: '#fe640b' },
        'journal': { bg: 'rgba(223, 142, 29, 0.15)', fg: '#df8e1d' },
        'preprint': { bg: 'rgba(64, 160, 43, 0.15)', fg: '#40a02b' },
        'workshop': { bg: 'rgba(136, 57, 239, 0.15)', fg: '#8839ef' },
      },
      vars: { '--accent-color': '#1e66f5', '--accent-light': 'rgba(30, 102, 245, 0.1)', '--hover-color': '#ccd0da', '--secondary-text': '#6c6f85' },
    },
    name: 'Catppuccin Mocha',
    pubLabels: { 'conference': 'CONF', 'default': 'PUB', 'demo': 'DEMO' },
    // prettier-ignore
    rainbow: ['#f38ba8', '#fab387', '#f9e2af', '#a6e3a1', '#89dceb', '#89b4fa', '#cba6f7'],
  },
  'dracula': {
    accents: { 'data': ['#50fa7b', '#388e3c'], 'healthcare': ['#ff5555', '#d32f2f'], 'nlp': ['#ff79c6', '#c2185b'], 'robotics': ['#bd93f9', '#7b1fa2'], 'tooling': ['#ffb86c', '#e65100'], 'web-app': ['#8be9fd', '#0097a7'] },
    dark: {
      article: 0.15,
      cat: { bg: 0.05, border: 'color', glow: 0.25 },
      // prettier-ignore
      colors: ['#282a36', '#44475a', '#ff79c6', '#ff5555', '#343746', '#f1fa8c', '#8be9fd', '#44475a', '#ffb86c', '#50fa7b', '#6272a4', '#50fa7b', '#21222c', '#f8f8f2', '#1e1f29', '#ffb86c'],
      pub: {
        'conference': { bg: 'rgba(139, 233, 253, 0.15)', fg: '#8be9fd' },
        'default': { bg: 'rgba(144, 153, 171, 0.15)', fg: '#6272a4' },
        'demo': { bg: 'rgba(255, 184, 108, 0.15)', fg: '#ffb86c' },
        'journal': { bg: 'rgba(241, 250, 140, 0.15)', fg: '#f1fa8c' },
        'preprint': { bg: 'rgba(80, 250, 123, 0.15)', fg: '#50fa7b' },
        'workshop': { bg: 'rgba(189, 147, 249, 0.15)', fg: '#bd93f9' },
      },
      vars: { '--accent-color': '#bd93f9', '--accent-light': 'rgba(189, 147, 249, 0.15)', '--hover-color': '#44475a' },
    },
    light: {
      article: 0.1,
      cat: {
        'data': { bg: '#f0fff4', border: '#50fa7b', color: '#50fa7b', glow: 'rgba(80, 250, 123, 0.12)' },
        'healthcare': { bg: '#fff1f1', border: '#ff5555', color: '#ff5555', glow: 'rgba(255, 85, 85, 0.12)' },
        'nlp': { bg: '#fff0f7', border: '#ff79c6', color: '#ff79c6', glow: 'rgba(255, 121, 198, 0.12)' },
        'robotics': { bg: '#f3eaff', border: '#bd93f9', color: '#bd93f9', glow: 'rgba(189, 147, 249, 0.12)' },
        'tooling': { bg: '#fff8f0', border: '#ffb86c', color: '#ffb86c', glow: 'rgba(255, 184, 108, 0.12)' },
        'web-app': { bg: '#f0fdff', border: '#8be9fd', color: '#8be9fd', glow: 'rgba(139, 233, 253, 0.12)' },
      },
      // prettier-ignore
      colors: ['#f8f8f2', '#d1d1d1', '#c2185b', '#d32f2f', '#efefef', '#fbc02d', '#0097a7', '#9e9e9e', '#e65100', '#388e3c', '#6272a4', '#388e3c', '#f0f0f0', '#282a36', '#e0e0e0', '#ef6c00'],
      pub: {
        'conference': { bg: 'rgba(0, 151, 167, 0.1)', fg: '#0097a7' },
        'default': { bg: 'rgba(85, 101, 130, 0.1)', fg: '#556582' },
        'demo': { bg: 'rgba(230, 81, 0, 0.1)', fg: '#e65100' },
        'journal': { bg: 'rgba(251, 192, 45, 0.1)', fg: '#f9a825' },
        'preprint': { bg: 'rgba(56, 142, 60, 0.1)', fg: '#388e3c' },
        'workshop': { bg: 'rgba(123, 31, 162, 0.1)', fg: '#7b1fa2' },
      },
      vars: { '--accent-color': '#bd93f9', '--accent-light': 'rgba(189, 147, 249, 0.1)', '--card-bg': '#ffffff' },
    },
    name: 'Dracula',
    // prettier-ignore
    rainbow: ['#ff5555', '#ffb86c', '#f1fa8c', '#50fa7b', '#8be9fd', '#bd93f9', '#ff79c6'],
  },
  'everforest': {
    accents: { 'data': ['#a7c080', '#8da101'], 'healthcare': ['#83c092', '#35a77c'], 'nlp': ['#e67e80', '#f85552'], 'robotics': ['#d699b6', '#df69ba'], 'tooling': ['#e69875', '#f57d26'], 'web-app': ['#7fbbb3', '#3a94c5'] },
    dark: {
      article: 0.15,
      cat: { bg: 0.05, border: 'color', glow: 0.2 },
      // prettier-ignore
      colors: ['#272e33', 'rgba(0,0,0,0.2)', '#a7c080', '#e67e80', '#2e383c', '#dbbc7f', '#7fbbb3', '#7a8478', '#e69875', '#83c092', '#859289', '#a7c080', '#272e33', '#d3c6aa', '#1e2326', '#e69875'],
      pub: {
        'conference': { bg: 'rgba(127, 187, 179, 0.15)', fg: '#7fbbb3' },
        'default': { bg: 'rgba(144, 153, 171, 0.15)', fg: '#859289' },
        'demo': { bg: 'rgba(230, 152, 117, 0.15)', fg: '#e69875' },
        'journal': { bg: 'rgba(219, 188, 127, 0.15)', fg: '#dbbc7f' },
        'preprint': { bg: 'rgba(167, 192, 128, 0.15)', fg: '#a7c080' },
        'workshop': { bg: 'rgba(214, 153, 182, 0.15)', fg: '#d699b6' },
      },
      vars: { '--card-bg': '#1e2326' },
    },
    light: {
      article: 0.1,
      cat: {
        'data': { bg: '#f7faf2', border: '#8da101', color: '#8da101', glow: 'rgba(167, 192, 128, 0.1)' },
        'healthcare': { bg: '#f2faf4', border: '#35a77c', color: '#35a77c', glow: 'rgba(131, 192, 146, 0.1)' },
        'nlp': { bg: '#fef4f4', border: '#f85552', color: '#f85552', glow: 'rgba(230, 126, 128, 0.1)' },
        'robotics': { bg: '#fdf4f8', border: '#df69ba', color: '#df69ba', glow: 'rgba(214, 153, 182, 0.1)' },
        'tooling': { bg: '#fff6f2', border: '#f57d26', color: '#f57d26', glow: 'rgba(230, 152, 117, 0.1)' },
        'web-app': { bg: '#f4fbf9', border: '#3a94c5', color: '#3a94c5', glow: 'rgba(127, 187, 179, 0.1)' },
      },
      // prettier-ignore
      colors: ['#fffbef', '#e8e5d5', '#8da101', '#f85552', '#f8f5e4', '#dfa000', '#3a94c5', '#a6b0a0', '#f57d26', '#35a77c', '#939f91', '#8da101', '#fffbef', '#5c6a72', '#f2efdf', '#f57d26'],
      pub: {
        'conference': { bg: 'rgba(58, 148, 197, 0.1)', fg: '#3a94c5' },
        'default': { bg: 'rgba(85, 101, 130, 0.1)', fg: '#939f91' },
        'demo': { bg: 'rgba(245, 125, 38, 0.1)', fg: '#f57d26' },
        'journal': { bg: 'rgba(223, 160, 0, 0.1)', fg: '#dfa000' },
        'preprint': { bg: 'rgba(141, 161, 1, 0.1)', fg: '#8da101' },
        'workshop': { bg: 'rgba(223, 105, 186, 0.1)', fg: '#df69ba' },
      },
      vars: { '--card-bg': '#ffffff' },
    },
    name: 'Everforest',
    // prettier-ignore
    rainbow: ['#e67e80', '#e69875', '#dbbc7f', '#a7c080', '#7fbbb3', '#d699b6', '#83c092'],
  },
  'github': {
    accents: { 'data': ['#3fb950', '#1a7f37'], 'healthcare': ['#f85149', '#cf222e'], 'nlp': ['#db61a2', '#bf4b8a'], 'robotics': ['#a371f7', '#8250df'], 'tooling': ['#d29922', '#9a6700'], 'web-app': ['#58a6ff', '#0969da'] },
    dark: {
      article: 0.15,
      cat: { bg: 0.05, border: 'color', glow: 0.2 },
      // prettier-ignore
      colors: ['#0d1117', '#30363d', '#58a6ff', '#f85149', '#161b22', '#d29922', '#58a6ff', '#6e7681', '#a371f7', '#3fb950', '#8b949e', '#3fb950', '#0d1117', '#c9d1d9', '#010409', '#db6d28'],
      pub: {
        'conference': { bg: 'rgba(88, 166, 255, 0.15)', fg: '#58a6ff' },
        'default': { bg: 'rgba(144, 153, 171, 0.15)', fg: '#8b949e' },
        'demo': { bg: 'rgba(210, 153, 34, 0.15)', fg: '#d29922' },
        'journal': { bg: 'rgba(219, 97, 162, 0.15)', fg: '#db61a2' },
        'preprint': { bg: 'rgba(63, 185, 80, 0.15)', fg: '#3fb950' },
        'workshop': { bg: 'rgba(163, 113, 247, 0.15)', fg: '#a371f7' },
      },
      vars: { '--accent-light': 'rgba(56,139,253,0.15)', '--hover-color': '#1f242c' },
    },
    light: {
      article: 0.1,
      cat: {
        'data': { bg: '#f0fff4', border: '#1a7f37', color: '#1a7f37', glow: 'rgba(63, 185, 80, 0.1)' },
        'healthcare': { bg: '#fff1f0', border: '#cf222e', color: '#cf222e', glow: 'rgba(248, 81, 73, 0.1)' },
        'nlp': { bg: '#fff0f7', border: '#bf4b8a', color: '#bf4b8a', glow: 'rgba(219, 97, 162, 0.1)' },
        'robotics': { bg: '#f5f0ff', border: '#8250df', color: '#8250df', glow: 'rgba(163, 113, 247, 0.1)' },
        'tooling': { bg: '#fffbf0', border: '#9a6700', color: '#9a6700', glow: 'rgba(210, 153, 34, 0.1)' },
        'web-app': { bg: '#f0f7ff', border: '#0969da', color: '#0969da', glow: 'rgba(88, 166, 255, 0.1)' },
      },
      // prettier-ignore
      colors: ['#ffffff', '#d0d7de', '#0969da', '#cf222e', '#f6f8fa', '#9a6700', '#0969da', '#6e7781', '#8250df', '#1a7f37', '#57606a', '#1a7f37', '#ffffff', '#24292f', '#f6f8fa', '#9a6700'],
      pub: {
        'conference': { bg: 'rgba(9, 105, 218, 0.1)', fg: '#0969da' },
        'default': { bg: 'rgba(85, 101, 130, 0.1)', fg: '#57606a' },
        'demo': { bg: 'rgba(154, 103, 0, 0.1)', fg: '#9a6700' },
        'journal': { bg: 'rgba(191, 75, 138, 0.1)', fg: '#bf4b8a' },
        'preprint': { bg: 'rgba(26, 127, 55, 0.1)', fg: '#1a7f37' },
        'workshop': { bg: 'rgba(130, 80, 223, 0.1)', fg: '#8250df' },
      },
      vars: { '--accent-light': '#ddf4ff', '--card-bg': '#ffffff' },
    },
    name: 'GitHub',
    // prettier-ignore
    rainbow: ['#f85149', '#db6d28', '#d29922', '#3fb950', '#58a6ff', '#a371f7', '#db61a2'],
  },
  'nord': {
    accents: { 'data': ['#7ce3b6', '#2f9e6a'], 'healthcare': ['#f09090', '#c04040'], 'nlp': ['#f0a0c8', '#b0447a'], 'robotics': ['#c89cff', '#7a44c0'], 'tooling': ['#7feeee', '#2aa9a9'], 'web-app': ['#ffbe8d', '#c27435'] },
    dark: {
      article: 0.15,
      cat: {
        'data': { bg: '#243126', border: '#56b07b', color: '#7ce3b6', glow: 'rgba(107,213,156,0.25)' },
        'healthcare': { bg: '#2e2327', border: '#bf616a', color: '#f09090', glow: 'rgba(255,128,128,0.25)' },
        'nlp': { bg: '#2e2334', border: '#c26e9c', color: '#f0a0c8', glow: 'rgba(255,128,191,0.25)' },
        'robotics': { bg: '#2b2440', border: '#8a6dd8', color: '#c89cff', glow: 'rgba(179,128,255,0.25)' },
        'tooling': { bg: '#223235', border: '#53c2c2', color: '#7feeee', glow: 'rgba(127,238,238,0.25)' },
        'web-app': { bg: '#2e2c2b', border: '#d39d6b', color: '#ffbe8d', glow: 'rgba(255,182,128,0.25)' },
      },
      // prettier-ignore
      colors: ['#2e3440', '#4c566a', '#88c0d0', '#bf616a', '#3b4252', '#ebcb8b', '#81a1c1', '#627089', '#b48ead', '#a3be8c', '#9099ab', '#a3be8c', '#333a47', '#eceff4', '#252b35', '#d08770'],
      pub: {
        'conference': { bg: 'rgba(136,192,208,0.15)', fg: '#88c0d0' },
        'default': { bg: 'rgba(144,153,171,0.15)', fg: '#9099ab' },
        'demo': { bg: 'rgba(208,135,112,0.15)', fg: '#d08770' },
        'journal': { bg: 'rgba(235,203,139,0.15)', fg: '#ebcb8b' },
        'preprint': { bg: 'rgba(163,190,140,0.15)', fg: '#a3be8c' },
        'workshop': { bg: 'rgba(180,142,173,0.15)', fg: '#b48ead' },
      },
      vars: { '--accent-light': 'rgba(136,192,208,0.15)', '--hover-color': '#434c5e' },
    },
    light: {
      article: 0.1,
      cat: {
        'data': { bg: '#eafff0', border: '#77d09a', color: '#2f9e6a', glow: 'rgba(47,158,106,0.12)' },
        'healthcare': { bg: '#fff0f0', border: '#e88888', color: '#c04040', glow: 'rgba(192,64,64,0.12)' },
        'nlp': { bg: '#ffeef6', border: '#e899bf', color: '#b0447a', glow: 'rgba(176,68,122,0.12)' },
        'robotics': { bg: '#f3eaff', border: '#a389ea', color: '#7a44c0', glow: 'rgba(122,68,192,0.12)' },
        'tooling': { bg: '#eaffff', border: '#7adcdc', color: '#2aa9a9', glow: 'rgba(42,169,169,0.12)' },
        'web-app': { bg: '#fff2e9', border: '#e2b287', color: '#c27435', glow: 'rgba(194,116,53,0.12)' },
      },
      // prettier-ignore
      colors: ['#f8f9fc', '#cbd5e1', '#2a769c', '#b91c1c', '#eaeef6', '#c47d46', '#5079ad', '#9bb0ca', '#9a56a2', '#36805a', '#556582', '#34744e', '#e4e9f2', '#2b3648', '#e2e6ee', '#b35a2e'],
      pub: {
        'conference': { bg: 'rgba(42,118,156,0.1)', fg: '#2a769c' },
        'default': { bg: 'rgba(85,101,130,0.1)', fg: '#556582' },
        'demo': { bg: 'rgba(179,90,46,0.1)', fg: '#b35a2e' },
        'journal': { bg: 'rgba(199,116,54,0.1)', fg: '#c77436' },
        'preprint': { bg: 'rgba(54,128,90,0.1)', fg: '#36805a' },
        'workshop': { bg: 'rgba(154,86,162,0.1)', fg: '#9a56a2' },
      },
      vars: { '--accent-color': '#5e81ac', '--accent-light': 'rgba(94,129,172,0.1)', '--card-bg': '#ffffff' },
    },
    name: 'Nord',
    pubLabels: { 'default': 'OTHER' },
    // prettier-ignore
    rainbow: ['#bf616a', '#d08770', '#ebcb8b', '#a3be8c', '#88c0d0', '#5e81ac', '#b48ead'],
  },
  'obsidian': {
    accents: { 'data': ['#fafafa', '#fafafa'], 'healthcare': ['#fafafa', '#fafafa'], 'nlp': ['#fafafa', '#fafafa'], 'robotics': ['#fafafa', '#fafafa'], 'tooling': ['#fafafa', '#fafafa'], 'web-app': ['#fafafa', '#fafafa'] },
    dark: {
      article: {
        'data': '#27272a',
        'healthcare': '#27272a',
        'nlp': '#27272a',
        'robotics': '#27272a',
        'tooling': '#27272a',
        'web-app': '#27272a',
      },
      cat: {
        'data': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
        'healthcare': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
        'nlp': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
        'robotics': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
        'tooling': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
        'web-app': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
      },
      // prettier-ignore
      colors: ['#09090b', '#27272a', '#a1a1aa', '#f43f5e', '#18181b', '#fafafa', '#3f3f46', '#52525b', '#d4d4d8', '#71717a', '#a1a1aa', '#10b981', '#09090b', '#e4e4e7', '#18181b', '#f59e0b'],
      meta: {
        'data': { cmd: 'grep', icon: null, label: 'DATA' },
        'healthcare': { cmd: 'stats', icon: null, label: 'HEALTH' },
        'nlp': { cmd: 'parse', icon: null, label: 'NLP' },
        'robotics': { cmd: 'move', icon: null, label: 'ROBOT' },
        'tooling': { cmd: 'build', icon: null, label: 'TOOL' },
        'web-app': { cmd: 'serve', icon: null, label: 'WEB' },
      },
      pub: {
        'conference': { bg: '#27272a', fg: '#fafafa' },
        'default': { bg: '#27272a', fg: '#fafafa' },
        'demo': { bg: '#27272a', fg: '#fafafa' },
        'journal': { bg: '#27272a', fg: '#fafafa' },
        'preprint': { bg: '#27272a', fg: '#fafafa' },
        'workshop': { bg: '#27272a', fg: '#fafafa' },
      },
      vars: { '--accent-color': '#fafafa', '--accent-light': '#71717a', '--card-bg': '#09090b' },
    },
    light: {
      article: {
        'data': '#27272a',
        'healthcare': '#27272a',
        'nlp': '#27272a',
        'robotics': '#27272a',
        'tooling': '#27272a',
        'web-app': '#27272a',
      },
      cat: {
        'data': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
        'healthcare': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
        'nlp': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
        'robotics': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
        'tooling': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
        'web-app': { bg: '#09090b', border: '#27272a', color: '#71717a', glow: 'rgba(113, 113, 122, 0.2)' },
      },
      // prettier-ignore
      colors: ['#ffffff', '#e4e4e7', '#18181b', '#e11d48', '#f4f4f5', '#09090b', '#71717a', '#a1a1aa', '#3f3f46', '#52525b', '#71717a', '#059669', '#ffffff', '#09090b', '#f4f4f5', '#d97706'],
      meta: {
        'data': { cmd: 'grep', icon: null, label: 'DATA' },
        'healthcare': { cmd: 'stats', icon: null, label: 'HEALTH' },
        'nlp': { cmd: 'parse', icon: null, label: 'NLP' },
        'robotics': { cmd: 'move', icon: null, label: 'ROBOT' },
        'tooling': { cmd: 'build', icon: null, label: 'TOOL' },
        'web-app': { cmd: 'serve', icon: null, label: 'WEB' },
      },
      pub: {
        'conference': { bg: '#27272a', fg: '#fafafa' },
        'default': { bg: '#27272a', fg: '#fafafa' },
        'demo': { bg: '#27272a', fg: '#fafafa' },
        'journal': { bg: '#27272a', fg: '#fafafa' },
        'preprint': { bg: '#27272a', fg: '#fafafa' },
        'workshop': { bg: '#27272a', fg: '#fafafa' },
      },
      vars: { '--accent-color': '#09090b', '--accent-light': '#71717a', '--card-bg': '#ffffff' },
    },
    name: 'Obsidian',
    pubLabels: { 'conference': 'CONF', 'default': 'PUB', 'demo': 'DEMO', 'workshop': 'WORK' },
    // prettier-ignore
    rainbow: ['#27272a', '#3f3f46', '#52525b', '#71717a', '#a1a1aa', '#d4d4d8', '#fafafa'],
  },
  'one-dark': {
    accents: { 'data': ['#98c379', '#50a14f'], 'healthcare': ['#56b6c2', '#0184bc'], 'nlp': ['#e06c75', '#e45649'], 'robotics': ['#c678dd', '#a626a4'], 'tooling': ['#d19a66', '#986801'], 'web-app': ['#61afef', '#4078f2'] },
    dark: {
      article: 0.15,
      cat: { bg: 0.05, border: 'color', glow: 0.2 },
      // prettier-ignore
      colors: ['#282c34', '#181a1f', '#c678dd', '#e06c75', '#21252b', '#e5c07b', '#56b6c2', '#4b5263', '#d19a66', '#98c379', '#5c6370', '#98c379', '#181a1f', '#abb2bf', '#21252b', '#d19a66'],
      pub: {
        'conference': { bg: 'rgba(97, 175, 239, 0.15)', fg: '#61afef' },
        'default': { bg: 'rgba(144, 153, 171, 0.15)', fg: '#5c6370' },
        'demo': { bg: 'rgba(209, 154, 102, 0.15)', fg: '#d19a66' },
        'journal': { bg: 'rgba(229, 192, 123, 0.15)', fg: '#e5c07b' },
        'preprint': { bg: 'rgba(152, 195, 121, 0.15)', fg: '#98c379' },
        'workshop': { bg: 'rgba(198, 120, 221, 0.15)', fg: '#c678dd' },
      },
      vars: { '--accent-color': '#61afef', '--accent-light': 'rgba(97, 175, 239, 0.15)', '--hover-color': '#2c313a' },
    },
    light: {
      article: 0.1,
      cat: {
        'data': { bg: '#fafff4', border: '#50a14f', color: '#50a14f', glow: 'rgba(152, 195, 121, 0.1)' },
        'healthcare': { bg: '#f4fdfd', border: '#0184bc', color: '#0184bc', glow: 'rgba(86, 182, 194, 0.1)' },
        'nlp': { bg: '#fdf3f4', border: '#e45649', color: '#e45649', glow: 'rgba(224, 108, 117, 0.1)' },
        'robotics': { bg: '#f5f0f9', border: '#a626a4', color: '#a626a4', glow: 'rgba(198, 120, 221, 0.1)' },
        'tooling': { bg: '#fffaf4', border: '#986801', color: '#986801', glow: 'rgba(209, 154, 102, 0.1)' },
        'web-app': { bg: '#f4faff', border: '#4078f2', color: '#4078f2', glow: 'rgba(97, 175, 239, 0.1)' },
      },
      // prettier-ignore
      colors: ['#fafafa', '#dbdbdc', '#a626a4', '#e45649', '#f0f0f0', '#c18401', '#0184bc', '#dbdbdc', '#986801', '#50a14f', '#a0a1a7', '#50a14f', '#fafafa', '#383a42', '#f5f5f5', '#986801'],
      pub: {
        'conference': { bg: 'rgba(64, 120, 242, 0.1)', fg: '#4078f2' },
        'default': { bg: 'rgba(85, 101, 130, 0.1)', fg: '#a0a1a7' },
        'demo': { bg: 'rgba(152, 104, 1, 0.1)', fg: '#986801' },
        'journal': { bg: 'rgba(193, 132, 1, 0.1)', fg: '#c18401' },
        'preprint': { bg: 'rgba(80, 161, 79, 0.1)', fg: '#50a14f' },
        'workshop': { bg: 'rgba(166, 38, 164, 0.1)', fg: '#a626a4' },
      },
      vars: { '--accent-color': '#4078f2', '--accent-light': 'rgba(64, 120, 242, 0.1)', '--card-bg': '#ffffff' },
    },
    name: 'One Dark',
    // prettier-ignore
    rainbow: ['#e06c75', '#d19a66', '#e5c07b', '#98c379', '#56b6c2', '#61afef', '#c678dd'],
  },
}
