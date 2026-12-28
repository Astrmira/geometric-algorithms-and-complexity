function replay(){
  function assert(x,msg){if(!x)throw Error(msg)}
  function pop(x){let n=0;while(x){x&=x-1;n++}return n}
  function choose(n,k){if(k<0||k>n)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z}
  function masks(d,s,exact=false){let a=[];for(let m=0;m<(1<<d);m++){let p=pop(m);if(exact?p===s:p<=s)a.push(m)}return a}
  function rank(cols){const B=new Map();for(let x of cols){while(x){const p=x.toString(2).length-1;if(B.has(p))x^=B.get(p);else{B.set(p,x);break}}}return B.size}
  function smallRank(cols){const B=[];let r=0;for(let x of cols){while(x){let p=31-Math.clz32(x);if(B[p]!==undefined)x^=B[p];else{B[p]=x;r++;break}}}return r}
  function polarRank(d,q){let a=Array(d).fill(0);for(const term of q){const i=31-Math.clz32(term&-term),rest=term^(1<<i),j=31-Math.clz32(rest);a[i]^=1<<j;a[j]^=1<<i}return smallRank(a)}
  function conv(a,b){let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];return z}
  function logRanks(d,q,m){
    const rs=[];
    for(let t=0;t<=d;t++){
      const src=masks(d,t,true), dst=t+m<=d?masks(d,t+m,true):[];
      const ids=new Map(dst.map((a,i)=>[a,i]));
      const cs=src.map(a=>{let z=0n;for(const p of q)if(!(a&p)){const b=a|p;const j=ids.get(b);assert(j!==undefined,"bad E destination");z^=1n<<BigInt(j)}return z});
      rs[t]=rank(cs);
    }
    return rs.map((r,t)=>choose(d,t)-r-(t>=m?rs[t-m]:0))
  }
  function boolSpace(d){
    const n=1<<d, full=(1n<<BigInt(n))-1n;
    const v=Array.from({length:d},(_,i)=>{let b=1<<i,len=2*b,z=((1n<<BigInt(b))-1n)<<BigInt(b);while(len<n){z|=z<<BigInt(len);len*=2}return z});
    const cache=new Map([[0,full]]);
    const ev=m=>{if(cache.has(m))return cache.get(m);let z=full;for(let i=0;i<d;i++)if(m&(1<<i))z&=v[i];cache.set(m,z);return z};
    const poly=qs=>qs.reduce((a,b)=>a^ev(b),0n);
    const P=s=>s<0?[]:masks(d,s).map(ev);
    return {d,n,full,v,ev,poly,P}
  }
  let gradedCases=0,gradedDegrees=0,annCases=0,annDegrees=0,sharpCases=0,disjointCases=0,overlapCases=0,weakCounter=0;
  const gradeRecords=[];
  for(let m=1;m<=4;m++)for(let b=1;b<=3;b++)for(let rad=0;rad<=1;rad++){
    const d=m*b+rad;if(d>11)continue;
    const q=Array.from({length:b},(_,i)=>((1<<m)-1)<<(m*i));
    const got=logRanks(d,q,m);
    const pp=Array.from({length:m+1},(_,k)=>(k>0&&k<m)?choose(m,k):0);
    let exp=[1];for(let i=0;i<b;i++)exp=conv(exp,pp);exp=conv(exp,Array.from({length:rad+1},(_,k)=>choose(rad,k)));
    exp=Array.from({length:d+1},(_,t)=>exp[t]??0);
    assert(got.every((v,t)=>v===exp[t]),`homology mismatch m=${m} b=${b} rad=${rad}`);
    gradedCases++;gradedDegrees+=d+1;gradeRecords.push([m,b,rad,got]);
  }
  const annByRank=[];
  for(let r=1;r<=4;r++)for(let rad=0;rad<=1;rad++){
    const d=2*r+rad, S=boolSpace(d), q=Array.from({length:r},(_,i)=>3<<(2*i)), top=S.poly(q);
    const Ps=Array.from({length:r},(_,s)=>S.P(s));
    let tested=0;
    for(let a=0;a<(1<<(d+1));a++){
      let f=top;if(a&1)f^=S.full;for(let i=0;i<d;i++)if(a&(2<<i))f^=S.v[i];
      annCases++;tested++;
      for(let s=0;s<r;s++){
        const p=Ps[s], complement=S.full^f, mult=s>=2?Ps[s-2].map(z=>z&complement):[];
        const dim=p.length-rank(p.map(z=>z&f));
        let exp=0;for(let j=s-2,sign=1;j>=0;j-=2,sign=-sign)exp+=sign*Ps[j].length;
        assert(dim===exp&&rank(mult)===dim,`ann mismatch r=${r} rad=${rad} a=${a} s=${s}`);
        annDegrees++;
      }
    }
    let g=S.full;for(let i=0;i<r;i++)g&=S.full^S.v[2*i];
    let mult=S.P(r-2).map(z=>z&(S.full^top));
    assert((g&top)===0n&&rank([...mult,g])===rank(mult)+1,`sharp failed r=${r} rad=${rad}`);sharpCases++;
    annByRank.push([r,rad,tested,r]);
  }
  const disjointRecords=[];
  for(const s of [2,3]){
    const r=s+1,d=4*r,S=boolSpace(d),p=S.P(s),q1=Array.from({length:r},(_,i)=>3<<(2*i)),q2=Array.from({length:r},(_,i)=>3<<(2*r+2*i));
    let f1=S.poly(q1),f2=S.poly(q2);
    for(const [a,b] of [[0,0],[1,0],[0,1],[2,2],[3,3]]){
      let u=f1,v=f2;if(a&1)u^=S.full;if(a&2)u^=S.v[0];if(b&1)v^=S.full;if(b&2)v^=S.v[2*r];
      const dim=p.length-rank(p.map(z=>z&(u|v)));assert(dim===0,`disjoint zero force s=${s} a=${a} b=${b}`);disjointCases++;
    }
    disjointRecords.push([s,r,d,p.length,5]);
  }
  function matchings(v){if(!v.length)return [[]];let a=v[0],res=[];for(let j=1;j<v.length;j++){let b=v[j],rest=v.filter((_,k)=>k!==0&&k!==j);for(let m of matchings(rest))res.push([(1<<a)|(1<<b),...m]);}return res}
  const d=8,S=boolSpace(d),p=S.P(3),q1=[3,12,48,192],f1=S.poly(q1);
  const low=[0n,S.full,S.v[0],S.v[1]^S.full,S.v[0]^S.v[2]];
  let eligible=0,rankHist={};
  for(const q2 of matchings(Array.from({length:d},(_,i)=>i))){
    let mod=new Set(q1);for(const x of q2){if(mod.has(x))mod.delete(x);else mod.add(x)}
    let pr=polarRank(d,[...mod]);rankHist[pr]=(rankHist[pr]??0)+1;
    if(pr<4)continue;eligible++;
    assert(polarRank(d,q2)===8,"matching rank");
    let f2=S.poly(q2);
    for(const a of low)for(const b of low){
      let u=f1^a,v=f2^b;let dim=p.length-rank(p.map(z=>z&(u|v)));assert(dim===0,`overlap common ann pr=${pr}`);overlapCases++;
    }
  }
  let q2=[...q1,5],f2=S.poly(q2),g=(S.full^f1)&(S.full^S.v[0]);
  assert(polarRank(d,q2)===8&&polarRank(d,[5])===2&&g!==0n&&(g&f1)===0n&&(g&f2)===0n,"rank2 combo counter");weakCounter++;
  return {scope:"fixed abstract Boolean cubes only; no actual data or raw instance",gradedCases,gradedDegrees,gradeRecords,annCases,annDegrees,annByRank,sharpCases,disjointCases,disjointRecords,overlapCandidates:105,overlapEligible:eligible,overlapPolarRankHistogram:rankHist,overlapCases,weakCounter,status:"all exact checks passed"};
}
console.log(JSON.stringify(replay(),null,2));
