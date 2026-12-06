import '@mantine/core/styles.css';
import './styles/index.css';
import './styles/print.css';
import { MantineProvider, createTheme, type MantineColorsTuple } from '@mantine/core';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

// 主役の色は、落ち着いた青（shade 8 = #2563A8）。色の数を絞って、落ち着いた公式な印象にする
const brand: MantineColorsTuple = [
  '#EEF3F8',
  '#DCE6F1',
  '#C2D3E7',
  '#A3BDDA',
  '#85A8CE',
  '#6692C2',
  '#4C7FB8',
  '#366FAF',
  '#2563A8',
  '#1D4D83',
];

const theme = createTheme({
  // 画面のフォント（用紙のプレビューは、Sheet が FONT.CSS_FAMILY を別に指定している）
  fontFamily:
    '"Yu Gothic UI","游ゴシック","Hiragino Sans","ヒラギノ角ゴ ProN","Meiryo","メイリオ",sans-serif',
  colors: { brand },
  primaryColor: 'brand',
  primaryShade: { light: 8, dark: 8 },
  defaultRadius: 'md',
  black: '#212529',
  // 余白は 4 の倍数の段階にそろえる（4・8・12・16・24px）
  spacing: { xs: '8px', sm: '12px', md: '16px', lg: '24px', xl: '32px' },
  fontSizes: { xs: '14px', sm: '14px', md: '16px', lg: '16px', xl: '16px' },
  headings: { fontWeight: '700' },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="light">
      <App />
    </MantineProvider>
  </StrictMode>,
);
