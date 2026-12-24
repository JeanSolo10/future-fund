import type { ThemeConfig } from 'antd';

const APP_GREEN = '#125848';

export const theme: ThemeConfig = {
  token: {
    colorPrimary: APP_GREEN,
    // antd derives a gray background from a primary color this dark
    colorPrimaryBg: '#e7f0ed',
    colorPrimaryBgHover: '#d3e4de',
  },
  components: {
    Menu: {
      itemSelectedBg: APP_GREEN,
      itemSelectedColor: '#ffffff',
    },
  },
};
