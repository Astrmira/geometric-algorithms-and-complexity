'use strict';const assert=require('assert/strict'),K=(a,b)=>a<b?a+','+b:b+','+a,cross=(a,b,c,d)=>new Set([a,b,c,d]).size===4&&((a<c&&c<b)!==(a<d&&d<b)),pc=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
let T={stocks:0,additions:0,dualBuilds:0,faceVectors:0,dualSideVisits:0,allPairs:0,distanceChecks:0,maxFaces:0,newCrosses:0,cuts:0,preservation:0,rotationDarts:0,maxN:0,templates:0,templateBits:0};
let seed=820967;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>7)%n;}
function shuffle(L){let A=L.slice();for(let i=0;i<A.length;i++){let j=i+rnd(A.length-i);[A[i],A[j]]=[A[j],A[i]];}return A;}
function state(n){
 let E=[],F=[Array.from({length:n},(_,v)=>[v,n+v]).flat()],frame=F[0].slice(),Q=[],owner=new Map,C=new Map,nextId=2*n;
 function dual(){
  let edgeIndex=new Map,adj=F.map(()=>[]),side=F.map(()=>0n);
  for(let i=0;i<F.length;i++){assert.equal(new Set(F[i]).size,F[i].length);for(let j=0;j<F[i].length;j++){let a=F[i][j],b=F[i][(j+1)%F[i].length],key=K(a,b);if(!edgeIndex.has(key))edgeIndex.set(key,{a,b,list:[]});edgeIndex.get(key).list.push(i);}}
  for(let [key,{a,b,list}]of edgeIndex){assert(list.length===1||list.length===2);if(list.length===2){let[u,v]=list,j=owner.get(key);assert(j!==undefined);adj[u].push({v,j,a,b});adj[v].push({v:u,j,a,b});}else assert(!owner.has(key));}
  for(let j=0;j<E.length;j++){let a=E[j][0],P=edgeIndex.get(K(a,n+a));assert.equal(P.list.length,1);let U=P.list.slice(),seen=new Set(U);for(let i=0;i<U.length;i++)for(let z of adj[U[i]])if(z.j!==j&&!seen.has(z.v)){seen.add(z.v);U.push(z.v);}assert(U.length>0&&U.length<F.length);for(let i of U)side[i]|=1n<<BigInt(j);T.dualSideVisits+=U.length;}
  let M=new Map(side.map((s,i)=>[s,i]));assert.equal(M.size,F.length);T.dualBuilds++;T.faceVectors+=M.size;T.maxFaces=Math.max(T.maxFaces,F.length);return{adj,side,M,edgeIndex};
 }
 function distances(D,i,all=false){let p=Array(F.length).fill(-1),pred=Array(F.length),A=[i];p[i]=0;for(let u of A)for(let z of shuffle(D.adj[u]))if(p[z.v]===-1){p[z.v]=p[u]+1;pred[z.v]={u,...z};A.push(z.v);}assert.equal(A.length,F.length);for(let j=0;j<F.length;j++)assert.equal(p[j],pc(D.side[j]^D.side[i]));T.distanceChecks+=F.length;if(all)T.allPairs+=F.length;return{p,pred};}
 function rootMask(a,b,first){let s=0n;for(let j=0;j<E.length;j++){let[c,d]=E[j],x=first?a:b,y=first?b:a;if(x===c||x===d)x=y;assert(x!==c&&x!==d);if(c<x&&x<d)s|=1n<<BigInt(j);}return s;}
 function cut(a,b,path,D){
  let faces=[F[path[0].u],...path.map(z=>F[z.v])];if(!path.length)throw Error('empty path supplied directly');return split(a,b,path,faces,D);
 }
 function split(a,b,path,faces,D){
  assert.equal(new Set(faces).size,faces.length);let i=E.length,vs=[a],changed=[];
  for(let z of path){let {a:u,b:v,j}=z,key=K(u,v),record=D.edgeIndex.get(key);assert.equal(owner.get(key),j);assert.equal(record.list.length,2);let x=nextId++;vs.push(x);C.set(x,[j,i]);changed.push(j);
   for(let k of record.list){let f=F[k],p=f.indexOf(u);assert(p>=0);let q=(p+1)%f.length;assert(f[q]===v||f[(p+f.length-1)%f.length]===v);f.splice(f[q]===v?q:p,0,x);}
   let A=Q[j],pos=A.indexOf(u),q=A.indexOf(v);assert.equal(Math.abs(pos-q),1);A.splice(Math.max(pos,q),0,x);owner.delete(key);owner.set(K(u,x),j);owner.set(K(x,v),j);T.newCrosses++;
  }
  vs.push(b);for(let k=0;k+1<vs.length;k++){let f=faces[k],u=vs[k],v=vs[k+1],p=f.indexOf(u),q=f.indexOf(v);assert(p>=0&&q>=0&&p!==q);let A=[],B=[];for(let t=p;;t=(t+1)%f.length){A.push(f[t]);if(t===q)break;}for(let t=q;;t=(t+1)%f.length){B.push(f[t]);if(t===p)break;}assert(A.length>=3&&B.length>=3);let ind=F.indexOf(f);assert(ind>=0);F.splice(ind,1,A,B);owner.set(K(u,v),i);T.cuts++;}
  E.push([a,b]);Q.push(vs);T.additions++;
 }
 function add(a,b,G=null,full=false){
  let old=Q.map(A=>A.slice()),D=dual(),start=rootMask(a,b,true),end=rootMask(a,b,false),s=D.M.get(start),t=D.M.get(end);assert(s!==undefined&&t!==undefined);assert(F[s].includes(a)&&F[t].includes(b));
  if(full)for(let k=0;k<F.length;k++)distances(D,k,true);
  let need=E.flatMap((e,j)=>cross(a,b,...e)?[j]:[]);assert.equal(need.length,pc(start^end));
  let path=[];
  if(G){let c=G.ix.get(K(a,b)),order=need.slice().sort((j,k)=>G.cmp(G.I[c].get(G.ix.get(K(...E[j]))),G.I[c].get(G.ix.get(K(...E[k])))));let prev=s,mask=start;
   for(let j of order){let d=G.ix.get(K(...E[j])),t0=G.I[d].get(c),A=Q[j],slot=0;for(let k=1;k<A.length-1;k++){let ids=C.get(A[k]),other=ids[0]===j?ids[1]:ids[0],u=G.I[d].get(G.ix.get(K(...E[other])));assert(u);if(G.cmp(u,t0)<0)slot++;}
    let u=A[slot],v=A[slot+1];mask^=1n<<BigInt(j);let q=D.M.get(mask);assert(q!==undefined);let z=D.adj[prev].find(z=>z.v===q&&K(z.a,z.b)===K(u,v));assert(z);path.push({u:prev,...z});prev=q;
   }assert.equal(prev,t);
  }else{let {p,pred}=distances(D,s),v=t;while(v!==s){let z=pred[v];assert(z);path.push(z);v=z.u;}path.reverse();assert.equal(path.length,p[t]);}
  assert.deepEqual(path.map(z=>z.j).sort((a,b)=>a-b),need.slice().sort((a,b)=>a-b));let f0=path.length?[F[s],...path.map(z=>F[z.v])]:[F[s]];assert(path.every((z,k)=>k===0||z.u===path[k-1].v));split(a,b,path,f0,D);
  for(let j=0;j<old.length;j++){let S=new Set(old[j]);assert.deepEqual(Q[j].filter(x=>S.has(x)),old[j]);T.preservation++;}
  for(let j=0;j<E.length-1;j++){let S=new Set(Q[j].slice(1,-1)),k=Q.at(-1).slice(1,-1).filter(x=>S.has(x));assert.equal(k.length,cross(a,b,...E[j])?1:0);}
 }
 function validate(){
  let D=dual();assert.equal(F.length,1+E.length+C.size);let next=new Map,deg=Array(nextId).fill(0);for(let f of F.concat([frame.slice().reverse()]))for(let i=0;i<f.length;i++){let a=f[(i+f.length-1)%f.length],b=f[i],c=f[(i+1)%f.length];assert(!next.has(a+','+b));next.set(a+','+b,c);deg[b]++;}
  function walk(v,s){let L=[],a=s;do{L.push(a);a=next.get(a+','+v);assert(a!==undefined&&L.length<=deg[v]);}while(a!==s);assert.equal(L.length,deg[v]);return L;}
  for(let v=0;v<n;v++){let A=[n+v,...E.map((e,i)=>[e[0]===v?e[1]:e[1]===v?e[0]:-1,i]).filter(x=>x[0]>=0).sort((x,y)=>(x[0]-v+n)%n-(y[0]-v+n)%n).map(([a,i])=>E[i][0]===v?Q[i][1]:Q[i].at(-2)),n+(v+n-1)%n],R=walk(v,A[0]);assert.deepEqual([R[0],...R.slice(1).reverse()],A);}
  for(let [v,ids]of C){let A=ids.flatMap(i=>{let j=Q[i].indexOf(v);return[[E[i][0],Q[i][j-1]],[E[i][1],Q[i][j+1]]];}).sort((x,y)=>x[0]-y[0]).map(x=>x[1]),R=walk(v,A[0]);assert.deepEqual([R[0],...R.slice(1).reverse()],A);}
  T.rotationDarts+=next.size;assert.equal(next.size,2*(owner.size+frame.length));return D;
 }
 function diameterBit(offset){let I=E.findIndex(([a,b])=>a===offset&&b===offset+3),J=E.findIndex(([a,b])=>a===offset+1&&b===offset+4),L=E.findIndex(([a,b])=>a===offset+2&&b===offset+5),R=Q[I].slice(1,-1).map(v=>C.get(v).find(x=>x!==I));assert(R.includes(J)&&R.includes(L));return Number(R.indexOf(J)<R.indexOf(L));}
 return{add,validate,diameterBit,E};
}
function geom(P,offset){let n=P.length,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a+offset,b+offset]);let ix=new Map(E.map((e,i)=>[K(...e),i])),I=E.map(()=>new Map);
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],det=(a,b)=>a[0]*b[1]-b[0]*a[1],r=(a,b)=>b>0n?[a,b]:[-a,-b],cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(cross(...E[i],...E[j])){let[a,b,c,d]=E[i].concat(E[j]).map(v=>P[v-offset]),v=sub(b,a),w=sub(d,c),z=sub(c,a);I[i].set(j,r(det(z,w),det(v,w)));I[j].set(i,r(det(z,v),det(v,w)));}
 return{ix,I,cmp};
}
for(let n=3;n<=10;n++){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let k=0;k<(n<=7?16:8);k++){let S=state(n);for(let [a,b]of shuffle(E))S.add(a,b,null,n<=7);S.validate();T.stocks++;T.maxN=Math.max(T.maxN,n);}}
for(let r=1;r<=2;r++)for(let mask=0;mask<1<<r;mask++){let n=6*r,S=state(n),wanted=new Set;for(let h=0;h<r;h++){let bit=mask>>h&1,off=6*h,P=Array.from({length:6},(_,i)=>[4n**BigInt(i),16n**BigInt(i)]);if(!bit)P=P.slice(1).concat(P.slice(0,1));let G=geom(P,off),no=new Set(bit?['0,1','2,3','4,5']:['0,5','1,2','3,4']);for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if(!no.has(K(a,b))){S.add(a+off,b+off,G,false);wanted.add(K(a+off,b+off));}}
 // Every old block arc order is retained while arbitrary missing/interblock arcs are inserted.
 let missing=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!wanted.has(K(a,b)))missing.push([a,b]);for(let [a,b]of shuffle(missing))S.add(a,b);
 S.validate();for(let h=0;h<r;h++){assert.equal(S.diameterBit(6*h),mask>>h&1);T.templateBits++;}T.templates++;T.maxN=Math.max(T.maxN,n);
}
console.log(JSON.stringify(T));