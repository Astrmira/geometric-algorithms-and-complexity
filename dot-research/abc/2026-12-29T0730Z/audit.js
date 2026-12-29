
function audit(Z){
const req=(x,s)=>{if(!x)throw Error(s)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n),pc=m=>{let k=0;while(m){k+=m&1;m>>=1}return k};
const comb=(n,k)=>{let out=[];function f(s,a){if(a.length===k){out.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i])}f(0,[]);return out};
function det(A){
 let n=A.length;if(!n)return 1n;let B=A.map(r=>[...r]),sign=1n,den=1n;
 for(let j=0;j<n-1;j++){
  let h=B.findIndex((r,i)=>i>=j&&r[j]!==0n);if(h<0)return 0n;
  if(h!==j){[B[h],B[j]]=[B[j],B[h]];sign=-sign}
  let p=B[j][j];
  for(let i=j+1;i<n;i++){for(let k=j+1;k<n;k++){let x=p*B[i][k]-B[i][j]*B[j][k];req(x%den===0n,"nonexact Bareiss division");B[i][k]=x/den}B[i][j]=0n}
  den=p;
 }return sign*B[n-1][n-1];
}
function cat(V){
 let S=new Set(),Dchecks=0,Echecks=0;
 for(let I of comb(V.length,4)){
  let F=I.map(i=>V[i]),D=det(F.map(r=>r.slice(0,4)));req(D!==0n,"four-contact tie");Dchecks++;
  let mask=I.reduce((m,i)=>m|1<<i,0),inside=0;
  for(let j=0;j<V.length;j++)if(!(mask&(1<<j))){let e=det([...F,V[j]]);req(e!==0n,"five-contact tie");Echecks++;if((D>0n)===(e>0n))inside|=1<<j;}
  for(let t=mask;;t=(t-1)&mask){S.add(t|inside);if(!t)break}
 }return {masks:[...S].sort((a,b)=>a-b),Dchecks,Echecks};
}
function rows(P,a,b,E){
 return P.map(([x,y])=>{x=BigInt(x);y=BigInt(y);let Q=a*x*x+b*y*y,R=x*y*(x+y),H=-x*x-y*y;
 if(E===0n)return [1n,x,y,Q,H];
 let M=4n*E**4n,S=E*Q+2n*R;
 return [M,M*x,M*y,M*S/E,M*H-S*S];
 });
}
let generic=[],contact4=0,contact5=0,margin4=0,margin5=0;
for(let G of Z.generic){
 let [a,b]=G.curvatures.map(BigInt),V=rows(Z.P,a,b,0n),base=cat(V);
 req(JSON.stringify(base.masks)===JSON.stringify(G.base.masks),"base masks differ");contact4+=base.Dchecks;contact5+=base.Echecks;
 let probes=[];for(let q of G.probes){
  const t=cat(rows(Z.P,a,b,BigInt(q.E))),B=new Set(base.masks),C=new Set(t.masks),lost=base.masks.filter(x=>!C.has(x)).length,gained=t.masks.filter(x=>!B.has(x)).length;
  req(t.masks.length===q.count&&lost===q.lost&&gained===q.gained,"different complete mask sets");contact4+=t.Dchecks;contact5+=t.Echecks;probes.push(q);
 }
 const E=BigInt(G.marginBound),Rm=Z.P.reduce((s,p)=>{let [x,y]=p.map(BigInt),r=abs(x*y*(x+y));return r>s?r:s},0n),Qm=V.reduce((s,v)=>abs(v[3])>s?abs(v[3]):s,0n),Z0=Qm*E+2n*Rm;
 for(let I of comb(V.length,4)){
  let A=I.map(i=>V[i].slice(0,4)),C=0n,D=abs(det(A));
  for(let i=0;i<4;i++)C+=abs(det(A.filter((_,j)=>j!==i).map(r=>r.slice(0,3))));
  req(D*E>2n*Rm*C,"insufficient four margin");margin4++;
 }
 for(let I of comb(V.length,5)){
  let A=I.map(i=>V[i]),D=abs(det(A)),CQ=0n,CH=0n,CQH=0n;
  for(let i=0;i<5;i++){
   let B=A.filter((_,j)=>j!==i);CQ+=abs(det(B.map(r=>r.filter((_,j)=>j!==3))));CH+=abs(det(B.map(r=>r.slice(0,4))));
   for(let j=0;j<5;j++)if(i!==j)CQH+=abs(det(A.filter((_,k)=>k!==i&&k!==j).map(r=>r.slice(0,3))));
  }
  req(D*4n*E**5n>8n*Rm*E**4n*CQ+E*Z0*Z0*CH+2n*Rm*Z0*Z0*CQH,"insufficient five margin");margin5++;
 }
 generic.push({curvatures:G.curvatures,traceCount:base.masks.length,marginBound:G.marginBound,probes});
}
// Independent higher-order checkerboard on exact quadratic vs perturbed graph.
let checkerSigns=0;
for(let [a,b] of [[2n,1n],[1n,-1n],[1n,0n]])for(let E of [1000n,1000000n]){
 const D=2n*E**4n,B=4n*E**4n,B0=4n*E*E*(2n-a-b)+(a+b)**2n;
 let values=[];
 for(let x of [1n,-1n])for(let y of [1n,-1n]){
  let p=[2n*E**3n*x,2n*E**3n*y,E*E*(a+b)+2n*x*y];
  let s=B*(2n*p[2]*D-dot(p,p))+B0*D*D;
  req(s!==0n&&(s>0n)===(x*y>0n),"checkerboard not realized");checkerSigns++;values.push(s);
 }
 req(4n*B*B0+4n*B*B>0n,"checkerboard sphere radius");
 // In the unperturbed graph the homogeneous 3D physical rows of the rectangle
 // satisfy the signed parallelogram relation and have identical squared norms.
 let V=[];for(let x of [1n,-1n])for(let y of [1n,-1n])V.push([1n,2n*E**3n*x,2n*E**3n*y,E*E*(a+b),4n*E**6n*(x*x+y*y)+E**4n*(a+b)**2n]);
 for(let j=0;j<5;j++)req(V[0][j]+V[3][j]===V[1][j]+V[2][j],"quadratic rectangle relation");
}
// Five-contact degeneracy with generic four-contacts.
const C=Z.degenerate,U=C.U.map(u=>u.map(BigInt)),W=C.W.map(BigInt),L=C.Lnum.map(BigInt),Ld=BigInt(C.Lden),[rn,rd]=C.margin.map(BigInt);
let fourChecks=0,relationCoords=0,degenerateSigns=0;
for(let i=0;i<5;i++){
 const u=U[i],d=u[2];req(u[0]*u[0]+u[1]*u[1]===d*d,"not unit circle");
 req(W[i]*d*d===BigInt(C.lambda[i]),"wrong homogeneous weight");
 let r=4n*L[0]*d**4n+4n*L[1]*u[0]*d**3n+4n*L[2]*u[1]*d**3n+4n*L[3]*u[1]**2n*d*d-Ld*u[1]**4n;
 req(r*rd===(W[i]>0n?rn:-rn)*4n*Ld*d**4n,"wrong margin");
}
const A=U.map(([x,y,d])=>[d*d,x*d,y*d,y*y]);
for(let i=0;i<5;i++){req(det(A.filter((_,j)=>j!==i))!==0n,"four dependence");fourChecks++}
for(let j=0;j<4;j++){req(W.reduce((s,x,i)=>s+x*A[i][j],0n)===0n,"affine relation");relationCoords++}
const R=BigInt(C.residueDenominator);
req(W.reduce((s,w,i)=>s+w*U[i][1]**4n*(R/U[i][2]**2n),0n)===BigInt(C.residueNumerator)&&BigInt(C.residueNumerator)<0n,"wrong fourth residue");
req(W.reduce((s,w,i)=>s|(w>0n?1<<i:0),0)===C.target,"target");
for(let [a,b] of [[2n,1n],[1n,-1n],[1n,0n],[0n,-3n]])for(let E of [2n,1000n,10n**30n]){
 let delta=b-a,S=4n*E*E*Ld,cn=2n*a*Ld+4n*delta*L[3],an=4n*delta*delta*L[1],bn=4n*delta*delta*L[2],dn=S-a*a*Ld-4n*a*delta*L[3]+4n*delta*delta*L[0];
 let denom=S*E*E,lin=[E*an,E*bn,2n*E*E*cn],hit=0;
 req(4n*denom*dn+dot(lin,lin)>0n,"degenerate radius");
 for(let i=0;i<U.length;i++){
  let [x,y,d]=U[i],Q=a*x*x+b*y*y,P=[2n*E*d*x,2n*E*d*y,Q],N=2n*E*E*d*d;
  let pow=dot(lin,P)*N+dn*N*N-denom*dot(P,P);
  req(pow!==0n,"degenerate fifth point tie");if(pow>0n)hit|=1<<i;degenerateSigns++;
 }req(hit===C.target,"new triple failed");
}
// Stable rotated conic test, all five-row determinants and explicit forbidden-triangle relations.
const K=Z.conic,V=K.U.map(u=>u.map(BigInt)),L5=V.map(([x,y,d])=>[d*d,x*d,y*d,x*x,y*y]),F=K.F.reduce((m,i)=>m|1<<i,0),seen=new Set();
let conicDetChecks=0,min=null,conicRelations=0,physicalRelations=0;
for(let i=0;i<10;i++){let [x,y,d]=V[i];req((2n*x-y)**2n+y*y===4n*d*d,"not rotated ellipse")}
for(let I of comb(10,5)){let d=abs(det(I.map(i=>L5[i])));req(d>0n,"conic fifth determinant zero");if(min===null||d<min)min=d;conicDetChecks++}req(String(min)===K.minDet,"wrong conic margin");
for(let Q of K.R){
 const m=Q.t.reduce((m,i)=>m|1<<i,0),w=Q.W.map(BigInt);
 req(pc(m)===3&&(m&F)===m&&!seen.has(m)&&w.every((x,j)=>x!==0n&&(x>0n)===Boolean(m&(1<<Q.I[j]))),"bad conic Radon signs");seen.add(m);
 for(let k=0;k<5;k++){req(w.reduce((s,x,j)=>s+x*L5[Q.I[j]][k],0n)===0n,"conic relation");conicRelations++}
 for(let [a,b] of [[2n,1n],[1n,-1n],[1n,0n]])for(let E of [1000000n,10n**30n]){
  let S=Q.I.map(i=>{let [x,y,d]=V[i],Qn=a*x*x+b*y*y,Rn=x*y*(x+y),t=E*Qn*d+2n*Rn,M=4n*E**4n*d**6n;
   return [M,M*x/d,M*y/d,M*t/(E*d**3n),-M*(x*x+y*y)/(d*d)-t*t];
  });
  let W2=S.map((_,i)=>(i%2?-1n:1n)*det(S.filter((_,j)=>j!==i)));
  req(W2.every(x=>x!==0n),"physical conic dependency degeneration");
  let sign=W2[0]>0n===w[0]>0n?1n:-1n;
  req(W2.every((x,i)=>(sign*x>0n)===(w[i]>0n)),"conic signed relation lost");
  for(let k=0;k<5;k++){req(W2.reduce((s,x,j)=>s+x*S[j][k],0n)===0n,"physical conic relation");physicalRelations++}
 }
}
req(seen.size===10,"incomplete conic obstruction");
return {generic,contact4,contact5,margin4,margin5,checkerSigns,fourChecks,relationCoords,degenerateSigns,conicDetChecks,conicRelations,physicalRelations};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(JSON.parse(require("fs").readFileSync(process.argv[2]||"certificate.json","utf8"))),null,2));