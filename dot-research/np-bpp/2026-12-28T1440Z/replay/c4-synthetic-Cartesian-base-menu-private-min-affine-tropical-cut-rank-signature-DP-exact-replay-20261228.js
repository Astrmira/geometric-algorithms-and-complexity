'use strict';
// Pure Cartesian base-menu tropical cut rank DP, exact integer signatures.
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rankRows(rows){const P=new Map,J=[];for(let i=0;i<rows.length;i++){let v=rows[i].map(BigInt);for(const[k,u]of P){if(!v[k])continue;const a=v[k],b=u[k];v=v.map((x,j)=>b*x-a*u[j]);let g=0n;for(const x of v)g=gcd(g,x);if(g>1n)v=v.map(x=>x/g)}const k=v.findIndex(x=>x!==0n);if(k>=0){P.set(k,v);J.push(i)}}return J}
function tuples(M){let A=[[]];for(const m of M)A=A.flatMap(a=>m.map(x=>[...a,x]));return A}
function test(p){
 const n=5,menus=Array.from({length:n},()=>[0,1,2]),groups=[];
 for(let j=0;j<7;j++){const scope=p%2?[j%n,(j+1)%n]:Array.from(new Set([j%n,(j*2+1)%n,(j+2)%n])),modes=Array.from({length:4},(_,k)=>({c:(j*3+k*2+p)%5,tab:menus.map((M,i)=>M.map(x=>scope.includes(i)?((j+2)*(k+1)*(x+1)+i+p)%7:0))}));
  groups.push({modes,scope})}
 const base=menus.map((M,i)=>M.map(x=>(i*x+p)%4)),norm=[];
 for(const g of groups){const B=g.modes[0],L=g.modes.map(o=>({c:o.c-B.c+o.tab.reduce((z,v,i)=>z+v[0]-B.tab[i][0],0),d:o.tab.map((v,i)=>v.map((x,k)=>x-B.tab[i][k]-v[0]+B.tab[i][0]))}));
  const D=Array.from({length:n},(_,i)=>i).filter(i=>L.some(z=>z.d[i].some(Boolean)));norm.push({B,L,D})}
 const baseC=norm.reduce((s,j)=>s+j.B.c,0)+norm.filter(g=>!g.D.length).reduce((s,g)=>s+Math.min(...g.L.map(x=>x.c)),0);
 const baseLocal=base.map((M,i)=>M.map((x,k)=>x+norm.reduce((s,g)=>s+g.B.tab[i][k],0)));
 const live=norm.filter(g=>g.D.length),proj=x=>baseC+baseLocal.reduce((s,M,i)=>s+M[x[i]],0)+live.reduce((s,g)=>s+Math.min(...g.L.map(z=>z.c+z.d.reduce((v,M,i)=>v+M[x[i]],0))),0);
 const globalRows=live.flatMap(g=>g.L.map(z=>z.d.flatMap(M=>M.slice(1)))),gRank=rankRows(globalRows).length;
 let nodes=0,maxRank=0,states=0,merges=0;
 function visit(S){const U=Array.from({length:n},(_,i)=>i).filter(i=>!S.includes(i)),cross=live.filter(g=>g.D.some(i=>S.includes(i))&&g.D.some(i=>U.includes(i))),rows=cross.flatMap(g=>g.L.map(z=>({z,v:S.flatMap(i=>z.d[i].slice(1))}))),J=rankRows(rows.map(r=>r.v)),closed=live.filter(g=>g.D.every(i=>S.includes(i))),H=new Map;
  nodes++;maxRank=Math.max(maxRank,J.length);
  const part=(z,x)=>S.reduce((v,i)=>v+z.d[i][x[i]],0);
  function put(x){const sig=J.map(j=>part(rows[j].z,x)).join('/'),val=S.reduce((s,i)=>s+baseLocal[i][x[i]],0)+closed.reduce((s,g)=>s+Math.min(...g.L.map(z=>z.c+part(z,x))),0),old=H.get(sig);
   if(!old||val<old.val)H.set(sig,{x,val})}
  if(S.length===1){for(const v of menus[S[0]]){const x=Array(n).fill(0);x[S[0]]=v;put(x)}}
  else{const k=Math.floor(S.length/2),A=S.slice(0,k),B=S.slice(k),L=visit(A),R=visit(B);for(const a of L.values())for(const b of R.values()){merges++;put(a.x.map((v,i)=>A.includes(i)?v:b.x[i]))}}
  states+=H.size;return H
 }
 const R=visit(Array.from({length:n},(_,i)=>i));if(R.size!==1)throw Error('root');const ans=[...R.values()][0],opt=Math.min(...tuples(menus).map(proj));if(ans.val+baseC!==opt||proj(ans.x)!==opt)throw Error('tropical DP mismatch');
 return{gRank,maxRank,nodes,states,merges,checks:3**n}
}
function run(){const rows=Array.from({length:16},(_,i)=>test(i));return{cases:rows.length,states:rows.reduce((s,r)=>s+r.states,0),merges:rows.reduce((s,r)=>s+r.merges,0),checks:rows.reduce((s,r)=>s+r.checks,0),maxGlobalRank:Math.max(...rows.map(r=>r.gRank)),maxCutRank:Math.max(...rows.map(r=>r.maxRank))}}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
