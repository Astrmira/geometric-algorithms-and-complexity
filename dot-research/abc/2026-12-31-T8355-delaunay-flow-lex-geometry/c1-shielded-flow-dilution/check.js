"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),dif=(a,b)=>a.map((x,i)=>x-b[i]);
const d3=A=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
function det(A){if(A.length===1)return A[0][0];if(A.length===3)return d3(A);let s=0n;for(let i=0;i<A.length;i++){let B=A.slice(1).map(r=>r.filter((x,j)=>j!==i));s+=(i%2?-1n:1n)*A[0][i]*det(B)}return s}
function combos(n,k,cb,a=[]){if(!k){cb(a);return}for(let i=a.length?a[a.length-1]+1:0;i<=n-k;i++)combos(n,k-1,cb,[...a,i])}
function sphere(P,ids){let o=P[ids[0]],M=ids.slice(1).map(i=>dif(P[i],o).map(x=>2n*x)),b=ids.slice(1).map(i=>norm(P[i])-norm(o)),D=d3(M);if(D===0n)return null;
 let v=[0,1,2].map(j=>d3(M.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))));
 if(D<0n){D=-D;v=v.map(x=>-x)}let r=norm(o.map((x,i)=>D*x-v[i]));return {v,D,r,ids,power(p){return norm(p.map((x,i)=>D*x-v[i]))-r}}}
function tets(P){let all=[],gp=true;combos(P.length,4,ids=>{let B=sphere(P,ids);if(!B){gp=false;return}B.inc=0;B.support=ids.reduce((mask,i)=>mask|(1<<i),0);
 for(let i=0;i<P.length;i++){let s=B.power(P[i]);if(ids.includes(i)){ok(s===0n,"true circumsphere");}else if(s===0n)gp=false;else if(s<0n)B.inc|=1<<i}all.push(B)});return gp?all:null}
function bits(x){let j=0;while(x){x&=x-1;j++}return j}
function edges(T){let S=new Set();for(let B of T)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)S.add(B.ids[i]*32+B.ids[j]);return S}

const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det2=(a,b)=>a[0]*b[1]-a[1]*b[0];
let state=914455;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
const out={copyBanks:0,actualCorePoints:0,shieldChoices:0,localTrueVoronoiVertices:0,localVertexRadiusBounds:0,crossPairDistanceExclusions:0,actualCrossPairGuardFarkas:0,actualGuardOutOfLocalQueries:0,actualQueryIsolationSigns:0};
function pairTripleCertificate(p,q,G){let e=dif(q,p),axis=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]].find(v=>norm(cross(e,v))>0n),f=cross(e,axis),g=cross(e,f),B=G.map(w=>{let d=dif(w,p);return {a:[2n*dot(f,d),2n*dot(g,d)],b:dot(d,dif(w,q))}});let found=false;
 combos(4,3,ids=>{let V=ids.map(i=>B[i]),a=V.map(v=>v.a),l=[det2(a[1],a[2]),det2(a[2],a[0]),det2(a[0],a[1])];if(l.every(x=>x<0n))l=l.map(x=>-x);if(!l.every(x=>x>0n))return;
  ok(l.reduce((s,x,i)=>s+x*a[i][0],0n)===0n&&l.reduce((s,x,i)=>s+x*a[i][1],0n)===0n,"true positive 3-guard Farkas balance");if(l.reduce((s,x,i)=>s+x*V[i].b,0n)<0n)found=true;
 });return found}
for(let bank=0;bank<2;bank++){let J=3+bank,M=1000n,copies=[],all=[];for(let i=0;i<J;i++){let o=[100000n*BigInt(i),70000n*BigInt(i*i),40000n*BigInt(i*i*i)],core=Array.from({length:5+bank},()=>Array.from({length:3},()=>BigInt(rng()%41)-20n)),groups=[[M,M,M],[-M,-M,M],[-M,M,-M],[M,-M,-M]].map(g=>Array.from({length:3},()=>g.map(x=>x+BigInt(rng()%9)-4n)));
  copies.push({o,core,groups});all.push(...core.map(p=>({p:p.map((x,j)=>x+o[j]),copy:i,core:true})),...groups.flat().map(p=>({p:p.map((x,j)=>x+o[j]),copy:i,core:false})));
  out.actualCorePoints+=core.length;
 }
 for(let i=0;i<J;i++){let {o,core,groups}=copies[i],foreign=all.filter(x=>x.copy!==i).map(q=>q.p.map((a,j)=>a-o[j]));
  for(let p of core)for(let a of groups[0])for(let b of groups[1])for(let c of groups[2])for(let d of groups[3]){let G=[a,b,c,d],planes=G.map(g=>({u:dif(g,p).map(x=>2n*x),v:norm(g)-norm(p)})),verts=0;
   combos(4,3,ids=>{let A=ids.map(i=>planes[i].u),b=ids.map(i=>planes[i].v),D=d3(A);ok(D!==0n,"actual shield hyperplane vertices nonsingular");
    let V=[0,1,2].map(j=>d3(A.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))));if(D<0n){D=-D;V=V.map(x=>-x)}
    if(planes.every(P=>dot(P.u,V)<=D*P.v)){verts++;ok(norm(V)<=25n*M*M*D*D,"actual four-guard feasible Voronoi vertex radius");out.localVertexRadiusBounds++}
   });
   ok(verts===4,"actual tetra guard cell four feasible vertices");out.localTrueVoronoiVertices+=verts;out.shieldChoices++;
   for(let q of foreign){ok(norm(dif(q,p))>144n*M*M,"actual foreign site is beyond twice every guard cell radius plus core radius");out.crossPairDistanceExclusions++}
   // Independent physical perpendicular-bisector impossibility for a subset of external pairs.
   for(let z=0;z<Math.min(5,foreign.length);z++){let q=foreign[(z*17+bank+i)%foreign.length];ok(pairTripleCertificate(p,q,G),"actual cross pair absent by physical local guard constraints");out.actualCrossPairGuardFarkas++}
  }
  for(let q of all){let v=q.p.map((x,j)=>x-o[j]),hit=norm(v)<100n**2n;ok(hit===(q.copy===i&&q.core),"genuine representative local ball isolates own core");out.actualQueryIsolationSigns++;if(q.copy===i&&!q.core)out.actualGuardOutOfLocalQueries++}
 }
 out.copyBanks++;
}
console.log({complete:true,...out});