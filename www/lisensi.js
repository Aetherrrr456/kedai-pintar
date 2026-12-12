/* Kedai Pintar - masa uji coba 7 hari & kode aktivasi. Dimuat dari index.html */
(function(){
const LK='kp_lic',DAYS=7,WA='6281220634425';
const SEC=['msC9AqkJ','lWsB6Ona','gdZi7bnA'].join(''),AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function h53(s,seed){let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0,c;i<s.length;i++){c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return 4294967296*(2097151&h2)+(h1>>>0)}
function enc(n){let o='';for(let i=0;i<5;i++){o+=AL[n%32];n=Math.floor(n/32)}return o}
const codeFor=id=>{const s=SEC+'|'+id;return enc(h53(s,1))+'-'+enc(h53(s,2))};
const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const ld=()=>{try{return JSON.parse(localStorage.getItem(LK))||{}}catch(e){return{}}};
const sv=l=>{try{localStorage.setItem(LK,JSON.stringify(l))}catch(e){}};
function newId(){let s='';for(let i=0;i<8;i++)s+=AL[Math.floor(Math.random()*32)];return s.slice(0,4)+'-'+s.slice(4)}
function status(){const now=Date.now();let l=ld(),ch=false;
if(!l.id){l.id=newId();ch=true}if(!l.start){l.start=now;ch=true}
if(!l.last||now>l.last){l.last=now;ch=true}
const used=l.last-l.start,own=(()=>{try{return JSON.parse(localStorage.getItem('kp_sess')).mode==='pantau'}catch(e){return false}})(),act=own||(!!l.act&&norm(l.act)===norm(codeFor(l.id)));
if(ch)sv(l);
return{id:l.id,act:act,left:Math.max(0,Math.ceil((DAYS*864e5-used)/864e5)),expired:!act&&used>=DAYS*864e5}}
const css=document.createElement('style');
css.textContent='.lkbar{background:#fdf1d8;color:#7a5410;border:1px solid #f1d9a0;border-radius:12px;padding:10px 14px;margin-bottom:14px;display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-weight:600}#lock{display:none;position:fixed;inset:0;z-index:48;background:#0a3a2a;color:#fff;overflow:auto;padding:24px 16px;box-sizing:border-box}.lkw{max-width:440px;margin:0 auto;text-align:center}.lkl{width:84px;height:84px;margin:20px auto 14px;border-radius:22px;overflow:hidden;background:#fff}.lkl svg,.lkl img{width:100%;height:100%;display:block}.lkw h1{font-family:Bricolage Grotesque,system-ui,sans-serif;font-size:30px;margin:0 0 10px}.lkw p{color:#d6ece0;margin:0 0 18px}.lkc{background:#fff;color:#10231a;border-radius:18px;padding:20px;text-align:left}.lkc .btn{width:100%;margin-top:10px;text-align:center;box-sizing:border-box}.lkid{font:800 28px ui-monospace,Menlo,monospace;letter-spacing:.08em;color:#0a3a2a;margin:2px 0 4px}';
document.head.appendChild(css);
document.body.insertAdjacentHTML('beforeend','<div id="lock"></div>');
const wa=id=>'https://wa.me/'+WA+'?text='+encodeURIComponent('Halo, saya ingin mengaktifkan Kedai Pintar. Kode perangkat saya: '+id);
const form=(id,inp)=>'<label>Kode perangkat</label><div class="lkid">'+id+'</div><a class="btn" href="'+wa(id)+'" target="_blank" rel="noopener">Minta kode via WhatsApp</a><label style="margin-top:14px">Kode aktivasi</label><input id="'+inp+'" placeholder="XXXXX-XXXXX" autocapitalize="characters" autocomplete="off"><button class="btn" onclick="KPact(\'#'+inp+'\')">Aktifkan</button>';
function tick(){const s=status(),e=document.querySelector('#lock');
if(s.expired){if(e.dataset.on!=='1'){e.dataset.on='1';e.innerHTML='<div class="lkw"><div class="lkl">'+(typeof logoImg==='function'?logoImg():'')+'</div><h1>Masa uji coba berakhir</h1><p>Terima kasih sudah mencoba Kedai Pintar. Untuk melanjutkan, aktifkan dengan kode dari kami. Data Anda tetap aman di perangkat ini.</p><div class="lkc">'+form(s.id,'lk_in')+'<button class="btn o" onclick="backup()">Cadangkan data</button></div></div>'}e.style.display='block';document.body.style.overflow='hidden'}
else{e.dataset.on='';e.style.display='none';if(typeof S==='object'&&!S.cust)document.body.style.overflow=''}
return s}
window.KPact=function(sel){const l=ld(),v=document.querySelector(sel).value;
if(norm(v)&&norm(v)===norm(codeFor(l.id))){l.act=v.trim();sv(l);try{closeM()}catch(e){}toast('Aplikasi berhasil diaktifkan. Terima kasih!');document.querySelector('#lock').dataset.on='';window.render()}else toast('Kode tidak cocok. Periksa kembali.')};
window.KPask=function(){const s=status();modal('<h3 style="margin-top:0">Aktifkan Kedai Pintar</h3><p class="mu">Kirim kode perangkat ke kami, lalu masukkan kode aktivasi yang kami berikan.</p>'+form(s.id,'lk_in2')+'<button class="btn o" style="width:100%;margin-top:10px" onclick="closeM()">Nanti saja</button>')};
const R0=window.render;
window.render=function(){const s=tick();R0.apply(this,arguments);
const m=document.querySelector('#main');if(!m||(typeof S==='object'&&S.cust))return;
if(!s.act&&!s.expired)m.insertAdjacentHTML('afterbegin','<div class="lkbar"><span>\u23F3 Uji coba gratis: sisa '+s.left+' hari</span><button class="btn s" onclick="KPask()">Aktifkan</button></div>');
if(S.v==='lap')m.insertAdjacentHTML('beforeend','<div class="card np"><h3>Lisensi</h3><p style="margin:0">Status: <b>'+(s.act?'Aktif \u2705':'Uji coba, sisa '+s.left+' hari')+'</b></p><p class="mu" style="margin:6px 0 0">Kode perangkat: <b>'+s.id+'</b></p>'+(s.act?'':'<button class="btn s" style="margin-top:10px" onclick="KPask()">Masukkan kode aktivasi</button>')+'</div>')};
window.render();setInterval(tick,60000);
})();
