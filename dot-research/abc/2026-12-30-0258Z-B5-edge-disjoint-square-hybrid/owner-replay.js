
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

function squares(H,A){let adj=Array.from({length:A},()=>new Set),byEdge=new Map,Q=[],seen=new Set;for(let[a,b]of H){adj[a].add(b);adj[b].add(a);}for(let a=0;a<A;a++)for(let b=a+1;b<A;b++){let L=[...adj[a]].filter(c=>adj[b].has(c));for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){let c=L[i],d=L[j],E=[[a,c],[a,d],[b,c],[b,d]],keys=E.map(e=>key(...e)).sort(),k=keys.join(';');if(seen.has(k))continue;seen.add(k);if(keys.some(e=>byEdge.has(e)))return null;let z=Q.length;Q.push({A:[a,b],B:[c,d],E,k});for(let e of keys)byEdge.set(e,z);}}return{Q,byEdge};}
const stats={stocks:0,self:0,bad:0,sharedSquares:0,accepted:0,nonempty:0,squareCount:0,withSquares:0,withCore:0,coreSquares:0,corePairs:0,starPairs:0,altHubs:0,nonaltHubs:0,altCorePairs:0,oneCoreAlt:0,ordinaryEdges:0,oldDemands:0,hidden:0,ownerTrees:0,cornerMarks:0,addedAltCorners:0,compressed:0,reconstructed:0,physicalDarts:0,repeatRoots:0};
function check(G,P,S){
 let {A,n,oldN,edges,R}=G,{H,pred,prev}=P,{Q,byEdge}=S;stats.accepted++;stats.hidden+=(n-oldN)/2;stats.oldDemands+=H.length;stats.nonempty+=+(H.length>0);stats.squareCount+=Q.length;stats.withSquares+=+(Q.length>0);
 const owner=Array(n).fill(-1),used=new Set,markQ=new Map,coreSize=new Map,select=new Set,oldEdges=edges.map((e,k)=>e.type===0?k:-1).filter(k=>k>=0),ordinary=[],att=new Map;
 for(let a=0;a<oldN;a++)owner[a]=a;
 for(let p=oldN;p<n;p+=2){let l=oldN+p,U=pred[l],V=pred[l+1];if(!U.size||!V.size)continue;assert([...U].every(a=>!V.has(a)));let o;if(U.size>1&&V.size>1){assert.equal(U.size,2);assert.equal(V.size,2);let u=[...U],v=[...V],q=byEdge.get(key(u[0],v[0]));assert(q!==undefined&&u.every(a=>v.every(b=>byEdge.get(key(a,b))===q)));o=n+q;if(!markQ.has(q))markQ.set(q,p);}else {let a=U.values().next().value,b=V.values().next().value;o=U.size!==1?b:V.size!==1?a:Math.min(a,b);}owner[p]=owner[p+1]=o;}
 stats.withCore+=+(markQ.size>0);stats.coreSquares+=markQ.size;
 function path(a,target){let l=target,P=prev[a],route=[l],ce=[];while(l!==2*a){let [q,k]=P.get(l);ce.push(k);l=q;route.push(l);}route.reverse();ce.reverse();let own=route.map(l=>owner[vertOf(l,oldN)]);for(let l of route){let p=vertOf(l,oldN);if(p>=oldN){let mate=oldN+((p-oldN)^1),m=G.index.get(key(p,mate));assert.equal(edges[m].type,1);select.add(m);used.add(p);used.add(mate);}}return{route,ce,own};}
 for(let[q,p]of markQ){let square=Q[q],out=[];for(let a of [...square.A,...square.B]){let l=oldN+p,t=pred[l].has(a)?l:l^1;assert(pred[t].has(a));let{ce,own}=path(a,t),i=own.indexOf(n+q);assert(i>0&&own.slice(0,i).every(v=>v===a)&&own.slice(i).every(v=>v===n+q));let k=ce[i-1];out.push({a,k});for(let h=0;h<ce.length;h++)if(h!==i-1)select.add(ce[h]);}assert.equal(new Set(out.map(o=>o.k)).size,4);att.set(q,out);}
 for(let[a,b]of H){if(markQ.has(byEdge.get(key(a,b))))continue;let{ce,own}=path(a,2*b+1),i=own.indexOf(b);assert(i>0&&own.slice(0,i).every(v=>v===a)&&own.slice(i).every(v=>v===b));let k=ce[i-1];ordinary.push({a,b,k});for(let h=0;h<ce.length;h++)if(h!==i-1)select.add(ce[h]);}
 let qPairs=0,starPairs=0;for(let p of used)if((p-oldN)%2===0){let o=owner[p];if(o>=n){qPairs++;coreSize.set(o-n,(coreSize.get(o-n)||0)+1);}else starPairs++;}assert.equal(qPairs+starPairs,used.size/2);stats.corePairs+=qPairs;stats.starPairs+=starPairs;stats.ordinaryEdges+=ordinary.length;
 let uf=Array.from({length:n},(_,i)=>i),find0=a=>{while(uf[a]!==a)a=uf[a];return a;},tree=new Set;
 for(let type of [1,2])for(let k of select){let{a,b,type:ty}=edges[k];if(ty!==type)continue;assert(owner[a]>=0&&owner[a]===owner[b]);let x=find0(a),y=find0(b);if(x===y){assert(type!==1);continue;}uf[x]=y;tree.add(k);}
 let G0=Array.from({length:n},()=>[]);for(let k of tree){let{a,b}=edges[k];G0[a].push([b,k]);G0[b].push([a,k]);}
 let corner=new Map,marked=new Set,parent=new Map,rootChildren=0;
 const slot=(v,k,L=R[v])=>{let i=L.indexOf(k);assert(i>=0);for(let h=1;h<=L.length;h++){let w=L[(i+L.length-h)%L.length];if(oldEdges.includes(w))return v+':'+w;}throw Error('old root no scaffold dart');};
 for(let a=0;a<A;a++){let U=[a];parent.set(a,null);for(let v of U)for(let[w,k]of G0[v])if(!parent.has(w)){parent.set(w,v);U.push(w);if(v===a){rootChildren++;let c=slot(a,k);corner.set(w,c);marked.add(c);}else corner.set(w,corner.get(v));}}
 assert([...used].every(v=>owner[v]>=n||parent.has(v)));assert(marked.size<=rootChildren&&rootChildren<=starPairs);stats.cornerMarks+=marked.size;
 for(let[q,p]of markQ){let U=[p];parent.set(p,null);for(let v of U)for(let[w,k]of G0[v])if(!parent.has(w)){parent.set(w,v);U.push(w);}assert.equal(U.length,2*coreSize.get(q));}
 assert([...used].every(v=>parent.has(v)));for(let {k}of ordinary){let{x,y}={x:edges[k].a,y:edges[k].b};assert(x>=oldN||y>=oldN);assert(x>=oldN&&marked.has(corner.get(x))||y>=oldN&&marked.has(corner.get(y)));}
 let cross=[...ordinary.map(e=>e.k),...[...att.values()].flatMap(L=>L.map(e=>e.k))];assert.equal(new Set(cross).size,cross.length);let keep=new Set([...oldEdges,...tree,...cross]),V=new Set([...Array.from({length:oldN},(_,i)=>i),...used]),RR=R.map(L=>L.filter(k=>keep.has(k))),E=edges.map(e=>[e.a,e.b]);sphere(RR,E,V);
 let rep=Array.from({length:n},(_,i)=>i),find=a=>{while(rep[a]!==a)a=rep[a];return a;};
 for(let k of tree){let[x,y]=E[k].map(find);assert(x!==y&&owner[x]===owner[y]);if(y<oldN)[x,y]=[y,x];let X=RR[x],Y=RR[y],i=X.indexOf(k),j=Y.indexOf(k);assert(i>=0&&j>=0);RR[x]=X.slice(i+1).concat(X.slice(0,i),Y.slice(j+1),Y.slice(0,j));for(let e of RR[y])if(e!==k)E[e]=E[e].map(a=>a===y?x:a);rep[y]=x;V.delete(y);RR[y]=[];keep.delete(k);stats.ownerTrees++;}
 sphere(RR,E,V);assert.equal(V.size,oldN+markQ.size);for(let a=0;a<oldN;a++)assert(same(RR[a].filter(k=>oldEdges.includes(k)),R[a].filter(k=>oldEdges.includes(k))));
 for(let {a,b,k}of ordinary)assert.equal(key(...E[k]),key(a,b));
 let paidMatch=[],newCompare=new Set(ordinary.map(e=>e.k)),N=n;
 function add(a,b){let k=E.length;E.push([a,b]);return k;}
 for(let[q,p0]of markQ){let p=find(p0),S=Q[q],H=RR[p],L=H.map(k=>{let[a,b]=E[k];return a===p?b:a;});assert.equal(H.length,4);assert(new Set(L).size===4&&L.every(a=>S.A.includes(a)||S.B.includes(a)));let pattern=L.map(a=>+S.A.includes(a)),alt=pattern.every((a,i)=>a!==pattern[(i+1)%4]);if(alt){
   stats.altHubs++;stats.altCorePairs+=coreSize.get(q);assert(coreSize.get(q)>=2);let C=L.map((a,i)=>add(a,L[(i+1)%4]));for(let i=0;i<4;i++){let a=L[i],k=H[i],r=RR[a],j=r.indexOf(k);assert(j>=0);if(S.A.includes(a)){let c=slot(a,k,r);if(!marked.has(c))stats.addedAltCorners++;marked.add(c);}r.splice(j,1,C[i],C[(i+3)%4]);keep.delete(k);newCompare.add(C[i]);}
 }else{
   stats.nonaltHubs++;let i=pattern.findIndex((a,i)=>a===1&&!pattern[(i+3)%4]);assert(i>=0);let T=H.slice(i).concat(H.slice(0,i));assert(T.slice(0,2).every(k=>S.A.includes(E[k].find(a=>a!==p)))&&T.slice(2).every(k=>S.B.includes(E[k].find(a=>a!==p))));
   let x=N++,y=N++,m=add(x,y);RR[x]=[m,...T.slice(0,2)];RR[y]=[m,...T.slice(2)];for(let j=0;j<4;j++){let k=T[j];E[k]=E[k].map(a=>a===p?(j<2?x:y):a);newCompare.add(k);}paidMatch.push([x,y,m]);V.add(x);V.add(y);
 }
 V.delete(p);RR[p]=[];
 }
 sphere(RR,E,V);
 let comp=new Set([...oldEdges,...newCompare]);for(let c of marked){let[v,j]=c.split(':').map(Number),L=RR[v],h=L.indexOf(j),fan=[];assert(h>=0);for(let m=1;m<L.length;m++){let k=L[(h+m)%L.length];if(oldEdges.includes(k))break;fan.push(k);}if(!fan.length)continue;
  let p=N++,q=N++,e=add(v,q),m=add(p,q);comp.add(e);paidMatch.push([p,q,m]);let S=new Set(fan);RR[v]=L.map(k=>k===fan[0]?e:k).filter(k=>!S.has(k));RR[p]=[m,...fan];RR[q]=[e,m];for(let k of fan){assert(E[k].includes(v));E[k]=E[k].map(a=>a===v?p:a);}V.add(p);V.add(q);}
 assert(paidMatch.length<=used.size/2);stats.reconstructed+=paidMatch.length;stats.compressed+=+(paidMatch.length<used.size/2);sphere(RR,E,V);stats.physicalDarts+=2*(comp.size+paidMatch.length);
 let labels=new Map(Array.from({length:oldN},(_,i)=>[i,2*i]));paidMatch.forEach(([a,b],j)=>{labels.set(a,2*oldN+2*j);labels.set(b,2*oldN+2*j+1);});let AA=Array.from({length:2*(oldN+paidMatch.length)},()=>[]);for(let k of comp){let[a,b]=E[k].map(v=>labels.get(v));assert(a!==undefined&&b!==undefined);AA[a].push(b^1);AA[b].push(a^1);}
 let target=new Set([...oldEdges.map(k=>key(...E[k])),...H.map(e=>key(...e))]),actual=new Set;for(let a=0;a<oldN;a++){let U=[2*a],S=new Set(U);for(let v of U)for(let u of AA[v])if(!S.has(u)){S.add(u);U.push(u);}assert(!S.has(2*a+1));for(let b=a+1;b<oldN;b++)if(S.has(2*b+1))actual.add(key(a,b));}assert.equal(actual.size,target.size);assert([...actual].every(e=>target.has(e)));
 let repeat=new Set;for(let f of G.oldF){let S=new Set;for(let a of f)if(a<A){if(S.has(a))repeat.add(a);S.add(a);}}stats.repeatRoots+=repeat.size;
}
for(let z=0;z<24000;z++){let G=stock(z),P=proj(G);stats.stocks++;if(P.self){stats.self++;continue;}if(P.bad){stats.bad++;continue;}let S=squares(P.H,G.A);if(!S){stats.sharedSquares++;continue;}check(G,P,S);}
function planted(k,share,mode){let A=share?3*k+1:4*k,oldN=2*A,n=oldN,E=[],index=new Map,R=Array.from({length:oldN},()=>[]),inner=[];function add(a,b,type){let e=E.length,key0=key(a,b);assert(!index.has(key0));index.set(key0,e);E.push({a,b,type});return e;}
 for(let a=0;a<A;a++)inner.push(a,A+a);for(let i=0;i<inner.length;i++){let a=inner[i],b=inner[(i+1)%inner.length];add(a,b,0);}
 for(let i=0;i<inner.length;i++){let a=inner[i],next=inner[(i+1)%inner.length],prev=inner[(i+inner.length-1)%inner.length];R[a]=[index.get(key(a,next)),index.get(key(a,prev))];}
 let fan=Array.from({length:A},()=>[]),outer=Array.from({length:A},()=>[]),expect=[];
 for(let j=0;j<k;j++){let start=(share?3:4)*j,L=[start,start+1,start+2,start+3],alt=(j+mode)%2===0,t=alt?2:1,p=n;n+=2*t;let P=alt?[p+1,p+2,p+3,p]:[p+1,p+1,p,p];let U=L.map((v,i)=>{let e=add(v,P[i],2),dist=L.filter(a=>a!==v).map(a=>(a-v+A)%A);fan[v].push([e,(Math.min(...dist)+Math.max(...dist))/2]);return e;});
  if(alt){let f=add(p,p+1,1),g=add(p+2,p+3,1),x=add(p+1,p+2,2),y=add(p+3,p,2),H=[x,g,y,f];for(let i=0;i<4;i++)R[P[i]]=[H[(i+3)%4],U[i],H[i]];expect.push([L[0],L[1]],[L[0],L[3]],[L[2],L[1]],[L[2],L[3]]);}
  else{let m=add(p,p+1,1);R[p+1]=[m,U[0],U[1]];R[p]=[m,U[2],U[3]];expect.push([L[0],L[2]],[L[0],L[3]],[L[1],L[2]],[L[1],L[3]]);}
 }
 if(!share)for(let j=1;j<k;j++){let a=4*j-1,b=4*j,p=n;n+=2;let x=add(a,p,2),y=add(b,p+1,2),m=add(p,p+1,1);R[p]=[x,m];R[p+1]=[y,m];outer[a].push(x);outer[b].push(y);expect.push([a,b]);}
 for(let a=0;a<A;a++){fan[a].sort((x,y)=>x[1]-y[1]);R[a].splice(1,0,...fan[a].map(e=>e[0]));R[a].push(...outer[a]);}
 let G={A,n,oldN,edges:E,index,R,F:[inner,inner.slice().reverse()],oldF:[inner,inner.slice().reverse()]};sphere(R,E.map(e=>[e.a,e.b]),new Set(Array.from({length:n},(_,i)=>i)));let P=proj(G);assert.equal(P.self,0);assert.equal(P.bad,0);assert.equal(P.H.length,expect.length);let x=new Set(expect.map(e=>key(...e)));assert(P.H.every(e=>x.has(key(...e))));let S=squares(P.H,A);assert(S&&S.Q.length===k);stats.planted++;stats.stocks++;check(G,P,S);
}
stats.planted=0;for(let k=1;k<=60;k++)for(let sh of [false,true])for(let mode of [0,1])planted(k,sh,mode);
console.log(JSON.stringify(stats));
