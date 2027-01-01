"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((s,v)=>s+v,0n),dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),stress=(P,l)=>{A(sum(l)===0n,"affine weights");for(let j=0;j<P[0].length;j++)A(sum(P.map((p,i)=>l[i]*p[j]))===0n,"affine dependency");return P[0].map((_,j)=>P[0].map((_,k)=>sum(P.map((p,i)=>l[i]*p[j]*p[k]))));};
function det(M){let a=M.map(x=>x.slice()),s=1n,d=1n,n=a.length;for(let j=0;j<n-1;j++){let k=j;while(k<n&&a[k][j]===0n)k++;if(k===n)return 0n;if(k!==j){[a[k],a[j]]=[a[j],a[k]];s=-s;}let p=a[j][j];for(let i=j+1;i<n;i++)for(let l=j+1;l<n;l++){let q=p*a[i][l]-a[i][j]*a[j][l];A(q%d===0n,"Bareiss");a[i][l]=q/d;}for(let i=j+1;i<n;i++)a[i][j]=0n;d=p;}return s*a[n-1][n-1];}
let X=[[1,0,0,0],[0,1,0,0],[-1,-1,0,0],[0,0,2,0],[0,0,0,2],[0,0,-2,-2]].map(p=>p.map(BigInt)),S=stress(X,[1n,1n,1n,-1n,-1n,-1n]),ell=x=>dot(x,x.map((v,i)=>v*[12n,12n,3n,3n][i]))+dot(x,[4n,4n,2n,2n])-16n;
A(X.every(x=>ell(x)===0n),"six exact positive ellipsoid");A(S[0][0]>0n&&S[2][2]<0n,"indefinite stress");
let Y=Array.from({length:5},(_,i)=>{let t=BigInt(i-2);return [t,t*t];}),Z=stress(Y,[1n,-4n,6n,-4n,1n]);A(Z[0][0]===0n&&Z[0][1]===0n&&Z[1][0]===0n&&Z[1][1]===24n,"PSD stress");
let bank=Array.from({length:15},(_,i)=>{let t=BigInt(i+1);return [t,t**3n,t**9n,t**27n];}),conv=0;
for(let i=0;i<15;i++)for(let j=0;j<15;j++){let t=BigInt(i+1),p=bank[j],v=p[1]-3n*t*t*p[0]+2n*t*t*t;A(i===j?v===0n:v>0n,"strict support");conv++;}
let evals=bank.map(p=>[1n,...p,...p.flatMap((v,i)=>p.slice(i).map(x=>v*x))]),detQ=det(evals),detA=det(bank.slice(0,5).map(p=>[1n,...p]));A(detQ!==0n&&detA!==0n,"unisolvent and full affine rank");
const fano=[[0,1,2],[0,3,4],[0,5,6],[1,3,5],[1,4,6],[2,3,6],[2,4,5]],ag=[[0,1,2],[0,3,6],[0,4,8],[0,5,7],[1,3,8],[1,4,7],[1,5,6],[2,3,7],[2,4,6],[2,5,8],[3,4,5],[6,7,8]];
function complete(T,n){let pairs=new Set;for(let I of T)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let k=[I[i],I[j]].sort((a,b)=>a-b).join();A(!pairs.has(k),"linear triple pairs");pairs.add(k);}A(pairs.size===n*(n-1)/2,"complete");return pairs.size;}
console.log(JSON.stringify({positiveEllipsoidContacts:X.length,indefiniteStress:S.map(a=>a.map(String)),parabolaPSDStress:Z.map(a=>a.map(String)),unisolventPointCount:bank.length,strictSupports:conv,quadraticDetDigits:String(detQ<0n?-detQ:detQ).length,affineDet:String(detA),fanoPairs:complete(fano,7),ag3Pairs:complete(ag,9)},null,2));
