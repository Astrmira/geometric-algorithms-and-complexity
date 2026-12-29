
"use strict";
const assert=(x,msg)=>{if(!x)throw Error(msg||"assertion")};
const sum=a=>a.reduce((s,x)=>s+x,0);
const product=a=>a.reduce((s,x)=>s*x,1);
const choose2=x=>x*(x-1)/2;
const key=a=>a.join(",");
function words(m){
  const n=product(m);
  return Array.from({length:n},(_,h)=>{let j=h;return m.map(s=>{const z=j%s;j=(j-z)/s;return z})});
}
function table(m,seed){
  const w=words(m), d=m.length,n=w.length,v=w.map(x=>x.slice());
  const lines=[], switchCount={identity:0,suffix:0}, adjacency=new Set();
  let mixed=0;
  for(let i=0;i<d;i++){
    assert(new Set(w.map((h,k)=>key([...v[k].slice(0,i),...h.slice(i)]))).size===n,"mixed address");
    mixed+=n;
    const line=new Map();
    for(let h=0;h<n;h++){
      const ky=key([...v[h].slice(0,i),...w[h].slice(i+1)]);
      if(!line.has(ky))line.set(ky,Array(m[i]).fill(-1));
      line.get(ky)[w[h][i]]=h;
    }
    let serial=0;
    for(const [ky,ary] of line){
      assert(ary.every(h=>h>=0)&&new Set(ary).size===m[i],"line inventory");
      const j=(seed+serial*3+i*5)%(m[i]+1)-1;
      switchCount[j<0?"identity":"suffix"]++;
      const pi=z=>j<0||z<j?z:z===j?m[i]-1:z-1;
      for(let z=0;z<m[i];z++){
        const h=ary[z];v[h][i]=pi(z);
        if(z>0){let [x,y]=[h,ary[z-1]].sort((a,b)=>a-b);adjacency.add(i+":"+x+","+y);}
      }
      serial++;
    }
    lines.push(line);
  }
  assert(new Set(v.map(key)).size===n,"output permutation");mixed+=n;
  return {m,w,v,lines,n,d,switchCount,mixed,adjInventory:adjacency.size};
}
function getBounds(t,a,y){
  const {m,n,d,w,v,lines}=t, aa=w[a],yy=w[y], hits=[], counts=[],adj=[];
  for(let i=0;i<d;i++){
    const l=lines[i].get(key([...yy.slice(0,i),...aa.slice(i+1)])), marks=[];
    assert(l&&l.length===m[i],"query line");
    for(let z=0;z<m[i];z++){
      const h=l[z],p=v[h][i];
      if(z>aa[i]&&(p===yy[i]||Math.min(p,yy[i])>=z)){marks.push(z);hits.push([h,i]);}
    }
    let A=0;
    for(let k=1;k<marks.length;k++)if(marks[k]===marks[k-1]+1)A++;
    assert(marks.length<=A+2,"interval plus singleton");
    counts.push(marks.length);adj.push(A);
  }
  assert(new Set(hits.map(x=>x[0])).size===hits.length,"distinct hit layer");
  const expected=[];
  for(let h=0;h<n;h++){
    let i=d-1;
    while(i>=0&&w[h][i]===aa[i])i--;
    if(i<0||w[h][i]<aa[i])continue;
    let j=0;
    while(j<d&&v[h][j]===yy[j])j++;
    if(j>i||(j===i&&Math.min(v[h][i],yy[i])>=w[h][i]))expected.push([h,i]);
  }
  assert(key(hits.map(x=>x[0]).sort((a,b)=>a-b))===key(expected.map(x=>x[0]).sort((a,b)=>a-b)),"first-difference check");
  return {hits,counts,adj,A:sum(adj),k:hits.length};
}
function blockPlan(m,B){
  // B is a maximum small radix product. Blocks have product <= B^2.
  // Greedily complete a block whenever its product reaches at least B.
  const large=[],blocks=[];
  for(let i=0;i<m.length;){
    if(m[i]>B){large.push(i++);continue;}
    const p=i;let P=1;
    while(i<m.length&&m[i]<=B&&P<B){P*=m[i++];}
    blocks.push({p,q:i-1,P});
  }
  assert(blocks.every(b=>b.P<=B*B),"block product");
  return {large,blocks};
}
function blockInventory(t,plan){
  const {w,v,n,d}=t;
  let Pairs=0,bins=0;
  for(const {p,q,P} of plan.blocks){
    const groups=new Map();
    for(let h=0;h<n;h++){
      const ky=key([...v[h].slice(0,p),...w[h].slice(q+1)]);
      groups.set(ky,(groups.get(ky)||0)+1);
    }
    assert(groups.size*P===n&&[...groups.values()].every(x=>x===P),"fixed outer address fiber cardinality");
    bins+=groups.size;Pairs+=groups.size*choose2(P);
  }
  return {Pairs,bins};
}
function analyze(t,thresholds){
  let aTotal=0,counts=0,distinct=0,maxHit=0,maxA=0,pairCalls=0;
  const queryData=[];
  for(let a=0;a<t.n;a++)for(let y=0;y<t.n;y++){
    const z=getBounds(t,a,y);aTotal+=z.A;counts+=z.k;distinct+=z.hits.length;
    maxHit=Math.max(maxHit,z.k);maxA=Math.max(maxA,z.A);queryData.push({a,y,...z});
  }
  const plans=[];
  for(const B of thresholds){
    const P=blockPlan(t.m,B),Inv=blockInventory(t,P);
    let hitLarge=0,blockPairs=0,strictLight=0,pairWitnesses=0,lightPairs=0,lightUpper=0,heavyA=0,heavyK=0;
    for(const z of queryData){
      const H=sum(P.large.map(i=>z.counts[i]));
      assert(H<=z.A+2*P.large.length,"large-radix charge");hitLarge+=H;
      let S=0,pairs=0;
      for(const b of P.blocks){
        const lbl=z.hits.filter(x=>x[1]>=b.p&&x[1]<=b.q).map(x=>x[0]);
        S+=lbl.length;pairs+=choose2(lbl.length);
        for(const h of lbl){
          assert(key(t.w[h].slice(b.q+1))===key(t.w[z.a].slice(b.q+1)),"shared high input");
          assert(key(t.v[h].slice(0,b.p))===key(t.w[z.y].slice(0,b.p)),"shared low output");
          pairWitnesses++;
        }
      }
      assert(S+H===z.k&&pairs>=S-P.blocks.length,"block pair charge");
      blockPairs+=pairs;
      if(z.k>=2&&4*z.A>=z.k){heavyA+=z.A;heavyK+=z.k;}
      // Exact instance restrictions, independently of logarithmic asymptotic choices.
      if(z.k>=2&&4*z.A<z.k&&8*H<=3*z.k&&4*P.blocks.length<=z.k){
        assert(4*pairs>=z.k,"light query sufficient block pairs");strictLight++;lightPairs+=pairs;lightUpper+=z.k;
      }
    }
    assert(4*heavyA>=heavyK&&4*lightPairs>=lightUpper,"heavy/light sum");
    plans.push({B,large:P.large.length,blocks:P.blocks.length,blockProducts:P.blocks.map(b=>b.P),...Inv,hitLarge,blockPairs,pairWitnesses,strictLight,lightPairs,heavyA,heavyK});
  }
  // Independently choose actual low-codegree query subfamilies and compute
  // label-pair incidence totals (not just candidate inventories).
  const packs=[];
  for(const cap of [1,2,3]){
    const pairs=new Map(),sel=[];
    const eligible=queryData.filter(q=>q.k>=2).sort((q,r)=>r.k-q.k||q.a-r.a||q.y-r.y);
    for(const q of eligible){
      const hs=q.hits.map(x=>x[0]).sort((a,b)=>a-b),ps=[];
      for(let i=0;i<hs.length;i++)for(let j=i+1;j<hs.length;j++)ps.push(hs[i]+","+hs[j]);
      if(ps.some(p=>(pairs.get(p)||0)>=cap))continue;
      for(const p of ps)pairs.set(p,(pairs.get(p)||0)+1);
      sel.push(q);
    }
    const countAll=sum([...pairs.values()]);
    assert(countAll===sum(sel.map(z=>choose2(z.k))),"literal pair incidence");
    assert([...pairs.values()].every(x=>x<=cap),"actual codegree");
    for(let j=0;j<plans.length;j++){
      const plan=blockPlan(t.m,thresholds[j]);
      const aa=sum(sel.map(z=>z.A));
      const bb=sum(sel.map(z=>sum(plan.blocks.map(b=>choose2(sum(z.counts.slice(b.p,b.q+1)))))));
      assert(aa<=cap*t.adjInventory&&bb<=cap*plans[j].Pairs,"capacity");
    }
    packs.push({cap,queries:sel.length,totalHitCount:sum(sel.map(z=>z.k)),pairIncidences:countAll,distinctPairs:pairs.size,maxCodegree:Math.max(0,...pairs.values())});
  }
  return {radices:t.m,n:t.n,queries:queryData.length,switchCount:t.switchCount,mixed:t.mixed,adjInventory:t.adjInventory,aTotal,totalHits:counts,maxHit,maxA,plans,packs};
}
function geometry(t,literal){
  const {m,w,v,n,d}=t;
  const az=z=>3n**BigInt(z);
  const B=[1n];for(let i=1;i<d;i++)B.push(16n*az(m[i-1]-1)*B[i-1]);
  const H=x=>1n+x.reduce((s,z,i)=>s+az(z)*B[i],0n);
  const HH=w.map(H);
  function dyadicT(x){
    const es=x.map((z,i)=>24n*az(z)*B[i]), D=es.reduce((a,b)=>a>b?a:b,0n);
    return [es.reduce((s,e)=>s+(1n<<(D-e)),0n),1n<<D];
  }
  function unitV(x){const [a,b]=dyadicT(x);return [b*b-a*a,2n*a*b,b*b+a*a];}
  const outV=literal?v.map(unitV):null,targV=literal?w.map(unitV):null;
  let exponentChecks=0,physicalChecks=0,hits=0,maxPowerBits=0;
  for(let a=0;a<n;a++)for(let y=0;y<n;y++){
    const mark=new Set(getBounds(t,a,y).hits.map(x=>x[0]));
    for(let h=0;h<n;h++){
      const delta=HH[h]-HH[a];
      let j=0;while(j<d&&v[h][j]===w[y][j])j++;
      const expected=delta>0n&&(j===d||3n*az(Math.min(v[h][j],w[y][j]))*B[j]>2n*delta);
      assert(expected===mark.has(h),"exponent formula");exponentChecks++;
      if(!literal)continue;
      // Literal 3D Euclidean power: all three coordinate differences,
      // independently of the reduced power formula above.
      const xd=1n<<(32n*HH[h]),ud=1n<<(32n*HH[a]+4n),U=ud*ud+1n;
      const ax=U-2n*ud*xd, axd=xd*U;
      const [vy1,vy2,YD]=outV[h], [vs1,vs2,SD]=targV[y];
      const ry1=vy1*U*SD-2n*vs1*YD,ry2=vy2*U*SD-2n*vs2*YD, rd=YD*U*SD;
      const pow=ax*ax*rd*rd+(ry1*ry1+ry2*ry2)*axd*axd-axd*axd*rd*rd;
      assert(pow!==0n,"strict power");assert((pow<0n)===expected,"literal 3D physical sphere");
      physicalChecks++;if(pow<0n)hits++;
      maxPowerBits=Math.max(maxPowerBits,(pow<0n?-pow:pow).toString(2).length);
    }
  }
  return {radices:m,exponentChecks,physicalChecks,hits,maxPowerBits};
}
const cases=[
  {[ "m" ]:[2,2],seed:5,thresholds:[2,3],geo:true},
  {m:[2,3],seed:8,thresholds:[2,3],geo:true},
  {m:[3,4,2],seed:7,thresholds:[2,3,4]},
  {m:[2,3,5],seed:2,thresholds:[2,3,5]},
  {m:[2,2,6,3],seed:6,thresholds:[2,3,4,6]},
  {m:[3,2,4,2],seed:1,thresholds:[2,3,4]},
  {m:[2,7,2,3],seed:0,thresholds:[2,3,4,7]},
  {m:[2,2,2,2,2,2],seed:11,thresholds:[2,4,8,64]}
];
const report={cases:cases.map(c=>{const t=table(c.m,c.seed);return {...analyze(t,c.thresholds),geometry:geometry(t,!!c.geo)}})};
report.totals={banks:report.cases.length,queries:sum(report.cases.map(x=>x.queries)),hits:sum(report.cases.map(x=>x.totalHits)),mixedAddressChecks:sum(report.cases.map(x=>x.mixed)),exponentChecks:sum(report.cases.map(x=>x.geometry.exponentChecks)),literalPowerChecks:sum(report.cases.map(x=>x.geometry.physicalChecks)),literalHits:sum(report.cases.map(x=>x.geometry.hits)),blockFiberChecks:sum(report.cases.flatMap(x=>x.plans.map(y=>y.bins))),blockHitAddressChecks:sum(report.cases.flatMap(x=>x.plans.map(y=>y.pairWitnesses))),actualCodegreePacks:sum(report.cases.map(x=>x.packs.length)),selectedPairIncidences:sum(report.cases.flatMap(x=>x.packs.map(y=>y.pairIncidences)))};
console.log(JSON.stringify(report,null,2));
