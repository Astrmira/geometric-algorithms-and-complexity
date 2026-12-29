// Standalone Node.js; no dependencies.
"use strict";
const ck=(x,s)=>{if(!x)throw Error(s)},ek=(a,b)=>a<b?a*64+b:b*64+a;
let certificate,minorKinds={},spheres=0,checks=0;
function planeEar(n,EDGE){
 const G=Array.from({length:n},()=>new Set());for(let [a,b] of EDGE){if(a!==b){G[a].add(b);G[b].add(a)}}
 function components(V){let left=new Set(V),cs=[];while(left.size){let q=[left.values().next().value];left.delete(q[0]);for(let i=0;i<q.length;i++)for(let b of G[q[i]])if(left.delete(b))q.push(b);cs.push(q)}return cs}
 function block(V){if(V.length<5)return true;let VV=new Set(V),E=[];for(let u of V)for(let v of G[u])if(u<v&&VV.has(v))E.push([u,v]);if(E.length>3*V.length-6)return false;
   for(let x of V){let cs=components(V.filter(y=>y!==x));if(cs.length>1)return cs.every(c=>block(c.concat(x)))}
   let [s,t]=E[0],pre=new Map([[s,-1]]),q=[s];for(let i=0;i<q.length&&!pre.has(t);i++)for(let b of G[q[i]])if(VV.has(b)&&!pre.has(b)&&!(q[i]===s&&b===t)){q.push(b);pre.set(b,q[i])}let C=[];for(let x=t;x!==-1;x=pre.get(x))C.push(x);C.reverse();let done=new Set(C.map((v,i)=>ek(v,C[(i+1)%C.length])));
   function fill(F,U,done){if(done.size===E.length){certificate=F.map(f=>f.slice());return true;}let left=V.filter(w=>!U.has(w)),segs=[];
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

function verifyObstruction(N,edges){let raw=Array(N).fill(0);for(let [u,v] of edges){raw[u]|=1<<v;raw[v]|=1<<u}
const pc=x=>{let r=0;for(;x;x&=x-1)r++;return r},list=x=>{let v=[];for(let j=0;j<N;j++)if(x&(1<<j))v.push(j);return v};
function adj(S){let o=0;for(let i of list(S))o|=raw[i];return o}
const fail=new Set();
function search(B){B=B.slice().sort((a,b)=>a-b);let tag=B.join();if(fail.has(tag))return null;let A=B.map((b,i)=>B.map((c,j)=>i!==j&&!!(adj(b)&c)));let n=B.length;for(let i=0;i<n;i++){let d=[];for(let j=0;j<n;j++)if(A[i][j])d.push(j);
 if(d.length<=2){let L=B.slice();if(d.length===2)L[d[0]]|=B[i];L.splice(i,1);let ans=search(L);if(ans)return ans;fail.add(tag);return null}}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let common=B.map((b,l)=>A[i][l]&&A[j][l]&&A[k][l]?l:-1).filter(l=>l>=0);if(common.length>=3)return {kind:"K33",sets:[i,j,k,...common.slice(0,3)].map(l=>B[l])};if(A[i][j]&&A[i][k]&&A[j][k])for(let x of common)for(let y of common)if(x<y&&A[x][y])return {kind:"K5",sets:[i,j,k,x,y].map(l=>B[l])}}
 if(n>5)for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(A[i][j]){let L=B.slice();L[j]|=B[i];L.splice(i,1);let ans=search(L);if(ans)return ans}fail.add(tag);return null}
let cert=search(raw.map((_,i)=>1<<i));if(!cert)throw Error("Missing minor for purported nonplanarity");let total=0;for(let S of cert.sets){if(total&S)throw Error("Branch sets overlap");total|=S;let seen=S&-S;for(;;){let m=seen|(adj(seen)&S);if(m===seen)break;seen=m}if(seen!==S)throw Error("Disconnected branch set")}
for(let i=0;i<cert.sets.length;i++)for(let j=0;j<i;j++)if(cert.kind==="K5"||((i<3)!==(j<3)))if(!(adj(cert.sets[i])&cert.sets[j]))throw Error("Missing demanded branch adjacency");return cert}
function verifySphere(N,edges,faces){if(!faces||N-edges.length+faces.length!==2)throw Error("Euler");let seen=new Set(),m=new Map();
for(let f of faces)for(let i=0;i<f.length;i++){let a=f[(i+f.length-1)%f.length],b=f[i],c=f[(i+1)%f.length],s=b*32+c;if(seen.has(s))throw Error("twice-oriented");seen.add(s);m.set(b*32+a,c)}
for(let [a,b] of edges)if(!seen.has(32*a+b)||!seen.has(32*b+a))throw Error("missing side");if(seen.size!==2*edges.length)throw Error("extra side");for(let i=0;i<N;i++){let es=edges.filter(e=>e.includes(i)).map(([a,b])=>a===i?b:a);let j=es[0],v=new Set();for(let k=0;k<es.length;k++){if(!es.includes(j)||v.has(j))throw Error("link not single cycle");v.add(j);j=m.get(i*32+j)}if(j!==es[0])throw Error("link endpoints")}}
function planar(N,E){checks++;certificate=null;if(planeEar(N,E)){verifySphere(N,E,certificate);spheres++;return true}let c=verifyObstruction(N,E);minorKinds[c.kind]=(minorKinds[c.kind]||0)+1;return false;}
const enumerate=function(N=6){const n=N,NE=3,X=6;let area=[],stats={signBanks:0,loopFreeBanksWithAtLeastNCandidateTypes:0,completeFamilies:0,planar:0,byWireCount:{}},first=[];
let masks=[];for(let p=0;p<6;p++)for(let q=0;q<p;q++)if((p>>1)!==(q>>1))masks.push([p,q]);let pat=[];for(let i=1;i<27;i++){let x=i,row=[];for(let h=0;h<3;h++){let v=x%3;x=Math.floor(x/3);if(v)row.push(2*h+v-1)}pat.push(row)}
for(let bank=0;bank<4096;bank++){
 let R=[1,2,4,8,16,32],W=[];for(let i=0;i<12;i++)if(bank&(1<<i)){let [p,q]=masks[i];W.push([p,q]);R[p]|=1<<(q^1);R[q]|=1<<(p^1)}
 for(let h=0;h<6;h++)for(let p=0;p<6;p++)if((R[p]>>h)&1)R[p]|=R[h];stats.signBanks++;
 let V=pat.filter(S=>!S.some(p=>S.some(q=>(R[p^1]>>q)&1))),A=V.map(S=>V.map(T=>S.some(p=>T.some(q=>(R[p^1]>>q)&1))));
 if(V.length<n)continue;stats.loopFreeBanksWithAtLeastNCandidateTypes++;
 function rec(C,VV){if(C.length===n){stats.completeFamilies++;stats.byWireCount[W.length]=(stats.byWireCount[W.length]||0)+1;let G=[[n,n+1],[n+2,n+3],[n+4,n+5],...W.map(([a,b])=>[n+a,n+b])];C.forEach((id,i)=>V[id].forEach(p=>G.push([i,n+p])));if(planar(n+6,G)){stats.planar++;if(!first.length)first.push({W,oldContacts:C.map(id=>V[id])})}return}for(let j=0;j<VV.length&&C.length+VV.length-j>=n;j++){let v=VV[j];rec(C.concat(v),VV.slice(j+1).filter(t=>A[v][t]))}}
 rec([],V.map((_,i)=>i))
}
return {stats,first}
};
const classified={};for(let n of [6,7,8])classified[n]=enumerate(n);
const w=classified[6].first[0],faces=[[7,3,11,10,0],[7,0,10,1,6],[1,10,2,9,8],[1,8,6],[6,8,4],[4,11,3,7,6],[9,2,10,11,5],[9,5,11,4,8]];let E=[[6,7],[8,9],[10,11],...w.W.map(([a,b])=>[a+6,b+6])];w.oldContacts.forEach((S,i)=>S.forEach(p=>E.push([i,6+p])));verifySphere(12,E,faces);
const data={classified,independentCertification:{nonplanarMinorCounts:minorKinds,planarRotationChecks:spheres,allBanks:checks},explicitSphericalWitness:{old:"0..5",hidden:"6..11",edges:E,orientedFaces:faces}};
console.log(JSON.stringify(data, null, 2));
