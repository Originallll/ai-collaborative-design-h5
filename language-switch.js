(()=>{
 const english=document.documentElement.lang==='en';
 const nav=document.createElement('nav');nav.className='home-language-switch';nav.setAttribute('aria-label',english?'Language':'语言');
 for(const [label,href,active,lang]of [['中文','./index.html?lang=zh#cover',!english,'zh-CN'],['EN','./english.html?lang=en#cover',english,'en']]){
  const item=document.createElement(active?'span':'a');item.textContent=label;item.lang=lang;
  if(active)item.setAttribute('aria-current','page');else{item.href=href;item.hreflang=lang;item.setAttribute('aria-label',english?'Switch to Chinese':'Switch to English');}
  nav.append(item);
 }
 const sync=()=>{const stage=document.querySelector('.phone-stage');if(!stage)return;if(nav.parentElement!==stage)stage.append(nav);nav.hidden=!stage.querySelector('.scene-cover');};
 new MutationObserver(sync).observe(document.getElementById('root'),{childList:true,subtree:true});
 sync();window.addEventListener('hashchange',sync);
})();
