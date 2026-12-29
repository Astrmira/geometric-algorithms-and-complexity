
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},sum=a=>a.reduce((a,b)=>a+b,0);
const gcd=(a,b)=>{a=a<0n?-a:a;while(b){let r=a%b;a=b;b=r;}return a};
const pair=(a,b)=>a<b?a+","+b:b+","+a;
const vec=(n,d)=>({n,d,Y:d*d-n*n,Z:2n*n*d,D:d*d+n*n});
function RNG(seed){let x=seed>>>0;return n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return (x>>>7)%n};}
function buildTree(A,t){
  let nodes=[],paths=Array.from({length:A},()=>[]);
  function rec(lo,hi,dep){
    let o={id:nodes.length,lo,hi,dep,ch:[]};nodes.push(o);
    for(let g=lo;g<hi;g++)paths[g][dep]=o;
    if(hi-lo===1)return o;
    const c=Math.min(t,hi-lo),a=Math.floor((hi-lo)/c),b=(hi-lo)%c;
    let j=lo;
    for(let i=0;i<c;i++){const n=a+(i<b?1:0);o.ch.push(rec(j,j+n,dep+1));j+=n;}
    assert(j===hi&&o.ch.length<=t,"balanced children");
    return o;
  }
  const root=rec(0,A,0),D=Math.max(...nodes.map(v=>v.dep));
  assert(D<=Math.ceil(Math.log(A)/Math.log(t)+1e-10),"depth");
  return {root,nodes,D,paths,t};
}
function geom(angles,pts,Q){
  const hits=[],N=pts.length;
  let powers=0,boundary=0,h=0;
  for(const [a,b,c,r] of Q){
    const S=[];
    for(let p=0;p<N;p++){
      let {g,x}=pts[p],v=angles[g],D=v.D;
      const f=(x-a)**2n*D*D+(10n*v.Y-b*D)**2n+(10n*v.Z-c*D)**2n-r*r*D*D;
      powers++;
      if(f===0n)boundary++;
      if(f<0n)S.push(p);
    }h+=S.length;hits.push(S);
  }
  return {hits,powers,boundary,h};
}
function lines(angles,trees,seed,limit){
  const A=angles.length,rng=RNG(seed),LL=[];
  function chord(i,j){
    const u=angles[i],v=angles[j],
      a=u.Z*v.D-v.Z*u.D,b=v.Y*u.D-u.Y*v.D,c=u.Y*v.Z-u.Z*v.Y;
    assert(a!==0n||b!==0n,"chord distinct");
    LL.push([a,b,c]);
  }
  if(A*(A-1)/2<=limit)for(let i=0;i<A;i++)for(let j=i+1;j<A;j++)chord(i,j);
  else for(let b=0;b<limit;b++){let i=rng(A),j=rng(A-1);if(j>=i)j++;chord(i,j);}
  for(const u of angles)LL.push([u.Y,u.Z,-u.D]); // circle tangencies
  for(let k=0;k<40;k++)LL.push([BigInt(rng(21)-10)||1n,BigInt(rng(21)-10),BigInt(rng(21)-10)]);
  let signs=0,cellChecks=0,maxCross=0,chordCount=LL.length-A-40;
  for(const [a,b,c] of LL){
    let vals=angles.map(v=>a*v.Y+b*v.Z+c*v.D);signs+=A;
    for(const T of trees)for(const n of T.nodes)if(n.ch.length){
      let cross=0;
      for(const w of n.ch){
        const v=vals.slice(w.lo,w.hi);
        // A line meets the finite class hull iff min sign <=0<=max sign.
        if(v.some(x=>x<=0n)&&v.some(x=>x>=0n))cross++;
      }
      assert(cross<=2,"line meets at most two disjoint ordered child hulls");
      maxCross=Math.max(maxCross,cross);cellChecks+=n.ch.length;
    }
  }
  return {lines:LL.length,chordCount,signs,cellChecks,maxCross};
}
function pack(hits){
  const all=new Map(),selected=[],P=new Set(),rich=hits.filter(x=>x.length>=2).sort((a,b)=>b.length-a.length);
  let maxK=0;
  for(const H of rich){
    maxK=Math.max(maxK,H.length);
    let ps=[];
    for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){
      let k=pair(H[i],H[j]);ps.push(k);all.set(k,(all.get(k)||0)+1);
    }
    if(ps.some(k=>P.has(k)))continue;ps.forEach(k=>P.add(k));selected.push(H);
  }
  const Lambda=[...all.values()].reduce((a,b)=>Math.max(a,b),0);
  assert(selected.length*(1+Lambda*maxK*(maxK-1)/2)>=rich.length,"literal greedy extraction");
  return {selected,rich:rich.length,Lambda,maxK,pairs:P.size};
}
function classify(pts,selected,T,K){
  let projected=0,terminal=0,weakTerminals=0,descentChecks=0,marks=0,groups=new Map(),given=new Map(),termPairs=new Set();
  const byClass=new Map();
  for(let p=0;p<pts.length;p++){
    let g=pts[p].g;if(!byClass.has(g))byClass.set(g,[]);byClass.get(g).push(p);
  }
  for(const v of byClass.values())v.sort((i,j)=>pts[i].x<pts[j].x?-1:1);
  const selectedSet=selected.map(H=>new Set(H));
  for(let i=0;i<selected.length;i++){
    let H=selected[i].slice(),n=T.root,success=false;
    while(n.ch.length){
      const bags=n.ch.map(w=>H.filter(p=>pts[p].g>=w.lo&&pts[p].g<w.hi));
      assert(sum(bags.map(s=>s.length))===H.length,"partition exact current hits");
      const O=bags.map((a,j)=>a.length?j:-1).filter(j=>j>=0);
      if(O.length>=K){
        const ids=O.slice(0,K),lbl=ids.map(j=>bags[j][0]),tag=n.id+":"+ids.join(",");
        assert(new Set(lbl).size===K&&lbl.every(p=>selectedSet[i].has(p)));
        for(let g=0;g<K;g++){
          const p=lbl[g];assert(T.paths[pts[p].g][n.dep].id===n.id,"actual mark uniquely identifies parent");
          const ky=p+":"+g;
          if(!given.has(ky))given.set(ky,new Set());given.get(ky).add(tag);
        }
        if(!groups.has(tag))groups.set(tag,[]);groups.get(tag).push({i,lbl});
        marks+=K;projected++;success=true;break;
      }
      let b=O.reduce((best,j)=>bags[j].length>bags[best].length?j:best,O[0]);
      assert(bags[b].length*K>=H.length,"factor-K hit loss");descentChecks++;H=bags[b];n=n.ch[b];
    }
    if(success)continue;
    assert(n.lo+1===n.hi&&H.every(p=>pts[p].g===n.lo),"terminal angular class");
    const F=byClass.get(n.lo),S=new Set(H),l=F.map((p,j)=>S.has(p)?j:-1).filter(j=>j>=0);
    assert(l.length===H.length&&l.every((j,h)=>j===l[0]+h),"literal line interval");
    if(H.length>=2){
      let a=F[l[0]],b=F[l[0]+1],k=pair(a,b);
      assert(!termPairs.has(k),"pairwise overlap at most one, terminal actual pair inventory");termPairs.add(k);terminal++;
    }else weakTerminals++;
  }
  let groupOverlap=0;
  for(const G of groups.values()){
    for(const u of G)for(const v of G)if(u.i!==v.i){
      assert(u.lbl.filter(p=>selectedSet[v.i].has(p)).length<=1,"group mark overlap");groupOverlap++;
    }
  }
  const bound=BigInt(T.D+1)*BigInt(T.t)**BigInt(K);
  let maxGiven=0;for(const s of given.values()){assert(BigInt(s.size)<=bound,"conditional group inventory");maxGiven=Math.max(maxGiven,s.size)}
  const fiberPairs=sum([...byClass.values()].map(v=>v.length-1));
  assert(termPairs.size<=fiberPairs&&projected+terminal+weakTerminals===selected.length);
  return {t:T.t,K,D:T.D,projected,terminal,weakTerminals,descentChecks,marks,groups:groups.size,groupOverlap,givenPointColors:given.size,maxGiven,fiberPairs,chargedFiberPairs:termPairs.size};
}
function smallCase(A,far,seed){
  const den=far?1n<<220n:3n,angles=Array.from({length:A},(_,i)=>vec(BigInt(i-(A>>1)),den));
  let pts=[];
  for(let i=0;i<A;i++)for(let j=0;j<6;j++)pts.push({g:i,x:BigInt(j+i%3)});
  const rng=RNG(seed),Q=[];
  for(let i=0;i<120;i++)Q.push([BigInt(rng(14)-3),BigInt(rng(26)-13),BigInt(rng(26)-13),BigInt(rng(14)+2)]);
  for(let i=0;i<A;i++){const u=angles[i],ay=u.Y*10n/u.D,az=u.Z*10n/u.D;
    for(const r of [2n,4n,8n])Q.push([2n,ay,az,r]);
  }
  // Center-axis cylinders cuts span all angles and stress projected groups.
  for(let i=0;i<6;i++)Q.push([BigInt(i),0n,0n,11n]);
  return {angles,pts,Q,name:far?"arbitrary tiny angular gaps":"mixed radii and vertical repeats",t:[3,5,8],K:[3,4,5],seed};
}
function richCase(){
  const A=240,M=16,angles=Array.from({length:A},(_,i)=>vec(BigInt(i-120),9n));
  const pairs=[[0,1],[5,6],[12,13]],partner=new Map();for(const [i,j] of pairs){partner.set(i,j);partner.set(j,i)}
  const pp=new Map();
  for(let i=0;i<M;i++)for(let g=0;g<A;g++){
    const x=g===120&&partner.has(i)?BigInt(20*(i+partner.get(i))):BigInt(40*i);
    pp.set(g+":"+x,{g,x});
  }
  const pts=[...pp.values()],Q=Array.from({length:M},(_,i)=>[BigInt(40*i),0n,0n,25n]);
  return {angles,pts,Q,name:"genuine 240-color shared-sphere cylinder",t:[240,220],K:[208,208],seed:91};
}
function fiberCase(){
  const params=[-3n,-1n,0n,1n,3n],angles=params.map(n=>vec(n,1n)),pts=[];
  for(let g=0;g<angles.length;g++)for(let x=0;x<9;x++)pts.push({g,x:BigInt(x)});
  const Q=[];
  for(let g=0;g<angles.length;g++){
    const u=angles[g],y=u.Y*10n/u.D,z=u.Z*10n/u.D;
    for(const x of [1n,4n,7n])Q.push([x,y,z,3n]);
  }
  return {angles,pts,Q,name:"fiber terminal charging",t:[2,3],K:[3,3],seed:1};
}
function run(c){
  const {angles,pts,Q,t,K,seed}=c;
  for(let i=1;i<angles.length;i++)assert(angles[i-1].n*angles[i].d<angles[i].n*angles[i-1].d,"strict ordered circle parameter");
  for(const v of angles)assert(v.Y*v.Y+v.Z*v.Z===v.D*v.D,"literal unit circular projection");
  assert(new Set(pts.map(p=>p.g+":"+p.x)).size===pts.length,"distinct physical labels");
  const trees=t.map(t=>buildTree(angles.length,t)),p=geom(angles,pts,Q),P=pack(p.hits),checks=lines(angles,trees,seed,1200);
  const classes=trees.map((T,i)=>classify(pts,P.selected,T,K[i]));
  return {name:c.name,points:pts.length,angles:angles.length,queries:Q.length,maxDirectionBits:Math.max(...angles.map(a=>a.D.toString(2).length)),powers:p.powers,boundary:p.boundary,totalHits:p.h,rich:P.rich,picked:P.selected.length,Lambda:P.Lambda,maxK:P.maxK,selectedPairs:P.pairs,...checks,classes};
}
const banks=[smallCase(17,false,7),smallCase(16,true,8),richCase(),fiberCase()].map(run);
const result={banks,totals:{banks:banks.length,points:sum(banks.map(b=>b.points)),queries:sum(banks.map(b=>b.queries)),literalSpherePowers:sum(banks.map(b=>b.powers)),boundaryPowers:sum(banks.map(b=>b.boundary)),hits:sum(banks.map(b=>b.totalHits)),selectedLowOverlapBalls:sum(banks.map(b=>b.picked)),selectedPairInventories:sum(banks.map(b=>b.selectedPairs)),actualLineTests:sum(banks.map(b=>b.lines)),circleLineSigns:sum(banks.map(b=>b.signs)),childCellChecks:sum(banks.map(b=>b.cellChecks)),projectedGroups:sum(banks.flatMap(b=>b.classes.map(c=>c.groups))),markedPoints:sum(banks.flatMap(b=>b.classes.map(c=>c.marks))),groupOverlapChecks:sum(banks.flatMap(b=>b.classes.map(c=>c.groupOverlap))),terminalAdjacentCharges:sum(banks.flatMap(b=>b.classes.map(c=>c.chargedFiberPairs))),descentChecks:sum(banks.flatMap(b=>b.classes.map(c=>c.descentChecks)))}};
console.log(JSON.stringify(result,null,2));
