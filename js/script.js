
const projects = JSON.parse(document.getElementById('project-data').textContent);
const app = document.getElementById('app');
const topBtn = document.getElementById('toTop');
const img = (src, alt='') => `<img src="assets/img/${src}" alt="${alt}" loading="lazy">`;
function home(){
  const cards = projects.map((p,i)=>`<a class="float-card" href="#project/${p.id}" style="--y:${[0,-16,-6,-26,-10,-18][i]}px;--r:${[-2,1,-1,1.5,-1.2,2][i]}deg">${img(p.cover_out,p.title)}<b>${p.title}</b></a>`).join('');
  const grid = projects.map((p,i)=>`<a class="work-card" href="#project/${p.id}">${img(p.cover_out,p.title)}<div class="meta"><span class="num">0${i+1} / ${p.cat}</span><h3>${p.title}</h3><p>${p.cn}｜${p.intro}</p></div></a>`).join('');
  app.innerHTML = `<section id="home" class="page hero"><div class="eyebrow">Design Portfolio / 2026</div><h1>Zhang Linguo’s<br><span>Design Portfolio</span></h1><p>本作品集收录六个设计项目，涵盖工业产品设计、智能包装设计、可持续产品设计与品牌包装设计。</p><a class="cta" href="#works">View Selected Works →</a><div class="float-strip">${cards}</div><div class="chips"><span class="chip">工业产品</span><span class="chip">智能包装</span><span class="chip">可持续设计</span><span class="chip">品牌包装</span><span class="chip active">Selected Works</span></div><div class="quote">“设计源于观察，回归于体验。”<small>在理性与感性的交汇处，寻找更好的解决方案。</small></div></section><section id="works" class="page works"><div class="section-head"><h2>Six design works,<br>one clean visual system.</h2><p>点击卡片进入详情页。每个项目按照主视觉、项目概述、细节展示、使用说明、尺寸结构与CMF分析依次展开。</p></div><div class="grid">${grid}</div></section><section id="about" class="page about"><div class="about-left"><span>About</span><strong>Zhang Lingnuo</strong></div><p>关注日常生活中的真实需求，从情绪陪伴、健康饮食、短时休息到食品安全、公共空间与绿色生活，通过产品结构、材料工艺、视觉信息和场景体验建立清晰的设计解决方案。</p></section>`;
}
function detail(id){
  const p = projects.find(x=>x.id===id) || projects[0];
  const heroImage = p.images_out[0];
  const modules = p.images_out.slice(1).map((m,idx)=>`<section class="module"><div class="module-head"><h3>${String(idx+2).padStart(2,'0')} ${m.label}</h3><p>${m.caption}</p></div><div class="module-img">${img(m.src,p.title+' '+m.label)}</div></section>`).join('');
  app.innerHTML = `<section class="page detail"><a class="back" href="#works">← 返回作品列表</a><div class="project-hero"><div class="hero-img">${img(heroImage.src,p.title)}</div><div class="hero-copy"><div class="cat">${p.year} / ${p.cat}</div><h1>${p.title}</h1><h2>${p.cn}</h2><p>${p.intro}</p><div class="tag-row">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></div></div><div class="image-flow"><section class="module"><div class="module-head"><h3>01 ${heroImage.label}</h3><p>${heroImage.caption}</p></div><div class="module-img">${img(heroImage.src,p.title+' '+heroImage.label)}</div></section>${modules}</div><div class="footer-nav"><a href="#works">← 返回首页作品区</a><a href="#home">回到首页 ↑</a></div></section>`;
}
function render(){
  const hash = location.hash || '#home';
  if(hash.startsWith('#project/')) detail(hash.split('/')[1]); else home();
  requestAnimationFrame(()=>window.scrollTo(0,0));
}
window.addEventListener('hashchange', render);render();
window.addEventListener('scroll',()=>{ topBtn.style.display = window.scrollY>600?'block':'none';});
topBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
