// Standalone Node.js; no dependencies.
const run=function(CAP=32){
const ck=(ok,msg)=>{if(!ok)throw Error(msg)},arith={bankCount:0,fullProjectionComparisons:0,orderedNoncontainmentChecks:0,independentlyCheckedDarts:0},samples=[];
function test(t,P,F0,pair){
let adj=new Map(),EG=new Set();const Ekey=(a,b)=>[Math.min(a,b),Math.max(a,b)].join(",");let physNew=[];
for(let f of F0)for(let j=0;j<f.length;j++)EG.add(Ekey(f[j],f[(j+1)%f.length]));
let bar=P.slice(),paid=new Set();for(let [a,b] of pair){bar[a]=b;bar[b]=a;paid.add(Ekey(a,b))}
let n=2*t,id=new Map(),old=[];for(let k of EG)if(!paid.has(k)){id.set(k,n++);old.push(k.split(",").map(Number))}
let F=F0.map(f=>f.flatMap((x,i)=>{let y=f[(i+1)%f.length],k=Ekey(x,y);return id.has(k)?[x,id.get(k)]:[x]}));
let E=pair.slice();for(let e=0;e<old.length;e++){let i=e+P.length;for(let a of old[e])E.push([i,a])}
let darts=new Set(),links=new Map();for(let f of F)for(let i=0;i<f.length;i++){let x=f[(i+f.length-1)%f.length],y=f[i],z=f[(i+1)%f.length],k=y+","+z;ck(!darts.has(k),"duplicate dart");darts.add(k);links.set(y+","+x,z)}
ck(darts.size===2*E.length,"dart total");let G=Array.from({length:n},()=>[]);for(let [x,y] of E){ck(darts.has(x+","+y)&&darts.has(y+","+x),"missing oriented dart");G[x].push(y);G[y].push(x)}
ck(n-E.length+F.length===2,"Euler");for(let x=0;x<n;x++){let s=G[x][0],seen=new Set(),y=s;do{ck(!seen.has(y)&&G[x].includes(y),"vertex link");seen.add(y);y=links.get(x+","+y)}while(s!==y);ck(seen.size===G[x].length,"disconnected link")}
let signs=Array.from({length:2*t+2*old.length},()=>[]);for(let i=0;i<old.length;i++)for(let p of old[i]){signs[2*t+2*i].push(bar[p]);signs[p].push(2*t+2*i+1)}
let H=[];for(let i=0;i<old.length;i++){let s=2*t+2*i,Q=[s],S=new Set([s]);for(let j=0;j<Q.length;j++)for(let p of signs[Q[j]])if(!S.has(p)){S.add(p);Q.push(p)}let N=0n;
 for(let j=0;j<old.length;j++){let observed=S.has(2*t+2*j+1),predicted=old[i].some(a=>old[j].includes(bar[a]));ck(observed===predicted&&(i!==j||!observed),"projection");if(observed)N|=1n<<BigInt(j);arith.fullProjectionComparisons++}H.push(N)}
for(let i=0;i<H.length;i++)for(let j=0;j<H.length;j++)if(i!==j){ck((H[i]&~H[j])!==0n,"nested neighborhoods");arith.orderedNoncontainmentChecks++}
arith.bankCount++;arith.independentlyCheckedDarts+=darts.size;ck(old.length===5*t-6,"sharp width");if(t<=6||t===CAP)samples.push({paid:t,old:old.length,actualVertices:n,actualWiresAndMatches:E.length,sphericalFaces:F.length})
}
for(let t=3;t<=CAP;t++){let b=2*t-2,P=[...Array(2*t).keys()],T=b,B=b+1,fs=[];for(let i=0;i<b;i++){let j=(i+1)%b;fs.push([T,i,j],[B,j,i])}let pairs=[[T,0],[B,1]];for(let i=2;i<b;i+=2)pairs.push([i,i+1]);test(t,P,fs,pairs)}
let P=[0,1,2,3],fs=[[0,1,2],[1,0,3],[2,1,3],[0,2,3]];test(2,P,fs,[[0,1],[2,3]]);
return {exactPricesTested:[2,CAP],arith,samples}
};
console.log(JSON.stringify(run(), null, 2));
