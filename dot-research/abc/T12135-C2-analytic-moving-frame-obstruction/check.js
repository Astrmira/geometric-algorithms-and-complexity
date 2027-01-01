"use strict";
let cnt={assertions:0,banks:0,originalFunctions:0,movingFunctions:0,deflatedTaylorOrder:0,triangularAnchorZeros:0,nonzeroLimitAnchors:0,spanEvaluations:0,exactRankChecks:0,zeroResidualFunctions:0};
function ck(x,s){cnt.assertions++;if(!x)throw Error(s)}
function mk(e,x,y,c=1n){return new Map([[e+","+x+","+y,c]])}
function add(a,b){let z=new Map(a);for(let [k,v]of b){let t=(z.get(k)||0n)+v;if(t)z.set(k,t);else z.delete(k)}return z}
function neg(a){return new Map([...a].map(([k,v])=>[k,-v]))}
function sub(a,b){return add(a,neg(b))}
function mul(a,b){let z=new Map;for(let [u,v]of a)for(let [p,q]of b){let A=u.split(",").map(Number),B=p.split(",").map(Number),k=A.map((x,i)=>x+B[i]).join(",");let t=(z.get(k)||0n)+v*q;if(t)z.set(k,t);else z.delete(k)}return z}
function powi(a,b){return BigInt(a)**BigInt(b)}
function anchor(f,p){let z=new Map;for(let [k,v]of f){let [e,x,y]=k.split(",").map(Number),key=e+",0,0",t=(z.get(key)||0n)+v*powi(p[0],x)*powi(p[1],y);if(t)z.set(key,t);else z.delete(key)}return z}
function atzero(f){let z=new Map;for(let [k,v]of f)if(k.split(",")[0]==="0")z.set(k,v);return z}
function deval(f){
 let m=Math.min(...[...f.keys()].map(k=>Number(k.split(",")[0]))),z=new Map;
 for(let [k,v]of f){let a=k.split(",").map(Number);a[0]-=m;z.set(a.join(","),v)}
 return {m,z}
}
function frame(F){
 let H=[],A=[],remaining=F.filter(f=>f.size);
 cnt.zeroResidualFunctions+=F.length-remaining.length;
 while(remaining.length){
  let {m,z}=deval(remaining[0]);cnt.deflatedTaylorOrder+=m;
  let h0=atzero(z),p;
  for(let x=0;x<=12&&!p;x++)for(let y=0;y<=12;y++)if(anchor(h0,[x,y]).size){p=[x,y];break}
  ck(p!==undefined,"nonzero leading analytic anchor");
  for(let a of A){ck(anchor(z,a).size===0,"all earlier anchors identically zero");cnt.triangularAnchorZeros++;}
  let d=anchor(z,p);
  ck(atzero(d).size===1,"nonzero limiting pivot normalization");cnt.nonzeroLimitAnchors++;
  H.push(z);A.push(p);
  // Fraction-free analytic elimination, equivalently h_anchor*f - f_anchor*h.
  let r=remaining.slice(1).map(f=>sub(mul(d,f),mul(anchor(f,p),z)));
  for(let f of r)ck(anchor(f,p).size===0,"new residual zero identically");
  cnt.zeroResidualFunctions+=r.filter(f=>!f.size).length;
  remaining=r.filter(f=>f.size);
 }
 return {H,A}
}
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a||1n};
function normalize(row){let g=row.reduce((s,x)=>x?gcd(s,x):s,0n);return g?row.map(x=>x/g):row}
function rank(R){R=R.map(normalize);let r=0;if(!R.length)return 0;for(let j=0;j<R[0].length&&r<R.length;j++){let i=r;while(i<R.length&&!R[i][j])i++;if(i===R.length)continue;[R[r],R[i]]=[R[i],R[r]];let a=R[r][j];for(let t=r+1;t<R.length;t++)if(R[t][j]){let b=R[t][j];R[t]=normalize(R[t].map((v,c)=>a*v-b*R[r][c]))}r++}return r}
function coeffEval(f,p,q,cols){
 let emax=f.size?Math.max(...[...f.keys()].map(k=>Number(k.split(",")[0]))):0,z=new Map;
 for(let [key,a]of f){let [e,x,y]=key.split(",").map(Number),col=x+","+y;z.set(col,(z.get(col)||0n)+a*powi(p,e)*powi(q,emax-e));}
 return cols.map(k=>z.get(k)||0n)
}
let seed=34501;function ri(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
for(let dim=1;dim<=5;dim++)for(let rep=0;rep<12;rep++){
 let G=[],mono=[[0,0],[1,0],[0,1],[2,0],[0,2]];
 for(let j=0;j<dim;j++){
  let [x,y]=mono[j],g=mk(0,x,y);
  for(let t=0;t<3;t++)g=add(g,mk(1+ri(20),ri(5),ri(5),BigInt(ri(9)-4)));
  G.push(g)
 }
 let F=[];
 for(let j=0;j<dim;j++){
  let f=mul(mk(1+ri(90),0,0,1n),G[j]);
  for(let i=0;i<j;i++)f=add(f,mul(add(mk(ri(10),0,0,BigInt(1+ri(5))),mk(12+ri(60),0,0,BigInt(-1-ri(4)))),G[i]));
  F.push(f)
 }
 if(F.length<5&&rep%2===0)F.push(add(F[0],mul(mk(37,0,0),F[F.length-1])));
 if(F.length<5&&rep%3===0)F.push(new Map);
 // Shuffle for arbitrary pivot order.
 for(let j=F.length-1;j>0;j--){let k=ri(j+1);[F[j],F[k]]=[F[k],F[j]]}
 cnt.originalFunctions+=F.length;
 const {H,A}=frame(F);cnt.movingFunctions+=H.length;
 ck(H.length===dim,"independent moving-frame size");
 let cols=[...new Set(F.concat(H).flatMap(f=>[...f.keys()].map(k=>k.split(",").slice(1).join(","))))];
 ck(rank(H.map(h=>coeffEval(atzero(h),1,1,cols)))===dim,"limit polynomial span independent");cnt.exactRankChecks++;
 for(let q of [10,30,100]){
  let R=F.map(f=>coeffEval(f,1,q,cols)),S=H.map(f=>coeffEval(f,1,q,cols));
  ck(rank(R)===dim&&rank(S)===dim&&rank(R.concat(S))===dim,"exact same nonzero-epsilon spans");
  cnt.spanEvaluations++;cnt.exactRankChecks+=3
 }
 cnt.banks++;
}
process.stdout.write(JSON.stringify(cnt)+"\n");