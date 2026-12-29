"use strict";
function traceAudit(S){
 const n=S.num.length,d=BigInt(S.den),ex=S.exp,scale=Math.max(...ex),P=S.num.map(z=>ex.map((ei,j)=>BigInt(S.coeff[j])*BigInt(z)**BigInt(ei)*d**BigInt(scale-ei))),X=P.map(p=>[1n,...p]),N=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),all=(1<<n)-1,ok=(b,m)=>{if(!b)throw Error(S.key+" "+m)},pc=m=>{let r=0;for(;m;m&=m-1)r++;return r};
 const det=R=>R.length===1?R[0][0]:R[0].reduce((z,x,j)=>z+(j&1?-1n:1n)*x*det(R.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n),dot=(a,b)=>a.reduce((z,x,j)=>z+x*b[j],0n);
 function inter(M,V){let D=det(M);ok(D!==0n,"affine rank");let A=M[0].map((_,j)=>det(M.map((r,i)=>r.map((x,k)=>j===k?V[i]:x))));if(D<0n){D=-D;A=A.map(x=>-x)}return [D,A];}
 let traces=new Set([0]),raw=0,strict=0,contacts=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){
  let I=[i,j,k,l],mask=I.reduce((m,i)=>m|1<<i,0),M=I.map(i=>X[i]),[D,A]=inter(M,I.map(i=>N[i])),pos=0,tie=0;
  for(let q=0;q<n;q++){let s=dot(A,X[q])-D*N[q];raw++;if(s>0n)pos|=1<<q;else if(!s)tie|=1<<q;}
  ok(mask===tie,"generic four contact");contacts++;
  for(let b=mask;;b=(b-1)&mask){
   let t=pos|b;if(!traces.has(t)){
    let [d,W]=inter(M,I.map(i=>b&(1<<i)?1n:-1n));ok(d===D,"perturbation determinant");let K=1n;for(let q of X){let s=dot(W,q);if(s<0n)s=-s;if(s>=K)K=s+1n}
    let Z=A.map((z,j)=>K*z+W[j]),L=K*D;ok(Z.slice(1).reduce((s,x)=>s+x*x,0n)+4n*L*Z[0]>0n,"positive radius squared");
    for(let q=0;q<n;q++){let s=dot(Z,X[q])-L*N[q];strict++;ok(t&(1<<q)?s>0n:s<0n,"true trace perturbation");}
    traces.add(t);
   }
   if(!b)break;
  }
 }
 const runs=m=>pc(m&~(m<<1));
 for(let t=0;t<=all;t++)ok(traces.has(t)===(runs(S.type==="positive"?t:all^t)<=2),"full interval inventory mismatch "+t);
 let best=new Uint8Array(all+1);for(let t of traces)best[t]=pc(t);for(let i=0;i<n;i++)for(let m=0;m<=all;m++)if(m&(1<<i))best[m]=Math.max(best[m],best[m^(1<<i)]);
 let byR=Array(n+1).fill(n);
 for(let t=0;t<=all;t++)for(let r=best[t]+1;r<=n;r++)byR[r]=Math.min(byR[r],n-pc(t));
 const formula=r=>r===1?n:S.type==="positive"?Math.ceil((n-Math.ceil((r-1)/2))/(Math.floor((r-1)/2)+1)):r===n?1:Math.ceil((n-1)/r)+1;
 function net(r){
  if(r===1)return all;
  let mask=0;if(S.type==="positive"){
    let s=Math.ceil(r/2),end=r%2?n:n-1;for(let i=s;i<=end;i+=s)mask|=1<<(i-1);
  }else{
    if(r===n)return 1;
    for(let i=1;i<n;i+=r)mask|=1<<(i-1);
    mask|=1<<(n-1);
  }
  return mask;
 }
 let dy=[];for(let r=1;r<=n;r++){let m=net(r);ok(byR[r]===formula(r)&&pc(m)===formula(r)&&best[all^m]<r,"threshold "+r);if((r&(r-1))===0){if(dy.length)ok((m&dy.at(-1).mask)===m,"dyadic nesting");dy.push({r,mask:m,size:pc(m)});}}
 return {key:S.key,n,type:S.type,traceCount:traces.size,contacts,raw,strict,DPstates:all+1,DPupdates:n*(all+1)/2,thresholds:byR.slice(1),dyadic:dy,coordinates:P.map(p=>p.map(String))};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");console.log(JSON.stringify(JSON.parse(fs.readFileSync(process.argv[2]||"input.json","utf8")).map(traceAudit),null,2));}
