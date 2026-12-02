export const lightColors = {
  sprout: '#B8D99A',
  creamGreen: '#EAF6D9',
  leaf: '#5C923F',
  leafDark: '#3F6C31',
  naturalBrown: '#C8955F',
  sand: '#F2E6CE',
  pink: '#F0A0A0',
  yellow: '#F2C94C',
  blue: '#76C9D1',
  text: '#59443A',
  muted: '#8E8174',
  background: '#FBF9F4',
  white: '#FFFFFF',
  line: '#EEE8DC',
};

export const typography = {
  display: 'DMSerifDisplay_400Regular',
  body: 'NunitoSans_400Regular',
  bodyBold: 'NunitoSans_700Bold',
  bodyExtraBold: 'NunitoSans_800ExtraBold',
};

export const darkColors: typeof lightColors = {
  sprout: '#63844E', creamGreen: '#253A2A', leaf: '#9BCB7A', leafDark: '#B7DB9D',
  naturalBrown: '#C8955F', sand: '#40392D', pink: '#F0A0A0', yellow: '#E8C868', blue: '#7ACBD0',
  text: '#F1EDE4', muted: '#B9B4A9', background: '#151D19', white: '#202B24', line: '#35443A',
};
export function themedColor(color: string, dark: boolean): string {
  if (!dark) return color;
  const palette: Record<string, string> = {
    '#FFFFFF': '#202B24', '#FFFFFFE8': '#26372D', '#F1ECE2': '#35443A', '#E9E5DC': '#35443A',
    '#EAF6D9': '#253A2A', '#DDF3E4': '#294233', '#F2E6CE': '#40392D', '#FBE6DB': '#49372F',
    '#FFF0CC': '#483E27', '#FBE4DF': '#49332E', '#FBE8D9': '#49372F', '#E1F4F4': '#253F40',
    '#D9ECE2': '#294233', '#FFF2CD': '#483E27', '#FDF1CC': '#483E27', '#FFF3D2': '#483E27',
    '#DDEBCB': '#40543C', '#D4E9BD': '#344D33', '#D9EDC5': '#344D33', '#FFF7E2': '#3D3827',
    '#FCE9B3': '#51452B', '#EAF6F5': '#253F40', '#FFF6DE': '#483E27', '#F4E9CA': '#51452B',
    '#F4F7EB': '#26372D', '#E4EAD8': '#40543C', '#E2EFCF': '#344D33', '#F7F5F0': '#26312A',
    '#F1F4E8': '#26372D', '#E2E9D5': '#40543C', '#DEE7D2': '#40543C',
    '#A47B22': '#E8C868', '#997A35': '#E8C868', '#9B792F': '#E8C868', '#4C9CA3': '#89CED2',
    '#41858C': '#89CED2', '#AA9F90': '#A9ADA3', '#9B9184': '#A9ADA3', '#A39A8E': '#A9ADA3',
  };
  return palette[color.toUpperCase()] ?? color;
}
