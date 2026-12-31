let seed=81459173;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
const A=(x,m)=>{if(!x)throw Error(m||"assertion")},key=(a,b)=>a<b?a+","+b:b+","+a;
let R={banks:0,cycleBanks:0,cycles:0,cyclesTied:0,pureEdges:0,pureDefects:0,maxPureDefect:0,pureTwoDefect:0,armChecks:0,globalGraphs:0,bridges:0,blockWitnesses:0,externalWitnesses:0,metricChains:0,chainScaleChecks:0,chainBallChecks:0,maxBallTransitions:0};
function generated(n,mode){let D=Array.from({length:n},()=>Array(n).fill(0));if(mode===0){for(let a=0;a<n;a++)for(let b=0;b<a;b++)D[a][b]=D[b][a]=100+rnd(101);}else if(mode===1){for(let a=0;a<n;a++)for(let b=0;b<a;b++)D[a][b]=D[b][a]=1+rnd(30);for(let k=0;k<n;k++)for(let a=0;a<n;a++)for(let b=0;b<n;b++)D[a][b]=Math.min(D[a][b],D[a][k]+D[k][b]);}else if(mode===2){let w=Array.from({length:n},()=>1+rnd(20)),T=w.reduce((a,b)=>a+b);for(let a=0;a<n;a++){let l=0;for(let j=1;j<n;j++){l+=w[(a+j-1)%n];D[a][(a+j)%n]=Math.min(l,T-l);}}}else if(mode===3){let P=[];while(P.length<n){let x=Array.from({length:4},()=>rnd(21));if(!P.some(y=>x.every((z,i)=>z===y[i])))P.push(x);}for(let a=0;a<n;a++)for(let b=0;b<a;b++)D[a][b]=D[b][a]=P[a].reduce((s,x,i)=>s+Math.abs(x-P[b][i]),0);}else{for(let a=0;a<n;a++)for(let b=0;b<a;b++)D[a][b]=D[b][a]=1+rnd(8);}return D;}
function prepare(D){let n=D.length,E=[],rows=[],all=0n;for(let a=0;a<n;a++)for(let b=0;b<a;b++)E.push([b,a]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}let pay=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&D[e[0]===s?e[1]:e[0]][t]<D[s][t]?m|1n<<BigInt(k):m,0n));
return{n,E,rows,all,pay};}
function checkCycle(D,cy){let n=D.length,R0=cy.map((v,i)=>[v,cy[(i+1)%n]]),a=0,b=1;for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(D[i][j]>D[a][b]){a=i;b=j;}
 let near=x=>D[x][a]<=D[x][b],mid=R0.filter(e=>near(e[0])!==near(e[1]));A(mid.length===2,"two central metric");
 let q=0;for(let e of R0){let [u,v]=e,ng=D.some((_,t)=>t!==u&&t!==v&&D[t][u]<D[u][v]&&D[t][v]<D[u][v]);if(ng){q++;A(mid.includes(e),"metric noncentral defect");}
 else if(!mid.includes(e))R.armChecks++;R.pureEdges++;}
 A(q<=2,"pure cycle cap");R.cycles++;R.pureDefects+=q;R.maxPureDefect=Math.max(R.maxPureDefect,q);if(q===2)R.pureTwoDefect++;
 let tie=D.some((row,i)=>new Set(row.filter((_,j)=>j!==i)).size<n-1);if(tie)R.cyclesTied++;}
function enumerate(D,B){let {n,E,pay,all}=B,id=Object.fromEntries(E.map((e,i)=>[key(...e),i])),count=0;
function walk(p,mask){if(p.length===n){if(p[1]>p[n-1])return;let k=id[key(p[n-1],0)];if((mask|pay[k])===all){checkCycle(D,p);count++;}return;}
 for(let a=1;a<n;a++)if(!p.includes(a)){let k=id[key(p[p.length-1],a)];walk([...p,a],mask|pay[k]);}}
walk([0],0n);if(count)R.cycleBanks++;}
function comp(n,E){let p=Array.from({length:n},(_,i)=>i);function rt(i){while(p[i]!==i)i=p[i];return i;}for(let[a,b]of E)p[rt(a)]=rt(b);return p.map(rt);}
function graph(D,B,metric){let {n,E,pay,all}=B,order=E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rnd(i+1);[order[i],order[j]]=[order[j],order[i]];}
let g=order.slice();for(let i of order)if(g.filter(k=>k!==i).reduce((m,k)=>m|pay[k],0n)===all)g=g.filter(k=>k!==i);
let es=g.map(i=>E[i]),br=es.map(e=>({e,p:comp(n,es.filter(f=>f!==e))})).filter(o=>new Set(o.p).size>1),ne=es.filter(e=>!br.some(f=>f.e===e)),p=comp(n,ne),Cs=[...new Set(p)].map(k=>p.map((v,i)=>v===k?i:-1).filter(i=>i>=0));
R.globalGraphs++;R.bridges+=br.length;
for(let[a,b]of es){let allW=D.map((_,i)=>i).filter(t=>t!==a&&t!==b&&D[t][a]<D[a][b]&&D[t][b]<D[a][b]);if(p[a]!==p[b])A(!allW.length,"bridge defect");
else {let internal=allW.filter(t=>p[t]===p[a]);A(!allW.length===!internal.length,"global vs block witness");R.blockWitnesses+=internal.length;R.externalWitnesses+=allW.length-internal.length;}}
if(!metric)return;
for(let C of Cs){if(C.length===1)continue;let ce=ne.filter(e=>C.includes(e[0])&&C.includes(e[1])),adj=Array.from({length:n},()=>[]);for(let i=0;i<ce.length;i++)for(let v of ce[i])adj[v].push(i);
let J=C.filter(v=>adj[v].length>=3);if(!J.length)J=[C[0]];let used=new Set();
for(let a of J)for(let i of adj[a])if(!used.has(i)){let path=[a],eds=[],e=i,v=a;for(;;){A(!used.has(e),"chain reuse");used.add(e);eds.push(e);let w=ce[e].find(x=>x!==v);path.push(w);if(J.includes(w))break;e=adj[w].find(j=>j!==e);v=w;}
R.metricChains++;let DD=Math.max(...path.flatMap(a=>path.map(b=>D[a][b])));
for(let e of eds){let[a,b]=ce[e];if(D.some((_,t)=>t!==a&&t!==b&&D[t][a]<D[a][b]&&D[t][b]<D[a][b])){A(3*D[a][b]>=DD,"metric chain scale");R.chainScaleChecks++;}}
for(let t of [...new Set(path)])for(let radi of [DD/8,DD/3,DD/2]){let bits=path.map(v=>D[v][t]<=radi),tr=bits.reduce((q,v,i)=>q+(i&&v!==bits[i-1]?1:0),0);A(tr<=4,"metric membership");R.chainBallChecks++;R.maxBallTransitions=Math.max(R.maxBallTransitions,tr);}
}A(used.size===ce.length,"core cover");}
}
for(let k=0;k<2400;k++){let n=5+rnd(4),mode=k%5,D=generated(n,mode),B=prepare(D);R.banks++;enumerate(D,B);graph(D,B,mode!==4);}
let P=[[17,14],[14,14],[9,24],[9,23],[15,17],[8,25]],D=P.map((x,i)=>P.map(y=>(x[0]-y[0])**2+(x[1]-y[1])**2));checkCycle(D,[0,1,4,5,2,3]); // order-only dissimilarity, exact sharp two defects
console.log(JSON.stringify(R,null,2));