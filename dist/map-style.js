(() => {
  'use strict';

  const colorSlots = ['sage', 'peach', 'lavender', 'blue', 'yellow', 'rose'];
  const defaultPaletteId = 'bright';
  const defaultFontId = 'system';
  const fontSizes = [14, 15, 16, 18, 20];
  const fonts = {
    system: { name: 'System Sans', stack: 'system-ui, sans-serif' },
    humanist: { name: 'Trebuchet', stack: 'Trebuchet MS, Arial, sans-serif' },
    serif: { name: 'Georgia', stack: 'Georgia, Times New Roman, serif' },
    rounded: { name: 'Verdana', stack: 'Verdana, Geneva, sans-serif' },
    mono: { name: 'Monospace', stack: 'Consolas, Courier New, monospace' },
  };
  const weights = { 400: 'Regular', 500: 'Medium', 600: 'Semibold', 700: 'Bold', 800: 'Extra bold' };

  function mix(first, second, proportion) {
    const parts = [1, 3, 5].map(offset => {
      const from = parseInt(first.slice(offset, offset + 2), 16);
      const to = parseInt(second.slice(offset, offset + 2), 16);
      return Math.round(from + (to - from) * proportion).toString(16).padStart(2, '0');
    });
    return `#${parts.join('')}`;
  }

  function luminance(hex) {
    const channels = [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16) / 255);
    const [red, green, blue] = channels.map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
    return .2126 * red + .7152 * green + .0722 * blue;
  }

  function darkTextColor(custom, background) {
    const defaultInk = '#f0f6f2';
    if (!custom) return defaultInk;
    const minimum = (luminance(background) + .05) * 4.5 - .05;
    if (luminance(custom) >= minimum) return custom;
    const softened = mix(custom, '#ffffff', .66);
    return luminance(softened) >= minimum ? softened : defaultInk;
  }

  function makePalette(name, entries, rootShade = '#1a2831') {
    const colors = Object.fromEntries(entries.map(([label, color], index) => [colorSlots[index], {
      label,
      bg: mix(color, '#ffffff', .54),
      border: mix(color, '#ffffff', .14),
      ink: '#202b2a',
      line: color,
      chip: mix(color, '#ffffff', .13),
      rootBg: mix(color, rootShade, .66),
      darkBg: mix(color, '#182522', .79),
      darkRootBg: mix(color, rootShade, .68),
      darkBorder: mix(color, '#182522', .44),
    }]));
    return { name, colors };
  }

  const palettes = {
    bright: makePalette('Bright', [
      ['Emerald', '#16a36a'], ['Tangerine', '#ef6733'], ['Orchid', '#9952e4'],
      ['Sky blue', '#237fd7'], ['Sunflower', '#edb014'], ['Raspberry', '#d83e8f'],
    ]),
    tropical: makePalette('Tropical', [
      ['Lagoon', '#009f98'], ['Papaya', '#f28621'], ['Hibiscus', '#d845af'],
      ['Ocean blue', '#168aba'], ['Lime', '#75ad17'], ['Coral', '#ea514e'],
    ]),
    jewel: makePalette('Jewel', [
      ['Jade', '#129477'], ['Amber', '#d77b16'], ['Amethyst', '#8146cd'],
      ['Sapphire', '#3460cf'], ['Peridot', '#8b9d16'], ['Ruby', '#c93166'],
    ]),
    sunset: makePalette('Sunset', [
      ['Watermelon', '#e94155'], ['Apricot', '#ff8428'], ['Purple dusk', '#9348d3'],
      ['Twilight blue', '#6269e6'], ['Marigold', '#f6b813'], ['Hot pink', '#ec419e'],
    ], '#351b32'),
    electric: makePalette('Electric', [
      ['Laser cyan', '#00bfdc'], ['Neon chartreuse', '#a5d900'], ['Ultraviolet', '#a333f2'],
      ['Electric blue', '#295df4'], ['Acid yellow', '#e6cb00'], ['Neon magenta', '#f42abc'],
    ], '#20213a'),
    garden: makePalette('Garden', [
      ['Basil', '#249643'], ['Poppy', '#ee5544'], ['Iris', '#7861e8'],
      ['Cornflower', '#1c8ed7'], ['Daffodil', '#edbf15'], ['Azalea', '#e04984'],
    ], '#1d3025'),
  };
  const legacyPalettes = {
    quiet: 'bright', soft: 'bright', mist: 'tropical', ocean: 'tropical',
    sand: 'sunset', forest: 'garden', orchard: 'garden', mono: 'bright',
  };

  function validColor(color) {
    return typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color) ? color.toLowerCase() : null;
  }

  function paletteId(value) {
    if (typeof value === 'string') {
      if (Object.hasOwn(palettes, value)) return value;
      if (Object.hasOwn(legacyPalettes, value)) return legacyPalettes[value];
    }
    return defaultPaletteId;
  }

  function restoreNodeStyle(node) {
    return {
      color: colorSlots.includes(node.color) ? node.color : colorSlots[0],
      size: fontSizes.includes(node.size) ? node.size : 15,
      font: typeof node.font === 'string' && Object.hasOwn(fonts, node.font) ? node.font : defaultFontId,
      weight: Number.isInteger(node.weight) && Object.hasOwn(weights, node.weight) ? node.weight : node.bold ? 700 : null,
      textColor: validColor(node.textColor),
      italic: Boolean(node.italic),
    };
  }

  function nodeStyle(node, palette, isMain) {
    const theme = palettes[paletteId(palette)];
    const colors = theme.colors[node.color] || theme.colors.sage;
    const isRoot = node.parent === null;
    const background = isRoot ? colors.rootBg : colors.bg;
    const paletteInk = isRoot ? '#ffffff' : colors.ink;
    const darkBackground = isRoot ? colors.darkRootBg : colors.darkBg;
    return {
      background,
      border: isRoot ? mix(background, '#000000', .16) : colors.border,
      ink: node.textColor || paletteInk,
      darkBackground,
      darkBorder: colors.darkBorder,
      darkInk: darkTextColor(node.textColor, darkBackground),
      paletteInk,
      line: colors.line,
      accent: isRoot ? mix(colors.chip, '#ffffff', .45) : colors.line,
      family: (fonts[node.font] || fonts[defaultFontId]).stack,
      size: node.size || 15,
      weight: node.weight || (node.bold ? 700 : isRoot ? 700 : isMain ? 600 : 500),
      italic: Boolean(node.italic),
    };
  }

  window.MindoMapStyle = { colorSlots, defaultPaletteId, defaultFontId, fontSizes, fonts, weights, palettes, paletteId, restoreNodeStyle, nodeStyle, validColor };
})();
