'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')};
function perm(L){return L.length?L.flatMap((x,k)=>perm(L.slice(0,k).concat(L.slice(k+1))).map(p=>[x,...p])):[[]];}
const P4=perm([0,1,2,3]),P3=perm([0,1,2]);
function comb(n,k,lo=0){if(!k)return [[]];let out=[];for(let i=lo;i<=n-k;i++)for(let L of comb(n,k-1,i+1))out.push([i,...L]);return out;}
function det(M){let n=M.length;if(n===0)return 1;if(n===1)return M[0][0];let d=0;for(let j=0;j<n;j++)d+=(j&1?-1:1)*M[0][j]*det(M.slice(1).map(p=>p.filter((_,k)=>k!==j)));return d;}
function exactFeasible(b,c,Q){let R=[b,c].map(p=>Array.from({length:4},(_,i)=>p.indexOf(i))),D=Array.from({length:3},(_,r)=>R.flatMap(p=>Array.from({length:3},(_,j)=>Number(p[r+1]>j)-Number(p[r]>j))));
 // x_j=1+z_j; D x>=1, z>=0; any vertex has at most three z_j nonzero.
 const rhs=D.map(r=>1-r.reduce((s,x)=>s+x,0));
 for(let k=0;k<=3;k++)for(let J of comb(6,k))for(let I of comb(3,k)){
  Q.vertices++;let M=I.map(i=>J.map(j=>D[i][j])),d=det(M);if(!d)continue;let z=Array(6).fill(0);
  for(let a=0;a<k;a++)z[J[a]]=det(M.map((r,b)=>r.map((x,j)=>j===a?rhs[I[b]]:x)))*Math.sign(d);
  d=Math.abs(d);if(z.some(x=>x<0)||D.some((r,i)=>r.reduce((s,x,j)=>s+x*z[j],0)<rhs[i]*d))continue;
  let g=z.map(x=>x+d),F=R.map((p,t)=>p.map(x=>g.slice(3*t,3*t+x).reduce((s,y)=>s+y,0))),P=Array.from({length:4},(_,i)=>[F[0][i]+F[1][i],F[0][i],0]);
  A(P.every((p,i)=>i===0||P[i-1][0]<p[0]));A(b.every((x,i)=>i===0||P[b[i-1]][1]<P[x][1]));A(c.every((x,i)=>i===0||P[c[i-1]][0]-P[c[i-1]][1]<P[x][0]-P[x][1]));
  return P;
 }
 return null;
}
function matrix(P){let n=P.length,C=Array.from({length:n},()=>Array(n).fill(null));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((x,k)=>x-P[i][k]),R=[0,1,2].sort((a,b)=>d[a]-d[b]);A(d[R[0]]!==d[R[1]]&&d[R[1]]!==d[R[2]]);C[i][j]=R[2];C[j][i]=R[0];}return C;}
function canon(C){let best='';for(let p of P4)for(let r of P3){let s='';for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)s+=r[C[p[i]][p[j]]];if(!best||s<best)best=s;}return best;}
function types(C){let colors=new Set,one=[],two=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)colors.add(3-C[i][j]-C[j][i]);for(let m=1;m<15;m++)if(m&(m-1)){let X=[0,1,2,3].filter(i=>m>>i&1),Y=[0,1,2,3].filter(i=>!(m>>i&1));if(Y.every(y=>new Set(X.map(x=>C[x][y])).size===1)){one.push(m);if(Y.every(y=>new Set(X.map(x=>C[y][x])).size===1))two.push(m);}}
return {colors:colors.size,one,two};}
let Q={rankPairs:0,feasible:0,infeasible:0,vertices:0,types:[],prime:0,threeColor:0,onewayPrime:0},M=new Map;
for(let b of P4)for(let c of P4){Q.rankPairs++;let P=exactFeasible(b,c,Q);if(!P){Q.infeasible++;continue;}Q.feasible++;let C=matrix(P),key=canon(C);if(!M.has(key))M.set(key,{key,P,C,...types(C),frequency:0});M.get(key).frequency++;}
Q.types=[...M.values()].sort((a,b)=>a.key.localeCompare(b.key));Q.threeColor=Q.types.filter(p=>p.colors===3).length;Q.prime=Q.types.filter(p=>p.colors===3&&!p.two.length).length;Q.onewayPrime=Q.types.filter(p=>p.colors===3&&!p.one.length).length;
for(let p of Q.types.filter(p=>p.colors===3&&!p.one.length)){let out=p.C.map((r,i)=>new Set(r.filter(x=>x!==null)).size);A(out.filter(x=>x===1).length===3&&out.filter(x=>x===3).length===1);let outer=[0,1,2,3].filter(i=>out[i]===1),center=[0,1,2,3].find(i=>out[i]===3),map=outer.map(i=>p.C[i][center]);A(new Set(map).size===3&&outer.every((i,j)=>p.C[center][i]!==map[j]));}
console.log(JSON.stringify(Q,null,2));