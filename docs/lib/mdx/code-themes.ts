// Two-tone code: blue marks what matters, everything else is ink.
// The colors are the ones in styles/tokens.css written again as hex values,
// the only ones a custom theme takes: https://www.fumadocs.dev/docs/headless/utils/shiki#themes.
interface Tones {
  ink: string;
  key: string;
  faint: string;
  background: string;
}

function twoTone(name: string, appearance: 'light' | 'dark', tones: Tones) {
  const key = { color: tones.key };

  return {
    name,
    appearance,
    style: {
      'editor.background': tones.background,
      'editor.foreground': tones.ink,
      syntax: {
        comment: { color: tones.faint },
        keyword: key,
        function: key,
        property: key,
        tag: key,
        label: key,
      },
    },
  };
}

export const codePaper = twoTone('primula-paper', 'light', {
  ink: '#13151b',
  key: '#1a3cff',
  faint: '#666a75',
  background: '#fbfbf9',
});

export const codeNight = twoTone('primula-night', 'dark', {
  ink: '#eceef3',
  key: '#93a5ff',
  faint: '#868c9b',
  background: '#11141c',
});
