const entries = [
  { label: '海报平面', href: '/portfoli_Aurora/projects/ecommerce-collection/' },
  { label: '电商详情页', href: '/portfoli_Aurora/projects/product-details/' },
  { label: '视频TVC', href: '/portfoli_Aurora/projects/video-tvc/' },
  { label: '品牌官网', href: '/portfoli_Aurora/projects/brand-website/' },
];

const host = document.querySelector('#visual-portfolio-navigation');
const pathname = location.pathname.replace(/(?:\/index\.html|\/)$/, '') + '/';
const current = entries.find(entry => entry.href === pathname);
const nav = document.createElement('nav');
nav.setAttribute('aria-label', '视觉作品导航');

const back = document.createElement('a');
back.className = 'visual-nav-back';
back.href = '/portfoli_Aurora/?folder=visual#projects';
back.setAttribute('aria-label', '返回作品集');
back.innerHTML = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path d="M19 12H5m6-6-6 6 6 6"/></svg><span>返回</span>';

const categories = document.createElement('div');
categories.className = 'visual-nav-categories';
for (const entry of entries) {
  const link = document.createElement('a');
  link.href = entry.href;
  link.textContent = entry.label;
  if (entry === current) link.setAttribute('aria-current', 'page');
  categories.append(link);
}

nav.append(back, categories);
host.append(nav);
