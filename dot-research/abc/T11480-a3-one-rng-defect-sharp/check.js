function orient(P,a,b,c){return(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function d2(P,a,b){let x=P[a][0]-P[b][0],y=P[a][1]-P[b][1];return x*x+y*y;}
function cr(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0&&orient(P,c,d,a)*orient(P,c,d,b)<0;}
function key(e){return e.slice().sort((a,b)=>a-b).join(',');}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(41)-20,rand(41)-20],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!orient(P,a,b,k))ok=false;if(!ok)P.pop();}return P;}
function H(p){return[p[0],p[1],1n];}
function cross3(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function det(a,b,c){let d=cross3(a,b);return d[0]*c[0]+d[1]*c[1]+d[2]*c[2];}
function norm(q){return q[2]<0n?q.map(x=>-x):q;}
function inside(T,q){let d=det(...T);if(!d)throw Error('degenerate triangle');return det(T[0],T[1],q)*d>=0n&&det(T[1],T[2],q)*d>=0n&&det(T[2],T[0],q)*d>=0n;}
function prop(a,b,c,d){return det(a,b,c)*det(a,b,d)<0n&&det(c,d,a)*det(c,d,b)<0n;}
function connect(P,F,a,omit){let V=[a],S=new Set(V);for(let i=0;i<V.length;i++)for(let e of F)if(key(e)!==omit&&e.includes(V[i])){let x=e.find(x=>x!==V[i]);if(!S.has(x)){S.add(x);V.push(x);}}return S;}
function nearest(P){let E=[];for(let a=0;a<P.length;a++){let m=null;for(let b=0;b<P.length;b++)if(a!==b&&(m===null||d2(P,a,b)<m))m=d2(P,a,b);for(let b=0;b<P.length;b++)if(a!==b&&d2(P,a,b)===m&&!E.some(e=>key(e)===key([a,b])))E.push([a,b]);}return E;}
function sqrtI(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}
let out={randomStocks:0,testedGraphs:0,oneResidualCrossing:0,crossedBase:0,crossedCycle:0,crossedBridge:0,parentLater:0,selectorLater:0,maxCross:0,rows:0,sourceTargets:0,endpointTests:0,shortEndpoint:0,triangles:0,actualSpokes:0,emptyWedgeChecks:0,visibleCrossImplications:0,spokePairs:0,finalRows:0,finalPairs:0,tiedGraphs:0,notNearestBlockers:0,multiResidual:0,examples:[],multiCross:0,multiExamples:[]};
function check(P,F,e){
if(P[0][0]===undefined)throw Error('bad');
let n=P.length,G=F.concat([e]),L=d2(P,...e),N=nearest(P);if(G.length-N.length>1)out.multiResidual++;
if(F.length!==n-1||connect(P,F,0).size!==n||nearest(P).some(f=>!F.some(g=>key(f)===key(g))))throw Error('not nearest spanning tree');
out.testedGraphs++;
let ds=new Set();for(let a=0;a<n;a++)for(let b=0;b<a;b++){ds.add(d2(P,a,b).toString());for(let c=0;c<b;c++)if(!orient(P,a,b,c))throw Error('GP');}if(ds.size<n*(n-1)/2)out.tiedGraphs++;
for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(t!==s){if(!G.some(f=>f.includes(s)&&d2(P,f.find(v=>v!==s),t)<d2(P,s,t)))throw Error('original nav');out.rows++;}
let X=F.filter(f=>cr(P,...e,...f));if(!X.length)return;out.oneResidualCrossing++;out.maxCross=Math.max(out.maxCross,X.length);out.crossedBase+=X.length;
let path=[e[0]];while(path[path.length-1]!==e[1]){let v=path[path.length-1],parent=path.length>1?path[path.length-2]:-1;let es=F.filter(f=>f.includes(v)&&!f.includes(parent)),next=es.map(f=>f.find(x=>x!==v)).find(w=>connect(P,F,w,key([v,w])).has(e[1]));if(next===undefined||path.includes(next))throw Error('cyclepath');path.push(next);}let step=new Set(path.slice(1).map((v,i)=>key([v,path[i]])));
let C=path.slice();let [s0,u0]=e;if(!C.some(v=>v!==s0&&v!==u0&&d2(P,v,s0)<L&&d2(P,v,u0)<L))throw Error('nongab witness');if(C.some(v=>d2(P,v,s0)>=L&&d2(P,v,u0)>=L))throw Error('short union');
out.crossedCycle+=X.filter(f=>step.has(key(f))).length;out.crossedBridge+=X.filter(f=>!step.has(key(f))).length;
let newEdges=[];
for(let rev=0;rev<2;rev++){let s=e[rev],u=e[1-rev],V=rev?path.slice().reverse():path,targets=P.map((_,i)=>i).filter(t=>d2(P,u,t)<d2(P,s,t));out.sourceTargets+=targets.length;
 for(let t of targets){let i=V.findIndex(v=>d2(P,v,t)<d2(P,s,t));if(i<1||V.slice(i).some(v=>d2(P,v,t)>=d2(P,s,t)))throw Error('suffix');}
 let best=null;
 for(let f of X){let w;if(!N.some(g=>key(g)===key(f)))out.notNearestBlockers++;if(step.has(key(f))){w=f[0];if(V.indexOf(f[1])>V.indexOf(w))w=f[1];let a=f.find(v=>v!==w);if(P.some((_,v)=>!f.includes(v)&&d2(P,v,f[0])<d2(P,...f)&&d2(P,v,f[1])<d2(P,...f)))throw Error('crossed base RNG defect');}
 else{let v=f[0],part=connect(P,F,v,key(f));w=part.has(s)?v:f[1];}
 if(d2(P,s,w)>L)throw Error('long selected endpoint '+JSON.stringify({f,e,w,s}));out.shortEndpoint++;
 if(targets.some(t=>d2(P,w,t)>=d2(P,s,t)))throw Error('endpoint coverage');out.endpointTests+=targets.length;
 let p=norm(cross3(cross3(H(P[s]),H(P[u])),cross3(H(P[f[0]]),H(P[f[1]]))));
 let axis=P[u][0]!==P[s][0]?0:1,num=p[axis]-p[2]*P[s][axis],den=p[2]*(P[u][axis]-P[s][axis]);if(den<0n){num=-num;den=-den;}if(!(num>0n&&num<den))throw Error('param');
 if(!best||num*best.den<best.num*den)best={p,w,f,num,den};}
 let p=best.p,w=best.w,T=[H(P[s]),p,H(P[w])],side=det(...T)>0n?1n:-1n,v=null;out.triangles++;
 for(let a=0;a<n;a++)if(a!==s&&inside(T,H(P[a]))){if(v===null||orient(P,s,a,v)*side>0n)v=a;}
 if(v===null||targets.some(t=>d2(P,v,t)>=d2(P,s,t))||d2(P,v,s)>L||F.some(f=>cr(P,s,v,...f)))throw Error('spoke invalid');out.actualSpokes++;
 let z=norm(cross3(cross3(H(P[s]),H(P[v])),cross3(p,H(P[w])))),W=[H(P[s]),p,z];if(!z[2]||!det(...W))throw Error('wedge');
 for(let a=0;a<n;a++)if(a!==s&&a!==v){out.emptyWedgeChecks++;if(inside(W,H(P[a])))throw Error('wedge point');}
 for(let a=0;a<n;a++)for(let b=0;b<a;b++)if(cr(P,s,v,a,b)&&!F.some(f=>cr(P,a,b,...f))){if(!prop(H(P[a]),H(P[b]),H(P[s]),p))throw Error('wedge crossing lemma');out.visibleCrossImplications++;}
 newEdges.push([s,v]);}
if(cr(P,...newEdges[0],...newEdges[1]))throw Error('two spoke cross');out.spokePairs++;
let J=F.concat(newEdges);for(let i=0;i<J.length;i++)for(let j=0;j<i;j++){if(cr(P,...J[i],...J[j]))throw Error('final plane');out.finalPairs++;}
for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(t!==s){if(!J.some(f=>f.includes(s)&&d2(P,f.find(v=>v!==s),t)<d2(P,s,t)))throw Error('final nav');out.finalRows++;}
let rec={P:P.map(p=>p.map(String)),F,e,X,newEdges,ratioNumerator: newEdges.reduce((a,f)=>a+Math.sqrt(Number(d2(P,...f))),0)/Math.sqrt(Number(L))};if(out.examples.length<8)out.examples.push(rec);if(X.length>1){out.multiCross++;if(out.multiExamples.length<8)out.multiExamples.push(rec);}
}

function prepare(P){const n=P.length,E=[],rows=[];let all=0n;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}
const cover=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&d2(P,e[0]===s?e[1]:e[0],t)<d2(P,s,t)?m|1n<<BigInt(k):m,0n));return {E,rows,all,cover};}
let rand=seedRand(42919604);
function sample(P,B,mode){let order=B.E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rand(i+1);[order[i],order[j]]=[order[j],order[i]];}
if(mode===0)order.sort((i,j)=>d2(P,...B.E[j])-d2(P,...B.E[i]));
if(mode===1)order.sort((i,j)=>d2(P,...B.E[i])-d2(P,...B.E[j]));
let F=order.slice();for(let e of order){let m=F.filter(f=>f!==e).reduce((q,f)=>q|B.cover[f],0n);if(m===B.all)F=F.filter(f=>f!==e);}
return F.map(i=>B.E[i]);}
function run(P,G){if(G.length!==P.length)return;let Q=G.filter(f=>P.some((_,v)=>!f.includes(v)&&d2(P,v,f[0])<d2(P,...f)&&d2(P,v,f[1])<d2(P,...f)));if(Q.length!==1)return;let e=Q[0],F=G.filter(f=>f!==e);if(connect(P,F,0).size!==P.length)throw Error('bad bridge');if(!F.some(f=>cr(P,...e,...f)))return;check(P.map(p=>p.map(BigInt)),F,e);}
for(let i=0;i<1800;i++){let P=stock(5+i%8,rand),B=prepare(P);out.randomStocks++;for(let j=0;j<6;j++)run(P,sample(P,B,j));}
console.log(JSON.stringify(out,null,2));