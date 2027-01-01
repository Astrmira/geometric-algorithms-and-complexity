"use strict";
function ck(x,s=""){if(!x)throw Error(s);}
const absBig=x=>x<0n?-x:x;
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let z=[];for(let k=0;m;m>>>=1,k++)if(m&1)z.push(k);return z}
function sub(m,r){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===r)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
let seed=1762382;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
function facets(H,d){
  const N=(1<<H.length)-1,out=[];
  for(const F of sub(N,d)){
    let side=0,good=true;
    for(let z=N^F;z;z&=z-1){let w=z&-z,D=det([...ids(F),ids(w)[0]].map(i=>H[i]));
      if(D===0n){good=false;break}
      const s=D>0n?1:-1;if(side&&s!==side){good=false;break}side=s;
    }
    if(good)out.push(F);
  }
  return out.sort((a,b)=>a-b);
}
function eq(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i])}
function auxiliary(B,active){
 const t=B.length,H=[];
 for(let j=0;j<t;j++)H.push([1n,...Array.from({length:t},(_,i)=>i===j?1n:0n)]);
 for(let k of active){let a=B.map(row=>row[k]);H.push([1n+a.reduce((s,x)=>s+x,0n),...a])}
 return H
}

const stats={stocks:0,gpDet:0,polytopeMasks:0,facetSides:0,vertexDeletion:0,visibleTet:0,interiorFaces:0,faceRepairSets:0,positiveCircuitTests:0,repairMatches:0,retainedFaceChecks:0,persistenceChecks:0,sharp:[],saturatedFaces:0,saturatedBanks:0,negativeChamberChecks:0,saturatedMinimal:0,completeLinkChecks:0,booleanPartitionChecks:0,circuitSectorChecks:0,circuitPairExchangeChecks:0,circuitGapChecks:0,circuitMinEquality:0,circuitUnsaturated:0,twoSectorRows:[],envelopeCandidates:0,envelopeVertices:0,envelopeCells:0,envelopeBanks:0,t2Rows:[],auxiliaryBanks:0,auxiliaryFacetTests:0,auxiliaryBoundTests:0};
function bank(P,tag,strict=true){let n=P.length,d=P[0].length,N=(1<<n)-1,sg=new Int8Array(N+1);for(let t of sub(N,d+1)){stats.gpDet++;let v=det(ids(t).map(i=>[1,...P[i]]));if(!v){if(strict)throw Error("degenerate "+tag+" "+ids(t));return false}sg[t]=v>0n?1:-1}
function side(t,w){let high=t&~((w<<1)-1);return sg[t|w]*(pc(high)&1?-1:1)}
let cache=new Map;
function hull(S){if(cache.has(S))return cache.get(S);stats.polytopeMasks++;let facets=[],faces=new Set;
for(let F of sub(S,d)){let v=0,good=true;for(let O=S^F;O;O&=O-1){let w=O&-O,u=side(F,w);stats.facetSides++;if(!v)v=u;else if(v!==u){good=false;break}}if(good){facets.push(F);for(let A=F;A;A=(A-1)&F)faces.add(A)}}
for(let w=S;w;w&=w-1)ck(faces.has(w&-w),"nonextreme "+tag);let res={facets,faces};cache.set(S,res);return res}
const H=hull(N),I=[];
for(let V=1;V<=N;V*=2){const Q=hull(N^V),visible=[];for(let F of Q.facets){let w=(N^V^F)&-(N^V^F);if(side(F,w)!==side(F,V))visible.push(F)}stats.vertexDeletion++;stats.visibleTet+=visible.length;let count=new Map,all=new Set;for(let F of visible){for(let R of sub(F,d-1))count.set(R,(count.get(R)||0)+1);for(let A=F;A;A=(A-1)&F)all.add(A)}
let bd=new Set;for(let [R,c] of count){ck(c===1||c===2,"ridge");if(c===1)for(let A=R;A;A=(A-1)&R)bd.add(A)}
let inner=Array.from(all).filter(A=>!bd.has(A));let repaired=Array.from(Q.faces).filter(A=>!H.faces.has(A));stats.interiorFaces+=inner.length;ck(inner.length===repaired.length&&inner.every(A=>repaired.includes(A)),"visible identity "+tag);ck(inner.every(A=>pc(A)>=2),"inner vertex");I.push(inner.filter(A=>pc(A)===2).length);
let iid=new Array(d+1).fill(0);inner.forEach(A=>iid[pc(A)]++);let J=iid[d-1],T=visible.length,beta=J-T+1;
let alt=0;for(let r=1;r<=d-2;r++)alt+=(d+r)%2?-iid[r]:iid[r];ck(beta===alt,"Euler");if(d===4){let degree=0;for(let W=N^V;W;W&=W-1)if(H.faces.has(V|(W&-W)))degree++;ck(beta===iid[2]&&T===degree-3+beta,"cycle rank")}
}
let sat=new Map;let nmiss=0,rs=0,sharpA=(1<<2)-1,repairSharp=null,sharpPersist=[];
for(let r=2;r<=d;r++)for(let A of sub(N,r)){let q=d-r+1,missing=!H.faces.has(A),inter=N^A,cts=0,pos=[];for(let C of sub(N^A,q+1)){stats.positiveCircuitTests++;let U=A|C,first=0,ok=true;for(let x=C;x;x&=x-1){let w=x&-x,coeff=sg[U^w]*(pc(U&(w-1))%2?-1:1);if(!first)first=coeff;else if(coeff!==first){ok=false;break}}if(ok){cts++;pos.push(C);inter&=C}}
ck(missing===(cts>0),"positive circuit");if(!missing)continue;stats.faceRepairSets++;let rep=0;for(let w=N^A;w;w&=w-1){let V=w&-w;if(hull(N^V).faces.has(A))rep|=V}ck(inter===rep,"repair intersection");stats.repairMatches++;ck(pc(rep)<=q+(n===d+2?1:0),"repair bound");
if(n>=d+3){let C=pos[0],extra=ids(N^A^C),t=extra.length,groups=new Map,groupCounts=new Map;for(let i of extra){let bit=1<<i,choices=pos.filter(F=>(F&bit)&&pc(F&C)===q&&pc(F&~C)===1);ck(choices.length===1,"unique fan sector");let missing=C^ (choices[0]&C);groups.set(i,missing);groupCounts.set(missing,(groupCounts.get(missing)||0)+1);stats.circuitSectorChecks++}
let pair=0;for(let i=0;i<extra.length;i++)for(let j=i+1;j<extra.length;j++)if(groups.get(extra[i])!==groups.get(extra[j])){let both=(1<<extra[i])|(1<<extra[j]);ck(pos.some(F=>(F&both)===both&&pc(F&C)===q-1&&pc(F&~C)===2),"two-extra exchange");stats.circuitPairExchangeChecks++;pair++}

function cof(C){let U=A|C;let w={};for(let j of ids(C))w[j]=absBig(det(ids(U^(1<<j)).map(i=>[1,...P[i]])));return w}
let cc=ids(C),alpha0=cof(C),numer=[],den=[];for(let j of extra){let m=groups.get(j),F=(C^m)|(1<<j),w=cof(F);numer.push(cc.map(k=>w[k]||0n));den.push(w[j])}
let D=den.reduce((a,b)=>a*b,1n)*cc.reduce((a,k)=>a*alpha0[k],1n);
let vals=numer.map((row,i)=>row.map((z,k)=>z*D/(den[i]*alpha0[cc[k]])));
let envelope=new Set,active=0;for(let X=1;X<(1<<extra.length);X++){let h=pc(X);if(h>cc.length)continue;let xx=ids(X);for(let K of sub((1<<cc.length)-1,h)){let kk=ids(K);stats.envelopeCandidates++;let Aeq=[Array(h).fill(1n),...kk.slice(1).map(k=>xx.map(j=>vals[j][k]-vals[j][kk[0]]))],de=det(Aeq);if(!de)continue;let lam=xx.map((_,j)=>det(Aeq.map((row,i)=>row.map((v,k)=>k===j?(i===0?1n:0n):v)))*(de>0n?1n:-1n));if(lam.some(x=>x<=0n))continue;let G=cc.map((_,k)=>xx.reduce((s,j,i)=>s+lam[i]*vals[j][k],0n)),mn=G.reduce((a,b)=>a<b?a:b),M=G.reduce((s,x,j)=>x===mn?s|(1<<j):s,0);if(M!==K)continue;
let mask=xx.reduce((s,j)=>s|(1<<extra[j]),0)|cc.reduce((s,k,j)=>K&(1<<j)?s:s|(1<<k),0);
ck(!envelope.has(mask),"duplicate envelope vertex");envelope.add(mask);active|=K;stats.envelopeVertices++;
}}
ck(envelope.size===pos.length-1&&pos.every(F=>F===C||envelope.has(F)),"complete envelope vertices");stats.envelopeBanks++;stats.envelopeCells+=pc(active);let repaired=cc.reduce((s,k,j)=>active&(1<<j)?s:s|(1<<k),0);ck(repaired===rep,"inactive cells repair");

if(t>=2){const pp=pc(active);ck(cts>=2+(t-1)*pp,"LBT");stats.auxiliaryBoundTests++;if(t===2)ck(cts===pp+2);if(t===3)ck(cts===2*pp+2)}
if(t>=2&&t<=4){let act=ids(active),NN=(1<<t)-1,K=auxiliary(vals,act),target=[NN];for(let F of envelope){let X=extra.reduce((s,j,i)=>s|(F&(1<<j)?1<<i:0),0),Z=act.reduce((s,k,i)=>s|(F&(1<<cc[k])?0:1<<(t+i)),0);target.push((NN^X)|Z)}target.sort((a,b)=>a-b);let aa=facets(K,t);ck(eq(aa,target),"direct auxiliary facet correspondence");stats.auxiliaryBanks++;stats.auxiliaryFacetTests+=aa.length}
if(t===2)ck(cts+pc(rep)===q+3,"t=2 exact degree");
if(tag.startsWith("t2p-")&&A===3){let p=Number(tag.slice(4));ck(cts===p+2&&pc(rep)===q+1-p,"all p sharp");stats.t2Rows.push({tag,cts,p,rep:ids(rep)})}
ck(cts>=1+t+pair,"circuit sector lower");stats.circuitGapChecks++;
ck((cts===1+t)===(pc(rep)===q),"equality saturation");if(pc(rep)===q){stats.circuitMinEquality++;ck(groupCounts.size===1,"sat single sector")}else{stats.circuitUnsaturated++;ck(t>=2&&cts>=2*t&&groupCounts.size>=2,"unsaturated gap")}if(tag.startsWith("two-sector")&&A===3){ck(cts===2*t&&pc(rep)===q-1,"sharp two-sector");stats.twoSectorRows.push({tag,n,d,cts,t,rep:ids(rep),groups:[...groupCounts.values()].sort((a,b)=>a-b)})}}
if(n>=d+3&&pc(rep)===q){stats.saturatedFaces++;let K=A|rep;sat.set(A,K);ck(H.faces.has(rep),"repair anchors face");
for(let W=N^K;W;W&=W-1){let w=W&-W;for(let U=rep;U;U&=U-1){let u=U&-U, F=K^u;stats.negativeChamberChecks++;ck(side(F,w)*side(F,u)<0,"negative chamber")}}
let minimal=true;for(let t=A;t;t&=t-1)if(!H.faces.has(A^(t&-t)))minimal=false;
if(minimal){stats.saturatedMinimal++;let star=H.facets.filter(F=>(F&rep)===rep);ck(star.length===r,"minimal nonface link size");for(let t=A;t;t&=t-1){stats.completeLinkChecks++;ck(star.includes(K^(t&-t)),"minimal nonface link matching")}}
}
if(r===2){nmiss++;rs+=pc(rep)}
for(let k=d+2;k<=n;k++){let cnt=0,keep=0;for(let S of sub(N,k))if((S&A)===A){cnt++;stats.retainedFaceChecks++;if(!hull(S).faces.has(A))keep++}
let num=1n,den=1n;for(let j=0;j<q;j++){num*=BigInt(k-r-j);den*=BigInt(n-r-j)}ck(BigInt(keep)*den>=BigInt(cnt)*num,"persistence");stats.persistenceChecks++;if(tag.startsWith("sharp")&&A===sharpA){repairSharp=ids(rep);sharpPersist.push([k,cnt,keep]);ck(BigInt(keep)*den===BigInt(cnt)*num,"sharp persistence");}}
}
if(n>=d+3){let predicted=new Map;for(let K of sub(N,d+1)){let D=K;for(let W=N^K;W;W&=W-1){let w=W&-W;for(let U=D;U;U&=U-1){let u=U&-U,F=K^u;stats.negativeChamberChecks++;if(side(F,w)*side(F,u)>0)D^=u}}
ck(pc(D)<=d-1,"two positive coefficients");if(D){stats.saturatedBanks++;for(let R=D;R;R=(R-1)&D){let A=K^R;ck(!predicted.has(A),"duplicate banks");predicted.set(A,K);stats.booleanPartitionChecks++}}
}ck(predicted.size===sat.size&&Array.from(sat).every(([A,K])=>predicted.get(A)===K),"complete Boolean partition")}
if(d===4)ck(I.reduce((a,b)=>a+b,0)===rs&&rs<=(n===6?4:3)*nmiss,"global budget");
if(tag.startsWith("sharp"))stats.sharp.push({tag,n,d,repair:repairSharp,persistence:sharpPersist,missingPairs:nmiss,edgeCavityBudget:rs});
stats.stocks++;return true}
for(let d=2;d<=6;d++)for(let j=0;j<7;j++){let n=d+2+(j%4);for(;;){let P=[];for(let i=0;i<n;i++){let x=Array.from({length:d-1},()=>rnd(2001)-1000);P.push([...x,x.reduce((a,b)=>a+b*b,0)])}if(bank(P,"paraboloid-"+d+"-"+j,false))break}}
let P6=[[2,0,0,0],[-2,0,0,0],[0,1,1,1],[0,1,-1,-1],[0,-1,1,-1],[0,-1,-1,1]];bank(P6,"sharp-six");
let P7=P6.map(p=>p.map(x=>4010*x));P7.push([401,3590,4390,4010]);bank(P7,"sharp-seven");
for(let n=6;n<=11;n++){let P=Array.from({length:n},(_,i)=>[i,i*i,i*i*i,i*i*i*i]);bank(P,"cyclic-"+n)}

