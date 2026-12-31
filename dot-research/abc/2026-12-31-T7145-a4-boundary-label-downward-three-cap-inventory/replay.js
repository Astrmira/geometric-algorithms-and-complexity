function main(){
let stats={asserts:0,banks:0,originalSlopeSamples:0,perturbedSlopeSamples:0,originalF2:0,originalF3:0,perturbedF2:0,perturbedF3:0,savedWitnesses:0,strictSignReplays:0,outerExposureChecks:0,genericTripleChecks:0,genericQuadChecks:0,boundaryTotal:0,actualHullTotal:0,n8Banks:0,n9Banks:0};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,rc=(a,b)=>cmp(a[0]*b[1],a[1]*b[0]),ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)},Z=R(0),O=R(1);
let seed=414519;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function uniq(A){A.sort(rc);return A.filter((x,i)=>!i||rc(A[i-1],x)!==0)}
function reps(A){if(!A.length)return[Z];let out=[ad(A[0],R(-1))];for(let i=1;i<A.length;i++)out.push(dv(ad(A[i-1],A[i]),R(2)));out.push(ad(A.at(-1),O));return out}

function capSigns(P){
 let Ax=[],L=[],n=P.length,F2=new Map,F3=new Map,ns=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let A=P[i].x-P[j].x,B=P[i].y-P[j].y,C=P[i].z-P[j].z;if(B===0n){if(A!==0n)Ax.push(R(C,A))}else L.push({A,B,C})}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let p=L[i],q=L[j],d=p.A*q.B-q.A*p.B;if(d)Ax.push(R(p.C*q.B-q.C*p.B,d))}
 for(let a of reps(uniq(Ax))){let B=uniq(L.map(q=>R(q.C*a[1]-q.A*a[0],q.B*a[1])));for(let b of reps(B)){
  let sc=P.map(p=>p.z*a[1]*b[1]-p.x*a[0]*b[1]-p.y*b[0]*a[1]),ord=P.map((_,i)=>i).sort((u,v)=>cmp(sc[u],sc[v])||u-v);ns++;
  for(let k=2;k<=3&&k<n;k++)if(sc[ord[k-1]]<sc[ord[k]]){
   let ids=ord.slice(0,k),c=R(sc[ord[k-1]]+sc[ord[k]],2n*a[1]*b[1]),w={a,b,c,ids};for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let p=Math.min(ids[i],ids[j]),q=Math.max(ids[i],ids[j]),key=p+","+q;if(k===2&&!F2.has(key))F2.set(key,w);if(!F3.has(key))F3.set(key,w)}
  }
 }}return{F2,F3,ns}
}
function ori(a,b,c){return(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)}
function det4(a,b,c,d){
 let p=[b.x-a.x,b.y-a.y,b.z-a.z],q=[c.x-a.x,c.y-a.y,c.z-a.z],r=[d.x-a.x,d.y-a.y,d.z-a.z];return p[0]*(q[1]*r[2]-q[2]*r[1])-p[1]*(q[0]*r[2]-q[2]*r[0])+p[2]*(q[0]*r[1]-q[1]*r[0])
}
function hull(P){let S=P.slice().sort((a,b)=>cmp(a.x,b.x)||cmp(a.y,b.y)),lo=[],hi=[];for(let p of S){while(lo.length>=2&&ori(lo.at(-2),lo.at(-1),p)<=0n)lo.pop();lo.push(p)}for(let p of S.reverse()){while(hi.length>=2&&ori(hi.at(-2),hi.at(-1),p)<=0n)hi.pop();hi.push(p)}return lo.length+hi.length-2}
function strict(P,S,w){
 let ids=new Set(w.ids);return P.every((p,i)=>{
 let a=w.a,b=w.b,c=w.c,v=(p.z*a[1]*b[1]-p.x*a[0]*b[1]-p.y*b[0]*a[1])*c[1]-c[0]*S*a[1]*b[1];return ids.has(i)?v<0n:v>0n
 })
}
function perturb(P,W){
 let n=P.length,bound=P.map((p,i)=>p.x!==0n?i:-1).filter(i=>i>=0),C=BigInt((Math.max(...P.map(p=>Number(abs(p.y))))+n+2)**2);
 for(let Q=100n;Q<=10n**20n;Q*=10n){
  let Q2=Q*Q,Q3=Q2*Q,M=Q3,S=Q3*M,Y=P.map((p,i)=>p.y*Q+BigInt(i)),P0=P.map((p,i)=>({x:p.x===-1n?-Q3-C*Q2+Y[i]*Y[i]:p.x===1n?Q3+C*Q2-Y[i]*Y[i]:0n,y:Y[i]*Q2,z:p.z*Q3}));
  for(let t=0;t<8;t++){
   let V=P0.map(p=>({x:p.x*M+BigInt(Number(rand()%101)-50),y:p.y*M+BigInt(Number(rand()%101)-50),z:p.z*M+BigInt(Number(rand()%101)-50)}));
   if(!W.every(w=>strict(V,S,w)))continue;let ok=true;
   for(let i of bound)for(let j=0;j<n;j++)if(i!==j){let v=Q2*(V[j].x-V[i].x)-2n*Y[i]*(V[j].y-V[i].y);if(P[i].x===-1n?v<=0n:(Q2*(V[j].x-V[i].x)+2n*Y[i]*(V[j].y-V[i].y))>=0n)ok=false}
   if(!ok)continue;
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){if(!ori(V[i],V[j],V[k]))ok=false;for(let l=k+1;l<n;l++)if(!det4(V[i],V[j],V[k],V[l]))ok=false}
   if(!ok)continue;
   stats.strictSignReplays+=W.length*n;stats.outerExposureChecks+=bound.length*(n-1);stats.genericTripleChecks+=n*(n-1)*(n-2)/6;stats.genericQuadChecks+=n*(n-1)*(n-2)*(n-3)/24;
   return{V,B:bound.length,H:hull(V)}
  }
 }throw Error("no sufficiently small rational generic perturbation")
}
for(let k=0;k<10;k++){
 let P=[],sizes=[3,2+k%3,3];
 for(let i=0;i<3;i++)for(let j=0;j<sizes[i];j++)P.push({x:BigInt(i-1),y:BigInt(k%2===0?j*4+Number(rand()%3):Number(rand()%5)),z:BigInt(Number(rand()%31)-15)});
 let A=capSigns(P),W=[...A.F2.values(),...A.F3.values()],{V,B,H}=perturb(P,W),Q=capSigns(V),n=P.length,lim=6*n-2*B-9;
 ass(H>=B&&B>=5,"boundary labels not promoted");ass([...A.F2.keys()].every(k=>Q.F2.has(k))&&[...A.F3.keys()].every(k=>Q.F3.has(k)),"old shallow pairs disappeared");
 ass(A.F2.size<=3*n-B-3&&Q.F2.size<=3*n-H-3,"boundary F2 bound");ass(A.F3.size<=lim&&Q.F3.size<=6*n-2*H-9,"boundary F3 bound");
 if(n===8||n===9)ass(A.F3.size<n*(n-1)/2,"three-line complete F3 should fail");
 stats.banks++;stats.originalSlopeSamples+=A.ns;stats.perturbedSlopeSamples+=Q.ns;stats.originalF2+=A.F2.size;stats.originalF3+=A.F3.size;stats.perturbedF2+=Q.F2.size;stats.perturbedF3+=Q.F3.size;stats.savedWitnesses+=W.length;stats.boundaryTotal+=B;stats.actualHullTotal+=H;if(n===8)stats.n8Banks++;if(n===9)stats.n9Banks++;
}
return{stats}
}
console.log(JSON.stringify(main(),null,2));