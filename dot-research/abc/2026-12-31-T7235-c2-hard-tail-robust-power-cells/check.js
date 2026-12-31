// True integer 3D ball banks; robust hull membership by exact tetrahedral
// barycentric determinants and lower-dimensional interval controls.
function assert(x,m){if(!x)throw Error(m)}
const B=x=>BigInt(x),sub=(p,q)=>p.map((x,i)=>x-q[i]),norm2=v=>v.reduce((s,x)=>s+x*x,0n);
const dot=(p,q)=>p.reduce((s,x,i)=>s+x*q[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c));
const box=p=>p.map(B);
function F(row,p,D=1n){return row.r2*D*D-norm2(p.map((x,i)=>x-D*row.c[i]))}
function interp(p,q,z,D){return p.map((x,i)=>(D-z)*x+z*q[i])}
function inTet(q,a,b,c,d){
 let u=sub(b,a),v=sub(c,a),w=sub(d,a),x=sub(q,a),den=det(u,v,w);
 if(den===0n)return false;
 let A=det(x,v,w),B1=det(u,x,w),C=det(u,v,x);
 if(den<0n){den=-den;A=-A;B1=-B1;C=-C}
 return A>=0n&&B1>=0n&&C>=0n&&A+B1+C<=den
}
function inHull(q,P,I){
 for(let a=0;a<I.length;a++)for(let b=a+1;b<I.length;b++)for(let c=b+1;c<I.length;c++)for(let d=c+1;d<I.length;d++)
    if(inTet(q,P[I[a]],P[I[b]],P[I[c]],P[I[d]]))return true;
 return false
}
const P=[],rows=[];for(let i=0;i<7;i++){
 const center=box([100*i,0,0]);rows.push({c:center,r2:3600n});
 for(let x of [-10,10])for(let y of [-10,10])for(let z of [-10,10])P.push(box([100*i+x,y,z]));
 P.push(center);
 if(i<6)P.push(box([100*i+50,0,0]))
}
for(const r of rows)r.I=P.map((p,i)=>F(r,p)>0n?i:-1).filter(i=>i>=0);
const sets=rows.map(r=>new Set(r.I));let overlaps=0,maxOverlap=0;
for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
 const t=rows[i].I.filter(a=>sets[j].has(a)).length;assert(t<=1,"actual sparse overlap");maxOverlap=Math.max(maxOverlap,t);overlaps++;
}
let hullChecks=0,coreProbes=0,powerChecks=0,extremeChecks=0;
const probes=[];
for(let i=0;i<rows.length;i++){
 const r=rows[i],U=[r.c];for(let a=0;a<3;a++)for(let s of [-2n,2n])U.push(r.c.map((x,j)=>j===a?x+s:x));probes.push(U);
 for(const q of U){
    for(const drop of [-1,...r.I]){const S=r.I.filter(a=>a!==drop);assert(inHull(q,P,S),"core survives deletion of any actual hit");hullChecks++}
    assert(F(r,q)>0n,"core inside actual open ball");coreProbes++;
    for(let j=0;j<rows.length;j++)if(j!==i){
      assert(F(r,q)>F(rows[j],q),"whole-core actual power inequality");powerChecks++;
      const vr=[...r.c.map(x=>2n*x),r.r2-norm2(r.c)],vj=[...rows[j].c.map(x=>2n*x),rows[j].r2-norm2(rows[j].c)],qq=[...q,1n];
      assert(dot(vr,qq)>dot(vj,qq)&&dot(vr,qq)-norm2(q)===F(r,q),"actual exposing parameter cap");extremeChecks++;
    }
 }
}
// Add a true high-overlap outsider, which may dominate the small core;
// that is intentionally not required by the low-overlap assertion.
const high={c:box([300,0,0]),r2:1000000n};high.I=P.map((p,i)=>F(high,p)>0n?i:-1).filter(i=>i>=0);
assert(rows.every((r,i)=>r.I.every(p=>high.I.includes(p))&&F(high,r.c)>F(r,r.c)),"high-overlap excluded reference genuinely needed");
let segmentChecks=0,starChecks=0,starTies=0;
for(let i=0;i<rows.length;i++)for(const u of probes[i])for(const p of rows[i].I){
 for(let t=0n;t<=20n;t++){
    const x=interp(u,P[p],t,20n),vals=rows.map(r=>F(r,x,20n)),M=vals.reduce((a,b)=>a>b?a:b);
    const win=vals.map((v,j)=>v===M?j:-1).filter(j=>j>=0);
    assert(win.every(j=>sets[j].has(p)),"powers along core-to-hit never won by outsider");starChecks++;if(win.length>1)starTies++
 }
}
for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
 for(const p of rows[i].I.filter(a=>!sets[j].has(a)))for(const q of rows[j].I.filter(a=>!sets[i].has(a))){
    for(let t=0n;t<=5n;t++){
      const x=interp(rows[i].c,P[p],t,5n),y=interp(rows[j].c,P[q],t,5n);
      assert(F(rows[i],x,5n)>F(rows[j],x,5n)&&F(rows[i],y,5n)<F(rows[j],y,5n),"exclusive incidence segments in opposite halfspaces");segmentChecks++
    }
 }
}
// General closed-cell star property at arbitrary starting x, including ties.
let generalStar=0;
for(let a=-40;a<=640;a+=17)for(let b=-40;b<=40;b+=20){
 const x=box([a,b,0]),vals=rows.map(r=>F(r,x)),M=vals.reduce((u,v)=>u>v?u:v);
 for(let i=0;i<rows.length;i++)if(vals[i]===M)for(const p of rows[i].I){
   for(let t=1n;t<=7n;t++){
     const q=interp(x,P[p],t,7n),v=rows.map(r=>F(r,q,7n)),mx=v.reduce((a,b)=>a>b?a:b);
     assert(v.every((a,j)=>a!==mx||sets[j].has(p)),"any closed power-cell point star path");generalStar++
   }
 }
}
// Collinear exact cores; avoid relying on full dimension in Helly conclusion.
const LP=[],LR=[];for(let i=0;i<4;i++){
 const c=box([100*i,0,0]); LR.push({c,r2:3600n});
 for(let z of [-12,-8,-4,0,4,8,12])LP.push(box([100*i+z,0,0]));
 if(i<3)LP.push(box([100*i+50,0,0]))
}
for(const r of LR)r.I=LP.map((p,i)=>F(r,p)>0n?i:-1).filter(i=>i>=0);
let degenerateChecks=0;
for(let i=0;i<LR.length;i++){
 const r=LR[i],S=r.I.map(j=>LP[j][0]).sort((a,b)=>a<b?-1:a>b?1:0);
 // t=1 robust interval is [second-lowest, second-highest]
 for(let z of [S[1],(S[1]+S[S.length-2])/2n,S[S.length-2]]){
  const q=[z,0n,0n];for(const d of [-1,...r.I]){
   const U=r.I.filter(a=>a!==d).map(a=>LP[a][0]);assert(U.some(a=>a<=z)&&U.some(a=>a>=z),"degenerate core survives deletion");degenerateChecks++
  }
  assert(F(r,q)>0n&&LR.every((J,j)=>j===i||F(r,q)>F(J,q)),"degenerate true core power inclusion");degenerateChecks++;
 }
}
const ans={stock:P.length,rows:rows.length,rowSizes:rows.map(r=>r.I.length),overlaps,maxOverlap,hullChecks,coreProbes,powerChecks,extremeChecks,highOverlapControl:true,starChecks,starTies,generalStar,segmentChecks,degenerateChecks};
if(typeof module!=="undefined")module.exports=ans;if(typeof console!=="undefined")console.log(JSON.stringify(ans,null,2));
