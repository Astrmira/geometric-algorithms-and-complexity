console.log(JSON.stringify((()=>{
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>[-a[0],a[1]],sub=(a,b)=>add(a,ng(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mul(a,a),sum=L=>L.reduce(add,R(0)),dot=(u,v)=>sum(u.map((x,k)=>mul(x,v[k]))),vsub=(u,v)=>u.map((x,k)=>sub(x,v[k])),vadd=(u,v)=>u.map((x,k)=>add(x,v[k])),scale=(a,v)=>v.map(x=>mul(a,x)),det=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0]));


let stats={asserts:0,hullBanks:0,hullArrivals:0,inside:0,rankBase:0,radialComparisons:0,visibleTouches:0,removedVertices:0,addedVertices:0,zeroTangent:0,physicalInversions:0,blockBanks:0,blockArrivals:0,actualAdds:0,actualDels:0,peakAdds:0,peakDels:0,referenceChecks:0,snapshotCoverChecks:0};
const A=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},Z=[R(0),R(0)],eq=(a,b)=>a.every((x,i)=>cmp(x,b[i])===0),key=v=>v.map(a=>a.map(String).join("/")).join(","),lex=(a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]),ori=(a,b,c)=>det(vsub(b,a),vsub(c,a)),half=v=>cmp(v[1],R(0))>0||cmp(v[1],R(0))===0&&cmp(v[0],R(0))>=0?0:1,ac=(a,b)=>half(a)!==half(b)?half(a)-half(b):-cmp(det(a,b),R(0)),rinv=v=>scale(div(R(1),dot(v,v)),v);
function hull(P){let Q=[];for(let p of P.slice().sort(lex))if(!Q.length||!eq(p,Q.at(-1)))Q.push(p);if(Q.length<=2)return Q;let lo=[],hi=[];for(let p of Q){while(lo.length>=2&&cmp(ori(lo.at(-2),lo.at(-1),p),R(0))<=0)lo.pop();lo.push(p)}for(let p of Q.slice().reverse()){while(hi.length>=2&&cmp(ori(hi.at(-2),hi.at(-1),p),R(0))<=0)hi.pop();hi.push(p)}return lo.slice(0,-1).concat(hi.slice(0,-1))}
function sameSet(A,B){let a=new Set(A.map(key)),b=new Set(B.map(key));return a.size===b.size&&Array.from(a).every(x=>b.has(x))}
function insert(H,w){if(H.length<3){stats.rankBase++;return hull(H.concat([w,Z]))}let n=H.length,polar=H.map((v,i)=>({v,i})).filter(a=>!eq(a.v,Z)).sort((a,b)=>ac(a.v,b.v));let m=polar.length,i0=0,i1=m;while(i0<i1){stats.radialComparisons++;let i=(i0+i1)>>1;if(ac(polar[i].v,w)>=0)i1=i;else i0=i+1}
let j=i0%m,k=(j+m-1)%m,body=(i)=>cmp(ori(H[(i+n)%n],H[(i+1+n)%n],w),R(0)),e=-1;
if(ac(polar[j].v,w)===0){let i=polar[j].i;if(cmp(dot(w,w),dot(H[i],H[i]))<=0){stats.inside++;return H}if(body(i)<0)e=i;else if(body(i-1)<0)e=(i+n-1)%n;else throw Error("outside same-ray no visible");
}else{
let i=polar[k].i,l=polar[j].i,sg=cmp(det(H[i],H[l]),R(0));
if(sg>=0){A((i+1)%n===l,"nonzero consecutive small/equal gap");if(body(i)>=0){stats.inside++;return H}e=i}
else{A(eq(H[(i+1)%n],Z)&&((i+2)%n)===l);if(body(i)<0)e=i;else if(body(i+1)<0)e=(i+1)%n;else throw Error("outside cone no visible")}
}
A(e>=0&&body(e)<0);let left=e,right=e,steps=1;
while(body(left-1)<0){left=(left+n-1)%n;A(++steps<n)}while(body(right+1)<0){right=(right+1)%n;A(++steps<n)}
if(body(left-1)===0){left=(left+n-1)%n;steps++;stats.zeroTangent++}if(body(right+1)===0){right=(right+1)%n;steps++;stats.zeroTangent++}
A(steps<n);stats.visibleTouches+=steps;
let out=[H[left],w],t=(right+1)%n;while(t!==left){out.push(H[t]);t=(t+1)%n;A(out.length<=n+1)}
return out
}
let hBanks=[];
function runHull(P,name){let before={...stats},H=[Z],all=[Z],lost=new Set(),peak=0;for(let w of P){A(!eq(w,Z));A(eq(w,rinv(rinv(w))));stats.physicalInversions++;all.push(w);let old=H,H2=insert(H,w);A(sameSet(H2,hull(all)),"incremental hull mismatch "+name);let oldKeys=new Set(old.map(key)),newKeys=new Set(H2.map(key)),changes=0;for(let v of oldKeys)if(!newKeys.has(v)){lost.add(v);stats.removedVertices++;changes++}for(let v of newKeys)if(!oldKeys.has(v)){A(!lost.has(v),"lost extreme reappears");stats.addedVertices++;changes++}for(let k=0;k<H2.length&&H2.length>=3;k++)A(cmp(ori(H2[k],H2[(k+1)%H2.length],H2[(k+2)%H2.length]),R(0))>0,"row boundary strict CCW");peak=Math.max(peak,changes);stats.hullArrivals++;H=H2}
A(stats.removedVertices-before.removedVertices<=P.length+1);A(stats.addedVertices-before.addedVertices<=P.length);stats.hullBanks++;hBanks.push({name,N:P.length,finalVertices:H.length,peak,counts:Object.fromEntries(Object.keys(stats).map(k=>[k,stats[k]-before[k]]))})}
const intP=L=>L.map(p=>p.map(x=>R(x))),stereo=t=>[div(sub(R(1),sq(t)),add(R(1),sq(t))),div(mul(R(2),t),add(R(1),sq(t)))];
runHull(intP([[1,0],[2,0],[3,0],[-1,0],[-2,0],[0,1],[0,2],[0,-1],[2,2],[3,3],[4,0],[6,6],[-8,0]]),"collinear-same-ray-rank");
runHull(intP([[1,1],[2,2],[3,1],[3,2],[5,3],[4,0],[0,2],[-2,1],[0,-3],[-1,-4],[10,10],[20,20]]),"zero-origin-extreme");
runHull(intP([[1,0],[0,1],[2,0],[0,2],[-1,0],[-2,0],[0,-1],[0,-3]]),"explicit-zero-origin-tangencies");
runHull(intP([[1,1],[-1,1],[-1,-1],[1,-1],[3,1],[3,-1],[3,-4],[-1,-4],[-5,1]]),"explicit-nonzero-support-tangencies");
let ring=[];for(let k=0;k<64;k++){let p=stereo(R(2*k-63,64));ring.push(p,scale(R(-1),p))}
runHull(ring,"circle-polar-alternating");
runHull(ring.concat(ring.map(p=>scale(R(3),p))),"circle-replace-far");
runHull(ring.concat([R(4),R(7)].length?[[R(4),R(7)]]:[]),"large-visible-chain");
let seed=1236129,rand=()=>((seed=(1664525*seed+1013904223)>>>0)%2001)-1000;
for(let k=0;k<14;k++){let P=[];while(P.length<30+3*k){let p=[R(rand(),100),R(rand(),100)];if(!eq(p,Z)&&!P.some(v=>eq(p,v)))P.push(p)}runHull(P,"random-"+k)}
let bBanks=[];
function blockRun(n,B,snapshot,name){let before={...stats},map=new Map(),S=[[]],retire=[],install=[],active=[],max=0,records=[];
function inc(i){let k=map.get(i)||0;map.set(i,k+1);return k===0?1:0}function dec(i){let k=map.get(i);A(k>0);if(k===1){map.delete(i);return 1}map.set(i,k-1);return 0}
for(let z=1;z<=n;z++){let j=Math.floor((z-1)/B)+1,k=(z-1)%B+1;if(k===1){install=(S[j-1]??[]).slice();retire=j>=3?(S[j-3]??[]).concat(Array.from({length:B},(_,i)=>(j-3)*B+i+1)):[]}
let a=inc(z),d=0;if(install.length)a+=inc(install.pop());for(let i=0;i<2&&retire.length;i++)d+=dec(retire.pop());A(a<=2&&d<=2);let base=Math.max(0,j-2);for(let i of S[base]){A(map.has(i));stats.referenceChecks++}for(let i=base*B+1;i<=z;i++){A(map.has(i));stats.referenceChecks++}
let copies=Array.from(map.values()).reduce((s,x)=>s+x,0);A(copies<=4*B&&map.size<=4*B);max=Math.max(max,map.size);stats.blockArrivals++;stats.actualAdds+=a;stats.actualDels+=d;stats.peakAdds=Math.max(stats.peakAdds,a);stats.peakDels=Math.max(stats.peakDels,d);
if(k===B){A(!install.length&&!retire.length);S[j]=snapshot(z);A(S[j].length<=B&&new Set(S[j]).size===S[j].length&&S[j].every(i=>i>=1&&i<=z));records.push({z,snapshot:S[j].length,active:map.size,copies})}
}
stats.blockBanks++;bBanks.push({name,n,B,max,records,counts:Object.fromEntries(Object.keys(stats).map(k=>[k,stats[k]-before[k]]))})}
for(let B of [1,2,3,5,8,13,32,64])blockRun(10*B+5,B,z=>{let a=[];while(a.length<Math.min(B,z)){let i=1+Math.abs(rand())%z;if(!a.includes(i))a.push(i)}return a},"arbitrary-snapshot-"+B);
for(let L of [32,64,128]){let n=Math.floor(L*L/32)+1,h=Math.floor(L/16),B=Math.ceil((n-1)/h)+1,eps=R(1,L*L),b0=sub(R(1),div(eps,R(2))),V=Array.from({length:n},(_,i)=>{let u=stereo(R(8*i,L*L)),r=add(R(1),R(i,1000*n*L*L));return scale(div(R(1),r),u)});
blockRun(n,B,z=>{let ids=[];for(let j=0;j<z;j+=h)ids.push(j);if(ids.at(-1)!==z-1)ids.push(z-1);let k=0;for(let j=0;j<z;j++){while(k+1<ids.length-1&&j>ids[k+1])k++;let a=V[ids[k]],b=V[ids[Math.min(k+1,ids.length-1)]],w=scale(b0,V[j]),d=det(a,b);if(!cmp(d,R(0))){A(cmp(det(w,a),R(0))===0&&cmp(dot(w,w),dot(a,a))<=0)}else{let x=div(det(w,b),d),y=div(det(a,w),d);A(cmp(x,R(0))>=0&&cmp(y,R(0))>=0&&cmp(add(x,y),R(1))<=0)}stats.snapshotCoverChecks++}return ids.map(j=>j+1)},"physical-anchor-snapshots-"+L)}
return {stats,hBanks,bBanks};

})(),null,2));