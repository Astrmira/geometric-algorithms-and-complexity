function d2(P,a,b){let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1];return x*x+y*y;}
function ori(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function key(e){return e.slice().sort((a,b)=>a-b).join(',');}
function sqrtI(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}
function components(V,E){let S=new Set(V),CC=[];while(S.size){let s=S.values().next().value,T=[s];S.delete(s);for(let i=0;i<T.length;i++)for(let e of E)if(e.includes(T[i])){let w=e.find(x=>x!==T[i]);if(S.has(w)){S.delete(w);T.push(w);}}CC.push(T);}return CC;}
function rngBad(P,e,V){let L=d2(P,...e);return V.some(v=>!e.includes(v)&&d2(P,v,e[0])<L&&d2(P,v,e[1])<L);}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(41)-20,rand(41)-20],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!ori(P,a,b,k))ok=false;if(!ok)P.pop();}return P;}

let out={stocks:0,graphs:0,blocks:0,merges:0,paired:0,unused:0,witnessCycles:0,mergeCycles:0,paths:0,pathVertices:0,ranks:0,patches:0,diamChecks:0,quotientEdges:0,deficitOne:0,deficitOneCycle:0,deficitOnePoint:0,quotientRank:0,maxQuotientRank:0,rankTight:0,quotaChecks:0,allDefectsCovered:0,budget:0,examples:[],adaptiveWitness:0,earlyNever:0,gateWitness:0,oldContainedWitness:0,extraRank:0,eachIndependent:0,deltaOneFull:0,allUnusedIndependent:0,extraRankHist:{},rankShortByDeficit:{}};
function check(P,G,explicit=false){
let n=P.length,V=Array.from({length:n},(_,i)=>i);for(let a of V)for(let b of V)if(a!==b&&!G.some(e=>e.includes(a)&&d2(P,e.find(v=>v!==a),b)<d2(P,a,b)))throw Error('not nav');
let bridges=G.filter((e,i)=>components(V,G.filter((_,j)=>i!==j)).length>1),internal=G.filter(e=>!bridges.includes(e)),blocks=components(V,internal);out.graphs++;
for(let C of blocks){if(C.length<=1)continue;out.blocks++;let E=internal.filter(e=>e.every(v=>C.includes(v))),beta=E.length-C.length+1,Q=E.filter(e=>rngBad(P,e,C)),delta=2*beta-Q.length,F=E.filter(e=>!Q.includes(e)),parts=components(C,F),bh=F.length-C.length+parts.length,m=parts.length-1;
if(delta<0||m!==beta-delta+bh||2*bh>delta)throw Error('deficit identity');out.quotaChecks++;
let consumed=new Set(),cycles=[],records=[],norms=[],pivots=[],id=new Map(E.map((e,i)=>[key(e),i])),mask=es=>es.reduce((m,e)=>m|1n<<BigInt(id.get(key(e))),0n),Ksum=[],lastK=0n;
function descend(S,start,t,L,exclude=null){let path=[start];if(d2(P,start,t)>=L)throw Error('initial');while(path[path.length-1]!==t){let a=path[path.length-1],f=E.find(e=>e!==exclude&&e.includes(a)&&d2(P,e.find(v=>v!==a),t)<d2(P,a,t));if(!f)throw Error('no progress');let w=f.find(v=>v!==a);if(!S.includes(w)||path.includes(w)||d2(P,w,t)>=L)throw Error('path escaped');path.push(w);}out.paths++;out.pathVertices+=path.length;return path;}
function cycle(path,scale){let es=path.map((v,i)=>[v,path[(i+1)%path.length]]);if(new Set(path).size!==path.length||es.some(e=>!id.has(key(e))))throw Error('not simple cycle');let D=0n;for(let a of path)for(let b of path){let d=d2(P,a,b);if(d>=9n*scale)throw Error('cycle diameter');if(d>D)D=d;out.diamChecks++;}cycles.push({es,path});norms.push(D);return mask(es);}
while(parts.length>1){let a=-1,b=-1,x=-1,y=-1,K=null;for(let i=0;i<parts.length;i++)for(let j=0;j<i;j++)for(let s of parts[i])for(let t of parts[j]){let d=d2(P,s,t);if(K===null||d<K){K=d;a=i;b=j;x=s;y=t;}}if(K<lastK)throw Error('scale decreases');lastK=K;
let A=parts[a],B=parts[b],e1=E.find(e=>e.includes(x)&&d2(P,e.find(v=>v!==x),y)<K),e2=E.find(e=>e.includes(y)&&d2(P,e.find(v=>v!==y),x)<K);if(!e1||!e2||e1===e2||!Q.includes(e1)||!Q.includes(e2)||consumed.has(key(e1))||consumed.has(key(e2)))throw Error('pair');
let u=e1.find(v=>v!==x),v=e2.find(v=>v!==y);if(!B.includes(u)||!A.includes(v)||d2(P,u,y)>=K||d2(P,v,x)>=K||d2(P,...e1)<=K||d2(P,...e1)>=4n*K||d2(P,...e2)<=K||d2(P,...e2)>=4n*K)throw Error('scale');
let aP=descend(A,v,x,K),bP=descend(B,u,y,K);
if(cycles.some(c=>c.es.some(e=>key(e)===key(e1)||key(e)===key(e2))))throw Error('future edge in earlier cycle');
let vct=cycle(aP.concat(bP),K);records.push({K,A:A.slice(),B:B.slice(),x,y,es:cycles[cycles.length-1].es});for(let r of pivots){let i=r.toString(2).length-1;if(vct>>BigInt(i)&1n)vct^=r;}if(!vct)throw Error('dependent');pivots.push(vct);pivots.sort((a,b)=>a.toString(2).length>b.toString(2).length?-1:1);
consumed.add(key(e1));consumed.add(key(e2));Ksum.push(K);out.merges++;out.paired+=2;out.mergeCycles++;parts[a]=A.concat(B);parts.splice(b,1);}
if(cycles.length!==m||consumed.size!==2*m||pivots.length!==m)throw Error('merge count');
let left=Q.filter(e=>!consumed.has(key(e)));if(left.length!==delta-2*bh)throw Error('unused identity');out.unused+=left.length;
let allBasis=pivots.slice(),ind=0;for(let f of left){let L=d2(P,...f),[s,u]=f,j=records.findIndex(r=>r.es.some(e=>key(e)===key(f))),S=C,cap=L,w=C.find(v=>!f.includes(v)&&d2(P,v,s)<L&&d2(P,v,u)<L);
if(j<0){out.earlyNever++;}else{let r=records[j];S=r.A.includes(s)?r.A:r.B;if(!S.includes(u))throw Error('unused crossing of child');if(L>r.K){w=S===r.A?r.x:r.y;cap=r.K;out.gateWitness++;}else{out.oldContainedWitness++;}if(!S.includes(w)||f.includes(w)||d2(P,w,s)>=cap||d2(P,w,u)>=cap)throw Error('adaptive witness');}
if(w===undefined)throw Error('witness missing');let A=descend(S,w,s,cap,f),B=descend(S,w,u,cap,f),es=A.slice(1).map((v,i)=>[A[i],v]).concat(B.slice(1).map((v,i)=>[B[i],v])),V=[s],seen=new Set(V),parent=new Map([[s,null]]);for(let i=0;i<V.length;i++)for(let e of es)if(e.includes(V[i])){let a=e.find(v=>v!==V[i]);if(!seen.has(a)){seen.add(a);V.push(a);parent.set(a,V[i]);}}if(!seen.has(u))throw Error('witness path');let path=[u];while(path[path.length-1]!==s)path.push(parent.get(path[path.length-1]));path.reverse();let vct=cycle(path,L),m0=vct;for(let r of pivots){let i=r.toString(2).length-1;if(m0>>BigInt(i)&1n)m0^=r;}if(!m0)throw Error('not independent of paired span');out.eachIndependent++;
// Add to enlarged basis to measure, rather than assume, mutual independence of unused witnesses.
let m1=vct;for(let r of allBasis){let i=r.toString(2).length-1;if(m1>>BigInt(i)&1n)m1^=r;}if(m1){ind++;allBasis.push(m1);allBasis.sort((a,b)=>a.toString(2).length>b.toString(2).length?-1:1);}
out.witnessCycles++;out.adaptiveWitness++;}
if(left.length&&ind===0)throw Error('no extra rank');out.extraRank+=ind;if(ind===left.length)out.allUnusedIndependent++;out.extraRankHist[ind]=(out.extraRankHist[ind]||0)+1;let code=delta+':'+(beta-allBasis.length);out.rankShortByDeficit[code]=(out.rankShortByDeficit[code]||0)+1;
if(delta===1){if(left.length!==1||allBasis.length!==beta)throw Error('delta1 full rank');out.deltaOneFull++;}
let R=E.filter(e=>cycles.some(c=>c.es.some(f=>key(e)===key(f))));if(Q.some(e=>!R.includes(e)))throw Error('defect outside patch');out.allDefectsCovered+=Q.length;
let patches=components(C,R),idx=new Map();patches.forEach((P,i)=>P.forEach(v=>idx.set(v,i)));let cross=E.filter(([a,b])=>idx.get(a)!==idx.get(b)),rank=cross.length-patches.length+1;if(rank>beta-allBasis.length||rank>delta-bh||rank<0||cross.some(e=>Q.includes(e)))throw Error('quotient rank/defect');out.ranks++;out.patches+=patches.length;out.quotientEdges+=cross.length;out.quotientRank+=rank;out.maxQuotientRank=Math.max(out.maxQuotientRank,rank);if(rank===delta-bh)out.rankTight++;
if(delta===1){out.deficitOne++;if(rank===0){if(patches.length!==1)throw Error('bridge of quotient');out.deficitOnePoint++;}else{let degrees=patches.map((_,i)=>cross.filter(e=>e.some(v=>idx.get(v)===i)).length);if(degrees.some(d=>d!==2))throw Error('not quotient cycle');out.deficitOneCycle++;if(out.examples.length<5)out.examples.push({P:P.map(x=>x.map(String)),G,C,beta,q:Q.length,patches,cross});}}
let Q0=1000000000n,dhi=0n;for(let W of patches){let D=0n;for(let a of W)for(let b of W){let d=d2(P,a,b);if(d>D)D=d;}if(D)dhi+=sqrtI(D*Q0*Q0)+1n;}
let cycleSum=norms.reduce((a,d)=>a+sqrtI(d*Q0*Q0)+1n,0n),budget=Q.filter(e=>consumed.has(key(e))).reduce((a,e)=>a+3n*sqrtI(d2(P,...e)*Q0*Q0),0n)+left.reduce((a,e)=>a+6n*sqrtI(d2(P,...e)*Q0*Q0),0n);
if(dhi>cycleSum||(Q.length&&2n*cycleSum>=budget))throw Error('diameter budget');if(!Q.length&&dhi!==0n)throw Error('no Q budget');out.budget++;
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