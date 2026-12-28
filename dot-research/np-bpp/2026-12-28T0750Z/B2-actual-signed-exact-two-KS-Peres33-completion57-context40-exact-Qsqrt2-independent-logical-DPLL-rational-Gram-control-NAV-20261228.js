// Fixed finite logical control only, no raw inventory.
// Exact Q(sqrt(2)) ray generation, DPLL, and rational averaged Gram PSD replay.
// Run with node file.js; no dependency.
const result=(function(){
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]], neg=x=>[-x[0],-x[1]], mul=(x,y)=>[x[0]*y[0]+2*x[1]*y[1],x[0]*y[1]+x[1]*y[0]], sub=(x,y)=>add(x,neg(y)), zero=x=>x[0]===0&&x[1]===0;
const dot=(u,v)=>u.reduce((s,x,i)=>add(s,mul(x,v[i])),[0,0]); const cross=(u,v)=>[sub(mul(u[1],v[2]),mul(u[2],v[1])),sub(mul(u[2],v[0]),mul(u[0],v[2])),sub(mul(u[0],v[1]),mul(u[1],v[0]))];
const Z=[0,0], O=[1,0], S=[0,1]; const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function key(u){let first=u.find(x=>!zero(x));let v=(first[0]<0||first[1]<0)?u.map(neg):u;return JSON.stringify(v)}
let dict=new Map();for(let type of [[Z,Z,O],[Z,O,O],[Z,O,S],[O,O,S]])for(let p of perms)for(let b=0;b<8;b++){let v=p.map((j,i)=>(b>>i&1)?neg(type[j]):type[j]);let k=key(v);dict.set(k,JSON.parse(k));}
let rays=[...dict.values()].sort((a,b)=>key(a).localeCompare(key(b)));let edges=[],triads=[];
for(let i=0;i<rays.length;i++)for(let j=i+1;j<rays.length;j++)if(zero(dot(rays[i],rays[j])))edges.push([i,j]);
let adj=Array.from({length:rays.length},()=>new Set());for(let [i,j]of edges){adj[i].add(j);adj[j].add(i)}
for(let [i,j]of edges)for(let k=j+1;k<rays.length;k++)if(adj[i].has(k)&&adj[j].has(k))triads.push([i,j,k]);
let covered=new Set();for(let t of triads)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)covered.add(t[a]+","+t[b]);
let orphan=edges.filter(([i,j])=>!covered.has(i+","+j));let all=[...rays], rows=triads.map(t=>[...t]);for(let [i,j] of orphan){rows.push([i,j,all.length]);all.push(cross(rays[i],rays[j]));}
let anchors=[];for(let t=1;t<=2*all.length+1;t++){let h=[[1,0],[t,0],[t*t,0]];if(all.every(v=>!zero(dot(v,h)))){anchors.push(t);break;}}
let nodes=0,conflicts=0,branches=0,units=0,maxdepth=0,solutions=0;
function solve(x,depth){nodes++;maxdepth=Math.max(maxdepth,depth);let change=true;
while(change){change=false;
for(let [i,j]of edges){if(x[i]===1&&x[j]===1){conflicts++;return}if(x[i]===1&&x[j]===-1){x[j]=0;units++;change=true}if(x[j]===1&&x[i]===-1){x[i]=0;units++;change=true}}
for(let t of triads){let ones=t.filter(i=>x[i]===1).length, un=t.filter(i=>x[i]===-1);if(ones>1||(ones===0&&un.length===0)){conflicts++;return}if(ones===1){for(let i of un){x[i]=0;units++;change=true}}else if(un.length===1){x[un[0]]=1;units++;change=true}}
}let pick=-1,best=-1;for(let i=0;i<x.length;i++)if(x[i]===-1){let s=[...adj[i]].filter(j=>x[j]===-1).length+4*triads.filter(t=>t.includes(i)&&t.filter(j=>x[j]===-1).length>=2).length;if(s>best){best=s;pick=i}}
if(pick<0){solutions++;return}branches++;for(let z of [0,1]){let y=x.slice();y[pick]=z;solve(y,depth+1)}}
solve(Array(rays.length).fill(-1),0);
let allOrth=rows.every(t=>t.every((i,k)=>t.every((j,l)=>k===l||zero(dot(all[i],all[j])))));

