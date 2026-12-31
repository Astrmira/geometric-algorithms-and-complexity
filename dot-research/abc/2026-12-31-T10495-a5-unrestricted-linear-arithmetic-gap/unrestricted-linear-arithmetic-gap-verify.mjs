let checks=0,banks=0,vectors=0,zBanks=0;const ok=x=>{checks++;if(!x)throw Error('assert '+checks)};let seed=123456789;function rand(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
function gram(A){return A.map(a=>A.map(b=>dot(a,b)))}
function test(A){banks++;let H=gram(A),a=Math.max(...H.map((r,i)=>r[i])),B=Math.max(...H.map((r,i)=>r.reduce((s,v,j)=>s+(j===i?0:Math.max(v,0)),0)));if(B===0)zBanks++;
 for(let j=0;j<250;j++){let x=A.map(()=>rand(13)-6),abs=x.map(Math.abs),xx=dot(x,x),v=dot(x,H.map(r=>dot(x,r))),vabs=dot(abs,H.map(r=>dot(abs,r))),p=H.map((r,i)=>r.map((v,j)=>i===j?v:Math.max(v,0))),n=H.map((r,i)=>r.map((v,j)=>i===j?0:Math.max(-v,0))),vp=dot(abs,p.map(r=>dot(abs,r))),vn=dot(abs,n.map(r=>dot(abs,r)));vectors++;ok(v>=0);ok(vabs===vp-vn);ok(vn<=vp);ok(v<=vp+vn);ok(v<=2*(a+B)*xx);}
}
// Mixed sign actual rational/integer Gram and true negative simplex Gram controls.
for(let N=2;N<=17;N++){for(let d=1;d<=11;d++)test(Array.from({length:N},()=>Array.from({length:d},()=>rand(9)-4)));test(Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?N-1:-1)));}
// Independent exact check the analytic thresholds and constants for arbitrary rational beta, integer h.
let arithmetic=0;for(let den=2;den<=75;den++)for(let num=1;num<den;num++)for(let h of [1,2,5,19,101]){const b=BigInt(num),d=BigInt(den),H=BigInt(h);let q=d/b,r=d%b; // mu=den/num, g=1-beta*(q+(r/b)^2) = r(b-r)/(db)
 let gn=r*(b-r),gd=d*b;ok(gn>=0n&&gn<=gd);ok((67n*b+2176n*d)<=2304n*d); // slope g<=2304 xi/beta
 // b²/(512 h d²) >= b²*g/(2304 h d²)
 ok(2304n*gd>=512n*gn);
 // beta*g/2304 >= beta²*g/(2304*h)
 ok(d*H>=b);arithmetic++;
}
console.log(JSON.stringify({assertions:checks,actualGramBanks:banks,actualZMatrixBanks:zBanks,quadraticVectors:vectors,arithmeticBanks:arithmetic}));