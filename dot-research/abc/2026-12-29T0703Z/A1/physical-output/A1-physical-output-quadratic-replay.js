// Exact integer-scaled, squared-score replay for the physical-query label output lower bound.
"use strict";
const check=(b,s)=>{if(!b)throw Error(s)};
function stock(h){let N=BigInt(h+1)**3n,scale=2n*N,xy=[],G=[],priority=[];function v(x,y,pr){let i=xy.length;xy.push([x,y]);G.push([]);priority.push(pr);return i}
const X=i=>BigInt(h-i)*2n*BigInt(h+1)**2n,Y=i=>BigInt(h-i)*2n;
let s=[v(0n,BigInt(110*h)*scale,1)],d=[],r=[v(BigInt(10*h+10)*scale,0n,1)],t=[];
for(let i=0;i<h;i++){let y=BigInt(100*h+10*(h-i-1))*scale;s.push(v(X(i)-scale,y,1));d.push(v(X(i)+scale,y,0));let x=BigInt(10*(h-i))*scale;r.push(v(x,Y(i)-scale,1));t.push(v(x,Y(i)+scale,0))}
for(let i=0;i<h;i++){G[s[i]].push(s[i+1],d[i]);G[d[i]].push(r[0]);G[r[i]].push(r[i+1],t[i])}
check(new Set(xy.map(a=>a.join(","))).size===xy.length,"distinct coordinates");
function run(q,strict){let p=[s[0]],dist=xy.map(([x,y])=>(x-q[0])**2n+(y-q[1])**2n);for(;;){let a=p.at(-1),b=a;for(let c of G[a])if(dist[c]<dist[b]||dist[c]===dist[b]&&(priority[c]<priority[b]||priority[c]===priority[b]&&c<b))b=c;
if(b===a||strict&&dist[b]===dist[a])return p;p.push(b);check(p.length<=xy.length,"cycle")}}
return {X,Y,s,d,r,t,scale,run,xy,G}}
let out={instances:0,labels:0,boundaryWalks:0,openWalks:0,distinctRadii:0,largestStock:0};for(let h of [2,3,4,8,16,32,64]){let {X,Y,s,d,r,t,scale,run,xy,G}=stock(h);out.instances++;out.largestStock=Math.max(out.largestStock,xy.length);let R=new Set(),P=new Set();for(let strict of [false,true]){check(String(run([0n,0n],strict))===String(s),"nominal");
for(let i=0;i<h;i++)for(let j=0;j<h;j++){
 let a=X(i),b=Y(j),w=s.slice(0,i+1).concat([d[i]],r.slice(0,j+1),[t[j]]),q=[a,b];check(String(run(q,strict))===String(w),"corner");out.boundaryWalks++;
 let A=i?X(i-1):scale,B=j?Y(j-1):scale;check(String(run([(a+A)/2n,(b+B)/2n],strict))===String(w),"open cell");out.openWalks++;
 R.add(String(a*a+b*b));P.add(i+","+j)
}}check(R.size===h*h&&P.size===h*h,"distinct radii and labels");out.labels+=P.size;out.distinctRadii+=R.size}
console.log(JSON.stringify(out,null,2));