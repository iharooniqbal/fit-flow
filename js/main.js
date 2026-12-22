document.addEventListener('DOMContentLoaded', () => {
  FF.router.register('dashboard', el => FF.modules.dashboard.render(el));
  FF.router.register('items', el => FF.modules.items.render(el));
  FF.router.register('logs', el => FF.modules.logs.render(el));
  FF.router.register('settings', el => FF.modules.settings.render(el));
  FF.app.init();
});
