
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m||"assert")};
const sum=a=>a.reduce((s,x)=>s+x,0);
const vec=(n,d)=>({Y:d*d-n*n,Z:2n*n*d,D:d*d+n*n});
function spherePowers(ang,P,Q){
  let SS=[],powers=0,zeros=0;
  for(const [a,b,c,r] of Q){
    let S=[];
    for(let i=0;i<P.length;i++){
      const {g,x}=P[i],u=ang[g],D=u.D;
      const f=(x-a)**2n*D*D+(10n*u.Y-b*D)**2n+(10n*u.Z-c*D)**2n-r*r*D*D;
      powers++;if(f===0n)zeros++;if(f<0n)S.push(i);
    }SS.push(S);
  }
  const sets=SS.map(S=>new Set(S)),overlaps=[];
  for(let i=0;i<SS.length;i++)for(let j=i+1;j<SS.length;j++) overlaps.push(SS[i].filter(p=>sets[j].has(p)).length);
  return {SS,sets,powers,zeros,hits:sum(SS.map(x=>x.length)),maxOverlap:Math.max(0,...overlaps),overlapChecks:overlaps.length};
}
function projectedBank(){
  const A=2000,M=6,ang=Array.from({length:A},(_,i)=>vec(BigInt(i-1000),100n)),points=new Map();
  const partners=new Map();
  for(let i=0;i<M-1;i++)for(let s=0;s<4;s++){
    let g=10+5*i+s;partners.set(i+":"+g,i+1);partners.set((i+1)+":"+g,i);
  }
  for(let i=0;i<M;i++)for(let g=0;g<A;g++){
    const key=i+":"+g,x=partners.has(key)?BigInt(20*(i+partners.get(key))):BigInt(40*i);
    points.set(g+":"+x,{g,x});
  }
  const P=[...points.values()],Q=Array.from({length:M},(_,i)=>[BigInt(40*i),0n,0n,25n]),G=spherePowers(ang,P,Q);
  const k=A,K=2*A,etaDen=120,xiDen=16*etaDen;
  assert(G.SS.every(S=>S.length===k)&&G.maxOverlap===4,"true equal traces and overlap");
  // One child for each angular class. Each has 1/A mass < 1/1920.
  assert(A>xiDen);
  let repeatCount=0,markOverlapChecks=0,maxColorsOverlap=0,childUnionChecks=0,maxUnionColors=0,exactEmpiricalChecks=0;
  const conditional=new Map();
  for(let i=0;i<M;i++){
    const S=G.SS[i],at=Array(A).fill(-1);
    for(const p of S){assert(at[P[p].g]===-1);at[P[p].g]=p;}
    assert(at.every(p=>p>=0));
    const marks=at.flatMap(p=>[p,p]);assert(marks.length===K&&new Set(marks).size===A);
    repeatCount+=K-A;
    const cnt=Array(A).fill(0);for(const p of marks)cnt[P[p].g]++;
    assert(cnt.every(c=>c===2),"each true empirical child equally represented");
    for(let j=0;j<M;j++)if(i!==j){
      let a=S.filter(p=>G.sets[j].has(p)).length,b=marks.filter(p=>G.sets[j].has(p)).length;
      assert(b*k===a*K,"exact empirical overlap probability");
      assert(b*etaDen<=K,"small mark overlap");
      markOverlapChecks++;maxColorsOverlap=Math.max(maxColorsOverlap,b);exactEmpiricalChecks++;
    }
    // All exact union-of-at-most-two child empirical probabilities.
    // Compare numerators with their literal stock occurrence count.
    for(let a=0;a<A;a++){
      assert(cnt[a]*k===K&&cnt[a]*etaDen<=K);childUnionChecks++;exactEmpiricalChecks++;
      for(let b=a+1;b<A;b++){
        let u=cnt[a]+cnt[b];assert(u*k===2*K&&u*etaDen<=K,"two-child dispersion");
        maxUnionColors=Math.max(maxUnionColors,u);childUnionChecks++;exactEmpiricalChecks++;
      }
    }
    for(let g=0;g<K;g++){
      const p=marks[g],label=p+":"+g,group="root/all 2000 singleton children twice";
      if(!conditional.has(label))conditional.set(label,new Set());conditional.get(label).add(group);
    }
  }
  assert([...conditional.values()].every(s=>s.size===1),"conditional group dictionary");
  // Independent deterministic Bernoulli thinning control; actual range
  // restriction simply filters point IDs, not a new artificially chosen hit set.
  let x=0x31415926>>>0;const kept=new Set();
  for(let p=0;p<P.length;p++){x=(Math.imul(x,1664525)+1013904223)>>>0;if((x>>>24)<64)kept.add(p)}
  const thin=G.SS.map(S=>S.filter(p=>kept.has(p))),ts=thin.map(S=>new Set(S));
  let thinMaxOverlap=0;for(let i=0;i<M;i++)for(let j=i+1;j<M;j++)thinMaxOverlap=Math.max(thinMaxOverlap,thin[i].filter(p=>ts[j].has(p)).length);
  assert(kept.size<=P.length/2&&thin.every(S=>S.length>=A/8)&&thinMaxOverlap<=G.maxOverlap,"finite actual thinning preservation");
  return {points:P.length,angles:A,queries:M,k,K,eta:"1/120",xi:"1/1920",powers:G.powers,zeros:G.zeros,hits:G.hits,maxOverlap:G.maxOverlap,overlapChecks:G.overlapChecks,repeatCount,markOverlapChecks,maxColorsOverlap,childUnionChecks,maxUnionColors,exactEmpiricalChecks,conditionalPointColors:conditional.size,thinPoints:kept.size,thinMinHits:Math.min(...thin.map(s=>s.length)),thinMaxHits:Math.max(...thin.map(s=>s.length)),thinMaxOverlap};
}
function terminalBank(){
  const ang=[vec(0n,1n)],P=Array.from({length:121},(_,i)=>({g:0,x:BigInt(i)})),Q=Array.from({length:6},(_,i)=>[BigInt(10+20*i),10n,0n,11n]);
  const G=spherePowers(ang,P,Q);assert(G.SS.every(S=>S.length===21)&&G.maxOverlap===1,"actual terminal intervals overlap");
  let s=8,blocks=new Set(),intervalChecks=0;
  for(const S of G.SS){
    assert(S.every((p,i)=>p===S[0]+i),"true sphere fiber interval");
    const b=Math.ceil(S[0]/s),chosen=Array.from({length:s},(_,j)=>b*s+j);
    assert(chosen.every(p=>new Set(S).has(p)),"terminal actual full block");
    assert(!blocks.has(b),"distinct complete block charge");
    blocks.add(b);intervalChecks++;
  }
  return {points:P.length,queries:Q.length,powers:G.powers,zeros:G.zeros,hits:G.hits,maxOverlap:G.maxOverlap,overlapChecks:G.overlapChecks,intervalChecks,blockSize:s,fullBlockInventory:Math.floor(P.length/s),chargedBlocks:blocks.size};
}
const result={projected:projectedBank(),terminal:terminalBank()};
console.log(JSON.stringify(result,null,2));
