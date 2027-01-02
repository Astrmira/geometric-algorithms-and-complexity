function run(){
function H(P,r,u=-Infinity,v=Infinity){let Q=P.filter(p=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a[r]-b[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let x=1;for(let j=0;j<i;j++)if(Q[j][(r+1)%3]<Q[i][(r+1)%3])x=Math.max(x,D[j]+1);D.push(x);m=Math.max(m,x)}return m}
function B(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let h=H(P,r,A[i-1],C[j-1]),e=h-T[i-1][j]-T[i][j-1]+T[i-1][j-1];T[i][j]=h;if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed')}return B}
function rect(P,G,Hh){let z=[];for(let i=0;i<G.length;i++)for(let j=0;j<Hh.length;j++){let[C,D]=G[i],[E,A]=Hh[j];if(D>E)continue;let S=P.filter(p=>p[0]>=A&&p[2]>=D),T=P.filter(p=>p[1]<=C&&p[2]<=E);if(S.length&&T.length)z.push([Math.max(A,Math.min(...T.map(p=>p[0]))),Math.min(C,Math.max(...S.map(p=>p[1]))),i,j]);}return z}

const p=[[62,366,-428],[491,314,-805],[21,102,-123],[108,62,-170],[300,108,-408],[411,473,-884],[303,129,-432]],q=[[62,366,-428],[491,314,-805],[21,102,-123],[108,62,-170],[303,129,-432]],x=[108,62,-170],y=[491,314,-805];
let g=B(p,1),h=B(p,2),g0=B(q,1),h0=B(q,2),O=rect(q,g0,h0),I=rect(p,g0,h0),II=rect(p,g,h0),F=rect(p,g,h);
const count=(B)=>B.filter(([a,c])=>x[0]>=a&&x[1]<=c||y[0]>=a&&y[1]<=c).length;
const pp=[[74,367,-441],[77,412,-489],[93,325,-418],[205,372,-577],[236,495,-731],[249,195,-444],[286,0,-286],[339,242,-581],[349,375,-724],[418,247,-665],[426,118,-544],[479,258,-737]],i=10,k=11;let G=B(pp,1),Hs=B(pp,2),R=rect(pp,G,Hs),L=pp.map(p=>R.flatMap(([a,c],i)=>p[0]>=a&&p[1]<=c?[i]:[]));
let a=3,b=10,cross=R.findIndex(v=>v[2]===R[b][2]&&v[3]===R[a][3]);
function gp(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if((P[j][0]-P[i][0])*(P[k][1]-P[i][1])===(P[j][1]-P[i][1])*(P[k][0]-P[i][0]))return false;return true}
if(count(O)!==4||count(I)!==4||count(II)!==3||count(F)!==3||!L[i].includes(a)||L[k].includes(a)||!L[k].includes(b)||L[i].includes(b)||L[i].includes(cross)&&L[k].includes(cross))throw Error('counter invalid');
return {union:{P:p,Q:q,x,y,GP:gp(p),g,h,g0,h0,O,I,II,F,counts:[count(O),count(I),count(II),count(F)]},splice:{P:pp,GP:gp(pp),i,k,G,Hs,R,L,a,b,cross}}
}
console.log(JSON.stringify(run(),null,2));
