// Shared APK list reader for public pages
// Uses same localStorage key as admin panel
const APK_KEY = 'robiul_apks';

function getPublicApks() {
  try {
    return JSON.parse(localStorage.getItem(APK_KEY)) || [];
  } catch {
    return [];
  }
}

function renderPublicApps(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const list = getPublicApks();

  if (list.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center text-gray-500 py-10">
        <i class="fas fa-mobile-alt text-4xl mb-3 opacity-40"></i>
        <p>এখনো কোনো অ্যাপ পাবলিশ করা হয়নি</p>
      </div>`;
    return;
  }

  container.innerHTML = list.map(apk => `
    <div class="project-card glass rounded-2xl overflow-hidden">
      <div class="h-36 bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center">
        <i class="fas fa-mobile-alt text-5xl opacity-80"></i>
      </div>
      <div class="p-6">
        <div class="flex items-center gap-2 mb-2 flex-wrap">
          <h3 class="text-xl font-semibold">${escapeHtml(apk.name)}</h3>
          ${apk.version ? `<span class="text-xs px-2 py-0.5 rounded-full bg-slate-700 text-gray-300">v${escapeHtml(apk.version)}</span>` : ''}
        </div>
        <p class="text-gray-400 text-sm mb-4">${escapeHtml(apk.desc || 'Android অ্যাপ')}</p>
        <a href="${escapeHtml(apk.link)}" target="_blank" rel="noopener"
           class="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-indigo-500 rounded-full text-sm font-medium transition">
          <i class="fas fa-download"></i> ডাউনলোড / ইনস্টল
        </a>
      </div>
    </div>
  `).join('');
}

function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str || '';
  return d.innerHTML;
}
