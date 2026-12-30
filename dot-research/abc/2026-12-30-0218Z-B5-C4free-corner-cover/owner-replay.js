
'use strict';
const assert=require('node:assert/strict');
let seed=0x298d7cdf;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
const key=(a,b)=>a<b?a+','+b:b+','+a;
const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const canon=A=>{if(!A.length)return[];let k=A.indexOf(Math.min(...A));return A.slice(k).concat(A.slice(0,k));};
const same=(a,b)=>eq(canon(a),canon(b));
function crossfree(E,n){let G=Array.from({length:n},()=>new Set);for(let[a,b]of E){G[a].add(b);G[b].add(a);}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let k=0;for(let c of G[a])if(G[b].has(c)&&++k===2)return false;}return true;}
function stock(z){
 let n=3+rn(6),F=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>n-i-1)];
 if(z%4===0){F=[[0,1]];n=2;}
 for(let j=0;j<1+rn(4);j++){let i=rn(F.length),f=F[i],k=rn(f.length),a=f[k],q=Array.from({length:1+rn(3)},()=>n++);if(j%2&&q.length>=2){F[i]=f.slice(0,k+1).concat(q,[a],f.slice(k+1));F.push([a,...q.slice().reverse()]);}else F[i]=f.slice(0,k+1).concat(q,q.slice(0,-1).reverse(),[a],f.slice(k+1));}
 // Active roots are all original scaffold vertices. Subdivide every scaffold edge, ensuring independent active roots.
 let A=n,S=new Map;F=F.map(f=>{let R=[];for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length],k=key(a,b);if(!S.has(k))S.set(k,n++);R.push(a,S.get(k));}return R;});let oldN=n,oldF=F.map(f=>f.slice());
 let E=new Map;function add(a,b,type){let k=key(a,b);assert(!E.has(k));E.set(k,{a,b,type});}
 for(let [k,v]of S){let[a,b]=k.split(',').map(Number);add(a,v,0);add(b,v,0);}
 // Insert several arbitrary physical chains or chords between available old roots/hidden poles.
 for(let j=0;j<3+rn(13);j++){
  let i=rn(F.length),f=F[i],L=f.map((a,k)=>a<A||a>=oldN?k:-1).filter(k=>k>=0);if(L.length<2)continue;
  let x=L[rn(L.length)],y=L[rn(L.length)];if(x>y)[x,y]=[y,x];if(x===y||f[x]===f[y])continue;let a=f[x],b=f[y],t=rn(4)===0?0:1+rn(2);
  if(!t&&(E.has(key(a,b))||a<oldN&&b<oldN))continue;
  let P=Array.from({length:2*t},()=>n++),Q=[a,...P,b];for(let k=0;k+1<Q.length;k++)add(Q[k],Q[k+1],k%2===1?1:2);
  F.splice(i,1,f.slice(x,y+1).concat(P.slice().reverse()),f.slice(y).concat(f.slice(0,x+1),P));
 }
 let edges=[...E.values()],index=new Map(edges.map((e,k)=>[key(e.a,e.b),k])),next=Array.from({length:n},()=>new Map),inc=Array.from({length:n},()=>[]),darts=new Set;
 for(let [k,e]of edges.entries()){inc[e.a].push(k);inc[e.b].push(k);}
 for(let f of F)for(let i=0;i<f.length;i++){let a=f[i],b=f[(i+1)%f.length],c=f[(i+2)%f.length],x=index.get(key(a,b)),y=index.get(key(b,c));assert(x!==undefined&&y!==undefined);assert(!darts.has(a+','+b));darts.add(a+','+b);assert(!next[b].has(y));next[b].set(y,x);}
 assert.equal(darts.size,2*edges.length);assert.equal(n-edges.length+F.length,2);
 let R=inc.map((L,v)=>{let a=L[0],P=[a],b=next[v].get(a);while(b!==a){assert(b!==undefined&&!P.includes(b));P.push(b);b=next[v].get(b);}assert.equal(P.length,L.length);return P;});
 return{A,n,oldN,edges,index,R,F,oldF};
}
function proj(G){
 let {A,n,oldN,edges}=G,N=n+oldN,adj=Array.from({length:N},()=>[]),id=a=>a<oldN?2*a:oldN+a;
 for(let [k,e]of edges.entries())if(e.type!==1){let a=id(e.a),b=id(e.b);adj[a].push([b^1,k]);adj[b].push([a^1,k]);}
 let pred=Array.from({length:N},()=>new Set),prev=[],H=[],self=0,bad=0;
 for(let a=0;a<oldN;a++){let Q=[2*a],P=new Map([[2*a,null]]);for(let u of Q)for(let [v,k]of adj[u])if(!P.has(v)){P.set(v,[u,k]);Q.push(v);}if(P.has(2*a+1))self++;prev.push(P);for(let l of Q)if(a<A)pred[l].add(a);for(let b=a+1;b<oldN;b++)if(P.has(2*b+1)){if(a<A&&b<A)H.push([a,b]);else if(!G.index.has(key(a,b))||G.edges[G.index.get(key(a,b))].type!==0)bad++;}}
 return{H,self,bad,pred,prev};
}
function vertOf(l,n){return l<2*n?l>>1:l-n;}
function sphere(R,E,V){let m=0,darts=new Set,F=0;for(let v of V){let L=R[v];assert(new Set(L).size===L.length);m+=L.length;for(let k of L){let [a,b]=E[k];assert(a===v||b===v);let w=a===v?b:a;assert(V.has(w)&&R[w].includes(k));}}
 for(let v of V)for(let k of R[v])if(!darts.has(v+','+k)){let x=v,y=k;F++;do{assert(!darts.has(x+','+y));darts.add(x+','+y);let [a,b]=E[y],w=a===x?b:a,L=R[w],i=L.indexOf(y);[x,y]=[w,L[(i+L.length-1)%L.length]];}while(x!==v||y!==k);}
 assert.equal(V.size-m/2+F,2);assert.equal(darts.size,m);return F;}
