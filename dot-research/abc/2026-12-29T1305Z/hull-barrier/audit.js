"use strict";
function hullAudit(S){
 const P=S.P.map(p=>p.map(BigInt)),X=P.map(p=>[1n,...p]),n=16,all=(1<<n)-1,ok=(b,m)=>{if(!b)throw Error(m)},mask=I=>I.reduce((s,i)=>s|1<<i,0),pc=m=>{let s=0;for(;m;m&=m-1)s++;return s};
 function comb(k){let A=[];function f(s,a){if(a.length===k){A.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return A;}
 function det(R){if(R.length===1)return R[0][0];return R[0].reduce((z,x,j)=>z+(j&1?-1n:1n)*x*det(R.slice(1).map(r=>r.filter((_,i)=>i!==j))),0n)}
 let supports=Array.from({length:n},()=>[]),tests=0,eq=0;
 for(let I of comb(4)){
  let M=Array.from({length:4},(_,j)=>I.map(i=>X[i][j])),D=det(M),m=mask(I);ok(D!==0n,"generic");
  for(let v=0;v<n;v++)if(!(m&(1<<v))){
   let W=I.map((_,k)=>det(M.map((r,j)=>r.map((x,i)=>i===k?X[v][j]:x))));
   tests++;ok(W.every(w=>w!==0n),"five generic");
   if(W.every(w=>w*D>0n)){
    for(let k=0;k<4;k++){ok(W.reduce((z,w,j)=>z+w*X[I[j]][k],0n)===D*X[v][k],"barycentric equation");eq++;}
    supports[v].push(m);
   }
  }
 }
 let hist={},max=0,mw=0,rows=[];for(let I of comb(3)){let m=all^mask(I),h=0;for(let v=0;v<n;v++)if(m&(1<<v)){if(!supports[v].some(t=>(t&m)===t))h|=1<<v;}
  let k=pc(h);if(k>max){max=k;mw=m;}hist[k]=(hist[k]||0)+1;rows.push([m,h]);}
 ok(JSON.stringify(rows)===JSON.stringify(S.rows),"independent hull-mask mismatch");ok(max===9,"upper hull count");
 return {supports:supports.reduce((s,a)=>s+a.length,0),barycentricTests:tests,exactPositiveEquations:eq,restrictions:rows.length,hist,max,witness:mw};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(hullAudit(JSON.parse(fs.readFileSync(process.argv[2]||"input.json","utf8"))),null,2));}
