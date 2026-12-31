'use strict';
const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
function frac(n,d=1n){if(d<0){n=-n;d=-d}let a=n<0?-n:n,b=d;while(b){let c=a%b;a=b;b=c}return [n/a,d/a]}
function add(a,b){return frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
function mul(a,b){return frac(a[0]*b[0],a[1]*b[1])}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
const fmt=a=>a.join('/');
let rng=0x849f135e;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
const cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));
function prepare(n){
 for(let trial=0;;trial++){
  let tt=[BigInt(1+rnd(20))];for(let i=1;i<2*n+1;i++)tt.push(tt.at(-1)+BigInt(1+rnd(100)));
  let t=Array.from({length:n},(_,i)=>tt[2*i]),pts=new Map,C=new Map,success=true;
  for(let a=0;a<n;a++)for(let c=a+1;c<n;c++)for(let b=c+1;b<n;b++)for(let d=b+1;d<n;d++){
   let x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);
   if(pts.has(key)){success=false;break}let p={x,y,id:n+pts.size};pts.set(key,p);C.set([a,c,b,d].join(','),p);
  }
  if(success){let byid=new Map([...pts.values()].map(x=>[x.id,x]));return {t,tt,C,byid,trial}}
 }
}
function cp(M,a,b,c,d){let [w,x,y,z]=[a,b,c,d].sort((u,v)=>u-v);let p=M.C.get([w,x,y,z].join(','));ck(p);return p}


function greedyPrepare(n){
 let p=[];
 function collect(t){let C=new Map,pts=new Map,m=t.length;
  for(let a=0;a<m;a++)for(let c=a+1;c<m;c++)for(let b=c+1;b<m;b++)for(let d=b+1;d<m;d++){
   let x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),k=fmt(x)+':'+fmt(y);if(pts.has(k))return null;let z={x,y,id:n+pts.size};pts.set(k,z);C.set([a,c,b,d].join(','),z);
  }
  return {C,byid:new Map([...pts.values()].map(x=>[x.id,x]))}
 }
 for(let i=0;i<n;i++){let t=i?p.at(-1)+2n:2n,ok=false;for(let j=0;j<=1+i**5*15;j++,t+=2n){if(collect([...p,t])){p.push(t);ok=true;break}}ck(ok,'finite excluded roots')}
 let tt=p.flatMap(x=>[x,x+1n]);tt.push(p.at(-1)+2n);return {t:p,tt,...collect(p)};
}

function brRotationWitness(n,G,verifyRotation=true,learn=false){
 let {E,C,L,sign}=G,pairs=[],D=[],R=new Map,arms=new Map,oldFans=Array.from({length:n},()=>[]);let h=C.length;
 const push=(v,a,w)=>{let z=arms.get(v)||[];z.push([a,w]);arms.set(v,z)};
 for(let i=0;i<E.length;i++){let [a,b]=E[i],Q=L[i].map(k=>({v:n+k,s:C[k][0]===i?0:sign[k]}));if(!Q.length)Q.push({v:n+h++,s:0});
  let Z=[{v:a,s:0},...Q,{v:b,s:1}];oldFans[a].push([b,Z[1].v]);oldFans[b].push([a,Z[Z.length-2].v]);
  for(let j=1;j<Z.length-1;j++){let v=Z[j].v;push(v,a,Z[j-1].v);push(v,b,Z[j+1].v)}
  for(let j=1;j<Z.length;j++)D.push([Z[j-1].v,Z[j-1].s,Z[j].v,1-Z[j].s])
 }
 let N=n+h,lookup=new Map,key=(a,b)=>a<b?a+','+b:b+','+a;
 for(let e of D){let [a,p,b,q]=e,k=key(a,b);ck(!lookup.has(k));lookup.set(k,e)}
 const s=(a,b)=>{let e=lookup.get(key(a,b));ck(e);return e[0]===a?e[1]:e[3]};
 const port=(a,b)=>a<n||a>=N?'o'+a:'h'+a+':'+s(a,b),neg=x=>x.startsWith('o')?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0');
 let O=new Map;
 function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let [a,p,b,q]of D){let u=port(a,b),v=port(b,a);arc(u,neg(v));arc(v,neg(u))}
 let H=new Set(E.map(e=>e.join(','))),reaches=0,learned=[];for(let i=0;i<n;i++){let Q=['o'+i],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let j=0;j<n;j++){let got=S.has('z'+j),want=i!==j&&H.has(key(i,j));if(learn?got&&i===j:got!==want)return {ok:false,a:i,b:j,got,want};if(got&&i<j)learned.push([i,j]);reaches+=+got}}
 if(!verifyRotation)return {ok:true,hidden:h,reaches:reaches/2};
 let rot={},bd=[];
 for(let v=0;v<n;v++){let prev=N+(v+n-1)%n,next=N+v,L=oldFans[v].sort((a,b)=>((a[0]-v+n)%n)-((b[0]-v+n)%n)).map(x=>port(x[1],v));rot['o'+v]=['o'+prev,'o'+next,...L];rot['o'+next]=['o'+v,'o'+((v+1)%n)];bd.push('o'+v,'o'+next)}
 for(let v=n;v<N;v++){let L=arms.get(v).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);ck(new Set(L).size===L.length);let i=L.findIndex((w,j)=>s(v,w)===0&&s(v,L[(j+L.length-1)%L.length])===1);ck(i>=0);let B=L.slice(i).concat(L.slice(0,i)),X=B.filter(w=>s(v,w)===0),Y=B.filter(w=>s(v,w)===1);ck(X.length&&Y.length&&B.join()===X.concat(Y).join(),'noncontiguous');
  rot['h'+v+':0']=X.map(w=>port(w,v)).concat('h'+v+':1');rot['h'+v+':1']=Y.map(w=>port(w,v)).concat('h'+v+':0');pairs.push(['h'+v+':0','h'+v+':1'])
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(D.length+h+bd.length)&&Object.keys(rot).length-darts/2+F.length===2,'abstract flipped Euler');ck(F.some(Z=>Z.length===bd.length&&Z.every(v=>bd.includes(v))),'fixed outer');
 return {ok:true,hidden:h,reaches:reaches/2,darts,D,rot,learned}
}



