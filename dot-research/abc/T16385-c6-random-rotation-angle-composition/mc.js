"use strict";
let seed=287319;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed+0.5)/4294967296}
function normal(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd())}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}
function diff(a,b){return a.map((x,i)=>x-b[i])}
function det3(M){return M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0])}
function cross3(a,b,c){return Array.from({length:4},(_,j)=>(j%2?-1:1)*det3([a,b,c].map(r=>r.filter((_,i)=>i!==j))))}
function norm(a){return Math.sqrt(dot(a,a))}
function orthogonal(){let C=[];for(let i=0;i<4;i++){let a=Array.from({length:4},normal);for(let c of C){let d=dot(a,c);a=a.map((z,j)=>z-d*c[j])}let s=norm(a);C.push(a.map(z=>z/s));}return C;}
let U=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>i>>1===j?(i%2?-1:1):0));
let E=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if((i>>1)!==(j>>1))E.push([i,j]);
let counts=[],trials=160,minimumMargin=100,degenerate=0;
for(let t=0;t<trials;t++){
 let X=U.map(()=>{let C=orthogonal();return U.map(u=>C[0].map((_,j)=>u.reduce((s,z,k)=>s+z*C[k][j],0)))});
 let D=X.map(Q=>E.map(([a,b])=>diff(Q[b],Q[a]))),f=0;
 for(let [i,j] of E){let d=diff(U[j],U[i]);for(let a=0;a<E.length;a++)for(let b=0;b<E.length;b++){
  let n=cross3(d,D[i][a],D[j][b]),z=norm(n);if(z<1e-12){degenerate++;continue;}n=n.map(x=>x/z);
  let [p,q]=E[a],[r,s]=E[b],L=U.filter((_,h)=>h!==i&&h!==j).map(x=>dot(n,diff(x,U[i]))).concat(X[i].filter((_,h)=>h!==p&&h!==q).map(x=>dot(n,diff(x,X[i][p]))),X[j].filter((_,h)=>h!==r&&h!==s).map(x=>dot(n,diff(x,X[j][r]))));
  let margin=Math.min(...L.map(Math.abs));minimumMargin=Math.min(minimumMargin,margin);
  if(L.every(z=>z>1e-10)||L.every(z=>z<(-1e-10)))f++;
 }}counts.push(f);
}
let omega=4*Math.atan(1/(2*Math.sqrt(2))),W=24*omega,expected=2*Math.pow(W/(4*Math.PI),3),mean=counts.reduce((s,t)=>s+t,0)/trials,se=Math.sqrt(counts.reduce((s,t)=>s+(t-mean)**2,0)/(trials*(trials-1)));
let result={trials,omega,W,expected,mean,se,minimumMargin,degenerate,counts};if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
