"use strict";
function ck(x,s=""){if(!x)throw Error(s);}
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let z=[];for(let k=0;m;m>>>=1,k++)if(m&1)z.push(k);return z}
function sub(m,r){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===r)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
let seed=1762382;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
const stats={stocks:0,gpDet:0,polytopeMasks:0,facetSides:0,vertexDeletion:0,visibleTet:0,interiorFaces:0,faceRepairSets:0,positiveCircuitTests:0,repairMatches:0,retainedFaceChecks:0,persistenceChecks:0,sharp:[],saturatedFaces:0,saturatedBanks:0,negativeChamberChecks:0,saturatedMinimal:0,completeLinkChecks:0,booleanPartitionChecks:0,neighborlyBanks:0,minimalLinkFaces:0,saturatedMidNonfaces:0,lowDegreeChecks:0,nonneighborlyLinkCounter:null,neighborRows:[]};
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
for(let r=2;r<=d;r++)for(let A of sub(N,r)){let q=d-r+1,missing=!H.faces.has(A),inter=N^A,cts=0;for(let C of sub(N^A,q+1)){stats.positiveCircuitTests++;let U=A|C,first=0,ok=true;for(let x=C;x;x&=x-1){let w=x&-x,coeff=sg[U^w]*(pc(U&(w-1))%2?-1:1);if(!first)first=coeff;else if(coeff!==first){ok=false;break}}if(ok){cts++;inter&=C}}
ck(missing===(cts>0),"positive circuit");if(!missing)continue;stats.faceRepairSets++;let rep=0;for(let w=N^A;w;w&=w-1){let V=w&-w;if(hull(N^V).faces.has(A))rep|=V}ck(inter===rep,"repair intersection");stats.repairMatches++;ck(pc(rep)<=q+(n===d+2?1:0),"repair bound");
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
if(d%2===0&&n>=d+3){let m=d/2,neighbor=sub(N,m).every(A=>H.faces.has(A)),mid=[];let satMid=Array.from(sat).filter(([A,K])=>pc(A)===m+1),old=new Map;
for(let R of sub(N,m))if(H.faces.has(R)){let Fs=H.facets.filter(F=>(F&R)===R),A=Fs.reduce((s,F)=>s|(F^R),0),K=A|R;
if(pc(A)===m+1&&Fs.length===m+1&&ids(A).every(v=>Fs.includes(K^(1<<v)))){mid.push([R,A]);if(neighbor){ck(sat.get(A)===K,"neighborly saturated");ck(!old.has(A),"multiple repair faces");old.set(A,K);stats.minimalLinkFaces++}else if(sat.get(A)!==K&&stats.nonneighborlyLinkCounter===null){stats.nonneighborlyLinkCounter={tag,d,n,R:ids(R),A:ids(A),P:P.map(p=>p.map(String))}}}}
if(neighbor){stats.neighborlyBanks++;stats.saturatedMidNonfaces+=satMid.length;ck(old.size===satMid.length&&satMid.every(([A,K])=>old.get(A)===K),"bijection");if(d===4){let cnt=new Array(n).fill(0);for(let [R,A] of mid)ids(R).forEach(v=>cnt[v]++);ck(cnt.every(x=>x>=2)&&mid.length>=n,"low valence min2");stats.lowDegreeChecks+=n;ck(Array.from(sat).filter(([A])=>pc(A)===4).length>=2*mid.length,"sat supersets");}
stats.neighborRows.push({tag,n,d,minimalLinks:mid.length,saturated:satMid.length})}}
if(d===4)ck(I.reduce((a,b)=>a+b,0)===rs&&rs<=(n===6?4:3)*nmiss,"global budget");
if(tag.startsWith("sharp"))stats.sharp.push({tag,n,d,repair:repairSharp,persistence:sharpPersist,missingPairs:nmiss,edgeCavityBudget:rs});
stats.stocks++;return true}
for(let d=2;d<=6;d++)for(let j=0;j<7;j++){let n=d+2+(j%4);for(;;){let P=[];for(let i=0;i<n;i++){let x=Array.from({length:d-1},()=>rnd(2001)-1000);P.push([...x,x.reduce((a,b)=>a+b*b,0)])}if(bank(P,"paraboloid-"+d+"-"+j,false))break}}
let P6=[[2,0,0,0],[-2,0,0,0],[0,1,1,1],[0,1,-1,-1],[0,-1,1,-1],[0,-1,-1,1]];bank(P6,"sharp-six");
let P7=P6.map(p=>p.map(x=>4010*x));P7.push([401,3590,4390,4010]);bank(P7,"sharp-seven");
for(let n=6;n<=11;n++){let P=Array.from({length:n},(_,i)=>[i,i*i,i*i*i,i*i*i*i]);bank(P,"cyclic-"+n)}
for(let n=9;n<=11;n++){let P=Array.from({length:n},(_,i)=>Array.from({length:6},(_,j)=>BigInt(i+1)**BigInt(j+1)));bank(P,"cyclic6-"+n)}
console.log(JSON.stringify(stats,null,2));