function detBig(A){A=A.map(Z=>Z.slice());let n=A.length,sign=1n,prev=1n;for(let k=0;k<n-1;k++){let r=k;while(r<n&&A[r][k]===0n)r++;if(r===n)return 0n;if(r!==k){[A[r],A[k]]=[A[k],A[r]];sign=-sign}let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let x=A[i][j]*p-A[i][k]*A[k][j];ck(x%prev===0n,'Bareiss');A[i][j]=x/prev}for(let i=k+1;i<n;i++)A[i][k]=0n;prev=p}return n?sign*A[n-1][n-1]:1n}
function positroidCase(n,E,color,M,details=false){
 let A=[],B=[];for(let i=0;i<n;i++)(color[i]?B:A).push(i);let k=A.length,C=[],L=E.map(()=>[]),sign=[],active=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let a=E[i][0],b=E[j][0],p=cp(M,...E[i],...E[j]),c=C.length;C.push([i,j]);L[i].push({c,p});L[j].push({c,p});sign.push(color[a]^color[b]);active.push(color[a])}
 L=L.map(Z=>Z.sort((a,b)=>cmp(a.p.x,b.p.x)).map(z=>z.c));for(let i=0;i<E.length;i++)if(!L[i].length)active.push(color[E[i][0]]);let w=brRotationWitness(n,{E,C,L,sign},true,false);ck(w.ok&&w.hidden===active.length);let h=w.hidden,N=h+k,black=Array.from({length:N},()=>new Map),edges=[];
 let I=new Map(A.map((a,i)=>[a,i])),col=(a,s)=>a<n?(color[a]===0?['b',h+I.get(a)]:['w',h+a]):s===active[a-n]?['b',a-n]:['w',a-n];
 function wire(u,v){ck(u[0]!==v[0]);let i=u[0]==='b'?u[1]:v[1],j=u[0]==='w'?u[1]:v[1];ck(!black[i].has(j));let z=BigInt(1+((i*23+j*11+i*j)%3));black[i].set(j,z);edges.push([i,j,String(z)])}
 for(let i=0;i<h;i++)wire(['b',i],['w',i]);for(let i=0;i<k;i++)wire(['b',h+i],['w',h+A[i]]);
 for(let[a,s,b,t]of w.D)wire(col(a,s),col(b,t));
 ck(N<25);let D=new Map,countStates=0;
 function count(J){let whites=Array.from({length:h},(_,i)=>i).concat(J.map(i=>h+i)),neighbors=whites.map(j=>black.map((L,i)=>L.has(j)?[i,L.get(j)]:null).filter(v=>v!==null)).sort((a,b)=>a.length-b.length),memo=new Map([[0,1n]]);
  function go(m){if(memo.has(m))return memo.get(m);let left=0;for(let z=m;z;z&=z-1)left++;let i=N-left,val=0n;for(let [b,z]of neighbors[i])if(m>>b&1)val+=z*go(m&~(1<<b));memo.set(m,val);return val}let val=go((1<<N)-1);countStates+=memo.size;return val
 }
 function subsets(k,start,L){if(L.length===k){D.set(L.join(','),count(L));return}for(let i=start;i<=n-k+L.length;i++)subsets(k,i+1,[...L,i])}subsets(k,0,[]);
 let base=D.get(A.join(','));ck(base>0n);let H=new Set(E.map(e=>e.join(','))),P=Array.from({length:k},()=>Array(n).fill(0n));for(let r=0;r<k;r++)P[r][A[r]]=base;
 let exchangeChecks=0;
 for(let r=0;r<k;r++)for(let b of B){let J=A.filter(a=>a!==A[r]).concat(b).sort((u,v)=>u-v),p=J.indexOf(b),v=D.get(J.join(','));ck((v>0n)===H.has([A[r],b].sort((x,y)=>x-y).join(',')),'fundamental matching support');P[r][b]=(r+p)%2?-v:v;exchangeChecks++}
 let minors=0,positive=0,zero=0;for(let [str,d]of D){let J=k?str.split(',').map(Number):[],det=detBig(P.map(Z=>J.map(j=>Z[j])));ck(det===d*base**BigInt(Math.max(k-1,0)),'integer Grassmann chart determinant');minors++;if(det>0n)positive++;else zero++}
 return{n,k,h,edges:E.length,darts:w.darts,matchingEdges:edges.length,exchangeChecks,minors,positive,zero,countStates,base:String(base),...(details?{E,color,A,matchingRecords:edges,matrix:P.map(Z=>Z.map(String)),bases:[...D].map(([J,d])=>[J,String(d)])}: {})}
}
function positroidControls(){
 let seed=57413;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
 let st={stocks:0,old:0,relays:0,edges:0,darts:0,matchingEdges:0,exchangeChecks:0,minors:0,positive:0,zero:0,countStates:0,maxN:0,skippedDense:0,examples:[],byN:[]};
 function test(n,E,color,M,tag){let crossCount=0;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)crossCount+=+cross(...E[i],...E[j]);let un=E.filter((e,i)=>!E.some((f,j)=>j!==i&&cross(...e,...f))).length;if(crossCount+un+color.filter(v=>v===0).length>=18){st.skippedDense++;return}
  let w=positroidCase(n,E,color,M,st.examples.length<12&&E.length>0);st.stocks++;st.old+=n;st.relays+=w.h;st.edges+=w.edges;st.darts+=w.darts;st.matchingEdges+=w.matchingEdges;st.exchangeChecks+=w.exchangeChecks;st.minors+=w.minors;st.positive+=w.positive;st.zero+=w.zero;st.countStates+=w.countStates;st.maxN=Math.max(st.maxN,n);if(w.matrix)st.examples.push(w)
 }
 function allEdges(n,color){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(color[a]!==color[b])E.push([a,b]);return E}
 function rules(E,color){let id=new Map(E.map((e,i)=>[e.join(','),i])),R=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let[a,b]=E[i],[c,d]=E[j],s=color[a]===0?a:b,t=s===a?b:a,u=color[c]===0?c:d,v=u===c?d:c;R.push([i,j,id.get([s,v].sort((a,b)=>a-b).join(',')),id.get([u,t].sort((a,b)=>a-b).join(','))])}return R}
 for(let n=4;n<=8;n++){let M=greedyPrepare(n),before=st.stocks;let num=n===4?0:n===8?100:160;
  if(n===4){for(let mask=1;mask<(1<<n)-1;mask++){let color=Array.from({length:n},(_,i)=>mask>>i&1),all=allEdges(n,color),R=rules(all,color);for(let m=0;m<1<<all.length;m++)if(R.every(([i,j,u,v])=>!(m>>i&1&&m>>j&1)||(m>>u&1&&m>>v&1)))test(n,all.filter((_,i)=>m>>i&1),color,M,'all4')}}
  else for(let z=0;z<num;z++){let color=Array.from({length:n},()=>rnd()&1);if(color.every(v=>v===color[0]))color[0]^=1;let all=allEdges(n,color),R=rules(all,color),m=new Set;for(let i=0;i<all.length;i++)if(rnd()%100<8+z%50)m.add(i);let changed=true;while(changed){changed=false;for(let[i,j,u,v]of R)if(m.has(i)&&m.has(j)){if(!m.has(u)){m.add(u);changed=true}if(!m.has(v)){m.add(v);changed=true}}}test(n,all.filter((_,i)=>m.has(i)),color,M,'randomclosure')}
  st.byN.push([n,st.stocks-before])
 }return st
}

function explicitControls(){let L=[];for(let color of [[0,0,1,1],[0,1,0,1,0,1],[0,0,0,1,1,1]]){let n=color.length,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(color[a]!==color[b])E.push([a,b]);L.push(positroidCase(n,E,color,greedyPrepare(n),true))}return L}
const mode=typeof process==='undefined'?'all':(process.argv[2]||'all');if(mode==='aggregate')console.log(JSON.stringify(positroidControls()));else if(mode==='explicit')console.log(JSON.stringify(explicitControls()));else{ck(mode==='all');console.log('aggregate',JSON.stringify(positroidControls()));console.log('explicit',JSON.stringify(explicitControls()));}
