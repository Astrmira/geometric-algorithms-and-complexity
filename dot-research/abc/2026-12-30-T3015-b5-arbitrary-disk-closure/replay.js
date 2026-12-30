'use strict';
const assert=require('node:assert/strict'),K=(a,b)=>a<b?a+','+b:b+','+a;
let seed=306251;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>5)%n;}
function cross(a,b,c,d){if(new Set([a,b,c,d]).size!==4)return false;let x=Math.min(a,b),y=Math.max(a,b);return (x<c&&c<y)!==(x<d&&d<y);}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],det=(a,b)=>a[0]*b[1]-a[1]*b[0],cmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0;};
function rat(n,d){assert(d!==0n);return d>0n?[n,d]:[-n,-d];}
function it(P,a,b,c,d){let v=sub(P[b],P[a]),w=sub(P[d],P[c]),z=sub(P[c],P[a]);return [rat(det(z,w),det(v,w)),rat(det(z,v),det(v,w))];}
let A={stocks:0,exhaustive:0,random:0,seeds:0,closed:0,closureAdds:0,closureChecks:0,closureMax:0,crosses:0,isolatedChords:0,paid:0,rotations:0,darts:0,faces:0,projection:0,sourceReach:0,geomAttempts:0,geomCrossings:0,geomNoTriple:0,badInput:0,strictAdds:0,maxN:0,maxPairs:0,geom:[],perN:{},example:null};
let data=new Map;
function geometry(n){if(data.has(n))return data.get(n);let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let ix=new Map(E.map((e,i)=>[K(...e),i]));
 for(let attempt=0;;attempt++){A.geomAttempts++;let x=0n,P=Array.from({length:n},()=>{x+=BigInt(1+rand(1000000));return[x,x*x];}),T=Array.from({length:E.length},()=>[]),I=Array.from({length:E.length},()=>new Map);
  for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(cross(...E[i],...E[j])){let[a,b]=it(P,...E[i],...E[j]);assert(a[0]>0n&&a[0]<a[1]&&b[0]>0n&&b[0]<b[1]);T[i].push(a);T[j].push(b);I[i].set(j,a);I[j].set(i,b);}
  let ok=true,total=0;for(let L of T){L.sort(cmp);total+=L.length;for(let i=1;i<L.length;i++)if(cmp(L[i-1],L[i])===0){ok=false;break;}if(!ok)break;}if(!ok)continue;
  assert.equal(total/2,n<4?0:n*(n-1)*(n-2)*(n-3)/24);A.geomCrossings+=total/2;A.geomNoTriple++;let q={P,E,ix,I};data.set(n,q);A.geom.push({n,attempts:attempt+1,x:P.map(p=>p[0].toString())});return q;
 }
}
function closure(n,E){let L=E.slice(),R=new Set(E.map(e=>e.join(',')));for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){let [a,b]=L[i],[c,d]=L[j];A.closureChecks++;if(cross(a,b,c,d))for(let e of [[a,d],[c,b]]){let k=e.join(',');if(!R.has(k)){R.add(k);L.push(e);}}}return{L,R};}
function half(v){return v[1]>0n||(v[1]===0n&&v[0]>=0n)?0:1;}
function angle(a,b){let h=half(a.v)-half(b.v);if(h)return h;let z=det(a.v,b.v);return z>0n?-1:z<0n?1:0;}
function build(C,E,exhaustive){let n=C.length,n0=2*n,{P,ix,I}=geometry(n),{L,R}=closure(n,E),Q=E.map(([a,b])=>({a,b,id:ix.get(K(a,b)),points:[]})),nodes=[],rot0=Array.from({length:n},()=>[]);let before=A.crosses;
 for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++){let X=Q[i],Y=Q[j];if(!cross(X.a,X.b,Y.a,Y.b))continue;let t=I[X.id].get(Y.id),u=I[Y.id].get(X.id);if(X.a>X.b)t=[t[1]-t[0],t[1]];if(Y.a>Y.b)u=[u[1]-u[0],u[1]];let id=nodes.length;nodes.push({cross:true,ports:[]});X.points.push({t,id});Y.points.push({t:u,id});A.crosses++;}
 for(let X of Q){if(!X.points.length){X.points.push({t:[1n,2n],id:nodes.length});nodes.push({cross:false,ports:[]});A.isolatedChords++;}X.points.sort((a,b)=>cmp(a.t,b.t));for(let i=1;i<X.points.length;i++)assert(cmp(X.points[i-1].t,X.points[i].t)<0);}
 const p=i=>n0+2*i,q=i=>n0+2*i+1,N=n0+2*nodes.length,Ephys=[],Cphys=[],Dphys=new Set,Rot=Array(N).fill(null);function edge(a,b,kind){let k=K(a,b);assert(!Dphys.has(k),k);Dphys.add(k);Ephys.push([a,b]);if(kind==='C')Cphys.push([a,b]);}
 for(let i=0;i<n;i++){edge(i,n+i,'R');edge(n+i,(i+1)%n,'R');Rot[n+i]=[(i+1)%n,i];}
 for(let i=0;i<nodes.length;i++)edge(p(i),q(i),'M');
 for(let X of Q){let {a,b,points}=X,T=points.map(z=>z.id),v=sub(P[b],P[a]),w=[-v[0],-v[1]];rot0[a].push({neighbor:p(T[0]),target:b});rot0[b].push({neighbor:q(T.at(-1)),target:a});edge(a,p(T[0]),'C');edge(q(T.at(-1)),b,'C');
  for(let k=0;k<T.length;k++){let id=T[k],u=k?q(T[k-1]):a,z=k+1<T.length?p(T[k+1]):b;if(k+1<T.length)edge(q(id),z,'C');nodes[id].ports.push({in:true,v:w,other:u},{in:false,v,other:z});}}
 for(let i=0;i<n;i++){let L=rot0[i];L.sort((a,b)=>(a.target-i+n)%n-(b.target-i+n)%n);Rot[i]=[n+i,...L.map(x=>x.neighbor),n+(i+n-1)%n];}
 for(let i=0;i<nodes.length;i++){let L=nodes[i].ports;if(nodes[i].cross){assert.equal(L.length,4);L.sort(angle);let start=L.findIndex((x,j)=>x.in&&!L[(j+3)%4].in);assert(start>=0);L=L.slice(start).concat(L.slice(0,start));assert.deepEqual(L.map(x=>x.in),[true,true,false,false]);Rot[p(i)]=[q(i),L[0].other,L[1].other];Rot[q(i)]=[p(i),L[2].other,L[3].other];}else{assert.equal(L.length,2);Rot[p(i)]=[q(i),L.find(x=>x.in).other];Rot[q(i)]=[p(i),L.find(x=>!x.in).other];}}
 let count=0;for(let i=0;i<N;i++){let r=Rot[i];assert(r&&r.length&&new Set(r).size===r.length);for(let j of r){assert(Dphys.has(K(i,j))&&Rot[j].includes(i));count++;}}assert.equal(count,2*Ephys.length);
 let seen=new Set,F=0;for(let u=0;u<N;u++)for(let v of Rot[u]){let start=u+','+v;if(seen.has(start))continue;let a=u,b=v;F++;do{let k=a+','+b;assert(!seen.has(k));seen.add(k);let r=Rot[b],i=r.indexOf(a);[a,b]=[b,r[(i+1)%r.length]];}while(a+','+b!==start);}assert.equal(seen.size,count);assert.equal(N-Ephys.length+F,2);A.darts+=count;A.faces+=F;A.rotations++;
 let adj=Array.from({length:N},()=>[]),mate=x=>n0+((x-n0)^1);for(let[a,b]of Cphys){adj[a].push(b);adj[b].push(a);}let U=[];
 for(let a=0;a<n0;a++){let Q=adj[a].slice(),S=new Set(Q);for(let i=0;i<Q.length;i++)for(let v of adj[mate(Q[i])])if(v>=n0&&!S.has(v)){S.add(v);Q.push(v);}for(let v of S)assert(!S.has(mate(v)));U.push(S);}
 for(let a=0;a<n0;a++)for(let b=a+1;b<n0;b++){let actual=[...U[a]].some(x=>U[b].has(mate(x))),want=a<n&&b<n&&C[a]!==C[b]&&R.has(C[a]?b+','+a:a+','+b);assert.equal(actual,want,JSON.stringify({C,E,L,a,b,actual,want}));A.projection++;}
 // Independent directed reach from source on the planarized straight arrangement,
 // no signed complement implementation used here.
 let G=Array.from({length:n+nodes.length},()=>[]);for(let X of Q){let T=[X.a,...X.points.map(x=>n+x.id),X.b];for(let i=1;i<T.length;i++)G[T[i-1]].push(T[i]);}
 for(let a=0;a<n;a++)if(C[a]===0){let Q=[a],S=new Set(Q);for(let i=0;i<Q.length;i++)for(let b of G[Q[i]])if(!S.has(b)){S.add(b);Q.push(b);}for(let b=0;b<n;b++)if(C[b]===1){assert.equal(S.has(b),R.has(a+','+b));A.sourceReach++;}}
 if(A.example===null&&L.length>E.length&&E.length>=3){A.example={C,E,closure:L,paid:nodes.length,crosses:A.crosses-before,edges:Ephys,rotation:Rot};}
 A.stocks++;A[exhaustive?'exhaustive':'random']++;A.seeds+=E.length;A.closed+=L.length;A.closureAdds+=L.length-E.length;A.closureMax=Math.max(A.closureMax,L.length-E.length);A.strictAdds+=+(L.length>E.length);A.paid+=nodes.length;A.maxPairs=Math.max(A.maxPairs,nodes.length);A.maxN=Math.max(A.maxN,n);A.perN[n]=(A.perN[n]||0)+1;assert(nodes.length<=E.length*(E.length-1)/2+E.length);
}
for(let n=2;n<=7;n++){let done=0;for(let c=0;c<1<<(n-1);c++){let C=Array.from({length:n},(_,i)=>i?c>>(i-1)&1:0),E=[];for(let a=0;a<n;a++)if(!C[a])for(let b=0;b<n;b++)if(C[b])E.push([a,b]);let all=1<<E.length;for(let b=0;b<all;b++){if(n===7&&rand(8)!==0&&b!==0&&b!==all-1)continue;build(C,E.filter((_,i)=>b>>i&1),n<=6);done++;}}}
for(let n=8;n<=18;n++)for(let rep=0;rep<150;rep++){let C=Array.from({length:n},()=>rand(2)),E=[];let prob=[2,3,4,6,10][rep%5];for(let a=0;a<n;a++)if(!C[a])for(let b=0;b<n;b++)if(C[b]&&rand(prob)===0)E.push([a,b]);build(C,E,false);}
console.log(JSON.stringify(A));