'use strict';
const byId = id => document.getElementById(id);
const choices = [...document.querySelectorAll('.edition')];
const names = {fox: 'Mia', bunny: 'Leo'};
const descriptions = ['meets a fallen star in the garden', 'takes off in a rocket', 'flies past the planets', 'waves goodbye on the moon'];
let key = 'fox', page = 0;
function show() {
  const name = names[key];
  const file = 'sample/' + key + '-';
  choices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.key === key)));
  byId('front').src = file + 'wrap.webp';
  byId('front').alt = name + ' and the Lost Star, front cover';
  byId('inside').src = file + (page+1) + '.webp';
  byId('inside').alt = name + ' ' + descriptions[page] + '.';
  byId('count').textContent = name + '  ·  ' + (page+1) + ' of 4';
  for (const [id,suffix,label] of [['pages','story','interior'],['jacket','cover','cover']]) {
    byId(id).href = file + suffix + '.pdf';
    byId(id).download = name.toLowerCase() + '-' + label + '.pdf';
    byId(id).setAttribute('aria-label','Download ' + name + ' ' + label + ' PDF');
  }
}
choices.forEach(b => b.addEventListener('click', () => { key=b.dataset.key; show(); }));
byId('next').addEventListener('click', () => {page=(page+1)%4; show();});
byId('prev').addEventListener('click', () => {page=(page+3)%4; show();});
const usd = cents => '$' + (Math.round(cents) / 100).toFixed(2);
function fees(){
  const n = Number(byId('qty').value);
  const plan = 4900 + 100*n, fulfill = 75*n;
  byId('qLabel').textContent = n;
  byId('sub').textContent = usd(plan);
  byId('fulfill').textContent = usd(fulfill);
  byId('total').textContent = usd(plan + fulfill);
  byId('per').textContent = usd((plan + fulfill) / n);
}
byId('qty').addEventListener('input', fees);
window.addEventListener('pageshow', fees);
show(); fees();
