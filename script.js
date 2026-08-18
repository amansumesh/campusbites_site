let cartCount=1;
function showApp(view){document.body.classList.add('logged-in');document.getElementById('loginScreen').classList.add('hidden');document.getElementById('appScreen').classList.remove('hidden');showView(view)}
function showView(view){
  document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));
  const el=document.getElementById(view); if(el) el.classList.remove('hidden');
  document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
  document.getElementById('bottomNav').classList.toggle('nav-hidden',['confirm','pickup','track','cart'].includes(view));
}
function togglePin(){const p=document.getElementById('pin');p.type=p.type==='password'?'text':'password'}
function addToCart(){cartCount++;document.getElementById('cartCount').textContent=cartCount;showView('cart')}
showView('home');
