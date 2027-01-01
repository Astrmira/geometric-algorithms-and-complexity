function d2(P,a,b){let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1];return x*x+y*y;}
function ori(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function key(e){return e.slice().sort((a,b)=>a-b).join(',');}
function sqrtI(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}
function components(V,E){let S=new Set(V),CC=[];while(S.size){let s=S.values().next().value,T=[s];S.delete(s);for(let i=0;i<T.length;i++)for(let e of E)if(e.includes(T[i])){let w=e.find(x=>x!==T[i]);if(S.has(w)){S.delete(w);T.push(w);}}CC.push(T);}return CC;}
function rngBad(P,e,V){let L=d2(P,...e);return V.some(v=>!e.includes(v)&&d2(P,v,e[0])<L&&d2(P,v,e[1])<L);}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(41)-20,rand(41)-20],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!ori(P,a,b,k))ok=false;if(!ok)P.pop();}return P;}
let out={stocks:0,graphs:0,bridgeBlocks:0,saturatedBlocks:0,saturatedHigher:0,maxRank:0,merges:0,paths:0,pathSteps:0,shortPathVertices:0,pairedDefects:0,cycleDiamPairs:0,basisRows:0,basisCoveredEdges:0,hullDiamBudget:0,scaleBudget:0,actualTieStocks:0,actualNearestTieStocks:0,explicitHigher:0,examples:[]};
function check(P,G,explicit=false){
let n=P.length,V=Array.from({length:n},(_,i)=>i);for(let a of V)for(let b of V)if(a!==b&&!G.some(e=>e.includes(a)&&d2(P,e.find(v=>v!==a),b)<d2(P,a,b)))throw Error('not nav');
let ds=new Set(),ntie=false;for(let a of V){let D=V.filter(b=>b!==a).map(b=>d2(P,a,b)).sort((a,b)=>a<b?-1:a>b?1:0);if(D[0]===D[1])ntie=true;for(let b=0;b<a;b++){ds.add(d2(P,a,b).toString());for(let c=0;c<b;c++)if(!ori(P,a,b,c))throw Error('no3');}}if(ds.size<n*(n-1)/2)out.actualTieStocks++;if(ntie)out.actualNearestTieStocks++;
let bridges=G.filter((e,i)=>components(V,G.filter((_,j)=>i!==j)).length>1),internal=G.filter(e=>!bridges.includes(e)),blocks=components(V,internal);out.graphs++;
for(let C of blocks){if(C.length<=1)continue;out.bridgeBlocks++;let E=internal.filter(e=>e.every(v=>C.includes(v))),beta=E.length-C.length+1,Q=E.filter(e=>rngBad(P,e,C));if(Q.length>2*beta)throw Error('count');for(let f of E)if(rngBad(P,f,C)!==rngBad(P,f,V))throw Error('block defect transfer');if(Q.length!==2*beta)continue;out.saturatedBlocks++;if(beta>=2)out.saturatedHigher++;out.maxRank=Math.max(out.maxRank,beta);if(explicit&&beta>=2)out.explicitHigher++;
let F=E.filter(e=>!Q.includes(e)),parts=components(C,F);if(parts.length!==beta+1||F.length!==C.length-parts.length)throw Error('saturation forest');
let consumed=new Set(),basis=[],cycles=[],lastK=0n,DI=[],Ks=[],id=new Map(E.map((e,i)=>[key(e),i])),edgeMask=L=>L.reduce((m,e)=>m|1n<<BigInt(id.get(key(e))),0n),sqrtQ=1000000000n;
function descend(S,start,t,K){let path=[start];if(d2(P,start,t)>=K)throw Error('initial');while(path[path.length-1]!==t){let a=path[path.length-1],f=E.find(e=>e.includes(a)&&d2(P,e.find(v=>v!==a),t)<d2(P,a,t));if(!f)throw Error('no progress');let w=f.find(v=>v!==a);if(!S.includes(w)||path.includes(w)||d2(P,w,t)>=K)throw Error('cluster escaped');if(d2(P,a,w)>=4n*K)throw Error('long path');if(Q.includes(f)&&!consumed.has(key(f)))throw Error('new Q internal path');path.push(w);out.pathSteps++;}out.paths++;out.shortPathVertices+=path.length;return path;}
while(parts.length>1){let a=-1,b=-1,x=-1,y=-1,K=null;for(let i=0;i<parts.length;i++)for(let j=0;j<i;j++)for(let p of parts[i])for(let q of parts[j]){let d=d2(P,p,q);if(K===null||d<K){K=d;a=i;b=j;x=p;y=q;}}if(K<lastK)throw Error('scale decreases');lastK=K;
let A=parts[a],B=parts[b],e1=E.find(e=>e.includes(x)&&d2(P,e.find(v=>v!==x),y)<K),e2=E.find(e=>e.includes(y)&&d2(P,e.find(v=>v!==y),x)<K);if(!e1||!e2||e1===e2||!Q.includes(e1)||!Q.includes(e2)||consumed.has(key(e1))||consumed.has(key(e2)))throw Error('paired witness');
let u=e1.find(v=>v!==x),v=e2.find(v=>v!==y);if(!B.includes(u)||!A.includes(v)||d2(P,u,y)>=K||d2(P,v,x)>=K||d2(P,...e1)<=K||d2(P,...e1)>=4n*K||d2(P,...e2)<=K||d2(P,...e2)>=4n*K)throw Error('scale pair');
let pA=descend(A,v,x,K),pB=descend(B,u,y,K),path=pA.concat(pB),es=path.map((v,i)=>[v,path[(i+1)%path.length]]);if(new Set(path).size!==path.length||es.some(e=>!id.has(key(e))))throw Error('not simple cycle');let D=0n;for(let i of path)for(let j of path){let d=d2(P,i,j);if(d>=9n*K)throw Error('cycle diameter');if(d>D)D=d;out.cycleDiamPairs++;}
let mask=edgeMask(es),m=mask;// elimination below is exact BigInt
for(let r of basis){let a=r.toString(2).length-1;if(m>>BigInt(a)&1n)m^=r;}if(!m)throw Error('dependent');basis.push(m);basis.sort((a,b)=>a.toString(2).length>b.toString(2).length?-1:1);
cycles.push(mask);DI.push(D);Ks.push(K);consumed.add(key(e1));consumed.add(key(e2));out.merges++;out.pairedDefects+=2;out.basisRows++;
parts[a]=A.concat(B);parts.splice(b,1);
}
if(consumed.size!==Q.length||basis.length!==beta||cycles.reduce((m,v)=>m|v,0n)!==(1n<<BigInt(E.length))-1n)throw Error('basis coverage');out.basisCoveredEdges+=E.length;
let D=0n;for(let a of C)for(let b of C)D=D>d2(P,a,b)?D:d2(P,a,b);
let Qlow=Q.reduce((s,e)=>s+sqrtI(d2(P,...e)*sqrtQ*sqrtQ),0n),dsum=DI.reduce((s,d)=>s+sqrtI(d*sqrtQ*sqrtQ)+1n,0n),ksum=Ks.reduce((s,d)=>s+sqrtI(d*sqrtQ*sqrtQ)+1n,0n),Dhi=sqrtI(D*sqrtQ*sqrtQ)+1n;
if(2n*Dhi>=3n*Qlow||2n*dsum>=3n*Qlow||Dhi>dsum||2n*ksum>=Qlow)throw Error('diameter budget');
out.hullDiamBudget++;out.scaleBudget++;if(explicit&&beta>=2&&out.examples.length<12)out.examples.push({beta,n:C.length,q:Q.length,diam:[D.toString(),Qlow.toString()],K:Ks.map(String),D:DI.map(String)});
}}
function prepare(P){const n=P.length,E=[],rows=[];let all=0n;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}const cover=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&d2(P,e[0]===s?e[1]:e[0],t)<d2(P,s,t)?m|1n<<BigInt(k):m,0n));return {E,rows,all,cover};}
let rand=seedRand(711321);
function sample(P,B,mode){let order=B.E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rand(i+1);[order[i],order[j]]=[order[j],order[i]];}if(mode===0)order.sort((i,j)=>d2(P,...B.E[j])-d2(P,...B.E[i]));if(mode===1)order.sort((i,j)=>d2(P,...B.E[i])-d2(P,...B.E[j]));let F=order.slice();for(let e of order){let m=F.filter(f=>f!==e).reduce((q,f)=>q|B.cover[f],0n);if(m===B.all)F=F.filter(f=>f!==e);}return F.map(i=>B.E[i]);}
let P=[[0,0],[145,166],[910,-10],[855,35],[255,-25],[1010,0]].map(p=>p.map(BigInt)),G=[[0,1],[1,4],[4,5],[5,2],[2,3],[3,0]],right=5;check(P,G,true);out.stocks++;
for(let beta=2;beta<=12;beta++){let M=P[right][0],D=1000n*(M+1000n),a=P.length,b=a+1;
for(let k=0;;k++){let y=BigInt(11+rand(300)),z=BigInt(11+rand(300));P.push([D,y],[D+17n,z]);let ok=true;for(let i=a;i<P.length;i++)for(let j=0;j<i;j++)for(let l=0;l<j;l++)if(!ori(P,i,j,l))ok=false;if(ok)break;P.pop();P.pop();if(k>100)throw Error('perturb');}
G=G.concat([[a,b],[right,b],[a,0]]);right=b;out.stocks++;check(P,G,true);}
for(let i=0;i<1000;i++){let P=stock(5+i%8,rand),A=prepare(P);out.stocks++;for(let j=0;j<6;j++)check(P.map(p=>p.map(BigInt)),sample(P,A,j));}
console.log(JSON.stringify(out,null,2));