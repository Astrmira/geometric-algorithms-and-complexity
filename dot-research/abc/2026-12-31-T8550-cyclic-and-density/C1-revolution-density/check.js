"use strict";
let seed=0x17ac7e91;
const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
function ok(b,m){if(!b)throw Error(m);}
let massCases=0,checks=0,masked=0,strictReductions=0;
for(let i=0;i<30000;i++){
 // A counting-grid exact density model in Q. Pick T of relative area >=1/4.
 // p density is f0, perturb only at few cells to satisfy mean oscillation budget.
 const side=12,A=side*side,base=20+rnd(100),Tn=36+rnd(109),zetaNum=1+rnd(4),zetaDen=16;
 const etaNum=1,etaDen=64;
 const den=64;
 const delta=Array(A).fill(0).map(()=>rnd(3)-1);
 const diff=delta.reduce((s,x)=>s+Math.abs(x),0);
 const scale=Math.floor(etaNum*base*A/(etaDen*Math.max(1,diff)));
 const val=delta.map(x=>base+scale*x);
 ok(val.every(x=>x>=0),"nonnegative good-capped density");
 const err=delta.reduce((s,x)=>s+Math.abs(scale*x),0);ok(err*etaDen<=etaNum*base*A,"mean relative oscillation");
 const T=Array.from({length:Tn},(_,j)=>j);
 const missn=Math.floor(Tn*zetaNum/zetaDen),miss=T.slice(0,missn);
 const good=val.map(()=>!!rnd(2));
 const tv=T.reduce((s,j)=>s+val[j],0),dv=miss.reduce((s,j)=>s+(good[j]?val[j]:0),0);
 ok(tv*etaDen>=base*(Tn*etaDen-etaNum*A),"piece mass lower");
 ok(dv*etaDen<=base*(missn*etaDen+etaNum*A),"masked miss mass upper");
 // Relative missed ratio (zeta + 4 eta)/(1-4 eta) using area T>=A/4.
 const lhs=dv*zetaDen*(etaDen-4*etaNum);
 const rhs=tv*(zetaNum*etaDen+4*etaNum*zetaDen);
 ok(lhs<=rhs,"relative missed-good fraction");checks+=5;massCases++;
}
for(let i=0;i<5000;i++){
 let n=1+rnd(32),F=Array.from({length:1+rnd(120)},()=>0n),mask=0n;
 for(let j=0;j<n;j++){if(rnd(2))mask|=1n<<BigInt(j);for(let z=0;z<F.length;z++)if(rnd(2))F[z]|=1n<<BigInt(j);}
 const orig=new Set(F),cf=new Set(F.map(x=>x&mask));
 ok(cf.size<=orig.size,"fixed mask trace preservation");if(cf.size<orig.size)strictReductions++;masked++;checks++;
}
console.log(JSON.stringify({exactRelativeMassCases:massCases,fixedTraceMaskFamilies:masked,strictMaskReductions:strictReductions,assertions:checks}));
