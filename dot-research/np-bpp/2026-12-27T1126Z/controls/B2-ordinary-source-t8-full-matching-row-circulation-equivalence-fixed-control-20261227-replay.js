/* Fixed original t8 actual source: independent full matching vs row-circulation enumeration. */
function run(){
 const t=8,n=3+2*t,rows=[[[0,1],[1,1],[2,1]],[[0,1],[1,0],[2,0]],[[0,0],[1,1],[2,0]],[[0,0],[1,0],[2,1]]];
 for(let j=0;j<t;j++){let x=3+2*j,y=x+1,u=j===0?0:x-2,v=j===0?1:y-2;rows.push([[x,1],[y,1],[u,1]],[[x,0],[y,0],[v,0]])}
 const m=rows.length,assert=(x,s)=>{if(!x)throw Error(s)},occ=Array.from({length:n},()=>[]),sign=(r,v)=>rows[r].find(x=>x[0]===v)[1];
 rows.forEach((r,i)=>r.forEach(([v,b])=>occ[v].push(i)));
 // Verified reference from prior public actual branch (not search target).
 const M=[2,1,0];for(let j=0;j<t;j++)M.push(4+2*j,5+2*j);
 const w=M.map((r,v)=>sign(r,v)),inv=new Map(M.map((r,v)=>[r,v]));
 assert(rows.every(r=>r.some(([v,b])=>w[v]===b)),"reference true");
 const oldUnmatched=Array.from({length:m},(_,i)=>i).filter(r=>!inv.has(r));
 const badOf=y=>rows.filter(r=>!r.some(([v,b])=>y[v]===b)).length;
 const arcs=rows.map((row,r)=>row.filter(([v])=>M[v]!==r).map(([v,b])=>({from:r,to:M[v],v,b,flip:w[v]!==b?1:0})));
 // Independent direct enumeration of all full actual matchings, reverse variable order.
 const direct=new Set(),N=Array(n),used=new Set(),hist={},qHist={},affRows=[];
 function visit(v){
  if(v<0){
   const key=N.join(",");assert(!direct.has(key),"duplicate direct");direct.add(key);
   const incoming=Array(m).fill(0),outgoing=Array(m).fill(0),newN=M.slice();
   for(let i=0;i<n;i++)if(N[i]!==M[i]){
     const r=N[i],s=M[i];assert(arcs[r].some(e=>e.to===s&&e.v===i),"actual transition");
     outgoing[r]++;incoming[s]++;newN[i]=r;
   }
   assert(newN.join(",")===key&&incoming.every(x=>x<=1)&&outgoing.every(x=>x<=1),"bijection witness");
   let q=0,ex=0;const y=N.map((r,v)=>sign(r,v)),z=Array(m).fill(0),x=y.map((b,v)=>b^w[v]);
   for(let r=0;r<m;r++){
    if(inv.has(r)){assert(outgoing[r]<=incoming[r],"oldmatched balance");if(incoming[r]>outgoing[r]){z[r]=1;ex++}}
    else {assert(incoming[r]===0,"unmatched no incoming");q+=outgoing[r]}
   }
   assert(q===ex&&N.every((r,v)=>x[v]===(N[v]===M[v]?0:sign(r,v)^w[v])),"flow readout");
   let f=r=>rows[r].some(([v,b])=>y[v]===b)?0:1;
   let cost=oldUnmatched.reduce((a,r)=>a+f(r),0)+z.reduce((a,b,r)=>a+b*f(r),0),B=badOf(y);
   assert(cost===B,"exact exit mask error");
   hist[B]=(hist[B]||0)+1;qHist[q]=(qHist[q]||0)+1;
   if(N.slice(3).every((r,j)=>r===M[j+3]))affRows.push({core:N.slice(0,3),errors:rows.slice(0,4).map((_,r)=>f(r))});
   return;
  }
  for(const r of occ[v])if(!used.has(r)){used.add(r);N[v]=r;visit(v-1);used.delete(r)}
 }
 visit(n-1);
 // Independent circulation enumeration: SCC prune only, on actual all non-M arcs plus source/sink return.
 const S=m,T=m+1,V=m+2,A=Array.from({length:V},()=>[]);
 for(let r=0;r<m;r++)for(const e of arcs[r])A[r].push(e.to);
 for(const r of oldUnmatched)A[S].push(r);
 for(const r of inv.keys())A[r].push(T);A[T].push(S);
 const reach=A.map((_,s)=>{let seen=new Set([s]),q=[s];for(let h=0;h<q.length;h++)for(const v of A[q[h]])if(!seen.has(v)){seen.add(v);q.push(v)}return seen});
 const comp=Array(V).fill(-1),components=[];
 for(let i=0;i<V;i++)if(comp[i]<0){let a=[];for(let j=0;j<V;j++)if(comp[j]<0&&reach[i].has(j)&&reach[j].has(i)){comp[j]=components.length;a.push(j)}components.push(a)}
 const opts=[];
 for(const C of components){
   const rr=C.filter(r=>r<m),inc=Array(m).fill(0),out=Array(m).fill(0),sel=[],sol=[];
   function rec(j){
     if(j===rr.length){
       let q=0,ex=0;
       for(const r of rr)if(inv.has(r)){
         if(out[r]>inc[r])return;
         if(inc[r]>out[r]){if(comp[r]!==comp[T])return;ex++}
       }else{
         if(inc[r])return;
         if(out[r]){if(comp[r]!==comp[S])return;q++}
       }
       if(q!==ex)return;
       sol.push(sel.slice());return;
     }
     const r=rr[j];rec(j+1);
     for(const e of arcs[r])if(comp[e.to]===comp[r]&&!inc[e.to]){
       out[r]=1;inc[e.to]=1;sel.push(e);rec(j+1);sel.pop();inc[e.to]=0;out[r]=0;
     }
   }rec(0);opts.push(sol);
 }
 const flowSet=new Set(),newN=M.slice(),flowHist={};
 function combine(i){
   if(i===opts.length){
     const key=newN.join(",");assert(new Set(newN).size===n&&direct.has(key)&&!flowSet.has(key),"independent flow equivalence");
     flowSet.add(key);const B=badOf(newN.map((r,v)=>sign(r,v)));flowHist[B]=(flowHist[B]||0)+1;return;
   }
   for(const C of opts[i]){for(const e of C)newN[e.v]=e.from;combine(i+1);for(const e of C)newN[e.v]=M[e.v]}
 }
 combine(0);assert(flowSet.size===direct.size,"surjective flow enumeration");
 return {rows,n,m,t,referenceMatching:M,referenceWord:w,directCount:direct.size,flowCount:flowSet.size,hist,qHist,flowHist,components:components.map(x=>x.length),componentOptions:opts.map(x=>x.length),coreAffineInput:affRows};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(run()));
