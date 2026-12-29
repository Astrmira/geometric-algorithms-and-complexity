// Standalone Node.js; no dependencies.
const run=function(){
"use strict";
const ck=(v,s)=>{if(!v)throw Error(s)},bits=x=>{let n=0;for(;x;x&=x-1)n++;return n},ek=(a,b)=>a<b?a*64+b:b*64+a;
function planar(n,EDGE){
 const G=Array.from({length:n},()=>new Set());for(let [a,b] of EDGE){if(a!==b){G[a].add(b);G[b].add(a)}}
 function components(V){let left=new Set(V),cs=[];while(left.size){let q=[left.values().next().value];left.delete(q[0]);for(let i=0;i<q.length;i++)for(let b of G[q[i]])if(left.delete(b))q.push(b);cs.push(q)}return cs}
 function block(V){if(V.length<5)return true;let VV=new Set(V),E=[];for(let u of V)for(let v of G[u])if(u<v&&VV.has(v))E.push([u,v]);if(E.length>3*V.length-6)return false;
   for(let x of V){let cs=components(V.filter(y=>y!==x));if(cs.length>1)return cs.every(c=>block(c.concat(x)))}
   let [s,t]=E[0],pre=new Map([[s,-1]]),q=[s];for(let i=0;i<q.length&&!pre.has(t);i++)for(let b of G[q[i]])if(VV.has(b)&&!pre.has(b)&&!(q[i]===s&&b===t)){q.push(b);pre.set(b,q[i])}let C=[];for(let x=t;x!==-1;x=pre.get(x))C.push(x);C.reverse();let done=new Set(C.map((v,i)=>ek(v,C[(i+1)%C.length])));
   function fill(F,U,done){if(done.size===E.length)return true;let left=V.filter(w=>!U.has(w)),segs=[];
    for(let [x,y] of E)if(U.has(x)&&U.has(y)&&!done.has(ek(x,y)))segs.push({att:[x,y],ids:[]});
    for(let c of components(left)){let a=new Set();for(let x of c)for(let y of G[x])if(U.has(y))a.add(y);ck(a.size>=2,"articulation in biconnected block");segs.push({att:[...a],ids:c})}
    let best=null,faces;for(let g of segs){let ok=[];F.forEach((f,i)=>{if(g.att.every(v=>f.includes(v)))ok.push(i)});if(!ok.length)return false;if(!best||ok.length<faces.length){best=g;faces=ok}}
    let path;if(!best.ids.length)path=best.att;else{let s=best.att[0],target=new Set(best.att.slice(1)),inn=new Set(best.ids),par=new Map([[s,-1]]),q=[s],dest;
      for(let i=0;i<q.length&&dest===undefined;i++){let u=q[i];for(let v of G[u]){if(par.has(v))continue;if(inn.has(v)){par.set(v,u);q.push(v)}else if(u!==s&&target.has(v)){par.set(v,u);dest=v;break}}}
      ck(dest!==undefined,"no ear");path=[];for(let v=dest;v!==-1;v=par.get(v))path.push(v);path.reverse()}
    let UU=new Set([...U,...path]),DD=new Set(done);for(let i=1;i<path.length;i++)DD.add(ek(path[i-1],path[i]));
    for(let i of faces){let f=F[i],start=f.indexOf(path[0]),fr=f.slice(start).concat(f.slice(0,start)),j=fr.indexOf(path[path.length-1]),mid=path.slice(1,-1),f1=fr.slice(0,j+1).concat(mid.slice().reverse()),f2=[fr[0]].concat(mid,fr.slice(j));if(fill(F.filter((_,j)=>i!==j).concat([f1,f2]),UU,DD))return true}return false
   }
   return fill([C,C.slice().reverse()],new Set(C),done)
 }
 return components([...Array(n).keys()]).every(block)
}
function edgeList(n){let E=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)E.push([i,j]);return E}
function raw(n,t){
 let E=edgeList(n),N=2*t,m=Math.pow(3,t),groups=[];for(let j=0;j<m;j++){let x=j,s=[];for(let h=0;h<t;h++){let v=x%3;x=Math.floor(x/3);if(v)s.push(2*h+v-1)}groups.push(s)}
 let possible=new Set(),attempts=0,pins=0;for(let wm=0;wm<(t===2?16:1);wm++){
 let R=Array.from({length:N},(_,i)=>1<<i);for(let i=0;i<2;i++)for(let j=0;j<2;j++)if((wm>>(2*i+j))&1){R[i]|=1<<(2+j^1);R[2+j]|=1<<(i^1)}for(let h=0;h<N;h++)for(let k=0;k<N;k++)if(R[k]&(1<<h))R[k]|=R[h];
 let reach=groups.map(a=>groups.map(b=>a.some(p=>b.some(q=>(R[p^1]&(1<<q))!==0)))),P=[];
 function rec(k,mask){if(k===n){attempts++;possible.add(mask);return}for(let a=0;a<m;a++){if(reach[a][a])continue;let z=mask;for(let j=0;j<k;j++)if(reach[a][P[j]])z|=1<<(k*(k-1)/2+j);P[k]=a;rec(k+1,z)}}rec(0,0);pins++}
 return {set:possible,count:attempts,masks:pins}
}
function demands(n,E){let adj=Array(n).fill(0);for(let [a,b] of E){adj[a]|=1<<b;adj[b]|=1<<a}
 let rec=[],bad=false;for(let a=0;a<n;a++)for(let b=0;b<a;b++){let q=adj[a]&adj[b];if(bits(q)>2)bad=true;if(bits(q)===2){let A=[b,a],B=[];for(let i=0;i<n;i++)if(q&(1<<i))B.push(i);if(A[0]*32+A[1]<B[0]*32+B[1])rec.push([A,B])}}
 return {adj,rec,bad}
}
function templates(n,E,full){let {rec,bad}=demands(n,E);if(bad)return null;let opt=[Infinity,Infinity],best=[null,null];const priced=(R,cap)=>{for(let s=0;s<=cap;s++)for(let mask=0;mask<(1<<n);mask++)if(bits(mask)===s&&R.every(([a,b])=>(mask & ((1<<a)|(1<<b)))))return s;return Infinity};
 for(let mask=0;mask<(1<<rec.length);mask++){let f=bits(mask);if(!full&&f>2)continue;let G=[],covered=new Set(),u=n;for(let i=0;i<rec.length;i++)if(mask&(1<<i)){let [A,B]=rec[i];G.push([u,u+1]);for(let a of A){G.push([a,u]);for(let b of B)covered.add(ek(a,b))}for(let b of B)G.push([b,u+1]);u+=2}let R=E.filter(([a,b])=>!covered.has(ek(a,b))),vc=priced(R,full?n:2-f),cost=f+vc;if(!full&&cost>2)continue;if(!planar(u,G.concat(R)))continue;if(f<opt[0]){opt[0]=f;best[0]=mask}if(cost<opt[1]){opt[1]=cost;best[1]=mask}}
 return {opt,best,count:rec.length}
}
let stats={};for(let n of [4,5,6]){
 let E=edgeList(n),zero=0,cnt=0,withRect=0,deep2=0,one=raw(n,1),two=raw(n,2),optHist={};
 for(let mask=0;mask<1<<E.length;mask++){let g=E.filter((_,i)=>mask&(1<<i)),x=templates(n,g,false);if(x===null)continue;cnt++;if(x.count)withRect++;let expected=mask===0?0:one.set.has(mask)?1:two.set.has(mask)?2:Infinity;
 ck(x.opt[1]===expected,"raw vs split template");optHist[expected]=(optHist[expected]??0)+1;if(expected===2)deep2++}
 stats[n]={demandGraphs:cnt,withRect,threeOrMoreIncludedAsInfinity:optHist,rawExactLabelledBanksOne:one.count,rawExactLabelledBanksTwo:two.count}
}
function subdivision(rows,cols,keep){let E=[],n=rows+cols;for(let a=0;a<rows;a++)for(let b=0;b<cols;b++){if(keep(a,b))E.push([a,rows+b]);else{E.push([a,n],[rows+b,n]);n++}}return [n,E]}
let [n,E]=subdivision(3,3,(a,b)=>a<2&&b<2),mixed=templates(n,E,true);ck(!planar(n,E)&&mixed.opt[0]===1,"partly subdivided nonplanar example");
let [nn,EE]=subdivision(3,3,()=>false);ck(!planar(nn,EE),"subdivided K33");let k4=templates(4,edgeList(4),true);ck(k4.opt[1]===2,"K4 two");let oct=[];for(let [a,b] of edgeList(6))if((a>>1)!==(b>>1))oct.push([a,b]);ck(planar(6,oct),"octahedron");ck(!planar(5,edgeList(5)),"K5");
const result={smallExhaustion:stats,K4NoDirect:k4.opt[1],partialSubdivisionK33:{old:n,edges:E.length,K22Rectangles:mixed.count,allowDirect:mixed.opt[0],forbidDirect:mixed.opt[1],inputPlanar:planar(n,E)},planarityControls:{K5:planar(5,edgeList(5)),octahedron:planar(6,oct),onceSubdividedK33:planar(nn,EE)},scope:"Exhaustion compares both algorithms at no-direct budget 0,1,2; Infinity in a histogram means not reached within that test budget, not nonrealizability."};return result
};
console.log(JSON.stringify(run(), null, 2));
