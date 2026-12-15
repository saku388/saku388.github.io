const names=document.querySelectorAll('.name');
names.forEach(n=>{n.textContent=profile.name[0];n.dataset.j=profile.name[1]});
let ja=false;
try{ja=localStorage.getItem('locale')==='ja'}catch{}
const lang=document.querySelector('#lang');
const labels=[...document.querySelectorAll('[data-j]')].map(e=>[e,e.innerHTML]);
function render(){
 document.documentElement.lang=ja?'ja':'en';
 const tr=x=>Array.isArray(x)?x[+ja]:x;
 labels.forEach(([e,en])=>e.innerHTML=ja?e.dataset.j:en);
 lang.textContent=ja?'日本語 / EN':'EN / 日本語';
 document.title=tr(profile.name)+' — Astrophysics';
 const contact=document.querySelector('#contact');
 contact.replaceChildren();
if(profile.email)add(contact,'span',profile.email);
 else add(contact,'span',['Email · To be added','メールアドレス · 掲載準備中']);
 function add(parent,tag,value,href){
  const el=document.createElement(tag);el.textContent=tr(value);if(href)el.href=href;parent.append(el);return el
 }
 for(const page of ['meetings','papers']){
 const list=document.querySelector('#'+page+' .list');list.replaceChildren();
 const meetings=page==='meetings';
 const entries=[...profile[page]].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 if(!entries.length)add(list,'p',meetings?['No meetings listed yet.','研究会・学会の記録は掲載準備中です。']:['No publications listed yet.','論文情報は掲載準備中です。']);
 for(const item of entries){
  const row=add(list,'article','');
  add(row,'small',item.date+(meetings?'   /   '+tr(item.role):''));
  add(row,'h3',item.title||item.event);
  add(row,'p',(meetings?[item.title&&item.event,item.venue]:[item.authors,item.journal]).filter(Boolean).map(tr).join(' · '));
  if(item.url&&/^https?:/.test(item.url))add(row,'a',['Meeting website ↗','研究会サイト ↗'],item.url);
  if(item.doi)add(row,'a','DOI ↗','https://doi.org/'+item.doi);
  if(item.arxiv)add(row,'a','arXiv ↗','https://arxiv.org/abs/'+item.arxiv);
 }
 }
}
lang.onclick=()=>{ja=!ja;try{localStorage.setItem('locale',ja?'ja':'en')}catch{}render()};
render();

// Photography
const photoItems = document.querySelectorAll(
    '#photos .grid figure'
);

const moreButton = document.querySelector('#view-more');

const initialCount = 6;
const additionalCount = 6;

let visibleCount = initialCount;

function updatePhotos() {

    photoItems.forEach((photo, index) => {
        photo.hidden = index >= visibleCount;
    });

    moreButton.hidden = photoItems.length <= initialCount;

    if (visibleCount >= photoItems.length) {
        moreButton.textContent = ja
            ? '閉じる ↑'
            : 'View less ↑';
    } else {
        moreButton.textContent = ja
            ? 'もっと見る ↓'
            : 'View more ↓';
    }
}

moreButton.addEventListener('click', () => {

    if (visibleCount >= photoItems.length) {

        visibleCount = initialCount;
        updatePhotos();

        document.querySelector('#photos').scrollIntoView({
            behavior: 'smooth'
        });

    } else {

        visibleCount += additionalCount;
        updatePhotos();

    }
});

lang.addEventListener('click', updatePhotos);

updatePhotos();