function orient(P,a,b,c){return (P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function crossing(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0&&orient(P,c,d,a)*orient(P,c,d,b)<0;}
function d2(P,a,b){return(P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2;}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(41)-20,rand(41)-20],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!orient(P,a,b,k))ok=false;if(!ok)P.pop();}return P;}

const rand=seedRand(900175);
function comp(n,es){let p=Array.from({length:n},(_,i)=>i);function root(i){while(p[i]!==i)i=p[i];return i;}for(let [a,b]of es){a=root(a);b=root(b);p[a]=b;}return p.map(root);}
function prepare(P){const n=P.length,E=[],rows=[];let all=0n;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}
const cover=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&d2(P,e[0]===s?e[1]:e[0],t)<d2(P,s,t)?m|1n<<BigInt(k):m,0n));return {E,rows,all,cover};}
function sample(P,B,mode){let order=B.E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rand(i+1);[order[i],order[j]]=[order[j],order[i]];}
if(mode===0)order.sort((i,j)=>d2(P,...B.E[j])-d2(P,...B.E[i]));
if(mode===1)order.sort((i,j)=>d2(P,...B.E[i])-d2(P,...B.E[j]));
let F=order.slice();for(let e of order){let m=F.filter(f=>f!==e).reduce((q,f)=>q|B.cover[f],0n);if(m===B.all)F=F.filter(f=>f!==e);}
return F.map(i=>B.E[i]);}


