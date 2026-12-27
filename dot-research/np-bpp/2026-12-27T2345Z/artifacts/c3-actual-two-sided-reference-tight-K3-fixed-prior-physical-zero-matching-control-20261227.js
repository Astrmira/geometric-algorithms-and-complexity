// Fixed SAME K3 soft-expansion physical stock replay for two-sided actual-tight policy.
// Input JSON is previous fixed raw result. No use of its newOwners/newFullFlips, no target.
const fs = typeof require==="function"?require("fs"):null;
function main(raw){
 const R=raw.actualRows,O=raw.originalOwners,maj=raw.majority,N=raw.N,m=raw.M;
 const bad=R.map((ls,r)=>ls.every(l=>l>0)?r:-1).filter(r=>r>=0),badSet=new Set(bad);
 const T=R.map(ls=>ls.filter(l=>l<0).map(l=>-l));
 const ekey=(r,l)=>r+"|"+l;
 function checkOwner(owner){const used=new Set();for(let r=0;r<m;r++){if(!R[r].includes(owner[r])||used.has(owner[r]))throw Error("ownership");used.add(owner[r]);}
  for(let v=1;v<=N;v++)if(!used.has(v*maj[v-1]))throw Error("mandatory majority");}
 checkOwner(O);
 const R0=new Set(), producer=new Map(), deriv=Array.from({length:N+1},()=>[]);
 for(const r of bad)if(!R0.has(O[r])){R0.add(O[r]);producer.set(O[r],r);}
 for(;;){let k=R0.size;for(let r=0;r<m;r++)if(O[r]>0&&!badSet.has(r)&&!R0.has(O[r])&&T[r].every(v=>R0.has(v))){
  R0.add(O[r]);producer.set(O[r],r);for(const u of T[r])deriv[u].push(O[r]);}if(k===R0.size)break;}
 if(producer.size!==R0.size||new Set(producer.values()).size!==R0.size)throw Error("producer IDs");
 const graph=Array.from({length:N+1},()=>[]),escape=[];
 for(let r=0;r<m;r++)for(const l of R[r])if(l>0){
  if(!badSet.has(r))for(const u of T[r])graph[u].push(l);
  if(!R0.has(l)&&(badSet.has(r)||T[r].every(u=>R0.has(u))))escape.push([r,l]);
 }
 function reach(start,adj,allow){const V=new Set([start]),Q=[start];for(let k=0;k<Q.length;k++)for(const v of adj[Q[k]])if(allow(v)&&!V.has(v)){V.add(v);Q.push(v);}return V;}
 const er=escape.map(([r,l])=>[ekey(r,l),reach(l,graph,v=>!R0.has(v))]);
 const breaks=[];
 for(const [v,r] of producer){let hit=reach(v,deriv,u=>R0.has(u));for(let l of R[r])if(l!==O[r])breaks.push([ekey(r,l),hit]);}
 const cost=new Map();for(let r=0;r<m;r++)for(let l of R[r])cost.set(ekey(r,l),0);
 let constant=0,kindCount={},oldD=0,policy=[];
 const truth=(l,F)=>l>0?F.has(l):!F.has(-l);
 for(let r=0;r<m;r++){
  let trueL=R[r].filter(l=>truth(l,R0)),options=[];
  if(!trueL.length)oldD++;
  if(badSet.has(r)){ // all bad selected
   options.push(["selected-bad",[]]);
  }else if(trueL.length===0){
   if(O[r]>=0)throw Error("owed false");
   options.push(["owner-gain",R[r].filter(l=>l<0).map(l=>ekey(r,l))]);
  }else{
   for(let l of trueL){
    if(l<0)options.push(["extra-"+(-l),er.filter(([e,S])=>S.has(-l)).map(([e])=>e)]);
    else options.push(["break-"+l,breaks.filter(([e,S])=>S.has(l)).map(([e])=>e)]);
   }
   if(O[r]>0)options.push(["owner-protect",R[r].filter(l=>l<0).map(l=>ekey(r,l))]);
  }
  // deterministic minimum number of potential charged owner-edge IDs, first literal/order ties.
  let best=options[0];
  for(let o of options)if(o[1].length<best[1].length)best=o;
  const k=best[0].split("-")[0];kindCount[k]=(kindCount[k]||0)+1;policy.push([best[0],best[1].length]);
  for(const e of best[1])cost.set(e,cost.get(e)+1);
 }
 let oldBound=constant+O.reduce((s,l,r)=>s+cost.get(ekey(r,l)),0);
 if(oldBound!==oldD)throw Error("reference not tight");
 const token=l=>2*(Math.abs(l)-1)+(l<0?1:0),literal=t=>(1+Math.floor(t/2))*(t%2?-1:1);
 const allowed=R.map((ls,r)=>ls.filter(l=>cost.get(ekey(r,l))===0).map(token));
 const zeroEdges=allowed.reduce((s,a)=>s+a.length,0);
 const minority=Array.from({length:N},(_,i)=>token(-(i+1)*maj[i]));
 for(let r=m;r<2*N;r++)allowed.push(minority);
 const pair=Array(2*N).fill(-1);
 function aug(r,seen){for(let t of allowed[r])if(!seen[t]){seen[t]=1;if(pair[t]<0||aug(pair[t],seen)){pair[t]=r;return true}}return false}
 for(let r=0;r<2*N;r++)if(!aug(r,new Uint8Array(2*N)))throw Error("fixed zero matching not feasible");
 const M=Array(m).fill(0);for(let t=0;t<2*N;t++)if(pair[t]<m)M[pair[t]]=literal(t);
 checkOwner(M);const bound=constant+M.reduce((s,l,r)=>s+cost.get(ekey(r,l)),0);
 const C=new Set(bad.map(r=>M[r]));
 for(;;){let k=C.size;for(let r=0;r<m;r++)if(M[r]>0&&!badSet.has(r)&&T[r].every(v=>C.has(v)))C.add(M[r]);if(C.size===k)break}
 const D=R.reduce((s,ls)=>s+Number(ls.every(l=>!truth(l,C))),0);
 if(D>bound||bound!==0||D!==0)throw Error("zero physical/upper");
 return {N,M:m,oldD,oldBound,oldReach:R0.size,producers:producer.size,potentialEscapeEdges:escape.length,potentialBreakEdges:breaks.length,zeroPhysicalEdges:zeroEdges,policyKinds:kindCount,newBound:bound,D,newReach:C.size,extra:[...C].filter(v=>!R0.has(v)).length,missing:[...R0].filter(v=>!C.has(v)).length,rowChecks:m,actualRows:R,originalOwners:O,newOwners:M,majority:maj,oldFullFlips:[...R0].sort((a,b)=>a-b),newFullFlips:[...C].sort((a,b)=>a-b),policy,producer:[...producer],costs:R.map((ls,r)=>ls.map(l=>cost.get(ekey(r,l))))};
}
if(fs&&process.argv[2])console.log(JSON.stringify(main(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))),null,2));
