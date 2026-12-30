"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a||1n};
class Q{constructor(a,b=1n){a=B(a);b=B(b);A(b!==0n,'zero denominator');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);this.a=a/g;this.b=b/g;}mul(z){z=z instanceof Q?z:new Q(z);return new Q(this.a*z.a,this.b*z.b)}div(z){z=z instanceof Q?z:new Q(z);return new Q(this.a*z.b,this.b*z.a)}cmp(z){z=z instanceof Q?z:new Q(z);let a=this.a*z.b,b=z.a*this.b;return a<b?-1:a>b?1:0}eq(z){return this.cmp(z)===0}pow(k){return new Q(this.a**B(k),this.b**B(k))}}
const q=(a,b=1n)=>new Q(a,b),range=n=>Array.from({length:n},(_,i)=>i),pot=(a,b)=>a===0||b===0?q(1):q(B(a+b)**B(a+b),B(a)**B(a)*B(b)**B(b));
const R={stockBanks:0,mixedPaths:0,terminalRows:0,smallPeels:0,largeLightChildren:0,lightMass:0,terminalShells:0,sameSidePotential:0,perIncidenceCount:0,perChildCount:0,midpointShrink:0,extraEntropyIncrements:0,tailTelescopes:0,tailMonotonic:0,smallEntropyBounds:0,largeEntropyBounds:0,cutBanks:0,cutBandTests:0,firstBadBands:0};
let seed=761,rnd=k=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%k};
function sorted(h){return [...new Set(h.map(String))].map(B).sort((a,b)=>a<b?-1:a>b?1:0)}
function decomp(stock,B0,logF){
 stock=sorted(stock);const M=stock.length,ratio=1n<<B(16*logF),stack=[stock];let assigned=0,lightMass=0;
 while(stack.length){
  let root=stack.pop(),hs=root,terminal=[],tests=[],earlier=[];
  while(hs.length>1){
   let lo=hs[0],hi=hs.at(-1),L=hs.filter(x=>x*2n<=lo+hi),U=hs.filter(x=>x*2n>lo+hi),light=L.length<=U.length?L:U,heavy=L.length<=U.length?U:L,side=L.length<=U.length?-1:1,delta=hi-lo;
   A(L.length&&U.length&&(heavy.at(-1)-heavy[0])*3n<=delta*2n,'true central split');R.midpointShrink++;
   if(light.length<B0){for(let h of light){terminal.push({h,side});earlier.push({h,side})}R.smallPeels++;}
   else {tests.push({lo,hi,delta,side,m:light.length,earlier:[...earlier]});stack.push(light);R.largeLightChildren++;lightMass+=light.length;}
   hs=heavy;
  }
  const center=hs[0];terminal.push({h:center,side:0});assigned+=terminal.length;R.terminalRows+=terminal.length;
  let ann=new Map,checks=new Map;
  for(let {h,side} of terminal)if(side){let D=abs(h-center),j=D.toString(2).length-1,code=side+":"+j;ann.set(code,1+(ann.get(code)||0));A(side=== (h>center?1:-1),'actual peel side');}
  for(let c of ann.values()){A(c<=8*B0,'bounded shell occupancy with arbitrary mixed large offshoots');R.terminalShells++;}
  for(let v of tests){
   let d=v.side===1?v.hi-center:center-v.lo;A(d>0n&&v.delta<=3n*d,'minority-side span about path center');
   let eligible=[];
   for(let I of v.earlier)if(I.side===v.side){
    let D=abs(I.h-center);A(D>=d,'same-side earlier terminal is beyond actual node');if(D<=ratio*v.delta){
     A(D<=3n*ratio*d,'eligible distance range');eligible.push(I);R.sameSidePotential++;
     checks.set(String(I.h),1+(checks.get(String(I.h))||0));
    }
   }
   A(eligible.length<=8*B0*(16*logF+5),'per-child eligible earlier terminal rows in bounded annular range');R.perChildCount++;
  }
  for(let c of checks.values()){A(c<=4*(16*logF+5),'per-terminal same-side later overlap-candidate count under geometric shrink');R.perIncidenceCount++}
  R.mixedPaths++;
 }
 A(assigned===M,'every original row exactly one terminal group');A(lightMass<=M*Math.ceil(Math.log2(M)),'light mass total');R.lightMass+=lightMass;R.stockBanks++;
}
for(let i=0;i<140;i++){
 let n=100+rnd(600),h=range(n).map(j=>{let b=rnd(2+(i%3===0?1000:110)),k=(1n<<B(b))*B(1+rnd(127))+B(j+1);return i%7===0?k:(rnd(2)?-k:k);});
 for(let B0 of [4,8,16,31])decomp(h,B0,1+i%8);
}
for(let i=0;i<80;i++){
 let h=[0n],rows=20+i%20;
 for(let j=1;j<rows;j++){
  let off=1n<<B(j*(2+i%7)+1),num=1+rnd(30);for(let c=0;c<num;c++)h.push((j%3===0?-1n:1n)*off+B(c));
 }
 for(let B0 of [4,10,20])decomp(h,B0,1+i%8);
}
// Explicit same-side mixed examples: outer small peels followed by large right
// offshoots near the center, plus alternating opposite-side peels.
for(let i=0;i<60;i++){
 let h=[0n];for(let j=1;j<=12;j++){
  let o=1n<<B(6*j),count=j%3===0?1+i%3:32+i%11;
  for(let c=0;c<count;c++)h.push((j%4===0?-1n:1n)*o+B(c));
 }
 decomp(h,6,2);
}
// Exact f(a,b)=log2 pot(a,b). All inequalities evaluated without floats.
for(let trial=0;trial<800;trial++){
 let c=1+rnd(10),len=2+rnd(12),b=range(len).map(()=>rnd(15)),T=12,s=range(len).map(()=>rnd(c+1)),J=range(len).filter(i=>b[i]>0&&s[i]>0&&b[i]<=T);let tail=0,allTail=0,left=q(1),upper=q(1);
 for(let v=len-1;v>=0;v--){
  let a=allTail+rnd(12),delta=pot(a+s[v],b[v]).div(pot(a,b[v]));
  A(delta.cmp(1)>=0&&delta.cmp(pot(s[v],b[v]))<=0,'exact concave increment upper');R.extraEntropyIncrements++;R.largeEntropyBounds++;
  if(J.includes(v)){
   let up=pot(tail+c,b[v]).div(pot(tail,b[v]));A(delta.cmp(up)<=0,'a>=later interacting b and s<=terminal count');left=left.mul(delta);upper=upper.mul(up);R.tailMonotonic++;tail+=b[v];
  }
  allTail+=b[v];
 }
 A(upper.eq(pot(c,tail))&&left.cmp(upper)<=0,'exact telescoping entropy product');R.tailTelescopes++;
 let elementary=q(3*(c+tail),c).pow(c);A(upper.cmp(elementary)<=0,'f(c,B)<=c(log2(1+B/c)+log2(e)) with e<3');R.smallEntropyBounds++;
}
// Middle-third cut bank with intentional occupancy in all first 15..25 bands.
function cut(hs,J=1200){
 hs=sorted(hs);let lo=hs[0],span=hs.at(-1)-lo,den=B(12*J),found=false,fail=0;
 for(let j=0;j<J;j++){let cc=B(4*J+4*j+2),l=0,r=0,b=0;for(let h of hs){let z=(h-lo)*den-cc*span;if(z< -span)l++;else if(z>span)r++;else b++;}R.cutBandTests++;if(20*b<=Math.min(l,r)){A(l>0&&r>0,'valid cut');found=true;break;}fail++;}
 A(found,'minority-relative cut exists');R.firstBadBands+=fail;R.cutBanks++;
}
for(let trial=0;trial<100;trial++){let den=12n*1200n,scale=1n<<B(trial%20*37),h=[0n,den*100n*scale];
 for(let j=0;j<15+trial%10;j++)h.push((4n*1200n+4n*B(j)+2n)*100n*scale);
 for(let j=0;j<150;j++)h.push(den*100n*scale-B(j+1));cut(h);
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));
