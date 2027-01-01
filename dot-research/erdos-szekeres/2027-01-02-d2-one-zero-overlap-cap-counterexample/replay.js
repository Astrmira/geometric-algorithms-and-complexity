// Node.js standalone. Exact integer rational geometry, no dependencies.
const assert = (v,m="assert")=>{if(!v)throw Error(m)};
let seed=0x7485ab39;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
function det(p,q,r){return p[0]*(q[1]*r[2]-q[2]*r[1])-p[1]*(q[0]*r[2]-q[2]*r[0])+p[2]*(q[0]*r[1]-q[1]*r[0])}
function geom(P){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let den=P[j][0]*P[i][2]-P[i][0]*P[j][2],num=P[j][1]*P[i][2]-P[i][1]*P[j][2];assert(den>0n,"x-order");E.push([i,j,num,den])}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(det(P[i],P[j],P[k])!==0n,"GP");
 E.sort((a,b)=>{let d=a[2]*b[3]-b[2]*a[3];return d<0n?-1:d>0n?1:a[0]-b[0]||a[1]-b[1]});
 let rank=E=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let [i,j]of E)for(let h=0;h<=i;h++)if(A[h][i]>=0)A[h][j]=Math.max(A[h][j],A[h][i]+1);return A}
 let U=rank(E),C=rank(E.slice().reverse());return {E,U,C,H:U[0][n-1]+C[0][n-1]};
}


function check(P,t,aa,bb) {
 let {E,U,C}=geom(P),n=P.length,u=U.map((_,i)=>Math.max(...U.map(r=>r[i]))),v=C.map(r=>Math.max(...r)),d=[];
 for(let i=0;i<n;i++){d[i]=u[i];for(let j=0;j<i;j++)d[i]=Math.max(d[i],d[j]+U[j][i]+C[j][i]-1-t[j])}
 let D=Math.max(0,...d.map((x,i)=>x+v[i]-t[i]));if(aa){D=2;d=aa;t=aa.map((x,i)=>x+bb[i]-2);if(t.some(x=>x<0)||aa.some((x,i)=>x<u[i]||bb[i]<v[i]||Array.from({length:n-i-1},(_,k)=>i+k+1).some(j=>bb[i]+aa[j]<U[i][j]+C[i][j]+1)))return null}else if(D!==2)return null;
 let a=d,b=aa?bb:d.map((x,i)=>t[i]+D-x),X=a.slice(),Y=b.slice(),W=t.map(()=>""),ev=[];
 for(let[i,j]of E.slice().reverse()){
 let dx=X[i]-Math.min(X[i],X[j]-1),dy=Y[j]-Math.min(Y[j],Y[i]-1);
 X[i]-=dx;Y[j]-=dy;W[i]="H".repeat(dx)+W[i];W[j]="V".repeat(dy)+W[j];
 ev.push([i,j,X[i],Y[i],X[j],Y[j],dx,dy])
 }
 let L=[],R=[],rich=[];for(let i=0;i<n;i++){if(X[i]===0&&Y[i]===1)L.push(i);else if(X[i]===1&&Y[i]===0)R.push(i);else rich.push(i)}
 if(!L.length)return null;
 let B=L.concat(R).sort((x,y)=>x-y);
 let mask=Array(n).fill(false);for(let i of B)mask[i]=true;
 let G=geom(B.map(i=>P[i])),badU=G.U.map((_,i)=>Math.max(...G.U.map(r=>r[i]))),badV=G.C.map(r=>Math.max(...r)),bad=B.filter((i,k)=>badU[k]>=a[i]||badV[k]>=b[i]);
 let T={P:P.map(p=>p.map(String)),t,a,b,X,Y,W,L,R,rich,bad,badU,badV,ev,D};
 return T
}

function main(){let P=[7,6,6,0,2,3,9].map((y,i)=>[BigInt(i),BigInt(y),1n]),E=[0,1,2,2,3,3,3],F=[2,2,2,2,2,1,0],t=E.map((x,i)=>x+F[i]-2),z=check(P,t,E,F),canonical=check(P,t);
 assert(z&&canonical&&canonical.a.join()===E.join()&&canonical.b.join()===F.join());
 let G=geom(P),U=Array.from({length:7},()=>Array(7).fill(0)),C=U.map(r=>r.slice()),triple=0;
 for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++){assert(det(P[i],P[j],P[k]));triple++}
 for(let mask=1;mask<128;mask++){let I=Array.from({length:7},(_,i)=>i).filter(i=>mask>>i&1),a=I[0],b=I.at(-1),D=[];for(let j=1;j+1<I.length;j++)D.push(det(P[I[j-1]],P[I[j]],P[I[j+1]]));if(D.every(d=>d>0n))U[a][b]=Math.max(U[a][b],I.length-1);if(D.every(d=>d<0n))C[a][b]=Math.max(C[a][b],I.length-1)}
 for(let i=0;i<7;i++)for(let j=i;j<7;j++){assert(U[i][j]===G.U[i][j]&&C[i][j]===G.C[i][j]);if(i<j)assert(F[i]+E[j]>=U[i][j]+C[i][j]+1)}
 let T=z.W.map(w=>w.slice(1)),overlap=[];for(let i of z.L)for(let j of z.R)if(T[i].startsWith(T[j])||T[j].startsWith(T[i]))overlap.push([i,j]);assert(JSON.stringify(overlap)==="[[1,3],[2,4]]");
 let poor=z.L.concat(z.R).reduce((s,i)=>s+(1<<(3-t[i])),0),dup=overlap.reduce((s,[i,j])=>s+(1<<(3-Math.max(t[i],t[j]))),0),mass=t.reduce((s,x)=>s+(1<<(3-x)),0);assert(poor===9&&dup===3&&mass===23);
 let words=(h,v)=>!h?["V".repeat(v)]:!v?["H".repeat(h)]:words(h-1,v).map(w=>"H"+w).concat(words(h,v-1).map(w=>"V"+w));
 let grades=[];for(let A=0;A<=5;A++){let count=0,dup=0;for(let w of words(A,5-A)){if(w.slice(0,2)!=="HV")continue;let hits=z.L.concat(z.R).filter(i=>w.slice(2).startsWith(T[i])).length;assert(hits<=2);count+=+(hits>0);dup+=+(hits===2)}grades.push([A,count,dup])}
 assert(grades[3][2]===2);
 return {z,canonical:true,tripleChecks:triple,literalChains:127,U,C,overlap,poorEighths:poor,dupEighths:dup,massEighths:mass,grades}}
if(typeof process!=="undefined"&&process.argv&&process.argv[1])console.log(JSON.stringify(main(),null,2));
