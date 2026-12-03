/* oddly fine · kupa yapılandırıcı
   Blender'da bir kez çizilmiş beyaz kupa (mug_base) + baskı yüzeyinin UV haritası (mug_uv).
   Seçilen etiket tarayıcıda kupanın kavisine sarılır, ışık ve gölge kupadan gelir. */
(()=>{
const RECTS=[[0.0606,0.0429,0.8788,0.2571],[0.0572,0.3071,0.4411,0.1295],[0.5017,0.3071,0.4411,0.1295],[0.0572,0.4379,0.4411,0.1295],[0.5017,0.4379,0.4411,0.1295],[0.0572,0.5686,0.4411,0.1295],[0.5017,0.5686,0.4411,0.1295],[0.0572,0.6993,0.4411,0.1295],[0.5017,0.6993,0.4411,0.1295],[0.0572,0.8300,0.4411,0.1295],[0.5017,0.8300,0.4411,0.1295]];
const BASE='mug_base.webp', UV='mug_uv.png';
const TW=2048, TH=604, UC=0.43;          // baskı şeridi: kupanın çevresi x 76 mm
const INK='#1E1B2E', CORAL='#FF5E5B';
const imgCache={};
const loadImg=src=>imgCache[src]||(imgCache[src]=new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=no;i.src=src}));
let A=null;
async function assets(){
  if(A) return A;
  A=(async()=>{
    const [b,u]=await Promise.all([loadImg(BASE),loadImg(UV)]);
    const bb=await createImageBitmap(b,{premultiplyAlpha:'none'});
    const ub=await createImageBitmap(u,{colorSpaceConversion:'none',premultiplyAlpha:'none'});
    const w=bb.width,h=bb.height,c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d',{willReadFrequently:true});
    g.drawImage(bb,0,0);const base=g.getImageData(0,0,w,h);
    g.clearRect(0,0,w,h);g.drawImage(ub,0,0);const uv=g.getImageData(0,0,w,h).data;
    const idx=[];for(let p=0,n=w*h;p<n;p++)if(uv[p*4+3]>220)idx.push(p);
    return {w,h,base,uv,idx:Int32Array.from(idx)};
  })();
  return A;
}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
async function texture(sheet,ri,tag,plate){
  const sh=await loadImg(sheet);
  try{await document.fonts.load("800 44px 'Baloo 2'")}catch(e){}
  const c=document.createElement('canvas');c.width=TW;c.height=TH;const g=c.getContext('2d');
  g.fillStyle='#fff';g.fillRect(0,0,TW,TH);
  if(/(^|\/)w_/.test(sheet)){g.drawImage(sh,0,0,TW,TH);return g.getImageData(0,0,TW,TH).data}
  const [rx,ry,rw,rh]=RECTS[ri],W=sh.naturalWidth,H=sh.naturalHeight;
  const sw=rw*W,shh=rh*H,s=Math.min(880/sw,350/shh),dw=sw*s,dh=shh*s;
  const cx=UC*TW,dy=TH*0.40-dh/2;
  g.imageSmoothingQuality='high';g.drawImage(sh,rx*W,ry*H,sw,shh,cx-dw/2,dy,dw,dh);
  const ty=dy+dh+26;
  if(ri===0){}else if(plate){ // 06 ANKARA plakası
    g.font="800 40px 'Baloo 2'";const t=plate.toLocaleUpperCase('tr-TR'),tw=g.measureText(t).width,pw=tw+92,ph=62,px=cx-pw/2;
    rr(g,px,ty,pw,ph,10);g.fillStyle='#fff';g.fill();g.lineWidth=5;g.strokeStyle=INK;g.stroke();
    g.save();rr(g,px,ty,40,ph,10);g.clip();g.fillStyle='#2D5BD3';g.fillRect(px,ty,40,ph);g.restore();
    g.fillStyle='#fff';g.font="800 18px 'Baloo 2'";g.textAlign='center';g.textBaseline='middle';g.fillText('TR',px+20,ty+ph/2+2);
    g.fillStyle=INK;g.font="800 40px 'Baloo 2'";g.fillText(t,px+40+(pw-40)/2,ty+ph/2+3);
  }else{
    g.font="800 44px 'Baloo 2'";g.textBaseline='top';g.textAlign='left';
    const a='oddly ',b='fine',c2=tag?'  ·  '+tag:'';const wa=g.measureText(a).width,wb=g.measureText(b).width;
    g.font="700 30px 'Baloo 2'";const wc=g.measureText(c2).width;let x=cx-(wa+wb+wc)/2;
    g.font="800 44px 'Baloo 2'";g.fillStyle=INK;g.fillText(a,x,ty);g.fillStyle=CORAL;g.fillText(b,x+wa,ty);
    g.font="700 30px 'Baloo 2'";g.fillStyle='#6b6585';g.fillText(c2,x+wa+wb,ty+11);
  }
  return g.getImageData(0,0,TW,TH).data;
}
async function render(cv,sheet,ri,tag,plate){
  const [M,T]=await Promise.all([assets(),texture(sheet,ri,tag,plate)]);
  if(cv.width!==M.w){cv.width=M.w;cv.height=M.h}
  const g=cv.getContext('2d'),out=new ImageData(new Uint8ClampedArray(M.base.data),M.w,M.h),o=out.data,b=M.base.data,uv=M.uv,ix=M.idx;
  for(let k=0;k<ix.length;k++){
    const i=ix[k]*4,u=(uv[i]+uv[i+1]/255)/255,v=uv[i+2]/255;
    let fx=u*TW-.5,fy=(1-v)*(TH-1);if(fx<0)fx+=TW;
    const x0=fx|0,y0=fy|0,ax=fx-x0,ay=fy-y0,x1=(x0+1)%TW,y1=Math.min(y0+1,TH-1);
    const p00=(y0*TW+x0)*4,p10=(y0*TW+x1)*4,p01=(y1*TW+x0)*4,p11=(y1*TW+x1)*4;
    for(let ch=0;ch<3;ch++){
      const t=(T[p00+ch]*(1-ax)+T[p10+ch]*ax)*(1-ay)+(T[p01+ch]*(1-ax)+T[p11+ch]*ax)*ay;
      const sh=Math.min(b[i+ch]/226,1.12);
      o[i+ch]=t*sh;
    }
  }
  g.putImageData(out,0,0);
}
function chipStyle(sheet,ri){const [rx,ry,rw,rh]=RECTS[ri];
  return `background-image:url('${sheet}');background-size:${(100/rw).toFixed(2)}% auto;background-position:${(rx/(1-rw)*100).toFixed(2)}% ${(ry/(1-rh)*100).toFixed(2)}%`}
