"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,models:0,featureRank:0,rowRank:0,sourceRank:0,circleChecks:0,absoluteNormChecks:0,positiveSphereChecks:0,physicalPowerChecks:0,actualTraceSigns:0,physicalPoints:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rank(A,n){let R=A.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=r+1;i<R.length;i++)if(R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));r++;}return r;}
const qmul=(a,b)=>{
 let [w,x,y,z]=a,[W,X,Y,Z]=b;
 return [
  sub(sub(sub(mul(w,W),mul(x,X)),mul(y,Y)),mul(z,Z)),
  add(add(mul(w,X),mul(x,W)),sub(mul(y,Z),mul(z,Y))),
  add(add(mul(w,Y),mul(y,W)),sub(mul(z,X),mul(x,Z))),
  add(add(mul(w,Z),mul(z,W)),sub(mul(x,Y),mul(y,X)))
 ];
};
const conj=a=>[a[0],neg(a[1]),neg(a[2]),neg(a[3])];
const omul=(a,b)=>{let A=a.slice(0,4),B=a.slice(4),C=b.slice(0,4),D=b.slice(4);return cat(minus(qmul(A,C),qmul(conj(D),B)),plus(qmul(D,A),qmul(B,conj(C))));};
const cmul=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))];
const pad=(a,n)=>a.concat(zeros(n-a.length)),phi=(u,v,B)=>[O,...u,...v,norm(u),norm(v),...B(u,v)],
      key=x=>x.map(r=>r.join("/")).join(",");

const prod=(z,u)=>cat(qmul(z.slice(0,4),u),qmul(z.slice(4),u));
const e=(n,j)=>unit(n,j);
const proj=(n,y)=>Array.from({length:4},(_,j)=>dot(prod(n,e(4,j)),y));
const J=x=>negVec(qmul(e(4,1),x)), negVec=x=>x.map(neg);
const srcMat=(fn,n)=>{let d=Array.from({length:n},(_,i)=>fn(e(n,i)));return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?d[i]:div(sub(sub(fn(plus(e(n,i),e(n,j))),d[i]),d[j]),T)));};
let cases=[{name:"distinct",n2:4,L:zeros(4),vs:[1,2,3,5,6,7]},{name:"same-canonical",n2:1,L:zeros(4),vs:[2,3,4,5,6,7]},{name:"same-noncanonical",n2:1,L:scale(e(4,0),F(3,4)),vs:[2,3,4,5,6,7]}];
let rng=37112851;
const rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return F((rng%19)-9,(rng>>>16)%5+1);},rv=n=>Array.from({length:n},rand);
const results=[];
for(const m of cases){
 const n1=e(8,0),n2=e(8,m.n2),N=10,K=8;
 const fea=(u,v)=>{let z=plus(m.vs.reduce((a,j,i)=>plus(a,scale(e(8,j),v[i])),zeros(8)),scale(n2,dot(m.L,u)));return {U:norm(u),E:norm(z),f:prod(z,u),z};};
 const aux=u=>u.map((q,i)=>i===0&&m.L[0][0]?mul(F(5,4),q):q);
 const feats=[];
 const ycases=[];
 if(m.n2===4){
    ycases.push([zeros(8),0]);
    for(let i=0;i<12;i++){let x=rv(4);if(!norm(x)[0])x=e(4,0);ycases.push([cat(x,scale(x,rand())),1]);}
    ycases.push([cat(zeros(4),e(4,1)),1]);
    for(let i=0;i<8;i++)ycases.push([cat(scale(e(4,0),F(i+1)),scale(e(4,1),F(i+2))),2]);
 }else if(!norm(m.L)[0]){
    for(let i=0;i<12;i++){ycases.push([cat(zeros(4),rv(4)),0]);ycases.push([cat(scale(e(4,0),F(i+1)),rv(4)),2]);}
 }else{
    for(let i=-12;i<=12;i++){let t=F(i,3),x=scale(plus(scale(m.L,t),J(m.L)),div(O,add(O,sq(t))));
      qck(norm(minus(x,scale(J(m.L),F(1,2)))),div(norm(m.L),F(4)),"circle");
      counter.circleChecks++;ycases.push([cat(x,rv(4)),1]);}
    for(let i=0;i<12;i++)ycases.push([cat(zeros(4),rv(4)),1]);
    for(let i=1;i<=12;i++)ycases.push([cat(scale(e(4,0),F(i+1)),rv(4)),2]);
 }
 let histogram={};
 for(let [y,want] of ycases){
   let rows=[proj(n1,y),plus(m.L,proj(n2,y))];ck(rank(rows,4)===want,m.name+" rows");counter.rowRank++;
   let mat=srcMat(x=>{let {U,E,f}=fea(x.slice(0,4),x.slice(4));return add(add(mul(norm(y),U),E),mul(T,dot(y,f)));},N);
   let r=rank(mat,N);ck(r===6+want,m.name+" source rank");counter.sourceRank++;
   histogram[r]=(histogram[r]||0)+1;
 }
 for(let i=0;i<36;i++){
   let u=rv(4),v=rv(6),{U,E,f,z}=fea(u,v),d=add(O,U);
   qck(norm(f),mul(U,E),"norm multiplication");
   let num=[...f,...v,O,...aux(u)];qck(norm(num),mul(d,add(E,O)),"physical SOS");counter.absoluteNormChecks+=2;
   let X=scale(num,div(O,d));feats.push([O,...u,...v,U,E,...f]);counter.physicalPoints++;
   for(let j=0;j<12;j++){
     let b=rv(8),Du=rv(4),Gv=rv(6),C=F(j+1),A=add(O,div(norm(b),mul(F(4),C))),H=neg(F(i+j+1));
     let Lin=[...b,...Gv,sub(sub(H,A),C),...Du.map((x,k)=>k===0&&m.L[0][0]?mul(F(4,5),x):x)];
     let center=scale(Lin,div(F(-1),mul(T,C))),r2=sub(norm(center),div(A,C));ck(r2[0]>0n,"positive true radius");counter.positiveSphereChecks++;
     let q=add(add(add(mul(A,U),mul(C,E)),dot(b,f)),add(add(dot(Du,u),dot(Gv,v)),H));
     let p=sub(norm(minus(X,center)),r2);
     qck(p,div(q,mul(C,d)),"exact real sphere power");counter.physicalPowerChecks++;
     ck((p[0]<0n)===(q[0]<0n),"trace sign");counter.actualTraceSigns++;
   }
 }
 ck(rank(feats,21)===21,"homogeneous feature rank");counter.featureRank++;
 counter.models++;results.push({model:m.name,finitePSDSourceRankSamples:histogram,points:feats.length});
}
console.log(JSON.stringify({scope:"three exact rational module examples; topology is analytical",counter,results},null,2)+"\n");
