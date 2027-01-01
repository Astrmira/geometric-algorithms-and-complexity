// Packet 265 exact rational cap-pole projection and ellipsoid covariance dual controls.
let assertions=0,stocks=0,caps=0,retainedCaps=0,capPowers=0,strictifications=0,fitStocks=0,fitPoints=0,dualChecks=0,seed=0x829216;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i])));
const eq=(a,b)=>cmp(a,b)===0,vecEq=(a,b)=>a.every((x,i)=>eq(x,b[i]));
function inverseStereo(x){let s=dot(x,x),d=add(R(1),s);return [...x.map(a=>div(mul(R(2),a),d)),div(sub(s,R(1)),d)]}
function rotate(z,p){
 const e=[R(0),R(0),R(0),R(1)],u=p.map((x,i)=>sub(x,e[i])),d=dot(u,u);
 if(d[0]===0n)return z;
 return z.map((x,i)=>sub(x,div(mul(R(2),mul(u[i],dot(u,z))),d)));
}
function proj(z){let d=sub(R(1),z[3]);return z.slice(0,3).map(x=>div(x,d))}
function argmin(a){let best=a[0];for(let x of a)if(cmp(x,best)<0)best=x;return best}
for(let t=0;t<60;t++){
 let Z=[],seen=new Set;
 while(Z.length<18){let x=Array.from({length:3},()=>R(rnd(21)-10,1+rnd(7))),z=inverseStereo(x),key=z.map(q=>q.join("/")).join(",");
   if(!seen.has(key)){seen.add(key);Z.push(z)}
 }
 if(t%5===0)Z.push([R(0),R(0),R(0),R(1)]);
 const pole=Z[rnd(Z.length)],poleIndex=Z.indexOf(pole);
 ok(vecEq(rotate(pole,pole),[R(0),R(0),R(0),R(1)]),"rational Householder pole");
 const U=Z.map(z=>rotate(z,pole)),P=U.map((z,i)=>i===poleIndex?null:proj(z));
 for(let i=0;i<Z.length;i++){ok(eq(dot(Z[i],Z[i]),R(1)),"rational unit points");if(P[i])ok(vecEq(inverseStereo(P[i]),U[i]),"inverse stereo exact")}
 for(let j=0;j<45;j++){
   const a=Array.from({length:4},()=>R(rnd(17)-8,1+rnd(5)));
   let b=j%3===0?dot(a,Z[rnd(Z.length)]):R(rnd(17)-8,1+rnd(5));
   const old=Z.map(z=>cmp(dot(a,z),b));
   for(let closed of [false,true]){
     // Strictification by a rational threshold shift smaller than all nonzero gaps.
     let gaps=Z.map(z=>sub(dot(a,z),b)).filter(x=>x[0]!==0n).map(x=>x[0]<0n?neg(x):x);
     let delta=gaps.length?div(argmin(gaps),R(2)):R(1);
     const bs=closed?sub(b,delta):add(b,delta);
     const s=Z.map(z=>cmp(dot(a,z),bs));
     for(let i=0;i<Z.length;i++)ok(s[i]!==0&&(s[i]>0)===(closed?old[i]>=0:old[i]>0),"strict threshold preserve");
     strictifications++;caps++;
     if(s[poleIndex]>=0)continue;
     const u=rotate(a,pole); // orthogonal reflection applies equally to normal
     let eta=sub(bs,u[3]);ok(cmp(eta,R(0))>0,"pole exterior");
     const c=u.slice(0,3).map(x=>div(x,eta)),r2=sub(dot(c,c),div(add(bs,u[3]),eta));
     let hits=0;
     for(let i=0;i<Z.length;i++)if(P[i]){
       const p=P[i],d=p.map((x,k)=>sub(x,c[k])),power=sub(r2,dot(d,d));
       const left=mul(sub(dot(a,Z[i]),bs),add(R(1),dot(p,p)));
       ok(eq(left,mul(eta,power)),"actual cap-ball power identity");
       ok(cmp(power,R(0))===s[i],"exact physical sign");capPowers++;if(s[i]>0)hits++;
     }
     if(hits)ok(cmp(r2,R(0))>0,"nonempty genuine positive radius");
     retainedCaps++;
   }
 }
 stocks++;
}
function det(A){if(A.length===1)return A[0][0];let v=R(0);for(let i=0;i<A.length;i++){
   let x=mul(A[0][i],det(A.slice(1).map(r=>r.filter((_,j)=>j!==i))));v=add(v,i&1?neg(x):x);
 }return v}
