function independentlyCheckWeakBank(W){
 let seen=W.B.map(()=>new Set),checks=0;
 for(let r of W.patterns){if(pc(r.I)>10)continue;let I=Array.from({length:W.n},(_,i)=>i).filter(i=>(r.I|r.Z)>>i&1);for(let K of C(I.length,3)){let m=mask(K.map(i=>I[i])),E=r.I&~m;if(pc(E)>7)continue;let i=W.ID.get(m),A=W.B[i];assert(A.some(e=>(e&E)===e),'every exact ray omitted requirement dominated by reduced bank');if(A.includes(E))seen[i].add(E);checks++;}}
 for(let [i,A]of W.B.entries()){assert(seen[i].size===A.length,'every reduced omitted requirement attained by literal ray');for(let [j,e]of A.entries())assert(A.every((f,k)=>j===k||(e&f)!==f),'reduced bank antichain');}
 return {checks,reduced:W.B.reduce((s,a)=>s+a.length,0)};
}
function independentlyCheckWeakCores(W,C0){
 let N=245157,covered=new Uint8Array(1<<W.n),sum=0,hist={},checks=0;
 for(let c of C0.used){assert(pc(c.F)===5&&(c.F&c.U)===c.F&&pc(c.U)<=16,'core label inclusion');let F=Array.from({length:W.n},(_,i)=>i).filter(i=>c.F>>i&1);for(let I of C(5,3)){let t=mask(I.map(i=>F[i]));for(let E of W.B[W.ID.get(t)]){assert(E&c.U,'core intersects every weak omitted requirement');checks++;}}
 let K=Array.from({length:W.n},(_,i)=>i).filter(i=>!(c.U>>i&1)),gain=0;for(let J of C(K.length,16-pc(c.U))){let S=c.U|mask(J.map(i=>K[i]));if(!covered[S]){covered[S]=1;gain++;sum++;}}assert(gain===c.gain&&gain>0,'core exact new subset coverage');let n=pc(c.U);hist[n]=(hist[n]||0)+1;
 }
 let failures=[];for(let I of C(W.n,16)){let S=mask(I);if(!covered[S])failures.push(S);}assert(sum+failures.length===N&&JSON.stringify(failures)===JSON.stringify(C0.failure),'all 16-subsets exact partition');return {covered:sum,failures:failures.length,coreSizes:hist,checks};
}