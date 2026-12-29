
function audit(Z){
const req=(x,s)=>{if(!x)throw Error(s)};
function det(A){if(A.length===1)return A[0][0];let s=0n;for(let j=0;j<A.length;j++){let v=A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));s+=j%2?-v:v}return s}
function run(P0,R,omit){
 const P=P0.map(p=>p.map(BigInt)),n=P.length,V=P.map(p=>[1n,...p]),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n));
 const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out};
 const T=comb(3).map(x=>x[1]),D=new Map();for(let [I,m] of comb(4))D.set(m,det(I.map(i=>V[i])));
 let bad=new Set(),checks=0,relations=0,rankDeficient=0,zero=0;
 for(let [I,m] of comb(5)){
  let w=I.map((i,j)=>D.get(m^(1<<i))*(j%2?-1n:1n));
  if(w.every(x=>!x)){rankDeficient++;continue}
  relations++;let p=0,q=0,res=0n;for(let j=0;j<5;j++){if(w[j]>0n)p|=1<<I[j];if(w[j]<0n)q|=1<<I[j];res+=w[j]*N[I[j]]}
  req(p&&q,"one-sided relation");
  for(let k=0;k<4;k++){req(w.reduce((s,x,i)=>s+x*V[I[i]][k],0n)===0n,"affine coordinate");checks++}
  if(res>=0n)for(let t of T)if((t&p)===p&&!(t&q))bad.add(t);
  if(res<=0n)for(let t of T)if((t&q)===q&&!(t&p))bad.add(t);
  if(!res)zero++;
 }
 let trace=T.filter(t=>!bad.has(t)),safe5=comb(5).map(x=>x[1]).filter(m=>!trace.some(t=>(m&t)===t));
 req(JSON.stringify(trace)===JSON.stringify(R.traceMasks)&&JSON.stringify(safe5)===JSON.stringify(R.safe5)&&rankDeficient===R.rankDeficient&&zero===R.zeroR,"complete trace replay mismatch");
 if(omit!==null)req(!trace.some(t=>(t&omit)===t),"omission fails");
 return {n,triples:trace.length,safe5:safe5.length,omit,relations,checks,rankDeficient,zero};
}
let high=run(Z.B.slice(2),Z.h,Z.missing[0]),pair=run(Z.P,Z.R,Z.omit),grid=run(Z.grid,Z.gridResult,Z.gridOmit);
req(Z.missing.length===2&&pair.omit===872&&grid.omit===43344,"wrong masks");
return {high,pair,grid};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(JSON.parse(require("fs").readFileSync(process.argv[2]||"certificate.json","utf8"))),null,2));