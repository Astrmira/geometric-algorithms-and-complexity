'use strict';
const assert=require('node:assert/strict'),K=(a,b)=>a<b?a+','+b:b+','+a;
let seed=306251;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>5)%n;}
function cross(a,b,c,d){if(new Set([a,b,c,d]).size!==4)return false;let x=Math.min(a,b),y=Math.max(a,b);return (x<c&&c<y)!==(x<d&&d<y);}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],det=(a,b)=>a[0]*b[1]-a[1]*b[0],cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0;};
function rat(n,d){assert(d!==0n);return d>0n?[n,d]:[-n,-d];}
function it(P,a,b,c,d){let v=sub(P[b],P[a]),w=sub(P[d],P[c]),z=sub(P[c],P[a]);return [rat(det(z,w),det(v,w)),rat(det(z,v),det(v,w))];}
function half(v){return v[1]>0n||(v[1]===0n&&v[0]>=0n)?0:1;}
function angle(a,b){let h=half(a.v)-half(b.v);if(h)return h;let z=det(a.v,b.v);return z>0n?-1:z<0n?1:0;}
let T={assignments:0,physical:0,rotationDarts:0,pairChecks:0,unaryReject:0,extraReject:0,maxPairs:0};
function plan(n,E,geo){let R0=new Set(E.map(e=>K(...e))),has=(a,b)=>a!==b&&R0.has(K(a,b)),{P,ix,I}=geo,base=2*n,Q=E.map(([a,b])=>({a,b,id:ix.get(K(a,b)),L:[]})),X=[];
 for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++){let U=Q[i],V=Q[j];if(!cross(U.a,U.b,V.a,V.b))continue;let same=has(U.a,V.b)&&has(U.b,V.a),opp=has(U.a,V.a)&&has(U.b,V.b),opt=[];if(same)opt.push(0);if(opp)opt.push(1);assert(opt.length);let id=X.length;X.push({i,j,opt});U.L.push({id,t:I[U.id].get(V.id),second:false});V.L.push({id,t:I[V.id].get(U.id),second:true});}
 for(let i=0;i<Q.length;i++){let U=Q[i];if(!U.L.length){U.L.push({id:X.length,t:[1n,2n],second:false});X.push({i,j:-1,opt:[0]});}U.L.sort((x,y)=>cmp(x.t,y.t));}
 let N=base+2*X.length,choices=Array(X.length).fill(0);function build(verify){let E0=[],D=new Set,adj=Array.from({length:N},()=>[]),ports=Array.from({length:X.length},()=>[]),T0=Array.from({length:n},()=>[]),Rot=Array(N).fill(null);function edge(a,b,t){let k=K(a,b);assert(!D.has(k));D.add(k);E0.push([a,b,t]);if(t==='C'){adj[a].push(b);adj[b].push(a);}}
  for(let i=0;i<X.length;i++)edge(base+2*i,base+2*i+1,'M');const ent=({id,second})=>base+2*id+(second?choices[id]:0),mate=x=>base+((x-base)^1);
  for(let U of Q){let{a,b,L}=U,v=sub(P[b],P[a]),w=[-v[0],-v[1]];let prev=a;for(let k=0;k<L.length;k++){let z=L[k],t=ent(z),q=mate(t),next=k+1<L.length?ent(L[k+1]):b;edge(prev,t,'C');if(verify)ports[z.id].push({p:t,other:prev,v:w},{p:q,other:next,v});if(k+1===L.length)edge(q,b,'C');prev=q;}if(verify){T0[a].push({neighbor:ent(L[0]),target:b});T0[b].push({neighbor:mate(ent(L.at(-1))),target:a});}}
  let U=[];for(let a=0;a<n;a++){let L=adj[a].slice(),S=new Set(L);for(let i=0;i<L.length;i++)for(let v of adj[mate(L[i])])if(v>=base&&!S.has(v)){S.add(v);L.push(v);}if([...S].some(x=>S.has(mate(x)))){if(!verify)T.unaryReject++;return false;}U.push(S);}
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let actual=[...U[a]].some(x=>U[b].has(mate(x)));if(actual!==has(a,b)){if(!verify)T.extraReject++;return false;}if(verify)T.pairChecks++;}
  if(!verify)return true;
  for(let i=0;i<n;i++){edge(i,n+i,'F');edge(n+i,(i+1)%n,'F');Rot[n+i]=[(i+1)%n,i];let L=T0[i];L.sort((x,y)=>(x.target-i+n)%n-(y.target-i+n)%n);Rot[i]=[n+i,...L.map(x=>x.neighbor),n+(i+n-1)%n];}
  for(let i=0;i<X.length;i++){let p=base+2*i,q=p+1,L=ports[i];if(X[i].j<0){Rot[p]=[q,L.find(x=>x.p===p).other];Rot[q]=[p,L.find(x=>x.p===q).other];}else{L.sort(angle);let start=L.findIndex((x,j)=>x.p===p&&L[(j+3)%4].p===q);assert(start>=0);L=L.slice(start).concat(L.slice(0,start));assert.deepEqual(L.map(x=>x.p),[p,p,q,q]);Rot[p]=[q,L[0].other,L[1].other];Rot[q]=[p,L[2].other,L[3].other];}}
  let seen=new Set,count=0,F=0;for(let a=0;a<N;a++)for(let b of Rot[a]){assert(Rot[b].includes(a)&&D.has(K(a,b)));count++;let start=a+','+b;if(seen.has(start))continue;let i=a,j=b;F++;do{let k=i+','+j;assert(!seen.has(k));seen.add(k);let L=Rot[j],h=L.indexOf(i);[i,j]=[j,L[(h+1)%L.length]];}while(i+','+j!==start);}assert.equal(count,2*E0.length);assert.equal(seen.size,count);assert.equal(N-E0.length+F,2);T.physical++;T.rotationDarts+=count;T.maxPairs=Math.max(T.maxPairs,X.length);return{choices:choices.slice(),paid:X.length,edges:E0,rotation:Rot,forces:U.map(s=>[...s].sort((a,b)=>a-b)),crossings:X.map(x=>({i:x.i,j:x.j,opt:x.opt})),order:Q.map(q=>q.L.map(z=>z.id))};
 }
 function dfs(i){if(i===X.length){T.assignments++;return build(false);}for(let c of X[i].opt){choices[i]=c;if(dfs(i+1))return true;}return false;}
 if(dfs(0))return build(true);return null;
}
function graph(n,excluded){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!excluded.has(K(a,b)))E.push([a,b]);return E;}
function geometry(P){let n=P.length,E=graph(n,new Set),ix=new Map(E.map((e,i)=>[K(...e),i])),I=Array.from({length:E.length},()=>new Map);for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(cross(...E[i],...E[j])){let[a,b]=it(P,...E[i],...E[j]);assert(a[0]>0n&&a[0]<a[1]&&b[0]>0n&&b[0]<b[1]);I[i].set(j,a);I[j].set(i,b);}for(let M of I){let L=[...M.values()].sort(cmp);assert(L.every((t,i)=>i===0||cmp(t,L[i-1])>0));}return{P,ix,I};}
let H1=graph(6,new Set(['0,1','2,3','4,5'])),H0=graph(6,new Set(['0,5','1,2','3,4'])),P=Array.from({length:6},(_,i)=>[4n**BigInt(i),16n**BigInt(i)]),G1=geometry(P),G0=geometry(P.slice(1).concat(P.slice(0,1)));
let Y1=plan(6,H1,G1),Y0=plan(6,H0,G0);assert(Y1&&Y0);assert.equal(plan(6,H0,G1),null);assert.equal(plan(6,H1,G0),null);
const witness=(E,G,Y)=>({E,points:G.P.map(p=>p.map(String)),...Y,diameterOrder:cmp(G.I[G.ix.get('0,3')].get(G.ix.get('1,4')),G.I[G.ix.get('0,3')].get(G.ix.get('2,5')))});let W0=witness(H0,G0,Y0),W1=witness(H1,G1,Y1);assert.equal(W0.diameterOrder,1);assert.equal(W1.diameterOrder,-1);
console.log(JSON.stringify({T,W0,W1}));