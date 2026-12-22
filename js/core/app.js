const FF = window.FF || {};
FF.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    FF.router.init();
  },
  applyTheme() {
    let t = FF.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = FF.storage.getSettings(); s.theme = theme; FF.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    FF.storage.saveItems([
      { id: 'i1', name: 'Sample Entry 1', category: 'demo', status: 'active', notes: 'Demo data for FitFlow' },
      { id: 'i2', name: 'Sample Entry 2', category: 'demo', status: 'active', notes: '' }
    ]);
    FF.storage.saveLogs([
      { id: 'l1', title: 'Sample log entry', date: new Date().toISOString().slice(0,10), notes: 'Loaded from sample' }
    ]);
    FF.utils.toast('Sample data loaded', 'success');
    FF.router.navigate('dashboard');
  }
};
window.FF = FF;
