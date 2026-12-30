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
function check(n,E){let R=new Set(E.map(e=>K(...e))),has=(a,b)=>a!==b&&R.has(K(a,b)),fixed=Array.from({length:E.length},()=>[]);for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(cross(...E[i],...E[j])){let[a,b]=E[i],[c,d]=E[j],same=has(a,d)&&has(b,c),opposite=has(a,c)&&has(b,d);if(!same&&!opposite)return{status:'local-no'};if(same!==opposite){fixed[i].push({id:j,L:same?c:d,R:same?d:c});fixed[j].push({id:i,L:same?a:b,R:same?b:a});}}
 for(let q=0;q<E.length;q++){let F=fixed[q],adj=Array.from({length:F.length},()=>[]);for(let i=0;i<F.length;i++)for(let j=0;j<F.length;j++)if(i!==j&&!has(F[i].L,F[j].R))adj[j].push(i);let state=Array(F.length).fill(0),Q=[];function dfs(i){state[i]=1;Q.push(i);for(let j of adj[i]){if(state[j]===1)return Q.slice(Q.indexOf(j)).concat(j);if(!state[j]){let L=dfs(j);if(L)return L;}}Q.pop();state[i]=2;return null;}for(let i=0;i<F.length;i++)if(!state[i]){let c=dfs(i);if(c)return{status:'order-no',q,Q:E[q],F,adj,cycle:c.map(i=>F[i])};}let reach=Array.from({length:F.length},(_,i)=>{let U=[i],S=new Set(U);for(let k=0;k<U.length;k++)for(let j of adj[U[k]])if(!S.has(j)){S.add(j);U.push(j);}return S;});let[q0,q1]=E[q],inSide=(v,s)=>((q0<v&&v<q1)?0:1)===s;for(let i=0;i<F.length;i++)for(let j=0;j<F.length;j++)if(i!==j&&reach[i].has(j))for(let s=0;s<2;s++){let P=F[i],V=F[j],po=inSide(P.L,s)?P.L:P.R,pi=po===P.L?P.R:P.L,vo=inSide(V.L,s)?V.L:V.R,vi=vo===V.L?V.R:V.L,qp=po===P.L?q1:q0,qv=vo===V.L?q1:q0,rank=x=>s===0?(x-q0+n)%n:(q0-x+n)%n;if(!has(pi,vi)&&(!has(qp,vo)||!has(qv,po))&&rank(po)>rank(vo))return{status:'suffix-no',q,Q:E[q],F,adj,i,j,s,po,pi,vo,vi,qp,qv};}}

 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j]))for(let k=j+1;k<E.length;k++)if(cross(...E[i],...E[k])&&cross(...E[j],...E[k])){let Z=[E[i],E[j],E[k]];for(let mask=0;mask<8;mask++){let A=Z.map((e,i)=>e[mask>>i&1]),B=Z.map((e,i)=>e[1-(mask>>i&1)]);if(has(A[0],A[1])||has(A[0],A[2])||has(A[1],A[2]))continue;for(let p=0;p<3;p++)for(let q=p+1;q<3;q++)if(has(B[p],B[q]))for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)if(cross(Math.min(A[a],A[b]),Math.max(A[a],A[b]),B[p],B[q]))return{status:'fan-no',A,B,conflict:[B[p],B[q]],cut:[A[a],A[b]]};}}
 return{status:'surv'};}
function multipartite(n,E){let R=new Set(E.map(e=>K(...e))),non=(a,b)=>a===b||!R.has(K(a,b));for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(non(i,j))for(let k=0;k<n;k++)if(non(j,k)&&!non(i,k))return false;return true;}

let T={n:{},graphs:0,localNo:0,orderNo:0,suffixNo:0,fanNo:0,pass:0,straightFail:0,assignments:0,physical:0,rotationDarts:0,pairChecks:0,unaryReject:0,extraReject:0,maxPairs:0,failures:[],examples:[]};
function makeGeom(n,desired){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let ix=new Map(E.map((e,i)=>[K(...e),i]));
 for(let attempt=0;;attempt++){let x=0n,P=Array.from({length:n},()=>{x+=BigInt(1+rand(1000));return[x,x*x];}),I=Array.from({length:E.length},()=>new Map),T0=Array.from({length:E.length},()=>[]);for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(cross(...E[i],...E[j])){let[a,b]=it(P,...E[i],...E[j]);I[i].set(j,a);I[j].set(i,b);T0[i].push(a);T0[j].push(b);}if(T0.some(L=>{L.sort(cmp);return L.some((t,i)=>i>0&&cmp(t,L[i-1])===0);}))continue;
  if(n===6&&desired!==undefined){let i=ix.get('0,3'),j=ix.get('1,4'),k=ix.get('2,5'),ord=cmp(I[i].get(j),I[i].get(k))>0?1:0;if(ord!==desired)continue;}return{P,ix,I};}
}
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
  let seen=new Set,count=0,F=0;for(let a=0;a<N;a++)for(let b of Rot[a]){assert(Rot[b].includes(a)&&D.has(K(a,b)));count++;let start=a+','+b;if(seen.has(start))continue;let i=a,j=b;F++;do{let k=i+','+j;assert(!seen.has(k));seen.add(k);let L=Rot[j],h=L.indexOf(i);[i,j]=[j,L[(h+1)%L.length]];}while(i+','+j!==start);}assert.equal(count,2*E0.length);assert.equal(seen.size,count);assert.equal(N-E0.length+F,2);T.physical++;T.rotationDarts+=count;T.maxPairs=Math.max(T.maxPairs,X.length);return{choices:choices.slice(),paid:X.length};
 }
 function dfs(i){if(i===X.length){T.assignments++;if(T.assignments>cap)throw 'cap';return build(false);}for(let c of X[i].opt){choices[i]=c;if(dfs(i+1))return true;}return false;}
 if(dfs(0))return build(true);return null;
}

