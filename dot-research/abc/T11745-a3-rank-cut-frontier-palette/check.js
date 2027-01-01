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


const A=(q,s)=>{if(!q)throw Error(s||"assert")},key=(a,b)=>a<b?a+","+b:b+","+a;
let out={stocks:0,graphs:0,blocks:0,bridges:0,sources:0,pools:0,poolMembers:0,frontierMembers:0,cutChecks:0,targetCoverage:0,exactTargetMinTests:0,exactTargetMinMax:0,maxRank:0,sharpCutPools:0,emptyPools:0,visiblePools:0,visibleUnpaidRows:0,visibleAnalogCoverage:0,universalGraphs:0,universalPools:0,connectedMaskChecks:0,minimalFrontierWitnesses:0,sharpMetric:[]};
function cutFrontier(V,adj,s,H){let K=[s],seen=new Set(K);for(let i=0;i<K.length;i++)for(let w of adj.get(K[i]))if(!H.has(w)&&!seen.has(w)){seen.add(w);K.push(w);}let F=new Set(),b=0;for(let v of K)for(let w of adj.get(v))if(!seen.has(w)){A(H.has(w),"K outside nonH");F.add(w);b++;}return{K,seen,F,b};}
function check(P,G){let n=P.length,B=prepare(P),m=G.reduce((s,e)=>s|B.cover[B.E.findIndex(f=>key(...f)===key(...e))],0n);A(m===B.all,"navigation");
let bridges=G.filter((e,i)=>new Set(comp(n,G.filter((_,j)=>i!==j))).size>1),internal=G.filter(e=>!bridges.includes(e)),part=comp(n,internal),CS=[...new Set(part)].map(k=>part.map((v,i)=>v===k?i:-1).filter(i=>i>=0)),base=bridges.concat(internal.filter(([a,b])=>!P.some((_,w)=>w!==a&&w!==b&&part[w]===part[a]&&d2(P,w,a)+d2(P,w,b)<=d2(P,a,b))));
out.graphs++;out.bridges+=bridges.length;
for(let C of CS){if(C.length<2)continue;out.blocks++;
let adj=new Map(C.map(v=>[v,internal.filter(e=>e.includes(v)).map(e=>e.find(w=>w!==v))])),q=C.length,beta=internal.filter(e=>C.includes(e[0])).length-q+1;out.maxRank=Math.max(out.maxRank,beta);A(C.every(v=>adj.get(v).length>=2),"min degree");
for(let s of C){out.sources++;let H0=C.filter(v=>v!==s),tested=new Set(),pools=[];
if(q<=6){for(let mask=0;mask<1<<H0.length;mask++)pools.push(H0.filter((_,i)=>mask>>i&1));}
else for(let j=0;j<12;j++)pools.push(H0.filter(v=>rand(2)));
let Hvis=H0.filter(v=>!base.some(([a,b])=>crossing(P,s,v,a,b))).sort((a,b)=>d2(P,s,a)-d2(P,s,b));
let T=P.map((_,t)=>t).filter(t=>t!==s&&!base.some(e=>e.includes(s)&&d2(P,e.find(v=>v!==s),t)<d2(P,s,t)));
if(T.length){A(T.every(t=>Hvis.some(v=>d2(P,v,t)<d2(P,s,t))),"base visibility existence");let R=Math.max(...T.map(t=>d2(P,s,Hvis.find(v=>d2(P,v,t)<d2(P,s,t)))));let H=Hvis.filter(v=>d2(P,s,v)<=R),F=cutFrontier(C,adj,s,new Set(H)).F;A(T.every(t=>[...F].some(v=>d2(P,v,t)<d2(P,s,t))),"compressed visible row");out.visiblePools++;out.visibleUnpaidRows+=T.length;out.visibleAnalogCoverage+=F.size;pools.push(H);}
for(let pool of pools){let k=pool.slice().sort((a,b)=>a-b).join(",");if(tested.has(k))continue;tested.add(k);let H=new Set(pool),{K,seen,F,b}=cutFrontier(C,adj,s,H);out.pools++;out.poolMembers+=H.size;out.frontierMembers+=F.size;if(!H.size)out.emptyPools++;
const ein=internal.filter(e=>e.every(v=>seen.has(v))).length,excess=K.reduce((m,v)=>m+adj.get(v).length-2,0),identity=excess+2*K.length-2*ein;A(b===identity&&b<=2*beta&&F.size<=b,"rank boundary");out.cutChecks++;if(F.size===2*beta)out.sharpCutPools++;
let targetMasks=P.map((_,t)=>pool.reduce((m,v,i)=>d2(P,v,t)<d2(P,s,t)?m|1<<i:m,0)),fm=pool.reduce((m,v,i)=>F.has(v)?m|1<<i:m,0);
for(let mask of targetMasks){A(Boolean(mask)===Boolean(mask&fm),"coverage");out.targetCoverage++;}
if(q<=6){let best=pool.length;for(let mask=0;mask<1<<pool.length;mask++){let cnt=pool.filter((_,i)=>mask>>i&1).length;if(cnt<best&&targetMasks.every(t=>!t||(t&mask)))best=cnt;out.exactTargetMinTests++;}
A(best<=F.size,"exact target min");out.exactTargetMinMax=Math.max(out.exactTargetMinMax,best);}
}
}
}
}
for(let z=0;z<200;z++){let P=stock(5+z%8,rand),B=prepare(P);out.stocks++;for(let mode=0;mode<4;mode++){let G=sample(P,B,mode%3);if(mode===3){let left=B.E.filter(e=>!G.some(f=>key(...f)===key(...e)));if(left.length)G.push(left[rand(left.length)]);}check(P,G);}}
function universal(n,E){let V=Array.from({length:n},(_,i)=>i),adj=new Map(V.map(v=>[v,E.filter(e=>e.includes(v)).map(e=>e.find(w=>w!==v))])),beta=E.length-n+1;out.universalGraphs++;
for(let s of V){let oth=V.filter(v=>v!==s);for(let mask=0;mask<1<<oth.length;mask++){let H=new Set(oth.filter((_,i)=>mask>>i&1)),{K,F,b}=cutFrontier(V,adj,s,H);A(F.size<=b&&b<=2*beta,"universal rank");out.universalPools++;let witnesses=new Set();
for(let cm=1;cm<1<<oth.length;cm++){let S=new Set(oth.filter((_,i)=>cm>>i&1));if(![...S].some(v=>adj.get(s).includes(v)))continue;let reached=[s],vis=new Set(reached);for(let i=0;i<reached.length;i++)for(let v of adj.get(reached[i]))if(S.has(v)&&!vis.has(v)){vis.add(v);reached.push(v);}if(vis.size!==S.size+1)continue;
let a=[...H].filter(v=>S.has(v)),f=a.filter(v=>F.has(v));A(!a.length||f.length,"universal cover");if(a.length===1)witnesses.add(a[0]);out.connectedMaskChecks++;}
A([...F].every(v=>witnesses.has(v))&&F.size===witnesses.size,"unique frontier minimal");out.minimalFrontierWitnesses+=F.size;}}}
for(let n=3;n<=7;n++){for(let z=0;z<16;z++){let E=Array.from({length:n},(_,i)=>[i,(i+1)%n]);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!E.some(e=>key(...e)===key(a,b))&&rand(3)===0)E.push([a,b]);universal(n,E);}}
for(let beta=1;beta<=40;beta++){let V=Array.from({length:2*beta+1},(_,i)=>i),E=V.slice(1).map(v=>[0,v]);for(let i=1;i<V.length;i+=2)E.push([i,i+1]);let adj=new Map(V.map(v=>[v,E.filter(e=>e.includes(v)).map(e=>e.find(w=>w!==v))])),H=new Set(V.slice(1)),{F}=cutFrontier(V,adj,0,H);A(F.size===2*beta,"sharp frontier");out.sharpMetric.push({beta,vertices:V.length,mandatory:2*beta});}
console.log(JSON.stringify(out,null,2));
