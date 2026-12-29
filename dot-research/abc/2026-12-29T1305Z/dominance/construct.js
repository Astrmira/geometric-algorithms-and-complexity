"use strict";
function analyze(P0){
 const P=P0.map(p=>p.map(BigInt)),n=P.length,all=(1<<n)-1,X=P.map(p=>[1n,...p]),N=P.map(p=>p.reduce((z,x)=>z+x*x,0n)),ok=(b,m)=>{if(!b)throw Error(m)},mask=I=>I.reduce((z,i)=>z|1<<i,0),ids=m=>Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i)),pc=m=>{let r=0;for(;m;m&=m-1)r++;return r};
 function comb(k){let A=[];function f(s,a){if(a.length===k){A.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return A;}
 const det=R=>R.length===1?R[0][0]:R[0].reduce((z,x,j)=>z+(j&1?-1n:1n)*x*det(R.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n);
 let D4=new Map;for(let I of comb(4)){let d=det(I.map(i=>X[i]));ok(d!==0n,"generic D4");D4.set(mask(I),d);}
 let Hmask=0;for(let I of comb(3)){let m=mask(I),s=[];for(let j=0;j<n;j++)if(!(m&(1<<j)))s.push(det([...I,j].map(i=>X[i]))>0n);if(s.every(v=>v===s[0]))Hmask|=m;}
 let H=ids(Hmask),inner=all^Hmask;ok(H.length===4,"hull not tetra");
 let M=Array.from({length:4},(_,j)=>H.map(i=>X[i][j])),D=det(M),sgnD=D>0n?1n:-1n,L=abs(D);
 function abs(x){return x<0n?-x:x}
 let lam=[],Jnum=[];for(let v=0;v<n;v++){let W=H.map((_,k)=>sgnD*det(M.map((r,j)=>r.map((x,i)=>i===k?X[v][j]:x))));ok(W.reduce((s,x)=>s+x,0n)===L&&W.every(w=>w>=0n),"barycentric");
  for(let k=0;k<4;k++)ok(W.reduce((z,w,i)=>z+w*X[H[i]][k],0n)===L*X[v][k],"barycentric affine");
  let J=W.reduce((z,w,i)=>z+w*N[H[i]],0n)-L*N[v];ok(Hmask&(1<<v)?J===0n:J>0n&&W.every(w=>w>0n),"strict J");
  lam.push(W);Jnum.push(J);
 }
 let targets=[...comb(2),...comb(3)].map(mask),bad=new Map(targets.map(m=>[m,[]])),circuits=0;
 for(let I of comb(5)){let f=mask(I),W=I.map((i,j)=>(j&1?-1n:1n)*D4.get(f^(1<<i))),E=W.reduce((z,w,j)=>z+w*N[I[j]],0n);ok(E!==0n,"generic E5");if(E<0n){W=W.map(w=>-w);E=-E;}
  let p=0;for(let j=0;j<5;j++)if(W[j]>0n)p|=1<<I[j];circuits++;
  for(let t of targets)if((t&f)===p){let A=0n,B=0n,wt=Array(n).fill(0n);for(let j=0;j<5;j++){let i=I[j];wt[i]=W[j];if(inner&(1<<i)){if(W[j]>0n)A+=W[j]*Jnum[i];else B-=W[j]*Jnum[i];}}
   ok(B>A&&B-A===L*E,"strict synthetic 0 mass");
   for(let j=0;j<4;j++){let sign=t&(1<<H[j])?-1n:1n,num=ids(inner&f).reduce((z,i)=>z+wt[i]*lam[i][j],0n)*sign;
    ok(num===-sign*L*wt[H[j]]&&num>=0n,"dominance slack");
   }
   let ip=pc(p&inner),inneg=pc((f^p)&inner);bad.get(t).push({f,p,ip,inneg,A:String(A),B:String(B),E:String(E)});
  }
 }
 let exactPairs=comb(2).map(mask).filter(t=>!bad.get(t).length),exactTriples=comb(3).map(mask).filter(t=>!bad.get(t).length),nontrace=targets.filter(t=>bad.get(t).length),hist={},best={ext:Infinity},allSafe=[];
 for(let t of nontrace){let m=Math.min(...bad.get(t).map(c=>c.inneg));let k=pc(t)+":"+pc(t&Hmask)+":"+m;hist[k]=(hist[k]||0)+1;}
 let hit=new Uint8Array(all+1);for(let t of exactTriples){let f=all^t;for(let x=f;x;x&=x-1)for(let y=x&(x-1);y;y&=y-1)hit[t|(x&-x)|(y&-y)]=1;}
 let supportHist={},outInnerHist={};
 for(let S of comb(5).map(mask))if(!hit[S]){
  let T=[];for(let t=S;t;t=(t-1)&S)if(pc(t)===3)T.push(t);
  let outer=all^S,cand=[];
  for(let B=outer;;B=(B-1)&outer){if(T.every(t=>bad.get(t).some(c=>(c.f&~(S|B))===0)))cand.push(B);if(!B)break;}
  let k=Math.min(...cand.map(pc)),kInner=Math.min(...cand.map(b=>pc(b&inner))),mx=Math.max(...T.map(t=>Math.min(...bad.get(t).map(c=>c.inneg))));supportHist[k]=(supportHist[k]||0)+1;outInnerHist[kInner]=(outInnerHist[kInner]||0)+1;
  let B=cand.filter(b=>pc(b)===k).sort((a,b)=>a-b)[0],cert=T.map(t=>({t,c:bad.get(t).filter(c=>(c.f&~(S|B))===0).sort((a,b)=>a.inneg-b.inneg||a.ip-b.ip)[0]}));
  let out={S,blocker:B,blockerCount:k,minimumOutsideInner:kInner,maxIndividualOutsideSupport:mx,cert};allSafe.push(out);
  if(k<best.ext)best={ext:k,...out};
 }
 return {H,Hmask,inner,lambdaDen:String(L),lam:lam.map(r=>r.map(String)),Jnum:Jnum.map(String),circuits,nontrace:nontrace.length,exactPairs,exactTriples,allCertificates:nontrace.reduce((z,t)=>z+bad.get(t).length,0),hist,supportHist,outInnerHist,best,allSafe};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");let P=JSON.parse(fs.readFileSync(process.argv[2]||"input.json","utf8"));console.log(JSON.stringify(analyze(P.P||P),null,2));}