function planSmart(n,E,geo){let R0=new Set(E.map(e=>K(...e))),has=(a,b)=>a!==b&&R0.has(K(a,b)),{P,ix,I}=geo,base=2*n,Q=E.map(([a,b])=>({a,b,id:ix.get(K(a,b)),L:[]})),X=[];
 for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++){let U=Q[i],V=Q[j];if(!cross(U.a,U.b,V.a,V.b))continue;let same=has(U.a,V.b)&&has(U.b,V.a),opp=has(U.a,V.a)&&has(U.b,V.b),opt=[];if(same)opt.push(0);if(opp)opt.push(1);assert(opt.length);let id=X.length;X.push({i,j,opt});U.L.push({id,t:I[U.id].get(V.id),second:false});V.L.push({id,t:I[V.id].get(U.id),second:true});}
 for(let i=0;i<Q.length;i++){let U=Q[i];if(!U.L.length){U.L.push({id:X.length,t:[1n,2n],second:false});X.push({i,j:-1,opt:[0]});}U.L.sort((x,y)=>cmp(x.t,y.t));}
 let N=base+2*X.length,choices=X.map(x=>x.opt.length===1?x.opt[0]:-1);function build(verify){let E0=[],D=new Set,adj=Array.from({length:N},()=>[]),ports=Array.from({length:X.length},()=>[]),T0=Array.from({length:n},()=>[]),Rot=Array(N).fill(null);function edge(a,b,t){let k=K(a,b);assert(!D.has(k));D.add(k);E0.push([a,b,t]);if(t==='C'){adj[a].push(b);adj[b].push(a);}}
  for(let i=0;i<X.length;i++)edge(base+2*i,base+2*i+1,'M');const ent=({id,second})=>base+2*id+(second?choices[id]:0),mate=x=>base+((x-base)^1);
  for(let U of Q){let{a,b,L}=U,v=sub(P[b],P[a]),w=[-v[0],-v[1]];let prev=a;for(let k=0;k<L.length;k++){let z=L[k],t=ent(z),q=mate(t),next=k+1<L.length?ent(L[k+1]):b;edge(prev,t,'C');if(verify)ports[z.id].push({p:t,other:prev,v:w},{p:q,other:next,v});if(k+1===L.length)edge(q,b,'C');prev=q;}if(verify){T0[a].push({neighbor:ent(L[0]),target:b});T0[b].push({neighbor:mate(ent(L.at(-1))),target:a});}}
  let U=[];for(let a=0;a<n;a++){let L=adj[a].slice(),S=new Set(L);for(let i=0;i<L.length;i++)for(let v of adj[mate(L[i])])if(v>=base&&!S.has(v)){S.add(v);L.push(v);}if([...S].some(x=>S.has(mate(x)))){if(!verify)T.unaryReject++;return false;}U.push(S);}
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let actual=[...U[a]].some(x=>U[b].has(mate(x)));if(actual!==has(a,b)){if(!verify)T.extraReject++;return false;}if(verify)T.pairChecks++;}
  if(!verify)return true;
  for(let i=0;i<n;i++){edge(i,n+i,'F');edge(n+i,(i+1)%n,'F');Rot[n+i]=[(i+1)%n,i];let L=T0[i];L.sort((x,y)=>(x.target-i+n)%n-(y.target-i+n)%n);Rot[i]=[n+i,...L.map(x=>x.neighbor),n+(i+n-1)%n];}
  for(let i=0;i<X.length;i++){let p=base+2*i,q=p+1,L=ports[i];if(X[i].j<0){Rot[p]=[q,L.find(x=>x.p===p).other];Rot[q]=[p,L.find(x=>x.p===q).other];}else{L.sort(angle);let start=L.findIndex((x,j)=>x.p===p&&L[(j+3)%4].p===q);assert(start>=0);L=L.slice(start).concat(L.slice(0,start));assert.deepEqual(L.map(x=>x.p),[p,p,q,q]);Rot[p]=[q,L[0].other,L[1].other];Rot[q]=[p,L[2].other,L[3].other];}}
  let seen=new Set,count=0,F=0;for(let a=0;a<N;a++)for(let b of Rot[a]){assert(Rot[b].includes(a)&&D.has(K(a,b)));count++;let start=a+','+b;if(seen.has(start))continue;let i=a,j=b;F++;do{let k=i+','+j;assert(!seen.has(k));seen.add(k);let L=Rot[j],h=L.indexOf(i);[i,j]=[j,L[(h+1)%L.length]];}while(i+','+j!==start);}assert.equal(count,2*E0.length);assert.equal(seen.size,count);assert.equal(N-E0.length+F,2);T.physical++;T.rotationDarts+=count;T.maxPairs=Math.max(T.maxPairs,X.length);return{choices:choices.slice(),paid:X.length};
 }

 function partial(){T.partialCalls=(T.partialCalls||0)+1;let adj=Array.from({length:N},()=>[]),mat=x=>base+((x-base)^1),en=z=>z.second&&choices[z.id]<0?null:base+2*z.id+(z.second?choices[z.id]:0),add=(a,b)=>{if(a!==null&&b!==null){adj[a].push(b);adj[b].push(a);}};
  for(let {a,b,L}of Q){let prev=a;for(let k=0;k<L.length;k++){let p=en(L[k]),q=p===null?null:mat(p);add(prev,p);if(k+1===L.length)add(q,b);prev=q;}}
  let S=[];for(let a=0;a<n;a++){let L=adj[a].slice(),U=new Set(L);for(let k=0;k<L.length;k++)for(let v of adj[mat(L[k])])if(v>=base&&!U.has(v)){U.add(v);L.push(v);}if([...U].some(v=>U.has(mat(v))))return false;S.push(U);}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!has(a,b)&&[...S[a]].some(v=>S[b].has(mat(v))))return false;return true;}
 let dep=Array.from({length:X.length},()=>[]);for(let {L}of Q)for(let k=0;k<L.length;k++)if(L[k].second){let p=k?L[k-1]:null,q=k+1<L.length?L[k+1]:null;dep[L[k].id]=[p&&p.second?p.id:-1,q&&q.second?q.id:-1];}
 let nodes=0;function dfs(){if(++nodes>1000000){T.capSmart=(T.capSmart||0)+1;return false;}let U=choices.flatMap((c,i)=>c<0?[i]:[]);if(!U.length){T.assignments++;return build(false);}let id=U.reduce((a,b)=>dep[a].filter(x=>x<0||choices[x]>=0).length>=dep[b].filter(x=>x<0||choices[x]>=0).length?a:b);
  // Unit consistency propagation: if a crossing currently allows only one choice, fix it first.
  let best=null;for(let j of U){let viable=[];for(let c of X[j].opt){choices[j]=c;if(partial())viable.push(c);choices[j]=-1;}if(!viable.length){T.partialPrune=(T.partialPrune||0)+1;return false;}if(viable.length===1){best=[j,viable];break;}if(j===id)best=[j,viable];}
  if(!best)throw Error('no variable picked');let [j,L]=best;for(let c of L){choices[j]=c;if(dfs())return true;choices[j]=-1;}return false;} if(partial()&&dfs())return build(true);return null;
}