const A=(q,m)=>{if(!q)throw Error(m||"assert")},key=(a,b)=>a<b?a+","+b:b+","+a;
function sqrtI(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}function ceil(n){let a=sqrtI(n);return a*a===n?a:a+1n;}
function dB(P,a,b){let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1];return x*x+y*y;}function oB(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function crossB(P,a,b,c,d){return oB(P,a,b,c)*oB(P,a,b,d)<0n&&oB(P,c,d,a)*oB(P,c,d,b)<0n;}
let out={graphs:0,blocks:0,scales:0,lowComps:0,highSites:0,proximityPairs:0,localStrictRows:0,lowDefects:0,shortWitnessBypass:0,merges:0,mergeEdges:0,mergeRankChecks:0,quotientRankChecks:0,longEdges:0,longNontrivialBlocks:0,activeLowComps:0,activeKernelEdges:0,kernelChecks:0,shortGuides:0,longCrosses:0,mutualLongCrosses:0,nearHeadChecks:0,deficitChecks:0,sharpExamples:[],special:[]};
function check(raw,G,name){let P=raw.map(p=>p.map(BigInt)),n=P.length,D=P.map((_,i)=>P.map((_,j)=>dB(P,i,j))),ell=D.map((r,i)=>r.filter((_,j)=>i!==j).reduce((m,x,i)=>i?x<m?x:m:x)),F=new Set();for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&D[i][j]===ell[i])F.add(key(i,j));
 let nav=(s,t)=>G.some(e=>e.includes(s)&&D[e.find(v=>v!==s)][t]<D[s][t]);A(P.every((_,s)=>P.every((_,t)=>s===t||nav(s,t))),"nav");A([...F].every(e=>G.some(f=>key(...f)===e)),"forced retention");
 let bridges=G.filter((e,i)=>new Set(comp(n,G.filter((_,j)=>i!==j))).size>1),internal=G.filter(e=>!bridges.includes(e)),part=comp(n,internal),CS=[...new Set(part)].map(k=>part.map((v,i)=>v===k?i:-1).filter(i=>i>=0));out.graphs++;
for(let C of CS){if(C.length<2)continue;out.blocks++;let E=internal.filter(e=>C.includes(e[0])),beta=E.length-C.length+1,bc=E.filter(e=>!F.has(key(...e))).reduce((a,e)=>a+ceil(D[e[0]][e[1]]),0n),Q=E.filter(([a,b])=>C.some(w=>w!==a&&w!==b&&D[a][w]<D[a][b]&&D[b][w]<D[a][b]));
 for(let [a,b] of E){let global=P.some((_,w)=>w!==a&&w!==b&&D[a][w]<D[a][b]&&D[b][w]<D[a][b]);A(global===Q.some(e=>key(...e)===key(a,b)),"global internal witness");}
 let scales=new Set([bc.toString(),(2n*bc).toString(),(bc+1n).toString()]);for(let s of scales){let M=BigInt(s),M2=M*M,low=new Set(C.filter(v=>ell[v]<=M2)),HE=E.filter(e=>e.every(v=>low.has(v))),LP=comp(n,HE),prx=[];for(let a of low)for(let b of low)if(a<b&&D[a][b]<=M2)prx.push([a,b]);let PR=comp(n,prx);
 A(HE.every(e=>D[e[0]][e[1]]<=M2),"low edges short");for(let [a,b]of prx){A(LP[a]===LP[b],"short pair low component");out.proximityPairs++;}for(let a of low)for(let b of low)A((LP[a]===LP[b])===(PR[a]===PR[b]),"proximity comps iff");
 let LS=[...new Set([...low].map(v=>LP[v]))],lowBeta=LS.reduce((m,c)=>m+HE.filter(e=>LP[e[0]]===c).length-[...low].filter(v=>LP[v]===c).length+1,0),H=C.filter(v=>!low.has(v));out.scales++;out.lowComps+=LS.length;out.highSites+=H.length;
 let relevant=new Set(Q.map(e=>LP[e[0]]));A(Q.every(e=>e.every(v=>low.has(v))&&LP[e[0]]===LP[e[1]]),"defects in low");out.activeLowComps+=relevant.size;
 for(let e of Q){let p=comp(n,HE.filter(f=>f!==e));A(p[e[0]]===p[e[1]],"low witness bypass");out.shortWitnessBypass++;}
 let qsum=0;for(let c of LS){let V=[...low].filter(v=>LP[v]===c),ee=HE.filter(e=>LP[e[0]]===c),qq=Q.filter(e=>LP[e[0]]===c),good=ee.filter(e=>!qq.includes(e)),p=comp(n,good),count=new Set(V.map(v=>p[v])).size,b=ee.length-V.length+1,bg=good.length-V.length+count,used=new Set();
  for(;;){let best=null;for(let x of V)for(let y of V)if(x!==y&&p[x]!==p[y]&&(!best||D[x][y]<best.d))best={x,y,d:D[x][y]};if(!best)break;let{x,y,d}=best;A(d<=M2&&!ee.some(e=>key(...e)===key(x,y)),"min cross not edge");
  let u=ee.filter(e=>e.includes(x)).map(e=>e.find(v=>v!==x)).find(v=>D[v][y]<d),v=ee.filter(e=>e.includes(y)).map(e=>e.find(w=>w!==y)).find(w=>D[w][x]<d);
  A(u!==undefined&&v!==undefined&&p[u]===p[y]&&p[v]===p[x]&&key(x,u)!==key(y,v),"two cross witnesses");for(let k of [key(x,u),key(y,v)]){A(!used.has(k)&&qq.some(e=>key(...e)===k),"unassigned defects");used.add(k);out.mergeEdges++;}
  let old=p[x];p=p.map(k=>k===old?p[y]:k);out.merges++;
  }
  A(used.size===2*(count-1)&&qq.length<=2*(b-bg),"localized q rank");qsum+=qq.length;out.mergeRankChecks++;
 }
 A(qsum===Q.length&&qsum<=2*lowBeta&&relevant.size<=lowBeta,"low rank");out.lowDefects+=qsum;
 let map=new Map(),next=0;for(let c of LS){for(let v of low)if(LP[v]===c)map.set(v,next);next++;}for(let v of H)map.set(v,next++);
 let LE=E.filter(e=>map.get(e[0])!==map.get(e[1])),QE=LE.map(e=>e.map(v=>map.get(v))),qb=LE.length-next+1,Aset=new Set([...relevant].map(c=>map.get([...low].find(v=>LP[v]===c))));
 A(qb===beta-lowBeta&&LE.every(e=>D[e[0]][e[1]]>M2&&F.has(key(...e))),"contract rank and long F");A(new Set(comp(next,QE)).size===1,"quotient connected");
 for(let i=0;i<QE.length;i++)A(new Set(comp(next,QE.filter((_,j)=>i!==j))).size===1,"quotient bridgeless");out.quotientRankChecks++;out.longEdges+=LE.length;if(LE.length)out.longNontrivialBlocks++;
 let ker=LE.filter(e=>e.some(v=>Aset.has(map.get(v))));A(ker.length<=Math.max(0,2*beta-2),"2beta active long kernel");out.activeKernelEdges+=ker.length;out.kernelChecks++;A(qb<=Math.floor((2*beta-Q.length)/2)&&(!LE.length||qb>=1),"deficit scale rank");out.deficitChecks++;
 for(let x of low)for(let y of low)if(x<y&&D[x][y]<=M2&&relevant.has(LP[x])){out.shortGuides++;for(let [a,b]of LE)if(crossB(P,x,y,a,b)){out.longCrosses++;let mutual=ell[a]===D[a][b]&&ell[b]===D[a][b];A(!mutual,"long mutual cannot cross");let head=ell[a]===D[a][b]?b:a,tail=head===a?b:a;A(ell[tail]===D[a][b]&&ell[tail]>M2&&low.has(head)&&LP[head]===LP[x]&&D[x][head]<D[x][y]&&D[y][head]<D[x][y]&&ker.some(e=>key(...e)===key(a,b)),"near head and kernel");out.nearHeadChecks++;}}
 if(name)out.special.push({name,M:String(M),beta,q:Q.length,lowBeta,qb,active:ker.length,high:H.length});if(ker.length&&ker.length===2*beta-2&&out.sharpExamples.length<5)out.sharpExamples.push({name,raw:raw.map(p=>p.map(String)),G,M:String(M),beta,ker});
 }
}
}
for(let z=0;z<320;z++){let P=stock(5+z%8,rand),B=prepare(P);for(let m=0;m<3;m++)check(P,sample(P,B,m));}
for(let K of [10n,20n,100n,1000n]){let S=20n*K*K*(K*K+1n),P=[[0n,0n],[0n,S],[2n*K*S/(K*K+1n),2n*S/(K*K+1n)],[-S/K,S/(4n*K*K)],[S/(10n*K),3n*S],[5n*S/(2n*K),S/(K*K)],[6n*S/K,-10n*S]],F=[[0,3],[2,5],[0,1],[2,1],[1,4]];check(P.slice(0,6),F.concat([[0,2],[2,3]]),"one-Q-"+K);check(P,F.concat([[5,6],[0,5],[2,3]]),"two-Q-"+K);}

for(let mask of [1,3,7,15]){let S=29n*169n,axis=[S,0n],u=[21n*169n,20n*169n],v=[20n*169n,21n*169n],w=[119n*29n,120n*29n],P=[],Q=[];const rot=(p,j)=>j===0?p:j===1?[-p[1],p[0]]:j===2?[-p[0],-p[1]]:[p[1],-p[0]];for(let j=0;j<4;j++){P.push(rot(axis,j));let a=P.length;P.push(rot(u,j));if(mask>>j&1)P.push(rot(w,j));let b=P.length;P.push(rot(v,j));if(mask>>j&1)Q.push([a,b]);}let G=Array.from({length:P.length},(_,i)=>[i,(i+1)%P.length]).concat(Q);check(P,G,"rotational-cycle-"+mask);}
console.log(JSON.stringify(out,null,2));