function setup(box){
  const sheet=box.dataset.k,tag=box.dataset.tag||'',plate=box.dataset.plate||'';
  const chips=box.querySelector('.kchips'),cv=box.querySelector('canvas.mugcv');
  if(!chips||!cv)return;
  chips.innerHTML=RECTS.map((r,i)=>`<button type="button" class="kchip${i==(+box.dataset.sel||0)?' on':''}" data-i="${i}" aria-label="etiket ${i+1}" style="${chipStyle(sheet,i)}"></button>`).join('');
  const go=()=>{box.classList.add('busy');render(cv,sheet,+box.dataset.sel||0,tag,plate).finally(()=>box.classList.remove('busy'))};
  box._go=go;go();
}
document.addEventListener('click',e=>{
  const c=e.target.closest('.kchip');if(!c)return;const box=c.closest('.mugbox');
  box.dataset.sel=c.dataset.i;box.querySelectorAll('.kchip').forEach(x=>x.classList.toggle('on',x===c));box._go&&box._go();
});
window.mugBox=function(box,opts){ // opts: {k, tag, plate} ile yeniden kur
  if(opts){Object.assign(box.dataset,opts);box.dataset.sel=box.dataset.sel||0}
  setup(box);
};
// görünür olunca kur
const io=('IntersectionObserver' in window)?new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting&&!en.target._done){en.target._done=1;setup(en.target)}}),{rootMargin:'200px'}):null;
window.mugWatch=root=>(root||document).querySelectorAll('.mugbox').forEach(b=>{if(b.offsetParent===null)return;if(io)io.observe(b);else setup(b)});
})();
