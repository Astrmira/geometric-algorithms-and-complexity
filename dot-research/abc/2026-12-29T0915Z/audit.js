
function audit(Z){
const req=(x,s)=>{if(!x)throw Error(s)},dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n);
const P=[...Z.B.map(p=>[p[0],p[1],p[2]+Z.S]),...Z.B.map(p=>[p[0],p[1],p[2]-Z.S])].map(p=>p.map(BigInt)),n=P.length,all=1<<n,N=P.map(p=>dot(p,p)),V=P.map(p=>[1n,...p]);
req(new Set(P.map(p=>p.join(","))).size===16,"coincident");
const pc=new Uint8Array(all);for(let i=1;i<all;i++)pc[i]=pc[i>>1]+(i&1);
const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out};
function det(A){let n=A.length;if(n===1)return A[0][0];let B=A.map(r=>[...r]),d=1n,s=1n;for(let j=0;j<n-1;j++){let k=B.findIndex((r,i)=>i>=j&&r[j]!==0n);if(k<0)return 0n;if(k!==j){[B[k],B[j]]=[B[j],B[k]];s=-s}let p=B[j][j];for(let i=j+1;i<n;i++){for(let k=j+1;k<n;k++){let x=p*B[i][k]-B[i][j]*B[j][k];req(x%d===0n,"nonexact determinant");B[i][k]=x/d}B[i][j]=0n}d=p}return s*B[n-1][n-1]}
const T=comb(3).map(x=>x[1]),F=comb(5).map(x=>x[1]),G=comb(6).map(x=>x[1]),bank=new Set();
let ballSigns=0,radonChecks=0;
for(let [m0,W] of Object.entries(Z.balls)){
 let m=Number(m0),D=BigInt(W.D),a=W.A.map(BigInt),c=BigInt(W.C),hit=0;
 req(pc[m]===3&&D>0n&&4n*D*c+dot(a,a)>0n,"invalid sphere");
 for(let i=0;i<n;i++){let f=dot(a,P[i])+c-D*N[i];req(f!==0n,"sphere tie");if(f>0n)hit|=1<<i;ballSigns++}
 req(hit===m,"wrong explicit triple");bank.add(m);
}
let sixes=0;for(let m of G){req([...bank].some(t=>(t&m)===t),"uncovered six-set");sixes++}
const safe5=F.filter(m=>![...bank].some(t=>(t&m)===t));
req(safe5.includes(Z.omit)&&pc[Z.omit]===5,"wrong safe five");
let target=new Set(T.filter(t=>(t&Z.omit)===t));
for(let [t0,R] of Object.entries(Z.radon)){
 let t=Number(t0),w=R.W.map(BigInt);req(target.delete(t),"wrong forbidden triple");
 req(w.some(x=>x>0n)&&w.some(x=>x<0n)&&w.every((x,j)=>x===0n||(x>0n)===Boolean(t&(1<<R.I[j]))),"wrong forbidden-sign relation");
 for(let k=0;k<4;k++){req(w.reduce((s,x,i)=>s+x*V[R.I[i]][k],0n)===0n,"bad relation");radonChecks++}
 let r=w.reduce((s,x,i)=>s+x*N[R.I[i]],0n);req(r===BigInt(R.res)&&r>=0n,"bad norm residual");radonChecks++;
}
req(!target.size,"incomplete safe five");
const D=new Map();for(let [I,m] of comb(4))D.set(m,det(I.map(i=>V[i])));
let bad=new Set(),rank4=0,zeroR=0,relationCoordinates=0;
for(let [I,m] of comb(5)){
 let W=I.map((i,j)=>D.get(m^(1<<i))*(j%2?-1n:1n));req(W.some(x=>x!==0n),"rank deficiency");rank4++;
 for(let k=0;k<4;k++){req(W.reduce((s,x,i)=>s+x*V[I[i]][k],0n)===0n,"cofactor relation");relationCoordinates++}
 let r=det(I.map(i=>[...V[i],N[i]]));
 req(r===W.reduce((s,x,i)=>s+x*N[I[i]],0n),"residue determinant inconsistency");
 if(r===0n)zeroR++;
 let p=0,q=0;for(let i=0;i<I.length;i++){if(W[i]>0n)p|=1<<I[i];if(W[i]<0n)q|=1<<I[i]}
 req(p&&q,"one-sided");
 if(r>=0n)for(let t of T)if((t&p)===p&&!(t&q))bad.add(t);
 if(r<=0n)for(let t of T)if((t&q)===q&&!(t&p))bad.add(t);
}
req(T.every(t=>bank.has(t)!==bad.has(t)),"complete circuit bank differs from explicit spheres");
let N4=[...D.values()].filter(x=>x!==0n).length,summary={triples:bank.size,safe5:safe5.length,safe6:0,nonzero4:N4,zeroResidual:zeroR,forbidden:bad.size};
req(JSON.stringify(summary)===JSON.stringify(Z.summary),"summary mismatch");
return {summary,rank4,relationCoordinates,ballSigns,coveredSixSets:sixes,explicitSafeFive:Z.omit,radonChecks};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(JSON.parse(require("fs").readFileSync(process.argv[2]||"certificate.json","utf8"))),null,2));