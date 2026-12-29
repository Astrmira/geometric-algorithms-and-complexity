// Standalone exact replay. Node.js, no dependencies.
const r=(()=>{

"use strict";
const assert=(b,m="assert")=>{if(!b)throw Error(m)};
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const pop=x=>pc(x);
let seed=0x41b4c529;const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
function validate(n,C){
  assert(C.length===5*n/3,"m");
  let deg=Array(n).fill(0),pos=Array(n).fill(0),keys=new Set();
  for(const c of C){
    assert(c.length===3&&new Set(c.map(a=>a[0])).size===3,"proper");
    let k=c.map(a=>a.join(":")).sort().join(",");
    assert(!keys.has(k),"duplicate signed clause");keys.add(k);
    for(const [v,s] of c){assert(v>=0&&v<n&&(s===0||s===1),"literal");deg[v]++;pos[v]+=s}
  }
  assert(deg.every(x=>x===5),"degree");
  let seen=new Set([0]);for(let i=0;i<n;i++)for(const c of C)if(c.some(([v])=>seen.has(v)))for(const [v] of c)seen.add(v);
  assert(seen.size===n,"connected");
  return pos.map(s=>s>=3?1:0)
}
function model(n,C){
  let d=validate(n,C),db=d.reduce((s,b,i)=>s+(b<<i),0),P=[],M=[],ends=Array.from({length:n},()=>[]),inc=Array.from({length:n},()=>[]);
  for(let j=0;j<C.length;j++){
    let p=0,m=0;
    for(const [v,s] of C[j]){if(s===d[v])m|=1<<v;else{p|=1<<v;ends[v].push(j)}inc[v].push(j)}
    P.push(p);M.push(m)
  }
  assert(ends.every(a=>a.length<=2),"minority cap");
  const U=F=>{let u=0;for(let j=0;j<P.length;j++)if(!(F&P[j])&&(F&M[j])===M[j])u++;return u};
  const Uraw=F=>{let x=F^db,u=0;for(const c of C){let ok=false;for(const [v,s] of c)if(((x>>>v)&1)===s)ok=true;if(!ok)u++}return u};
  const witness=(F,v)=>ends[v].some(j=>(F&P[j])===(1<<v)&&(F&M[j])===M[j]);
  const stable=F=>{for(let v=0;v<n;v++)if((F>>>v&1)&&!witness(F,v))return false;return true};
  function star(F,check=false){
    let deg=Array(C.length+n).fill(0),edges=[];
    for(let v=0;v<n;v++)if(F>>>v&1){
      if(!ends[v].length)return false;
      const a=ends[v][0],b=ends[v].length===2?ends[v][1]:C.length+v;
      assert(a!==b,"no loop");edges.push([a,b]);deg[a]++;deg[b]++;
    }
    if(edges.some(([a,b])=>deg[a]>=2&&deg[b]>=2))return false;
    if(check){
      const adj=Array.from({length:deg.length},()=>[]);
      for(const [a,b] of edges){adj[a].push(b);adj[b].push(a)}
      let seen=new Set();for(let a=0;a<adj.length;a++)if(adj[a].length&&!seen.has(a)){
        let todo=[a],V=[],twice=0;seen.add(a);while(todo.length){let v=todo.pop();V.push(v);twice+=adj[v].length;for(const w of adj[v])if(!seen.has(w)){seen.add(w);todo.push(w)}}
        assert(twice/2===V.length-1&&V.filter(v=>adj[v].length>=2).length<=1&&twice/2<=3,"component star");
      }
    }
    return true
  }
  let hist=()=>Array(C.length+1).fill(0n);
  let Uall=hist(),Ustar=hist(),Uwit=hist(),fib=new Int32Array(1<<n),removed=0,starChecks=0,multiCenters=0,minU=1e9,minW=1e9,validWitness=0,normChecks=0,choiceChecks=0;
  function selector(UF,verify=true){
    let p=Array(n).fill(0),m=Array(n).fill(0),sk=0;
    for(let j=0;j<C.length;j++){
      let s=UF[j];if(!s){sk++;continue}
      let [v,b]=C[j][s-1];(b===d[v]?m:p)[v]++;
    }
    let e=sk,F=0,mixed=0;
    for(let v=0;v<n;v++){e+=Math.min(p[v],m[v]);if(p[v]&&m[v])mixed++;if(p[v]>m[v])F|=1<<v}
    if(verify)assert(Uraw(F)<=e,"decoder");
    return {e,F,mixed}
  }
  for(let F=0;F<(1<<n);F++){
    let u=U(F);assert(u===Uraw(F),"raw U");normChecks++;Uall[u]++;minU=Math.min(minU,u);
    let st=star(F),wv=stable(F);
    if(st){Ustar[u]++;starChecks++;star(F,true)}
    if(wv){assert(st,"stable star");Uwit[u]++;minW=Math.min(minW,u);validWitness++;
      let deg=Array(C.length).fill(0);for(let v=0;v<n;v++)if(F>>>v&1)for(let j of ends[v])deg[j]++;
      multiCenters+=deg.filter(a=>a>=2).length;
    }
    let G=F,old=u;
    while(true){
      let found=-1;
      for(let v=0;v<n;v++)if((G>>>v&1)&&!witness(G,v)){found=v;break}
      if(found<0)break;G&=~(1<<found);let z=Uraw(G);assert(z<=old&&z===U(G),"prune monotone");old=z;removed++
    }
    assert(stable(G)&&star(G,true)&&old<=u&&(G&F)===G,"prune terminal");fib[G]++;
    // Verify every assignment's canonical selector exactly realizes U.
    let x=F^db,sel=C.map(c=>{let i=c.findIndex(([v,b])=>((x>>>v)&1)===b);return i+1});
    let z=selector(sel);assert(z.e===u&&z.mixed===0,"canonical selector score");choiceChecks++;
  }
  assert(minW===minU&&validWitness>0,"minimum");
  const qs=[1n,2n,3n,17n];
  function num(h,q){return h.reduce((s,z,i)=>s+z*q**BigInt(C.length-i),0n)}
  let parts=qs.map(q=>{let a=num(Uall,q),b=num(Ustar,q),c=num(Uwit,q);assert(c<=b&&b<=a&&a<=BigInt(1<<n)*c,"star partition");return {q:String(q),all:String(a),star:String(b),witness:String(c)}});
  let parallel=0,pairSeen=new Set();for(let a of ends)if(a.length===2){let k=a.slice().sort((a,b)=>a-b).join(",");if(pairSeen.has(k))parallel++;pairSeen.add(k)}
  return {n,m:C.length,minU,minority: [0,1,2].map(k=>ends.filter(a=>a.length===k).length),parallel,starChecks,validWitness,multiCenters,removed,maxFiber:fib.reduce((a,b)=>Math.max(a,b),0),normChecks,choiceChecks,parts,Uall,Ustar,Uwit,selector,num}
}
function fullSelectors(C,R){
  let H=Array(C.length+1).fill(0n),min=1e9,checked=0,mixed=0,sel=Array(C.length).fill(0);
  function rec(i){
    if(i===sel.length){let z=R.selector(sel,true);assert(z.e<=C.length,"E bound");H[z.e]++;min=Math.min(min,z.e);checked++;if(z.mixed)mixed++;return}
    for(let s=0;s<4;s++){sel[i]=s;rec(i+1)}
  }
  rec(0);assert(min===R.minU,"selector min");
  let parts=[1n,2n,3n,17n].map(q=>{let a=R.num(R.Uall,q),b=R.num(H,q);assert(a<=2n**BigInt(R.n)*b&&b<=4n**BigInt(C.length)*a,"selector partition");return {q:String(q),selector:String(b)}});
  return {checked,mixed,min,parts}
}
function scrub(R){let {Uall,Ustar,Uwit,selector,num,...r}=R;return r}
function source(t,mode="strict"){
  let n=6*t,C=[];
  for(let i=0;i<n;i++)C.push([[i,1],[(i+1)%n,0],[(i+2)%n,0]]);
  for(let b=0;b<n;b+=6){
    C.push([[b,1],[b+1,1],[b+2,1]]);
    C.push([[b+3,1],[b,0],[b+4,0]]);
    C.push([[b+4,1],[b+1,0],[b+5,0]]);
    C.push([[b+5,1],[b+2,0],[b+3,0]]);
  }
  if(mode==="negative"){
    assert(n===6,"fixed pure control");
    C=[];let k=0;
    for(let i=1;i<6;i++)for(let j=i+1;j<6;j++)if(k<5){
      const a=[0,i,j],b=[0,1,2,3,4,5].filter(v=>!a.includes(v));
      C.push(a.map(v=>[v,0]),b.map(v=>[v,0]));k++
    }
  }
  if(mode==="random"){
    let used=new Set();
    C=C.map(c=>{let d,k;do{d=c.map(([v])=>[v,rng()&1]);k=d.map(a=>a.join(":")).sort().join(",")}while(used.has(k));used.add(k);return d})
  }
  return C
}
function combinations(a,k,f,start=0,L=[]){if(k===0){f(L.slice());return}for(let i=start;i<=a.length-k;i++){L.push(a[i]);combinations(a,k-1,f,i+1,L);L.pop()}}
let tripleControls=[],allSignPatterns=Array.from({length:8},(_,a)=>[0,1,2].map(v=>[v,a>>>v&1]));
combinations(allSignPatterns,5,C=>{let R=model(3,C);tripleControls.push({...scrub(R),selectors:fullSelectors(C,R)})});
let fixed=[];
for(const [t,mode] of [[1,"strict"],[2,"strict"],[3,"strict"],[1,"negative"]]){
  let C=source(t,mode),R=model(6*t,C),x={t,mode,...scrub(R)};
  if(t===1)x.selectors=fullSelectors(C,R);fixed.push(x)
}
let random=[];
for(const [t,N] of [[1,64],[2,16]])for(let k=0;k<N;k++){
  let C=source(t,"random"),R=model(6*t,C);
  // Predeclared 128 deterministic selector samples per sign control, not support conclusions.
  for(let i=0;i<128;i++){let a=C.map(()=>rng()&3);R.selector(a,true)}
  random.push({t,k,...scrub(R)})
}
// Independent matching signature enumeration and path-swap replay.
// Terminals are 0..s-1, vertices s..n-1 may be mandatory or optional.
function matchings(n,s,edge,mon,mandatory){
  let out=[];
  function rec(free,E,w,occ){
    if(!free){
      if(((occ&mandatory)===mandatory)){let a=occ&((1<<s)-1);let wm=w;for(let i=0;i<n;i++)if(!(occ>>>i&1))wm*=BigInt(mon[i]);
        out.push({a,E:E.slice(),w:wm,occ})}
      return
    }
    let i=0;while(!(free>>>i&1))i++;let rest=free&~(1<<i);
    rec(rest,E,w,occ);
    for(let j=i+1;j<n;j++)if((rest>>>j&1)&&edge[i][j]){
      E.push([i,j]);rec(rest&~(1<<j),E,w*BigInt(edge[i][j]),occ|(1<<i)|(1<<j));E.pop()
    }
  }
  rec((1<<n)-1,[],1n,0);return out
}
function replayMatching(n,s,edge,mon,mandatory,deep){
  let A=matchings(n,s,edge,mon,mandatory),K=1<<s,H=Array(K).fill(0n);
  const key=E=>E.map(([i,j])=>i*n+j).sort((a,b)=>a-b).join(",");
  let by=new Map();
  for(let a of A){H[a.a]+=a.w;by.set(key(a.E),a)}
  assert(by.size===A.length,"matching unique");
  let ineq=0,positive=0,paths=0,single=0,pair=0;
  for(let S=0;S<K;S++)for(let T=0;T<K;T++)for(let e=0;e<s;e++)if((S^T)>>>e&1){
    let x=1<<e,r=H[S^x]*H[T^x];
    for(let f=0;f<s;f++)if(f!==e&&((S^T)>>>f&1)){let z=x^(1<<f);r+=H[S^z]*H[T^z]}
    assert(H[S]*H[T]<=r,"exchange inequality");ineq++;if(H[S]*H[T]>0n)positive++
  }
  if(deep){
    function swap(a,b,e){
      // Colored edges are indexed by color and matching edge index; common edge forms doubled cycle.
      let adj=Array.from({length:n},()=>[]),all=[];
      for(let col=0;col<2;col++)for(const [i,j] of (col?b:a).E){let id=all.length;all.push({i,j,col});adj[i].push(id);adj[j].push(id)}
      assert(adj[e].length===1,"start degree1");let v=e,prev=-1,path=new Set();
      while(true){let ids=adj[v].filter(id=>id!==prev);if(!ids.length)break;
        assert(ids.length===1&&!path.has(ids[0]),"path");let id=ids[0],d=all[id];path.add(id);v=d.i===v?d.j:d.i;prev=id
      }
      assert(v!==e&&adj[v].length===1,"end degree1");
      let EA=[],EB=[];for(let i=0;i<all.length;i++){let d=all[i],c=d.col^(path.has(i)?1:0);(c?EB:EA).push([d.i,d.j])}
      let aa=by.get(key(EA)),bb=by.get(key(EB));assert(aa&&bb,"valid swapped matching");
      let z=1<<e;if(v<s)z^=1<<v;else assert(!(mandatory>>>v&1),"optional endpoint");
      assert(aa.a===(a.a^z)&&bb.a===(b.a^z)&&aa.w*bb.w===a.w*b.w,"exact swap");
      return {aa,bb,v}
    }
    for(let a of A)for(let b of A)for(let e=0;e<s;e++)if((a.a^b.a)>>>e&1){
      let t=swap(a,b,e),r=swap(t.aa,t.bb,e);assert(r.aa===a&&r.bb===b&&r.v===t.v,"reverse");
      paths++;if(t.v<s)pair++;else single++
    }
  }
  return {n,s,mandatory,matchings:A.length,ineq,positive,paths,single,pair}
}
let matching=[];
for(let k=0;k<64;k++){
  let n=5+(k%3),s=3+(k% Math.min(3,n-2));s=Math.min(s,n-1);
  let edge=Array.from({length:n},()=>Array(n).fill(0));
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rng()%5<3)edge[i][j]=1+rng()%4;
  let mon=Array.from({length:n},()=>1+rng()%3),mandatory=0;
  for(let i=s;i<n;i++)if(rng()&1)mandatory|=1<<i;
  matching.push(replayMatching(n,s,edge,mon,mandatory,k<24))
}

function strictNoSource(k){
  let C=[];
  for(let b=0;b<k;b++){
    let off=78*b,A=[];
    for(let i=0;i<8;i++)A.push([0,1,2].map(v=>[off+8*v+i,i>>>v&1]));
    for(let v=0;v<3;v++)for(let i=0;i<8;i++)for(let sign=0;sign<2;sign++)
      A.push([[off+8*v+i,0],[off+8*v+(i+1)%8,1],[off+24+8*v+i,sign]]);
    for(let r=0;r<72;r++)A.push([[off+24+(r/3|0),1],[off+48+r%15,0],[off+63+r%15,0]]);
    A.push([60,61,62].map(v=>[off+v,0]),[75,76,77].map(v=>[off+v,0]));
    assert(A.length===130,"NO core rows");C.push(...A)
  }
  for(let b=0;b<k-1;b++){
    let r=130*b+129,s=130*(b+1)+128,tmp=C[r][0];C[r][0]=C[s][0];C[s][0]=tmp
  }
  return C
}
function noReplay(k){
  let n=78*k,C=strictNoSource(k),d=validate(n,C);
  let P=C.map(c=>c.filter(([v,b])=>b!==d[v]).map(a=>a[0])),M=C.map(c=>c.filter(([v,b])=>b===d[v]).map(a=>a[0]));
  let ends=Array.from({length:n},()=>[]);for(let j=0;j<P.length;j++)for(let v of P[j])ends[v].push(j);
  assert(ends.every(a=>a.length<=2),"NO minority");
  const U=x=>C.reduce((s,c)=>s+(c.every(([v,b])=>x[v]!==b)?1:0),0);
  const UU=F=>U(F.map((b,i)=>b^d[i]));
  const wit=(F,v)=>ends[v].some(j=>P[j].every(w=>w===v||!F[w])&&M[j].every(w=>!!F[w]));
  function score(sel){
    let p=Array(n).fill(0),q=Array(n).fill(0),e=0;
    for(let j=0;j<C.length;j++){let s=sel[j];if(!s){e++;continue}let [v,b]=C[j][s-1];(b===d[v]?q:p)[v]++}
    let F=Array(n).fill(0);for(let v=0;v<n;v++){e+=Math.min(p[v],q[v]);F[v]=p[v]>q[v]?1:0}
    assert(UU(F)<=e&&e<=C.length,"NO selector decode");return e
  }
  let seedN=(0x7e4f529+k)>>>0;function nrng(){seedN^=seedN<<13;seedN^=seedN>>>17;seedN^=seedN<<5;return seedN>>>0}
  let Flist=[],upperChecks=0;
  for(let a=0;a<8;a++){
    let x=Array(n).fill(0);
    for(let b=0;b<k;b++)for(let v=0;v<3;v++)for(let i=0;i<8;i++)x[78*b+8*v+i]=a>>>v&1;
    // All z and all negative-padding variables set to zero. Exactly one violated payload per core.
    for(let b=0;b<k;b++){
      let count=C.slice(130*b,130*b+8).filter(c=>c.every(([v,z])=>x[v]!==z)).length;
      assert(count===1,"NO core upper")
    }
    assert(U(x)===k,"NO family upper");Flist.push(x.map((v,i)=>v^d[i]));upperChecks++
  }
  Flist.push(Array(n).fill(0),Array(n).fill(1));for(let i=0;i<128;i++)Flist.push(Array.from({length:n},()=>nrng()&1));
  let removed=0,canon=0,minSeen=Infinity,terminalMin=Infinity,maxSelected=0,scoreSamples=0;
  for(let FF of Flist){
    let F=FF.slice(),u=UU(F),u0=u;assert(u>=k,"NO actual lower sampled");minSeen=Math.min(minSeen,u);
    let x=F.map((b,i)=>b^d[i]),s=C.map(c=>c.findIndex(([v,b])=>x[v]===b)+1);
    assert(score(s)===u,"NO canonical selector");canon++;
    while(true){let v=F.findIndex((b,i)=>b&&!wit(F,i));if(v<0)break;F[v]=0;let a=UU(F);assert(a<=u&&a>=k,"NO prune");u=a;removed++}
    let D=P.map(L=>L.filter(v=>F[v]).length);
    for(let v=0;v<n;v++)if(F[v])assert(wit(F,v)&&ends[v].some(j=>D[j]===1),"NO real leaf");
    assert(u<=u0,"NO terminal");terminalMin=Math.min(terminalMin,u);maxSelected=Math.max(maxSelected,F.reduce((s,b)=>s+b,0));
  }
  for(let i=0;i<128;i++){score(C.map(()=>nrng()&3));scoreSamples++}
  assert(minSeen===k&&terminalMin===k,"NO measured upper");
  return {k,n,m:C.length,analyticMinimum:k,upperChecks,physicalSamples:Flist.length,removed,canon,minSeen,terminalMin,maxSelected,scoreSamples}
}
const noControls=[1,2,4].map(noReplay);

const sum=(a,k)=>a.reduce((s,r)=>s+(r[k]||0),0);
return {noControls,fixed,randomSummary:{count:random.length,assignments:sum(random,"normChecks"),prunes:sum(random,"removed"),private:sum(random,"validWitness"),star:sum(random,"starChecks"),centers:sum(random,"multiCenters"),parallel:sum(random,"parallel"),selectorSamples:random.length*128,minority:Array.from({length:3},(_,i)=>random.reduce((s,r)=>s+r.minority[i],0)),maxFiber:Math.max(...random.map(r=>r.maxFiber))},
tripleSummary:{count:tripleControls.length,assignments:sum(tripleControls,"normChecks"),prunes:sum(tripleControls,"removed"),private:sum(tripleControls,"validWitness"),stars:sum(tripleControls,"starChecks"),centers:sum(tripleControls,"multiCenters"),parallel:sum(tripleControls,"parallel"),selectors:tripleControls.reduce((s,r)=>s+r.selectors.checked,0)},
matchingSummary:{count:matching.length,matchings:sum(matching,"matchings"),inequalities:sum(matching,"ineq"),positiveLHS:sum(matching,"positive"),pathPairs:sum(matching,"paths"),singleEndpoints:sum(matching,"single"),terminalEndpoints:sum(matching,"pair")}, matching, random, tripleControls};

})();
const summary={fixed:r.fixed,randomSummary:r.randomSummary,tripleSummary:r.tripleSummary,matchingSummary:r.matchingSummary,noControls:r.noControls,totalExhaustiveSourceControls:r.fixed.length+r.randomSummary.count+r.tripleSummary.count,totalAssignmentChecks:r.fixed.reduce((s,x)=>s+x.normChecks,0)+r.randomSummary.assignments+r.tripleSummary.assignments,totalFullSelectorChecks:r.fixed.reduce((s,x)=>s+(x.selectors?.checked||0),0)+r.tripleSummary.selectors,matching:r.matching};
console.log(JSON.stringify(summary,null,2));
