// Exact 3D arrangement/face-DP, dynamic comparison updates, and independent weak-order radius oracle.
"use strict";
const chk=(b,s)=>{if(!b)throw Error(s)},gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return a<0n?-a:a},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);chk(d!==0n,"zero denom");if(d<0){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},Z=R(0),O=R(1),C=(a,b)=>{let x=a[0]*b[1]-a[1]*b[0];return x<0n?-1:x>0n?1:0},sg=a=>C(a,Z),a=(x,y)=>R(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),s=(x,y)=>R(x[0]*y[1]-x[1]*y[0],x[1]*y[1]),m=(x,y)=>R(x[0]*y[0],x[1]*y[1]),di=(x,y)=>R(x[0]*y[1],x[1]*y[0]),dot=(u,v)=>u.reduce((q,x,i)=>a(q,m(x,v[i])),Z),sub=(u,v)=>u.map((x,i)=>s(x,v[i])),sq=u=>dot(u,u),key=u=>u.map(x=>x.join("/")).join(","),sum=(u,v)=>u.map((x,i)=>a(x,v[i])),sm=(u,v)=>u.map(x=>m(x,v)),pt=(...v)=>v.map(x=>R(x));
function solve(A,b){let n=A.length,M=A.map((r,i)=>r.concat([b[i]]));for(let j=0;j<n;j++){let k=M.findIndex((r,i)=>i>=j&&sg(r[j]));if(k<0)return null;[M[k],M[j]]=[M[j],M[k]];let d=M[j][j];M[j]=M[j].map(x=>di(x,d));for(let i=0;i<n;i++)if(i!==j&&sg(M[i][j])){let q=M[i][j];M[i]=M[i].map((x,k)=>s(x,m(q,M[j][k])))}}return M.map(r=>r[n])}
function rankBasis(V,d){let piv=[];for(let v0 of V){let v=v0.slice();for(let x of piv){let q=v[x.k];if(sg(q))v=v.map((z,i)=>s(z,m(q,x.v[i])))}let k=v.findIndex(sg);if(k>=0){let d=v[k];v=v.map(x=>di(x,d));piv.push({k,v,orig:v0})}}return piv.map(x=>x.orig)}
const dotI=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0n),isq=u=>dotI(u,u),isub=(u,v)=>u.map((x,i)=>x-v[i]);
function normalize(h){let g=h.reduce((a,b)=>gcd(a,b),0n);if(!g)return{h,sign:1};let sign=h.find(x=>x!==0n)>0n?1:-1;let u=h.map(x=>x/g*BigInt(sign));return{h:u,sign}}
function pairPlane(S,i,j){return [...isub(S[j],S[i]).map(x=>2n*x),isq(S[i])-isq(S[j])]}
function value(h,p){return a(dot(h.slice(0,-1).map(x=>R(x)),p),R(h.at(-1)))}
function signs(H,p){return H.map(h=>sg(value(h,p)))}
function subsets(n,k,fn){let q=[];function go(j){if(q.length===k){fn(q);return}for(let i=j;i<n;i++){q.push(i);go(i+1);q.pop()}}go(0)}
function proj(H){if(!H.length)return pt(0,0,0);let W=H.map(h=>h.slice(0,3).map(x=>R(x))),K=W.map(u=>W.map(v=>dot(u,v))),b=H.map(h=>R(-h[3])),l=solve(K,b);if(!l)return null;return[0,1,2].map(i=>l.reduce((z,x,j)=>a(z,m(x,W[j][i])),Z))}
function vertices(H,loc){let M=new Map();subsets(H.length,3,I=>{let P=I.map(i=>H[i]),q=solve(P.map(h=>h.slice(0,3).map(x=>R(x))),P.map(h=>R(-h[3])));if(!q)return;let sg0=signs(H,q);if(sg0.slice(loc).some(x=>x>0))return;M.set(key(q),{q,sg:sg0})});return [...M.values()]}
function centroid(V){return sm(V.reduce((u,v)=>sum(u,v.q),pt(0,0,0)),R(1,V.length))}
function validWeak(V,sign){return V.length&&sign.every((z,i)=>z===0||V.some(v=>v.sg[i]===z))}
function weakFilter(V,sign){return V.filter(v=>sign.every((z,i)=>z===0?v.sg[i]===0:v.sg[i]===0||v.sg[i]===z))}
function exactOrder(d,adj,priority,strict){return d.map((_,i)=>{let w=i;for(let j of adj[i])if(C(d[j],d[w])<0||!C(d[j],d[w])&&priority[j]<priority[w])w=j;return strict&&!C(d[w],d[i])?i:w})}
function walk(A,u=0){let V=[u];while(A[u]!==u){u=A[u];chk(!V.includes(u),"cycle");V.push(u)}return V}
function tuple(reference,p){let i=0;while(i<reference.length&&i<p.length&&reference[i]===p[i])i++;if(i===reference.length&&i===p.length)return[-1,-1,p.at(-1)].join(",");let r=-1;for(let j=i;j<p.length;j++)if(reference.includes(p[j])){r=p[j];break}return[reference[i-1],r,p.at(-1)].join(",")}
function forestTuple(A,P){let same=A.map((v,i)=>{let a=P.indexOf(i);return a>=0&&a+1<P.length&&v===P[a+1]?v:i}),d=walk(same).at(-1),t=walk(A).at(-1);if(d===P.at(-1)&&A[d]===d)return[-1,-1,t].join(",");let r=-1;if(A[d]!==d){let abs=A.map((v,i)=>P.includes(i)?i:v),q=walk(abs,A[d]).at(-1);if(P.includes(q))r=q}return[d,r,t].join(",")}
function bestPut(M,k,r,eq){if(!M.has(k)||C(r,M.get(k).r)<0)M.set(k,{r,eq});else if(!C(r,M.get(k).r))M.get(k).eq||=eq}
const BOX=10000n,box=Array.from({length:6},(_,j)=>[0,1,2,3].map((i)=>i===3?-BOX:i===(j>>1)?(j%2?1n:-1n):0n));
const data={banks:0,localComparisons:0,distinctPlanes:0,vertices:0,strata:0,incidences:0,transitions:0,pairUpdates:0,actionChanges:0,countChecks:0,forestChecks:0,weakMaps:0,physicallyRealizable:0,projectionCandidates:0,tupleRadiusChecks:0,positiveAttained:0,positiveUnattained:0,zero:0,projectionMetricChecks:0};
function trial(raw,adj,priority,strict){
 let S=raw.map(p=>p.map(BigInt)),n=S.length,allP=[],allI=new Map();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let{h,sign}=normalize(pairPlane(S,i,j)),k=h.join(",");if(!allI.has(k)){allI.set(k,allP.length);allP.push(h)}}
 let planes=[],index=new Map(),cmp=[],N=adj.map((a,i)=>[i,...a]);for(let v=0;v<n;v++)for(let ix=0;ix<N[v].length;ix++)for(let jx=ix+1;jx<N[v].length;jx++){
 let u=N[v][ix],w=N[v][jx],{h,sign}=normalize(pairPlane(S,u,w)),k=h.join(",");if(!index.has(k)){index.set(k,planes.length);planes.push(h)}cmp.push({v,u,w,sign,h:index.get(k)})}
 let k0=planes.length,H=planes.concat(box),V=vertices(H,k0),strata=[];data.localComparisons+=cmp.length;data.distinctPlanes+=k0;data.vertices+=V.length;
 function enumerate(j,list,sv){if(j===H.length){if(!validWeak(list,sv))return;let q=centroid(list),ss=signs(H,q);chk(ss.join(",")===sv.join(","),"representative complete signs");let dim=rankBasis(list.map(v=>sub(v.q,list[0].q)),3).length;strata.push({sv:sv.slice(),q,dim,children:[],facets:[],id:strata.length});return}
 for(let z of j<k0?[-1,0,1]:[-1,0]){let L=list.filter(v=>z===0?v.sg[j]===0:v.sg[j]===0||v.sg[j]===z);if(!L.length)continue;sv.push(z);if(validWeak(L,sv))enumerate(j+1,L,sv);sv.pop()}}
 enumerate(0,V,[]);data.strata+=strata.length;
 let full=strata.filter(s=>s.dim===3),byDim=[0,1,2,3].map(i=>strata.filter(s=>s.dim===i));
 function subface(a,b){return a.sv.every((z,i)=>z===0||z===b.sv[i])}
 for(let d=1;d<=3;d++)for(let f of byDim[d])for(let g of byDim[d-1])if(subface(g,f)){f.facets.push(g.id);g.parents??=[];g.parents.push(f.id);data.incidences++}
 let visited=new Set(),root=full[0];function attach(f){visited.add(f.id);for(let id of f.facets){let g=strata[id];let nxt=(g.parents||[]).find(i=>i!==f.id&&strata[i].dim===3&&!visited.has(i));if(nxt!==undefined){f.children.push(g.id);g.children.push(nxt);visited.add(g.id);attach(strata[nxt])}}}attach(root);chk(full.every(f=>visited.has(f.id)),"all chambers connected");for(let d=2;d>=0;d--)for(let g of byDim[d])if(!visited.has(g.id)){let p=g.parents[0];strata[p].children.push(g.id);visited.add(g.id)}chk(visited.size===strata.length,"all faces in tree");
 // Radius DP by closest point of affine hull, otherwise min immediate facet closures.
 for(let d=0;d<=3;d++)for(let f of byDim[d]){let A=H.filter((_,j)=>f.sv[j]===0),basis=[];let rows=[];for(let h of A){let z=h.slice(0,3).map(x=>R(x));if(rankBasis(rows.concat([z]),3).length>rows.length){basis.push(h);rows.push(z)}}chk(rows.length===3-d,"affine hull tie rank");let q=proj(basis);chk(q,"projection");
 let attainable=signs(H,q).join(",")===f.sv.join(",");if(attainable){f.r=sq(q);f.eq=true}else{chk(f.facets.length,"closed face has facets");f.r=f.facets.map(i=>strata[i].r).reduce((a,b)=>C(a,b)<0?a:b);f.eq=false}}
 // Sparse dynamic pairwise loss counters, compare transition updates to fresh real scores.
 const d0=S.map(x=>R(isq(x))),reference=walk(exactOrder(d0,adj,priority,strict)),truth=new Map(),pred=new Map();
 let count=Array.from({length:n},()=>Array(n).fill(0)),winner=Array(n),A=Array(n),prev=root.sv;
 function better(q,ss){let k=ss[q.h]*q.sign;return k<0||k===0&&priority[q.u]<priority[q.w]?q.u:q.w}
 for(let q of cmp){let v=better(q,prev);count[q.v][v===q.u?q.w:q.u]++}
 function updateA(v,sv){let u=winner[v];if(strict&&u!==v){let q=cmp.find(q=>q.v===v&&(q.u===v&&q.w===u||q.w===v&&q.u===u));A[v]=sv[q.h]===0?v:u}else A[v]=u}
 for(let v=0;v<n;v++){winner[v]=N[v].find(w=>count[v][w]===0);chk(winner[v]!==undefined,"initial min");updateA(v,prev)}
 function change(next){let affected=new Map();for(let q of cmp)if(prev[q.h]!==next[q.h]){data.pairUpdates++;if(!affected.has(q.v))affected.set(q.v,new Set());let old=better(q,prev),now=better(q,next);if(old!==now){count[q.v][old===q.u?q.w:q.u]--;count[q.v][now===q.u?q.w:q.u]++;affected.get(q.v).add(q.u);affected.get(q.v).add(q.w)}}
 prev=next;for(let[v,touch] of affected){let old=A[v];if(count[v][winner[v]]!==0){winner[v]=[...touch].find(u=>count[v][u]===0);chk(winner[v]!==undefined,"changed min among affected candidates")}updateA(v,next);if(old!==A[v])data.actionChanges++}data.transitions++}
 function dfs(f){let scores=S.map(p=>sq(sub(p.map(x=>R(x)),f.q)));let direct=exactOrder(scores,adj,priority,strict);chk(direct.join(",")===A.join(","),"dynamic successor map");data.countChecks++;
 let p=walk(A),tag=forestTuple(A,reference);chk(tag===tuple(reference,p),"dynamic forest tuple");data.forestChecks++;bestPut(pred,tag,f.r,f.eq);
 for(let id of f.children){let g=strata[id];change(g.sv);dfs(g);change(f.sv)}}
 dfs(root);
 // Independent ground truth: all complete scalar weak orders, global plane vertices and active-set projections.
 for(let h=1;h<=3;h++)subsets(allP.length,h,I=>{let q=proj(I.map(i=>allP[i]));if(q)chk(q.every(v=>C(v,R(-BOX))>0&&C(v,R(BOX))<0),"box contains all actual affine projections")});
 let Hfull=allP.concat(box),Vfull=vertices(Hfull,allP.length),cand=[{q:pt(0,0,0),r:Z,sv:signs(Hfull,pt(0,0,0))}];
 for(let h=1;h<=3;h++)subsets(Hfull.length,h,I=>{let q=proj(I.map(i=>Hfull[i]));if(q){let sv=signs(Hfull,q);if(sv.slice(allP.length).every(x=>x<=0))cand.push({q,r:sq(q),sv})}});
 data.projectionCandidates+=cand.length;
 for(let code=0;code<n**n;code++){let k=code,ord=Array.from({length:n},()=>{let j=k%n;k=(k-j)/n;return j});data.weakMaps++;if(Math.max(...ord)+1!==new Set(ord).size)continue;let spec=Array(allP.length).fill(null),bad=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let{h,sign}=normalize(pairPlane(S,i,j)),id=allI.get(h.join(",")),v=Math.sign(ord[i]-ord[j])*sign;if(spec[id]!==null&&spec[id]!==v){bad=true;break}spec[id]=v}if(bad||spec.includes(null))continue;
 let fullSpec=spec.concat(box.map(()=>-1));if(!validWeak(weakFilter(Vfull,fullSpec),fullSpec))continue;data.physicallyRealizable++;
 let best=null,eq=false;for(let a of cand){if(spec.every((z,i)=>z===0?a.sv[i]===0:a.sv[i]===0||a.sv[i]===z)){let qeq=spec.every((z,i)=>a.sv[i]===z);if(best===null||C(a.r,best)<0){best=a.r;eq=qeq}else if(!C(a.r,best))eq||=qeq}}
 chk(best!==null,"finite active set minimum");let path=walk(exactOrder(ord.map(x=>R(x)),adj,priority,strict)),tag=tuple(reference,path);bestPut(truth,tag,best,eq)
 }
 chk(pred.size===truth.size,"tuple support");for(let[tag,r]of pred){let b=truth.get(tag);chk(b&&C(r.r,b.r)===0&&r.eq===b.eq,"tuple radius/attainment mismatch "+tag);data.tupleRadiusChecks++;if(!sg(r.r))data.zero++;else if(r.eq)data.positiveAttained++;else data.positiveUnattained++}
 data.banks++
}
// Ambient metric projection algebra, exact rational SPD matrices and rank-three constraints.
let seed=128560;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
for(let i=0;i<48;i++){let d=5+i%4,A=Array.from({length:3},(_,j)=>Array.from({length:d},(_,k)=>R(k<3?(j===k?1:0):rng(9)-4))),T=Array.from({length:d},()=>Array.from({length:d},()=>R(rng(5)-2))),Q=T.map((x,j)=>T.map((y,k)=>a(dot(x,y),R(j===k?1:0)))),X=A.map(v=>solve(Q,v)),K=A.map(v=>X.map(w=>dot(v,w))),h=Array.from({length:d},()=>R(rng(21)-10)),z=A.map(v=>dot(v,h)),l=solve(K,z),star=Array.from({length:d},(_,j)=>l.reduce((p,x,i)=>a(p,m(x,X[i][j])),Z)),v=sub(h,star),norm=u=>dot(u,Q.map(q=>dot(q,u)));
 chk(A.every((r,i)=>C(dot(r,star),z[i])===0),"metric projection feasibility");chk(C(norm(star),dot(z,l))===0&&C(norm(h),a(norm(star),norm(v)))===0,"minimum lift Pythagoras");data.projectionMetricChecks++}
for(let i=0;i<28;i++){let n=i<24?4:5,S=[];while(S.length<n){let p=[rng(9)-4,rng(9)-4,rng(9)-4];if(!S.some(q=>p.join(",")===q.join(",")))S.push(p)}if(i===0)S=[[0,0,0],[1,0,0],[2,0,0],[3,0,0]];if(i===1)S=[[-2,-2,0],[2,-2,0],[2,2,0],[-2,2,0]];let G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>i!==j&&rng(4)>0)),z=S.map((_,i)=>i);for(let j=n-1;j>0;j--){let k=rng(j+1);[z[j],z[k]]=[z[k],z[j]]}trial(S,G,z,!!(i%2))}
console.log(JSON.stringify(data,null,2));