let cap=1e9,n=7,P=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)P.push([a,b]);let ix=new Map(P.map((e,i)=>[K(...e),i])),rules=[];for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)if(cross(...P[i],...P[j])){let[a,b]=P[i],[c,d]=P[j];rules.push([(1<<i)|(1<<j),(1<<ix.get(K(a,c)))|(1<<ix.get(K(b,d))),(1<<ix.get(K(a,d)))|(1<<ix.get(K(b,c)))]);}
let G=Array.from({length:24},()=>makeGeom(n)),stats={graphs:0,localNo:0,orderNo:0,suffixNo:0,fanNo:0,yes:0,plain:0,smart:0,per:[]};
for(let k=0;k<=21;k++){let z={k,all:0,localNo:0,orderNo:0,suffixNo:0,fanNo:0,yes:0};let mask=k?(1<<k)-1:0;while(mask<1<<P.length){z.all++;stats.graphs++;let local=rules.every(([a,b,c])=>(mask&a)!==a||(mask&b)===b||(mask&c)===c);
 if(!local){stats.localNo++;z.localNo++;}else{let E=P.filter((_,i)=>mask>>i&1),q=check(n,E);if(q.status!=='surv'){let p=q.status.replace('-n','N');assert(p!=='localNo');stats[p]++;z[p]++;}else{let yes=null;cap=T.assignments+2000;for(let g of G){yes=k<=16?plan(n,E,g):planSmart(n,E,g);if(yes)break;}assert(yes,JSON.stringify({E,k}));stats.yes++;z.yes++;stats[k<=16?'plain':'smart']++;}}
 if(!k)break;let x=mask&-mask,y=mask+x;mask=(((mask&~y)/x)>>1)|y;}
 stats.per.push(z);}
 assert.equal(stats.graphs,1<<21);assert.equal(stats.yes+stats.localNo+stats.orderNo+stats.suffixNo+stats.fanNo,stats.graphs);assert.equal(T.physical,stats.yes);assert(!(T.capSmart||0));console.log(JSON.stringify({stats,T,geometry:G.map(g=>g.P.map(x=>x[0].toString()))}));