function inv(A){
   let n=A.length,U=A.map((r,i)=>r.concat(Array.from({length:n},(_,j)=>R(i===j?1:0))));
   for(let j=0;j<n;j++){
      let i=j;while(i<n&&U[i][j][0]===0n)i++;if(i===n)throw Error("singular");
      [U[j],U[i]]=[U[i],U[j]];let d=U[j][j];U[j]=U[j].map(x=>div(x,d));
      for(let k=0;k<n;k++)if(k!==j){let f=U[k][j];U[k]=U[k].map((x,l)=>sub(x,mul(f,U[j][l])))}
   }return U.map(r=>r.slice(n));
}
for(let t=0;t<40;t++){
 let M;
 do{M=Array.from({length:4},()=>Array.from({length:4},()=>R(rnd(9)-4)))}while(det(M)[0]===0n);
 const I=inv(M),A=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>sum(I.map(r=>mul(r[i],r[j])))));
 for(let j=1;j<=4;j++)ok(cmp(det(A.slice(0,j).map(r=>r.slice(0,j))),R(0))>0,"exact SPD");
 const T=Array.from({length:4},()=>R(rnd(15)-7,1+rnd(5)));
 const AT=A.map(r=>dot(r,T)),b=AT.map(x=>mul(R(-2),x)),c=sub(dot(T,AT),R(1));
 for(let j=0;j<24;j++){
    const z=inverseStereo(Array.from({length:3},()=>R(rnd(19)-9,1+rnd(7))));
    const x=M.map((r,k)=>add(dot(r,z),T[k]));
    ok(eq(add(add(dot(x,A.map(r=>dot(r,x))),dot(b,x)),c),R(0)),"exact fitting ellipsoid");
    fitPoints++;
 }
 fitStocks++;
}
function mean(X){return Array.from({length:4},(_,i)=>div(sum(X.map(x=>x[i])),R(X.length)))}
function second(X){return Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>div(sum(X.map(x=>mul(x[i],x[j]))),R(X.length))))}
function dual(A,B,expected){
   ok(vecEq(mean(A),mean(B)),"common barycenter");
   const S=second(A),T=second(B);
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)ok(eq(sub(S[i][j],T[i][j]),i===j?expected[i]:R(0)),"exact PSD covariance difference");
   ok(expected.some(x=>cmp(x,R(0))>0)&&expected.every(x=>cmp(x,R(0))>=0),"nonzero PSD");dualChecks++;
}
let cross=[],cube=[];
for(let j=0;j<4;j++)for(let sign of [-1,1])cross.push(Array.from({length:4},(_,i)=>R(i===j?sign:0)));
for(let j=0;j<16;j++)cube.push(Array.from({length:4},(_,i)=>R((j>>>i)&1?1:-1,3)));
dual(cross,cube,Array.from({length:4},()=>R(5,36)));
for(const x of cross){let i=x.findIndex(q=>q[0]!==0n),u=x;ok([...cross,...cube].filter(y=>y!==x).every(y=>cmp(dot(u,x),dot(u,y))>0),"cross vertex exposed")}
for(const x of cube){let u=x.map(q=>R(q[0]>0n?1:-1));ok([...cross,...cube].filter(y=>y!==x).every(y=>cmp(dot(u,x),dot(u,y))>0),"cube vertex exposed")}
const C2=[[1,0],[-1,0],[0,1],[0,-1]].map(z=>[R(1),R(0),R(z[0]),R(z[1])]);
const Q2=[[1,1],[1,-1],[-1,1],[-1,-1]].map(z=>[R(1),R(0),R(3*z[0],5),R(3*z[1],5)]);
dual(C2,Q2,[R(0),R(0),R(7,50),R(7,50)]);
for(const x of [...C2,...Q2])ok(eq(add(sq(x[0]),sq(x[1])),R(1)),"degenerate but no SPD");
console.log(JSON.stringify({scope:"265 actual cap pole projection, exact SPD fits and covariance certificates",stocks,caps,retainedCaps,capPowers,strictifications,fitStocks,fitPoints,dualChecks,assertions}));