const stats={compressedStocks:0,multiCornerSameFaceOwners:0,stocks:0,self:0,bad:0,c4:0,accepted:0,nonempty:0,hidden:0,usedPairs:0,oldDemands:0,triangles:0,ownerTwoSided:0,ties:0,tiePaths:0,ownerSwitches:0,oldCorners:0,markedCorners:0,distinctFaceCornerCopies:0,activeArticulation:0,selectedActiveArticulation:0,multiRootChild:0,multipleFaceOwner:0,treeEdges:0,contractionChecks:0,reconstructedPairs:0,physicalDarts:0,sameRootPrefixBranches:0};
function check(G,P){
 let {A,n,oldN,edges,R}=G,{H,pred,prev}=P;stats.accepted++;stats.hidden+=(n-oldN)/2;stats.oldDemands+=H.length;if(H.length)stats.nonempty++;
 const owner=Array(n).fill(-1),used=new Set,select=new Set,oldEdges=edges.map((e,k)=>e.type===0?k:-1).filter(k=>k>=0),crossEdges=[],routeRecords=[];
 for(let a=0;a<oldN;a++)owner[a]=a;
 for(let p=oldN;p<n;p+=2){let l=oldN+p,U=pred[l],V=pred[l+1];if(!U.size||!V.size)continue;assert([...U].every(a=>!V.has(a)));assert(U.size===1||V.size===1);let a=U.values().next().value,b=V.values().next().value,o=U.size!==1?b:V.size!==1?a:Math.min(a,b);owner[p]=owner[p+1]=o;if(U.size===1&&V.size===1)stats.ties++;else stats.ownerTwoSided++;}
 for(let [a,b]of H){let l=2*b+1,P=prev[a],route=[l],ce=[];while(l!==2*a){let [q,k]=P.get(l);ce.push(k);l=q;route.push(l);}route.reverse();ce.reverse();let own=route.map(l=>owner[vertOf(l,oldN)]);assert(own.every(v=>v===a||v===b));let cut=own.indexOf(b);assert(cut>0&&own.slice(cut).every(v=>v===b));stats.ownerSwitches++;let kcross=ce[cut-1];crossEdges.push(kcross);assert.equal(edges[kcross].type,2);let visit=[];
  for(let k=0;k<route.length;k++){let l=route[k],p=vertOf(l,oldN);if(p>=oldN){let mate=oldN+((p-oldN)^1),m=G.index.get(key(p,mate));assert.equal(edges[m].type,1);select.add(m);used.add(p);used.add(mate);visit.push(p);}}
  for(let k=0;k<ce.length;k++)if(k!==cut-1)select.add(ce[k]);if(visit.some(p=>pred[oldN+p].size===1&&pred[(oldN+p)^1].size===1))stats.tiePaths++;
  routeRecords.push({a,b,kcross});
 }
 assert.equal(new Set(crossEdges).size,H.length);stats.usedPairs+=used.size/2;
 // Preselect every physical matching edge before connecting owner branch sets; thus every root subtree contains complete pairs.
 let uf=Array.from({length:n},(_,i)=>i),find0=a=>{while(uf[a]!==a)a=uf[a];return a;},spanning=new Set;
 for(let type of [1,2])for(let k of select){let {a,b,type:ty}=edges[k];if(type!==ty)continue;let x=find0(a),y=find0(b);if(x===y){assert(type!==1);continue;}uf[x]=y;spanning.add(k);}
 // The selected same-owner physical forest spans each used owner group.
 let G0=Array.from({length:n},()=>[]);for(let k of spanning){let e=edges[k];assert(owner[e.a]>=0&&owner[e.a]===owner[e.b]);G0[e.a].push([e.b,k]);G0[e.b].push([e.a,k]);}
 let parent=new Map,tree=[],corner=new Map,marked=new Set,rootChildren=0;
 const slot=(v,k,L=R[v])=>{let i=L.indexOf(k);assert(i>=0);for(let h=1;h<=L.length;h++){let w=L[(i+L.length-h)%L.length];if(edges[w].type===0)return v+':'+w;}return v+':none';};
 for(let a=0;a<A;a++){let Q=[a],nc=0;parent.set(a,null);for(let v of Q)for(let[w,k]of G0[v])if(!parent.has(w)){parent.set(w,v);tree.push(k);Q.push(w);if(v===a){nc++;let c=slot(a,k);corner.set(w,c);marked.add(c);}else corner.set(w,corner.get(v));}if(nc>1)stats.multiRootChild++;rootChildren+=nc;}
 assert([...used].every(v=>parent.has(v)));assert(tree.length===used.size);assert(tree.length===spanning.size);assert(marked.size<=rootChildren&&rootChildren<=used.size/2);stats.markedCorners+=marked.size;stats.compressedStocks+=+(marked.size<used.size/2);stats.treeEdges+=tree.length;
 // All desired cross edges are covered by the selected corners.
 for(let {a,b,kcross:k}of routeRecords){let {a:x,b:y}=edges[k];assert(new Set([owner[x],owner[y]]).size===2);assert(x>=oldN||y>=oldN);assert((x>=oldN&&marked.has(corner.get(x)))||(y>=oldN&&marked.has(corner.get(y))));}
 const keep=new Set([...oldEdges,...tree,...crossEdges]),V=new Set([...Array.from({length:oldN},(_,i)=>i),...used]),RR=R.map(L=>L.filter(k=>keep.has(k))),E=edges.map(e=>[e.a,e.b]);
 sphere(RR,E,V);
 // Contract each owner tree edge preserving rotations. Parent tree may be processed in any order.
 let rep=Array.from({length:n},(_,i)=>i);function find(a){while(rep[a]!==a)a=rep[a];return a;}
 for(let k of tree){let [x,y]=E[k].map(find);assert(x!==y&&owner[x]===owner[y]);if(y<oldN)[x,y]=[y,x];let X=RR[x],Y=RR[y],i=X.indexOf(k),j=Y.indexOf(k);assert(i>=0&&j>=0);RR[x]=X.slice(i+1).concat(X.slice(0,i),Y.slice(j+1),Y.slice(0,j));for(let e of RR[y])if(e!==k){let v=E[e];E[e]=v.map(a=>a===y?x:a);}rep[y]=x;V.delete(y);RR[y]=[];keep.delete(k);stats.contractionChecks++;}
 assert.equal(V.size,oldN);sphere(RR,E,V);
 // Check old scaffold rotations exactly, demanded edges and corner assignments.
 for(let a=0;a<oldN;a++)assert(same(RR[a].filter(k=>edges[k].type===0),R[a].filter(k=>edges[k].type===0)));
 for(let {a,b,kcross:k}of routeRecords){assert.equal(key(...E[k]),key(a,b));let {a:x,b:y}=edges[k];if(x>=oldN)assert.equal(slot(owner[x],k,RR[owner[x]]),corner.get(x));if(y>=oldN)assert.equal(slot(owner[y],k,RR[owner[y]]),corner.get(y));}
 // Rebuild from the selected old-corner cover by transferring each selected fan to a private pair.
 let RE=E.slice(),N=oldN,RR2=RR.slice(0,oldN).map(L=>L.slice()),comp=new Set(oldEdges),matches=new Set,copy=new Map,add=(a,b)=>{let k=RE.length;RE.push([a,b]);return k;};
 for(let c of marked){let [v,j]=c.split(':').map(Number),L=RR2[v],h=L.indexOf(j),fan=[];assert(h>=0);for(let m=1;m<L.length;m++){let k=L[(h+m)%L.length];if(edges[k]&&edges[k].type===0)break;fan.push(k);}if(!fan.length)continue;
   let p=N++,q=N++,e=add(v,q),m=add(p,q);comp.add(e);matches.add(m);let S=new Set(fan);RR2[v]=L.map(k=>k===fan[0]?e:k).filter(k=>!S.has(k));RR2[p]=[m,...fan];RR2[q]=[e,m];for(let k of fan){assert(RE[k].includes(v));RE[k]=RE[k].map(a=>a===v?p:a);}copy.set(c,p);}
 for(let k of crossEdges)comp.add(k);
 let VV=new Set(Array.from({length:N},(_,i)=>i));sphere(RR2,RE,VV);let W=[],lit=x=>x<oldN?2*x:oldN+x;for(let k of comp)W.push(RE[k].map(lit));
 let AA=Array.from({length:N+oldN},()=>[]);for(let[a,b]of W){AA[a].push(b^1);AA[b].push(a^1);}let target=new Set([...oldEdges.map(k=>key(...E[k])),...H.map(e=>key(...e))]),actual=new Set;
 for(let a=0;a<oldN;a++){let Q=[2*a],S=new Set(Q);for(let v of Q)for(let u of AA[v])if(!S.has(u)){S.add(u);Q.push(u);}assert(!S.has(2*a+1));for(let b=a+1;b<oldN;b++)if(S.has(2*b+1))actual.add(key(a,b));}assert.equal(target.size,actual.size);assert([...target].every(k=>actual.has(k)));assert((N-oldN)/2<=used.size/2);stats.reconstructedPairs+=(N-oldN)/2;stats.physicalDarts+=2*(comp.size+matches.size);
 let oldOccurrence=Array(A).fill(0);for(let f of G.oldF){let S=new Set;for(let a of f)if(a<A){if(S.has(a))oldOccurrence[a]=1;S.add(a);}}
 let cornersByFace=new Map;for(let i=0;i<G.oldF.length;i++){let f=G.oldF[i];for(let j=0;j<f.length;j++){let a=f[j],b=f[(j+1)%f.length];if(a<A){let c=a+':'+G.index.get(key(a,b));assert(!cornersByFace.has(c));cornersByFace.set(c,i);}}}stats.oldCorners+=cornersByFace.size;
 let rootFaces=new Map;for(let c of marked){assert(cornersByFace.has(c));let v=Number(c.split(':')[0]),f=cornersByFace.get(c);if(!rootFaces.has(v))rootFaces.set(v,new Map);let M=rootFaces.get(v);M.set(f,(M.get(f)||0)+1);}
 for(let M of rootFaces.values()){stats.multipleFaceOwner+=+(M.size>1);stats.multiCornerSameFaceOwners+=+([...M.values()].some(x=>x>1));stats.distinctFaceCornerCopies+=M.size;}
 stats.activeArticulation+=oldOccurrence.reduce((s,x)=>s+x,0);stats.selectedActiveArticulation+=H.filter(e=>e.some(a=>oldOccurrence[a])).length;
 let tris=0;for(let i=0;i<A;i++)for(let j=i+1;j<A;j++)for(let k=j+1;k<A;k++)if([[i,j],[i,k],[j,k]].every(e=>target.has(key(...e))))tris++;stats.triangles+=tris;
}
for(let z=0;z<16000;z++){let G=stock(z),P=proj(G);stats.stocks++;if(P.self){stats.self++;continue;}if(P.bad){stats.bad++;continue;}if(!crossfree(P.H,G.A)){stats.c4++;continue;}check(G,P);}
console.log(JSON.stringify(stats));
