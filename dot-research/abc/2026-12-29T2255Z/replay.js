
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
      const f=(x*v.Y-a*D)**2n+(x*v.Z-b*D)**2n+(x-c)**2n*D*D-r*r*D*D;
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

function coneCase(sign,precision){
  const A=72,den=precision?1n<<240n:11n,angles=Array.from({length:A},(_,i)=>vec(BigInt(i-(A>>1)),den));
  const hs=[10n,20n,40n,80n],pts=[],Q=[];
  for(const h of hs)for(let g=0;g<A;g++)pts.push({g,x:sign*h});
  // Add a small-height terminal-control ray away from all main layers.
  const g=A>>1;
  for(const h of [1n,2n,3n,4n,5n,6n,7n,8n])pts.push({g,x:sign*h});
  for(const [h,r] of [[10n,15n],[20n,29n],[40n,57n],[80n,114n]])Q.push([0n,0n,sign*2n*h,r]);
  // A physical sphere centered on one ray.
  for(const h of [2n,4n,6n])Q.push([sign*h,0n,sign*h,2n]);
  const G=geom(angles,pts,Q),P=pack(G.hits),t=[72,24,3],K=[60,20,3],trees=t.map(t=>buildTree(A,t));
  const L=lines(angles,trees,91,600),classes=trees.map((T,i)=>classify(pts,P.selected,T,K[i]));
  let actualSeparators=0,transformedSeparators=0,projectiveIdentity=0;
  // Check actual pairwise exclusive separator signs for every original
  // ball pair with nonempty exclusive sets; then clear projectively.
  const power=(B,p)=>{
    const [a,b,c,r]=B,{x:h,g}=p,v=angles[g],D=v.D;
    return (h*v.Y-a*D)**2n+(h*v.Z-b*D)**2n+(h-c)**2n*D*D-r*r*D*D;
  };
  for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){
    const [a,b,c,r]=Q[i], [aa,bb,cc,rr]=Q[j];
    const c0=(a*a+b*b+c*c-r*r)-(aa*aa+bb*bb+cc*cc-rr*rr);
    for(const p of pts){
      const u=power(Q[i],p),v=power(Q[j],p);
      if((u<0n)===(v<0n))continue;
      const orig=u-v;assert((orig<0n)===(u<0n));actualSeparators++;
      const w=angles[p.g],D=w.D,h=p.x;
      // p'=(Y/D,Z/D,10/h) is the transformed point. The
      // transformed affine form is L'=2(aa-a)Y/D+2(bb-b)Z/D
      // +2(cc-c)+c0/h. Multiply by h*D to avoid rational division.
      const frozen=(2n*(aa-a)*w.Y+2n*(bb-b)*w.Z+2n*(cc-c)*D)*h+c0*D;
      assert(frozen*D===orig,"literal projective clearing identity");projectiveIdentity++;
      // After clearing denominator h with its fixed sign, the strict side
      // agrees with the original affine plane orientation.
      const transformedSign=(h<0n?-frozen:frozen);
      assert((transformedSign<0n)===(h>0n?orig<0n:orig>0n),"fixed chart sign");
      transformedSeparators++;
    }
  }
  // Exhaustive fiber interval check on all actual balls: h and 1/h
  // induce reverse orders within one fixed-sign nappe.
  const byClass=Array.from({length:A},(_,g)=>pts.map((p,i)=>p.g===g?i:-1).filter(i=>i>=0).sort((i,j)=>pts[i].x<pts[j].x?-1:1));
  let fiberChecks=0;
  for(const hit of G.hits){
    const S=new Set(hit);
    for(const f of byClass){
      const indices=f.map((p,j)=>S.has(p)?j:-1).filter(j=>j>=0);
      assert(indices.every((j,i)=>j===indices[0]+i),"actual ray interval");fiberChecks++;
      let inverse=f.slice().reverse().map((p,j)=>S.has(p)?j:-1).filter(j=>j>=0);
      assert(inverse.every((j,i)=>j===inverse[0]+i),"inverse ray interval");fiberChecks++;
    }
  }
  return {sign:String(sign),maxDirectionBits:Math.max(...angles.map(v=>v.D.toString(2).length)),points:pts.length,queries:Q.length,powers:G.powers,boundary:G.boundary,hits:G.h,picked:P.selected.length,actualSeparators,transformedSeparators,projectiveIdentity,fiberChecks,...L,classes};
}
const banks=[coneCase(1n,false),coneCase(-1n,true)];
const result={banks,totals:{banks:banks.length,points:sum(banks.map(b=>b.points)),queries:sum(banks.map(b=>b.queries)),literalConeSpherePowers:sum(banks.map(b=>b.powers)),boundary:sum(banks.map(b=>b.boundary)),hits:sum(banks.map(b=>b.hits)),actualSeparators:sum(banks.map(b=>b.actualSeparators)),projectiveIdentities:sum(banks.map(b=>b.projectiveIdentity)),chartSigns:sum(banks.map(b=>b.transformedSeparators)),fiberIntervals:sum(banks.map(b=>b.fiberChecks)),lineSigns:sum(banks.map(b=>b.signs)),cellCrossingChecks:sum(banks.map(b=>b.cellChecks)),terminalPairs:sum(banks.flatMap(b=>b.classes.map(c=>c.chargedFiberPairs))),marked:sum(banks.flatMap(b=>b.classes.map(c=>c.marks)))}};
console.log(JSON.stringify(result,null,2));
