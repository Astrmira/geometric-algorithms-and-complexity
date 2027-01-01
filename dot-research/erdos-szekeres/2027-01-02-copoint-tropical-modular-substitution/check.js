'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')},pc=x=>{let z=0;while(x){z++;x&=x-1;}return z;};
function rel(a,b){let d=b.map((x,k)=>x-a[k]),p=[0,1,2].sort((i,j)=>d[i]<d[j]?-1:d[i]>d[j]?1:0);if(d[p[0]]===d[p[1]]||d[p[1]]===d[p[2]])return null;return [p[2],p[0]];}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let r=rel(P[i],P[j]);if(!r)return null;C[i][j]=r[0];C[j][i]=r[1];}return C;}
function caps(P){let n=P.length,C=matrix(P);A(C);let mask=Array.from({length:n},(_,i)=>{let a=[0,0,0];for(let j=0;j<n;j++)if(i!==j)a[C[i][j]]|=1<<j;return a;});let F=Array(8).fill(0);for(let M=1;M<1<<n;M++){let s=pc(M);for(let B=0;B<7;B++)if(s>F[B]){let ok=true;for(let i=0;i<n;i++)if(M>>i&1){let b=B;for(let k=0;k<3;k++)if(M&mask[i][k])b|=1<<k;if(b===7){ok=false;break;}}if(ok)F[B]=s;}}return F;}
function module(C,M){let n=C.length,a=-1;for(let i=0;i<n;i++)if(M>>i&1){a=i;break;}for(let z=0;z<n;z++)if(!(M>>z&1))for(let j=0;j<n;j++)if(M>>j&1)if(C[z][j]!==C[z][a]||C[j][z]!==C[a][z])return false;return true;}
function ranks(P){let V=P.map(z=>[z[0],z[1],z[0]-z[1]]);let O=[];for(let k=0;k<3;k++){let L=V.map((_,i)=>i).sort((i,j)=>V[i][k]<V[j][k]?-1:1),R=Array(P.length);L.forEach((i,t)=>R[i]=t);O.push(R);}return O;}
function interval(O,M){let n=pc(M);for(let R of O){let lo=1e9,hi=-1;for(let i=0;i<R.length;i++)if(M>>i&1){lo=Math.min(lo,R[i]);hi=Math.max(hi,R[i]);}if(hi-lo+1!==n)return false;}return true;}
let seed=0x75f394ad;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
let R={stocks:0,moduleChecks:0,modules:0,prime:[],substitutions:0,substitutionRoots:0,substitutionPairs:0,capacityChecks:0,ternary:0,profile:null};
for(let n=3;n<=11;n++)for(let t=0;t<80;t++){let P=Array.from({length:n},()=>[rand(10001),rand(10001),0]),C=matrix(P);if(!C)continue;let O=ranks(P);R.stocks++;for(let m=1;m<(1<<n);m++){let q=module(C,m);A(q===interval(O,m));R.moduleChecks++;if(q)R.modules++;}}
for(let m=2;m<=30;m++){let n=2*m,P=Array.from({length:n},(_,i)=>[i+1,1000*(i<m?2*(i+1):2*(i-m+1)-1),0]),C=matrix(P);A(C);let O=ranks(P),checks=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(j-i+1<n){let lo=1e9,hi=-1;for(let t=i;t<=j;t++){lo=Math.min(lo,O[1][t]);hi=Math.max(hi,O[1][t]);}A(hi-lo+1!==j-i+1,'prime');checks++;}R.prime.push({n,checks});}
function get(n){for(;;){let P=Array.from({length:n},()=>[rand(1001)-500,rand(1001)-500,0]);if(matrix(P))return P;}}
function substitute(M,groups){let C=matrix(M);A(C);let d=1000000,P=[],G=[];for(let i=0;i<M.length;i++)for(let p of groups[i]){P.push(p.map((x,k)=>d*M[i][k]+x));G.push(i);}let O=matrix(P);A(O);for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++)if(i!==j&&G[i]!==G[j]){A(O[i][j]===C[G[i]][G[j]]);R.substitutionPairs++;}
 let F=groups.map(caps),T=Array(8).fill(0);for(let B=0;B<7;B++)for(let S=1;S<1<<M.length;S++){let sum=0;for(let i=0;i<M.length;i++)if(S>>i&1){let B0=B;for(let j=0;j<M.length;j++)if(i!==j&&(S>>j&1))B0|=1<<C[i][j];sum+=F[i][B0];}T[B]=Math.max(T[B],sum);}
 let actual=caps(P);A(T.every((x,i)=>x===actual[i]),'capacity');R.capacityChecks+=8;R.substitutions++;R.substitutionRoots+=P.length;return {F:T,child:F};}
let tri=[[0,0,0],[2,4,0],[5,3,0]],F=caps(tri);A(F.join()==='3,2,2,2,2,2,2,0');R.profile={tri,F,classes:matrix(tri)};
for(let t=0;t<240;t++){let groups=tri.map(()=>get(1+rand(4))),r=substitute(tri,groups),w=(F,i)=>F[7^(1<<i)];let A0=r.child[0],B=r.child[1],C=r.child[2];A(w(r.F,0)===Math.max(w(A0,0)+w(B,0),w(C,0)));A(w(r.F,1)===Math.max(w(A0,1)+w(C,1),w(B,1)));A(w(r.F,2)===Math.max(w(B,2)+w(C,2),w(A0,2)));A(r.child.every(F=>[0,1,2].reduce((z,i)=>z+w(F,i),0)<[0,1,2].reduce((z,i)=>z+w(r.F,i),0)));R.ternary++;}
for(let m=2;m<=5;m++)for(let t=0;t<80;t++)substitute(get(m),Array.from({length:m},()=>get(1+rand(3))));

function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}function det(a,b,c){return cross(a,b).reduce((z,x,i)=>z+x*c[i],0n);}const sg=x=>x<0n?-1:x>0n?1:0;
let H=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]],P=H.concat(tri.map(v=>v.map(x=>16n**BigInt(x))));let gp=0,triChecks=0;
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){A(det(P[i],P[j],P[k])!==0n);gp++;}
let C=matrix(tri);
for(let x=3;x<P.length;x++){let a=P[x],cl=[];for(let y=0;y<P.length;y++)if(y!==x){let c=y<3?y:C[x-3][y-3],b=P[y];for(let k=0;k<3;k++)if(k!==c)A(4n*b[k]*a[c]<b[c]*a[k]);cl[y]=c;}
 for(let i=0;i<P.length;i++)if(i!==x)for(let j=i+1;j<P.length;j++)if(j!==x)for(let k=j+1;k<P.length;k++)if(k!==x){let d=sg(det(P[i],P[j],P[k])),in0=sg(det(P[x],P[j],P[k]))===d&&sg(det(P[i],P[x],P[k]))===d&&sg(det(P[i],P[j],P[x]))===d;A(in0===(new Set([cl[i],cl[j],cl[k]]).size===3));triChecks++;}}
R.profile.physical={homogeneous:P.map(p=>p.map(String)),gp,triChecks};
console.log(JSON.stringify(R,null,2));