// Exhaustive actual n=3, m=5, proper exact-balanced sign source controls.
// Tests constructive existential owner chart for every incumbent/target, not a solver.
const N=3;
const rows=Array.from({length:8},(_,s)=>[1,2,3].map(v=>s>>(v-1)&1?v:-v));
function truth(l,w){let b=!!(w>>(Math.abs(l)-1)&1);return l>0?b:!b}
function sat(ls,w){return ls.some(l=>truth(l,w))}
let sources=[],checks=0,tuples=0,satTargets=0,strictImprovements=0,maxOwned=0,equalWord=0;
for(let mask=0;mask<256;mask++){
 const R=rows.filter((_,i)=>mask>>i&1);
 if(R.length!==5)continue;
 if([1,2,3].some(v=>{let p=R.reduce((z,ls)=>z+Number(ls.includes(v)),0);return p!==2&&p!==3}))continue;
 const count=new Map();for(let ls of R)for(let l of ls)count.set(l,(count.get(l)||0)+1);
 let localSat=0;
 for(let w=0;w<8;w++)for(let t=0;t<8;t++){
  const owner=[],X=[],bad=[];
  for(let r=0;r<R.length;r++){
   const ls=R[r],old=sat(ls,w),tar=sat(ls,t);
   if(!old){bad.push(r);if(tar)X.push(r)}
   let o=tar?(ls.find(l=>truth(l,t)&&truth(l,w))??ls.find(l=>truth(l,t))):(ls.find(l=>truth(l,w))??ls[0]);
   owner.push(o);
  }
  const mult=new Map();for(let o of owner)mult.set(o,(mult.get(o)||0)+1);
  for(let [l,k] of mult){if(k>count.get(l)||k>3)throw Error("capacity");maxOwned=Math.max(maxOwned,k)}
  let C=0;
  for(let r of X){if(truth(owner[r],w))throw Error("seed oldtrue");C|=1<<(Math.abs(owner[r])-1)}
  for(;;){let D=C;for(let r=0;r<R.length;r++)if(sat(R[r],w)&&!truth(owner[r],w)&&R[r].filter(l=>truth(l,w)).every(l=>C>>(Math.abs(l)-1)&1))C|=1<<(Math.abs(owner[r])-1);if(C===D)break;}
  if(C&~(w^t))throw Error("closure beyond target");
  const u=w^C;
  let dt=0,du=0;
  for(let r=0;r<R.length;r++){
   let st=sat(R[r],t),su=sat(R[r],u);
   if(st&&!su)throw Error("lost target row");checks++;
   dt+=!st;du+=!su;
  }
  if(du>dt)throw Error("target cost");
  if(dt===0){if(X.length!==bad.length||du!==0)throw Error("SAT seed labels");satTargets++;localSat++;}
  if(du<dt)strictImprovements++;
  if(u===t)equalWord++;
  tuples++;
 }
 sources.push({mask,actualRows:R,tupleCount:64,satTargetTuples:localSat});
}
console.log(JSON.stringify({sources:sources.length,tuples,checks,satTargets,strictImprovements,equalWord,maxOwnerTokenUse:maxOwned,sourceData:sources},null,2));