// Rational Q(sqrt(2)) arithmetic (a+b sqrt(2))/d, exact.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a};
function F(a,b=0n,d=1n){a=BigInt(a);b=BigInt(b);d=BigInt(d);if(d<0n){a=-a;b=-b;d=-d}if(d===0n)throw Error("zero denominator");let k=gcd(gcd(a,b),d);return [a/k,b/k,d/k]}
const fa=(x,y)=>F(x[0]*y[2]+y[0]*x[2],x[1]*y[2]+y[1]*x[2],x[2]*y[2]), fn=x=>F(-x[0],-x[1],x[2]), fs=(x,y)=>fa(x,fn(y)), fm=(x,y)=>F(x[0]*y[0]+2n*x[1]*y[1],x[0]*y[1]+x[1]*y[0],x[2]*y[2]), fi=x=>F(x[0]*x[2],-x[1]*x[2],x[0]*x[0]-2n*x[1]*x[1]), fd=(x,y)=>fm(x,fi(y)), fz=x=>x[0]===0n&&x[1]===0n, fe=(x,y)=>fz(fs(x,y)), fDot=(u,v)=>u.reduce((z,x,i)=>fa(z,fm(x,v[i])),F(0n)), fVadd=(u,v)=>u.map((x,i)=>fa(x,v[i])), fVscale=(u,s)=>u.map(x=>fm(x,s));
let fR=all.map(u=>u.map(([a,b])=>F(a,b))), h=[F(1n),F(2n),F(4n)], hn=fDot(h,h); if(anchors[0]!==2)throw Error("anchor");
let P=fR.map(r=>fVscale(r,fd(fDot(r,h),fDot(r,r))));let V=P.map(p=>fVadd(fVscale(p,F(2n)),fVscale(h,F(-1n))));V.push(h);
let norms=V.every(v=>fe(fDot(v,v),hn)), sums=rows.every(t=>fVadd(fVadd(V[t[0]],V[t[1]]),fVadd(V[t[2]],h)).every(fz));
let axisChecks=0;for(let t of rows){let w=t.map(i=>V[i]);w.push(h);let axes=[1,2,3].map(j=>fVscale(fVadd(w[0],w[j]),F(1n,0n,2n)));if(axes.some(v=>v.every(fz)))throw Error("zero axis");for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){if(!fz(fDot(axes[i],axes[j])))throw Error("axis orthog");axisChecks++}}
let Gr=V.map(u=>V.map(v=>{let x=fd(fDot(u,v),hn);return F(x[0],0n,x[2])}));
let gramRows=rows.every(t=>Gr.every(row=>fa(fa(row[t[0]],row[t[1]]),fa(row[t[2]],row[V.length-1])).every((x,j)=>j===2?x===1n:x===0n)));
if(!norms||!sums||!gramRows)throw Error("Gram");
let M=Gr.map(row=>row.map(x=>x.slice())),rationalRank=0;
for(let k=0;k<M.length;k++){let piv=-1; for(let i=k;i<M.length;i++)if(M[i][i][0]>0n){piv=i;break}
if(piv<0){for(let i=k;i<M.length;i++)for(let j=k;j<M.length;j++)if(!fz(M[i][j]))throw Error("PSD residual");break}
if(piv!==k){[M[piv],M[k]]=[M[k],M[piv]];for(let i=0;i<M.length;i++){[M[i][piv],M[i][k]]=[M[i][k],M[i][piv]]}}
let d=M[k][k];rationalRank++;for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=fs(M[i][j],fd(fm(M[i][k],M[k][j]),d));
}
return {norms,sums,axisChecks,gramRows,rationalRank,counts:{rays:rays.length,pairs:edges.length,triads:triads.length,orphans:orphan.length,labels:all.length,rows:rows.length}, anchors, allOrth,nodes,branches,conflicts,units,maxdepth,solutions, rays,rows,edges};

})();
console.log(JSON.stringify({...result,rays:undefined,rows:undefined,edges:undefined},null,2));
