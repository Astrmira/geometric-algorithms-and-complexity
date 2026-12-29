
const A0=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
function auditCase(Z){
const req=(x,s)=>{if(!x)throw Error(s)},abs=x=>x<0n?-x:x,sign=x=>x>0n?1:x<0n?-1:0,addmax=(x,y)=>x>y?x:y,dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n),norm=p=>dot(p,p);
const A=A0.map(p=>p.map(BigInt)),B=Z.B.map(p=>p.map(BigInt)),g=Z.sizes.flatMap((n,i)=>Array(n).fill(i)),n=B.length,all=1<<n,pc=new Uint8Array(all);for(let m=1;m<all;m++)pc[m]=pc[m>>1]+(m&1);
function det(A){let n=A.length;if(n===1)return A[0][0];let B=A.map(r=>[...r]),s=1n,d=1n;for(let j=0;j<n-1;j++){let i=B.findIndex((r,k)=>k>=j&&r[j]!==0n);if(i<0)return 0n;if(i!==j){[B[i],B[j]]=[B[j],B[i]];s=-s}let p=B[j][j];for(let k=j+1;k<n;k++){for(let t=j+1;t<n;t++){let v=p*B[k][t]-B[k][j]*B[j][t];req(v%d===0n,"nonexact division");B[k][t]=v/d}B[k][j]=0n}d=p}return s*B[n-1][n-1]}
function interpolate(xs,ys){
 const m=xs.length-1,fac=xs.slice(1).reduce((s,_,i)=>s*BigInt(i+1),1n),C=Array(m+1).fill(0n);
 for(let i=0;i<xs.length;i++){
  let p=[1n],D=1n;for(let j=0;j<xs.length;j++)if(j!==i){D*=xs[i]-xs[j];let r=Array(p.length+1).fill(0n);for(let k=0;k<p.length;k++){r[k]-=xs[j]*p[k];r[k+1]+=p[k]}p=r}
  req(fac%D===0n,"invalid Lagrange denominator");
  for(let k=0;k<p.length;k++)C[k]+=p[k]*ys[i]*(fac/D);
 }
 return C.map(x=>{req(x%fac===0n,"noninteger polynomial");return x/fac});
}
const val=(C,t)=>C.reduceRight((s,x)=>s*t+x,0n);
const comb=k=>{let out=[];function f(s,a,m){if(a.length===k){out.push([a,m]);return}for(let i=s;i<n;i++)f(i+1,[...a,i],m|1<<i)}f(0,[],0);return out};
const Q4=comb(4),Q5=comb(5),Q3=comb(3),Q6=comb(6);
const row=(i,t,h)=>{let p=A[g[i]].map((x,j)=>x+t*B[i][j]);return h?[1n,...p,norm(p)]:[1n,...p]};
function predicted(I,h){
 const ng=new Set(I.map(i=>g[i])).size;
 if(h&&ng===1)return {degree:5,coef:det(I.map(i=>[1n,...B[i],norm(B[i])]))};
 let first=new Map(),R=[];
 for(let i of I){let j=g[i],a=A[j];if(!first.has(j)){first.set(j,i);R.push(h?[1n,...a,norm(a)]:[1n,...a])}else{let d=B[i].map((x,k)=>x-B[first.get(j)][k]);R.push(h?[0n,...d,2n*dot(a,d)]:[0n,...d])}}
 return {degree:I.length-ng,coef:det(R)};
}
let E=2n;for(let b of B)for(let x of b)E=addmax(E,2n*abs(x)+1n);
let Dsign=new Int8Array(all),Rsign=new Int8Array(all),degree4={},degree5={},excess4=0,excess5=0,leadChecks=0,polyChecks=0;
function save(I,m,h){
 const xs=h?[-2n,-1n,0n,1n,2n,3n]:[-1n,0n,1n,2n],ys=xs.map(t=>det(I.map(i=>row(i,t,h)))),C=interpolate(xs,ys);
 req(det(I.map(i=>row(i,4n,h)))===val(C,4n),"independent polynomial extrapolation fails");polyChecks++;
 const L=predicted(I,h);req(C[L.degree]===L.coef&&C.slice(0,L.degree).every(x=>x===0n),"leading macro determinant formula");leadChecks++;
 const k=C.findIndex(x=>x!==0n),hist=h?degree5:degree4,key=k<0?"zero":String(k);hist[key]=(hist[key]||0)+1;
 if(k!==L.degree){if(h)excess5++;else excess4++}
 if(k<0)return 0;
 let tail=C.slice(k+1).reduce((s,x)=>s+abs(x),0n);E=addmax(E,tail/abs(C[k])+1n);
 return sign(C[k]);
}
for(let [I,m] of Q4)Dsign[m]=save(I,m,false);for(let [I,m] of Q5)Rsign[m]=save(I,m,true);
req(String(E)===Z.E&&JSON.stringify(degree4)===JSON.stringify(Z.degree4)&&JSON.stringify(degree5)===JSON.stringify(Z.degree5)&&excess4===Z.excess4&&excess5===Z.excess5,"margin/degrees mismatch");
const forbidden=new Uint8Array(all);
function catalogue(D,R){
 forbidden.fill(0);let ranks=0,zeroR=0;
 function forbid(p,q){let rem=(all-1)^(p|q);for(let t=rem;;t=(t-1)&rem){forbidden[p|t]=1;if(!t)break}}
 for(let [I,m] of Q5){
  let p=0,q=0,w=I.map((i,j)=>D[m^(1<<i)]*(j%2?-1:1));
  for(let j=0;j<5;j++){if(w[j]>0)p|=1<<I[j];else if(w[j]<0)q|=1<<I[j]}
  if(!p&&!q){req(!R[m],"rank skip residue");ranks++;continue}
  req(p&&q,"one-sided circuit");
  if(R[m]>=0)forbid(p,q);if(R[m]<=0)forbid(q,p);if(!R[m])zeroR++;
 }
 let bySize=Array(n+1).fill(0),masks=[];for(let m=0;m<all;m++)if(!forbidden[m]){masks.push(m);bySize[pc[m]]++}
 const triples=Q3.map(x=>x[1]).filter(m=>!forbidden[m]),safe5=Q5.map(x=>x[1]).filter(m=>!triples.some(t=>(m&t)===t)),safe6=Q6.map(x=>x[1]).filter(m=>!triples.some(t=>(m&t)===t));
 return {masks,bySize,triples,safe5,safe6,ranks,zeroR};
}
const C=catalogue(Dsign,Rsign);
req(JSON.stringify(C.bySize)===JSON.stringify(Z.bySize)&&C.masks.length===Z.maskCount&&C.triples.length===Z.tripleCount&&C.safe5.length===Z.safe5Count&&C.safe6.length===Z.safe6Count&&(C.safe5[0]??null)===Z.firstSafe5&&(C.safe6[0]??null)===Z.firstSafe6&&C.ranks===Z.ranks&&C.zeroR===Z.zeroR,"complete catalogue mismatch");
let physicalChecks=0;
for(let scale of [E,2n*E]){
 const P=B.map((b,i)=>A[g[i]].map((x,j)=>scale*x+b[j])),V=P.map(p=>[1n,...p]),H=P.map(p=>[1n,...p,norm(p)]),D=new Int8Array(all),R=new Int8Array(all);
 req(new Set(P.map(p=>p.join(","))).size===n,"coincident physical sites");
 for(let [I,m] of Q4){D[m]=sign(det(I.map(i=>V[i])));req(D[m]===Dsign[m],"actual four sign mismatch");physicalChecks++}
 for(let [I,m] of Q5){R[m]=sign(det(I.map(i=>H[i])));req(R[m]===Rsign[m],"actual five sign mismatch");physicalChecks++}
 let X=catalogue(D,R);req(JSON.stringify(X.masks)===JSON.stringify(C.masks),"actual full trace catalogue mismatch");
}
return {sizes:Z.sizes,scaleBound:Z.E,leadChecks,polyChecks,physicalChecks,masks:C.masks.length,triples:C.triples.length,safe5:C.safe5.length,safe6:C.safe6.length,excess4,excess5};
}
function audit(Z){return Z.map(auditCase)}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(JSON.parse(require("fs").readFileSync(process.argv[2]||"certificate.json","utf8"))),null,2));