function twoSector(n){let H=[[1n,1n,0n,0n,0n],[1n,-1n,0n,0n,0n],[1n,0n,1n,0n,0n],[1n,0n,0n,1n,0n],[1n,0n,0n,0n,1n],[3n,0n,-1n,-2n,-2n]];
for(let i=6;i<n;i++){let k=i===6?1:2;for(;;){let z=Array.from({length:4},(_,j)=>j===k?0n:BigInt(rnd(41)-20));let D=10000n,s=z.reduce((a,b)=>a+b*b,0n),row=[D*D+s,...z.map((x,j)=>j===k?D*D-s:2n*D*x)],A=[...H,row],N=(1<<A.length)-1;if(!sub(N,5).every(t=>det(ids(t).map(j=>A[j]))!==0n))continue;H=A;break}}
let D=H.reduce((a,p)=>a*p[0],1n);for(let p of H)ck(p.slice(1).reduce((a,b)=>a+b*b,0n)===p[0]*p[0],"sphere");return H.map(p=>p.slice(1).map(x=>D/p[0]*x))}
for(let n=8;n<=11;n++)bank(twoSector(n),"two-sector-"+n);

function t2bank(p){let H0=[[1n,1n,0n,0n,0n],[1n,-1n,0n,0n,0n],[1n,0n,1n,0n,0n],[1n,0n,0n,1n,0n],[1n,0n,0n,0n,1n],[3n,0n,-1n,-2n,-2n]],C=[[3n,0n,0n],[0n,3n,0n],[0n,0n,3n],[-1n,-2n,-2n]],al=[1n,2n,2n,3n];for(;;){let H=H0.slice(),aa,bb;
if(p===1){aa=[0,1,2,3];bb=[0,2,1,3]}else {aa=Array.from({length:4},(_,k)=>k<p?p-1-k:100);bb=Array.from({length:4},(_,k)=>k<p?k*(k+1)/2:100)}
for(let j=0;j<2;j++){let c=(j?bb:aa).map((v,k)=>v?al[k]*(10000n*BigInt(v)+BigInt(rnd(101))):0n),x=C[0].map((_,k)=>-C.reduce((s,row,i)=>s+c[i]*row[k],0n)),D=10n**10n,S=x.reduce((s,v)=>s+v*v,0n);H.push([D*D+S,(j?-1n:1n)*(D*D-S),...x.map(v=>2n*D*v)])}
if(sub(255,5).some(t=>det(ids(t).map(i=>H[i]))===0n))continue;
let D=H.reduce((a,p)=>a*p[0],1n);for(let a of H)ck(a.slice(1).reduce((s,v)=>s+v*v,0n)===a[0]*a[0],"sphere");return H.map(a=>a.slice(1).map(v=>D/a[0]*v))}}
for(let p=1;p<=4;p++)bank(t2bank(p),"t2p-"+p);
console.log(JSON.stringify(stats,null,2));

