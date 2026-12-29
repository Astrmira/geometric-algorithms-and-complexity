"use strict";
function ck(v,m){if(!v)throw Error(m)}
let C={banks:0,marked:0,offsetWindows:0,coverage:0,macroWitnesses:0,rootChecks:0,cellChecks:0,overlap:0};
for(let L=3;L<=12;L++)for(let K=1;K<=Math.min(5,L);K++){
 let N=2**L,level=(r,d)=>Math.floor(r/2**(L-d));
 function sep(x,e){for(let d=1;d<=L;d++)if(level(x,d)!==level(e,d))return d;return Infinity}
 let seed=0x693ac^L^K;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}function int(k){return rnd()%k}
 for(let q=0;q<750;q++){
   let x=int(N),y=int(N),e=int(N),f=int(N);if(x===e||y===f)continue;let dx=sep(x,e),dy=sep(y,f);if(dx>dy){[x,y]=[y,x];[e,f]=[f,e];[dx,dy]=[dy,dx]}
   let hmax=dy-dx,hmin=Math.max(0,hmax-K);C.marked++;
   for(let h=hmin;h<=hmax;h++){C.offsetWindows++;ck(dy>h,'late coordinate separates after shifted root');let ty=dy-h,tx=dx;ck(level(y,h)===level(f,h),'same angular shifted root');C.rootChecks++;
     let count=0;for(let phase of [0,K]){let ends=[0],start=phase===0?2*K:K;for(let d=start;d<L;d+=2*K)ends.push(d);ends.push(L);
       let find=t=>ends.findIndex(d=>t<=d);let i=find(tx),j=find(ty);if(i!==j)continue;count++;C.macroWitnesses++;let a=ends[i-1],b=ends[i],ya=Math.min(L,a+h),yb=Math.min(L,b+h);
       ck(level(x,a)===level(e,a)&&level(y,ya)===level(f,ya),'common macro parent');ck(level(x,b)!==level(e,b)&&level(y,yb)!==level(f,yb),'both axes separate at same shifted macro edge');C.cellChecks++;
     }
     ck(count>0,'every accepted difference window covered by two shifted grids');C.coverage++;if(count>1)C.overlap++;
   }
 }C.banks++;
}
let result={checks:C};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;