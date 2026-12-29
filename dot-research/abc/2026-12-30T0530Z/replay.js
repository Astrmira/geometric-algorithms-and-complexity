"use strict";
const result=(()=>{const n=4,old=Array.from({length:n},(_,i)=>[(i+3)%4,i]),p=x=>2*x+1,o=x=>2*x;
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;let N=8,x=(b-a+N)%N,y=(c-a+N)%N,z=(d-a+N)%N;return(y<x)!==(z<x);}
const C=[];for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)C.push([a,b]);
const miss=old.map((v,i)=>[...Array(n).keys()].filter(s=>!v.includes(s)));
let Kpos=[];for(let i=0;i<n;i++)for(let j of miss[i])Kpos.push([j,i]);
let key=(j,i)=>Kpos.findIndex(([s,O])=>j===s&&i===O);
let cnt={chords:0,dup:0,FK:0,T:0,models:0,byLost:[0,0,0,0,0]},samples=[],min=5;
for(let cm=0;cm<1<<C.length;cm++){let comp=C.filter((_,j)=>cm>>j&1);if(comp.some(([a,b],j)=>comp.some(([c,d],k)=>k>j&&alt(p(a),p(b),p(c),p(d)))))continue;cnt.chords++;
 for(let di=0;di<81;di++){let q=di,dup=Array.from({length:n},(_,i)=>{let d=q%3;q=Math.floor(q/3);return d===0?-1:miss[i][d-1]});
 if(dup.some((h,i)=>h>=0&&dup.some((k,j)=>k>=0&&i<j&&alt(o(i),p(h),o(j),p(k)))))continue;cnt.dup++;
 const access=(i,h)=>!comp.some(([a,b])=>alt(o(i),p(h),p(a),p(b)));
 for(let fm=0;fm<3;fm++){
 const F=(i,j)=>i!==j&&Math.abs(i-j)===2&&((fm===1&&Math.min(i,j)===0)||(fm===2&&Math.min(i,j)===1));
 if(comp.some(([a,b])=>F(a,b)))continue;for(let km=0;km<256;km++){const K=(h,i)=>{let x=key(h,i);return x>=0&&!!(km>>x&1);};
  if(Kpos.some(([h,i])=>old[i].some(s=>F(h,s))&&!K(h,i)))continue;
  if(Kpos.some(([h,i])=>access(i,h)&&!K(h,i)&&dup[i]!==h))continue; // no feasible addition
  if(dup.some((d,i)=>d>=0&&miss[i].some(h=>K(h,i)!==[...old[i],d].some(s=>F(h,s)))))continue;
  if(dup.some((d,i)=>d>=0&&old.some((_,j)=>i!==j&&![...old[i],d].some(s=>K(s,j)))))continue;
  if(comp.some(([a,b])=>old.some((_,i)=>K(a,i)&&K(b,i))))continue; if(comp.some(([a,b])=>old.some((P,i)=>(P.includes(a)&&K(b,i)&&!F(a,b))||(P.includes(b)&&K(a,i)&&!F(a,b)))))continue;
  if(C.some(([a,b])=>F(a,b)&&dup.some((h,i)=>h>=0&&alt(p(a),p(b),o(i),p(h))&&!F(a,h)&&!F(b,h))))continue;
  cnt.FK++;
  let forced=0;
  for(let j=0;j<8;j++){let [h,i]=Kpos[j];if(K(h,i)&&(old[i].some(s=>F(h,s))||![...Array(n).keys()].some(s=>!old[i].includes(s)&&F(h,s))))forced|=1<<j;}
  let blocked=false;
  for(let tm=km;;tm=(tm-1)&km){if((tm&forced)!==forced){if(!tm)break;continue;}const T=(h,i)=>{let k=key(h,i);return k>=0&&!!(tm>>k&1);};
   cnt.T++;
   if(Kpos.some(([h,i])=>T(h,i)&&C.some(([a,b])=>F(a,b)&&alt(p(h),o(i),p(a),p(b))&&!((F(h,a)&&!old[i].includes(b))||(F(h,b)&&!old[i].includes(a)))))){if(!tm)break;continue;}
   if(Kpos.some(([h,i])=>T(h,i)&&Kpos.some(([s,j])=>T(s,j)&&i!==j&&alt(p(h),o(i),p(s),o(j))&&!F(h,s)&&!(T(h,j)&&T(s,i))))){if(!tm)break;continue;}
   if(Kpos.some(([h,i])=>T(h,i)&&dup.some((k,j)=>k>=0&&alt(p(h),o(i),p(k),o(j))&&!F(h,k)&&!K(k,i)))){if(!tm)break;continue;}
   // For each old, pure-C corners across either side must be blocked by the adjacent-neighbor separation criterion.
   let lost=[],badCorners=[];
   for(let i=0;i<4;i++){let[a,b]=old[i],hasComp=comp.some(([x,y])=>Math.min(x,y)===Math.min(a,b)&&Math.max(x,y)===Math.max(a,b));let j=(i+3)%4,k=(i+1)%4,d=old[j][0],c=old[k][1];let l=hasComp&&!K(d,i)&&!K(b,j)&&!F(b,d),r=hasComp&&!K(c,i)&&!K(a,k)&&!F(a,c);badCorners.push([l,r]);if(l&&r)lost.push(i);}
   cnt.models++;cnt.byLost[lost.length]++;if(lost.length<min){min=lost.length;samples=[];}if(lost.length===min&&samples.length<10)samples.push({comp,dup,fm,km,tm,lost,badCorners});
   break;
  }
 }
 }
 }
}
return {cnt,min,samples};})();
if(result.cnt.models!==3||result.min!==4||result.samples.some(z=>z.dup.some(x=>x>=0)||z.fm!==0||z.km!==0||z.tm!==0))throw Error("unexpected local model");
console.log(JSON.stringify(result,null,2));

