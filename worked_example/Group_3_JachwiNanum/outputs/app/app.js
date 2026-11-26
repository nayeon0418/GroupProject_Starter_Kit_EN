// Group 3 - fictional local demo. No network, payment or personal data.
const participated = new Set();
function findListings(query, area) {
  const q = query.trim().toLowerCase();
  return window.LISTINGS.filter(x => (!area || x.area === area) && x.title.toLowerCase().includes(q));
}
function joinListing(id) {
  const item = window.LISTINGS.find(x => x.id === id);
  if (!item || participated.has(id) || item.joined >= item.target) return false;
  item.joined += 1;
  participated.add(id);
  return true;
}
function render() {
  const out = document.getElementById('results');
  out.replaceChildren();
  const found = findListings(document.getElementById('question').value, document.getElementById('area').value);
  if (!found.length) { const p=document.createElement('p'); p.textContent='No matching listings. Try another item or area.'; out.appendChild(p); return; }
  for (const x of found) {
    const card=document.createElement('article'); card.className='card';
    const heading=document.createElement('h2'); heading.textContent=x.id+' · '+x.title;
    const info=document.createElement('p');
    info.textContent=x.area+' | Total KRW '+x.total.toLocaleString('en-US')+' / Target '+x.target+' / Per person KRW '+(x.total/x.target).toLocaleString('en-US');
    const status=document.createElement('p');
    status.textContent='Joined '+x.joined+'/'+x.target+' | '+(x.joined>=x.target?'Full':'Open');
    const button=document.createElement('button'); button.type='button';
    button.disabled=participated.has(x.id)||x.joined>=x.target;
    button.textContent=participated.has(x.id)?'Joined in demo':x.joined>=x.target?'Full':'Simulate joining';
    button.addEventListener('click',()=>{ if(joinListing(x.id)) { document.getElementById('feedback').textContent=x.id+' joined in this demo. No real order or payment was made.'; render(); } });
    card.append(heading,info,status,button); out.appendChild(card);
  }
}
document.getElementById('search').addEventListener('submit',e=>{e.preventDefault();document.getElementById('feedback').textContent='';render();});
document.getElementById('area').addEventListener('change',()=>{document.getElementById('feedback').textContent='';render();});
render();
