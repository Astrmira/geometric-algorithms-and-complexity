"use strict";
const F=x=>((x%3)+3)%3;
function rref(A,n){A=A.map(r=>r.map(F));let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){
 let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;
 [A[r],A[i]]=[A[i],A[r]];let inv=A[r][j];for(let k=j;k<A[r].length;k++)A[r][k]=F(A[r][k]*inv);
 for(let h=0;h<A.length;h++)if(h!==r&&A[h][j]){let a=A[h][j];for(let k=j;k<A[h].length;k++)A[h][k]=F(A[h][k]-a*A[r][k])}
 piv.push(j);r++;
 }return{A,piv,r}}
function solve(A,n){let R=rref(A,n);for(let i=R.r;i<R.A.length;i++)if(R.A[i][n])return null;
 let free=Array.from({length:n},(_,i)=>i).filter(i=>!R.piv.includes(i)),a=Array(n).fill(0),K=Array.from({length:n},()=>Array(free.length).fill(0));
 free.forEach((i,j)=>K[i][j]=1);
 R.piv.forEach((i,r)=>{a[i]=R.A[r][n];free.forEach((j,k)=>K[i][k]=F(-R.A[r][j]))});
 return{a,K,d:free.length,rank:R.r}
}
function build(){
 let L=[[0,1,2],[0,1,3],[0,2,3]],owners=Array.from({length:4},()=>[]),rows=[],mat=[];
 for(let r of L)for(let copy=0;copy<3;copy++){
  let row=[];for(let i of r){let v=mat.length;mat.push({kind:"clone",i,a:i?0:1});owners[i].push(v);row.push(v)}rows.push(row)
 }
 let groups=[];
 for(let i=0;i<4;i++){let C=owners[i],d=C.length/3;for(let side=0;side<2;side++)for(let j=0;j<d;j++){
  let G=side?[C[3*j],C[3*((j+1)%d)+1],C[3*((j+1)%d)+2]]:C.slice(3*j,3*j+3);
  let group=groups.length,p=mat.length,q=p+1;
  mat.push({kind:"p",i,group,a:0},{kind:"q",i,group,a:i?1:0});
  groups.push({i,side,j,G,p,q});for(let v of G)rows.push([v,p,q]);
 }}
 let n=mat.length,A=rows.map(r=>Array.from({length:n},(_,v)=>r.includes(v)?1:0)),d=1+groups.length,K=mat.map(m=>{
 let z=Array(d).fill(0);if(m.kind==="clone")z[0]=1;
 else if(m.kind==="p")z[1+m.group]=1;
 else{z[0]=2;z[1+m.group]=2}return z;
 }),a=mat.map(m=>m.a);
 const degree=Array(n).fill(0);
 for(let r of rows){if(new Set(r).size!==3)throw Error("proper");r.forEach(v=>degree[v]++);if(F(r.reduce((s,v)=>s+a[v],0))!==1)throw Error("const");for(let j=0;j<d;j++)if(F(r.reduce((s,v)=>s+K[v][j],0)))throw Error("K");}
 if(degree.some(x=>x!==3)||new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join())).size!==n||rows.length!==n||rref(A,n).r!==n-d||rref(K,d).r!==d)throw Error("chart");
 return{A,rows,mat,groups,a,K,d,n};
}
function sym(t,d){let a=[];for(let i=0;i<d;i++)for(let j=i;j<d;j++)a.push(F(t[i]*t[j]));return a}
function makeBank(B,tag){
 let {a,K,d}=B;
 if(tag==="material")return a.map((x,i)=>sym(K[i],d).concat(K[i].map(v=>F((2*x-1)*v)),[F(x*x-x)]));
 return B.rows.map(([i,j,k])=>{
  let t=K[i].map((x,l)=>F(x-K[j][l])),c=F(a[i]-a[j]);
  return sym(t,d).map(x=>F(-x)).concat(K[i].map((x,l)=>F(x+K[j][l]-2*c*t[l])),[F(a[i]+a[j]-c*c)]);
 });
}
function restrict(B,C){
 let a=B.a.map((x,i)=>F(x+B.K[i].reduce((s,v,j)=>s+v*C.a[j],0))),K=B.K.map(r=>Array.from({length:C.d},(_,l)=>F(r.reduce((s,v,j)=>s+v*C.K[j][l],0))));
 return {...B,a,K,d:C.d}
}
function saturate(B,tag){
 let stats=[];
 for(;;){let q=B.d*(B.d+1)/2,M=makeBank(B,tag),R=rref(M,q),C=solve(R.A.slice(R.r).map(r=>r.slice(q,q+B.d).concat([F(-r[q+B.d])])),B.d);
  if(!C)throw Error("NO");
  stats.push({d:B.d,homRank:R.r,derivedAffineRank:C.rank,after:C.d});if(!C.rank)break;
  B=restrict(B,C)
 }return{B,stats};
}
let B=build(),R=saturate(B,"row"),M=saturate(B,"material");
function univariateRow(B){
 let E=[];let q=B.d*(B.d+1)/2;let Q=makeBank(B,"row");
 for(let r=0;r<B.rows.length;r++){
  let [i,j]=B.rows[r],t=B.K[i].map((x,l)=>F(x-B.K[j][l])),idx=t.findIndex(v=>v!==0),ell=Q[r].slice(q,q+B.d),c=Q[r][q+B.d];
  if(idx<0)continue;let alpha=F(ell[idx]*t[idx]);if(ell.some((e,j)=>e!==F(alpha*t[j])))continue;
  let D=[0,1,2].filter(u=>F(c+alpha*u-u*u)===0);
  if(!D.length)throw Error("no root");
  if(D.length===1)E.push(t.concat([D[0]]));
 }
 let C=solve(E,B.d);if(!C)throw Error("NO");
 return{stats:{d:B.d,singletonRowEquations:E.length,rank:C.rank,after:C.d},B:restrict(B,C)};
}
let U=univariateRow(R.B);
if(B.n!==63||B.d!==19||R.B.d!==18||M.B.d!==12||U.B.d!==12)throw Error("ranks");
let checked=0;for(let mask=0;mask<4096;mask++){
 let z=Array(B.n).fill(0),free=0;
 B.mat.forEach((m,i)=>{if(m.kind==="clone")z[i]=(m.i===0?1:0)});
 for(let group of B.groups){if(group.i===0){z[group.p]=0;z[group.q]=0;}else{z[group.p]=(mask>>free)&1;free++;z[group.q]=1-z[group.p];}}
 if(free!==12||z.reduce((s,v)=>s+v,0)!==21)throw Error("weight");
 for(let row of B.rows){if(row.reduce((s,v)=>s+z[v],0)!==1)throw Error("row");checked++}
}
let result={physical:{N:B.n,rankF3:rref(B.A,B.n).r,initialD:B.d,payloadRows:9,cloudGroups:B.groups.length,rowsDistinct:true,cubic:true},rowCancellation:R.stats,materialCancellation:M.stats,univariateRow:U.stats,exactSolutionCount:4096,actualRowChecks:checked,allWeight:21,status:"PASS"};
console.log(JSON.stringify(result,null,2));
