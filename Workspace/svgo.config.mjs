export default {
  plugins: [
    {
      name: 'preset-default',
      params: {
        overrides: {
          cleanupIds: {
            minify: false, // disabled because it was breaking the chrome.svg icon, probably because of this bug: https://github.com/svg/svgo/issues/2237
          },
        },
      },
    },
  ],
};
