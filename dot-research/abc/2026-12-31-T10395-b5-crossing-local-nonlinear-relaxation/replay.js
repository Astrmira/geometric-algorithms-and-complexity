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
function directedCounterRotation(n,G,verifyRotation=true,learn=false){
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
 let H=new Set(E.map(e=>e.join(','))),reaches=0,learned=[],self=[];for(let i=0;i<n;i++){let Q=['o'+i],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let j=0;j<n;j++){let got=S.has('z'+j),want=i!==j&&H.has(key(i,j));if(!learn&&got!==want)return {ok:false,a:i,b:j,got,want};if(got&&i===j)self.push(i);if(got&&i<j)learned.push([i,j]);reaches+=+got}}
 if(!verifyRotation)return {ok:true,hidden:h,reaches:reaches/2};
 let rot={},bd=[];
 for(let v=0;v<n;v++){let prev=N+(v+n-1)%n,next=N+v,L=oldFans[v].sort((a,b)=>((a[0]-v+n)%n)-((b[0]-v+n)%n)).map(x=>port(x[1],v));rot['o'+v]=['o'+prev,'o'+next,...L];rot['o'+next]=['o'+v,'o'+((v+1)%n)];bd.push('o'+v,'o'+next)}
 for(let v=n;v<N;v++){let L=arms.get(v).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);ck(new Set(L).size===L.length);let i=L.findIndex((w,j)=>s(v,w)===0&&s(v,L[(j+L.length-1)%L.length])===1);ck(i>=0);let B=L.slice(i).concat(L.slice(0,i)),X=B.filter(w=>s(v,w)===0),Y=B.filter(w=>s(v,w)===1);ck(X.length&&Y.length&&B.join()===X.concat(Y).join(),'noncontiguous');
  rot['h'+v+':0']=X.map(w=>port(w,v)).concat('h'+v+':1');rot['h'+v+':1']=Y.map(w=>port(w,v)).concat('h'+v+':0');pairs.push(['h'+v+':0','h'+v+':1'])
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(D.length+h+bd.length)&&Object.keys(rot).length-darts/2+F.length===2,'abstract flipped Euler');ck(F.some(Z=>Z.length===bd.length&&Z.every(v=>bd.includes(v))),'fixed outer');
 return {ok:true,hidden:h,reaches:reaches/2,darts,D,rot,learned,self}
}


function physicalAudit(comp,match,rot,old,ring,expected=null){
 const mate=new Map;for(let [a,b] of match){ck(!mate.has(a)&&!mate.has(b));mate.set(a,b);mate.set(b,a)}for(let x of old){ck(!mate.has(x));mate.set(x,'z:'+x);mate.set('z:'+x,x)}
 let O=new Map;function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let[a,b]of comp){ck(mate.has(a)&&mate.has(b),'endpoint mate');arc(a,mate.get(b));arc(b,mate.get(a))}
 let H=[],self=[];for(let i=0;i<old.length;i++){let Q=[old[i]],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}if(S.has(mate.get(old[i])))self.push(i);for(let j=i+1;j<old.length;j++)if(S.has(mate.get(old[j])))H.push([i,j]);}
 if(expected){ck(!self.length,'graft self');ck(JSON.stringify(H)===JSON.stringify(expected),'graft support')}
 let seen=new Set,darts=0,F=[];for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w]?.includes(v),'twin dart');darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j),'face walk');seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(comp.length+match.length+ring.length),'edge count');let components=0,seenV=new Set;for(let v of Object.keys(rot))if(!seenV.has(v)){components++;let Q=[v];seenV.add(v);for(let k=0;k<Q.length;k++)for(let w of rot[Q[k]])if(!seenV.has(w)){seenV.add(w);Q.push(w)}}ck(Object.keys(rot).length-darts/2+F.length===2*components,'plane Euler components');ck(F.some(Z=>Z.length===ring.length&&Z.every(v=>ring.includes(v))),'fixed outer ring');
 return {H,self,darts,faces:F.length,paid:match.length,vertices:Object.keys(rot).length}
}


function portCoreGraph(base){
 let n=base.old.length,rot=Object.fromEntries(Object.entries(base.rot).map(([v,A])=>[v,A.slice()])),ring=[];
 for(let i=0;i<n;i++){let a=base.old[i],b=base.old[(i+1)%n],p='bd:'+((i+n-1)%n),v='bd:'+i;rot[a]=[p,v,...rot[a]];rot[v]=[a,b];ring.push(a,v)}return{rot,ring}
}


function auditBase(base){let {rot,ring}=portCoreGraph(base);return physicalAudit(base.comp,base.match,rot,base.old,ring)}


function convertBase(n,G){let w=directedCounterRotation(n,G,true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}}


function ek(a,b){return a<b?a+','+b:b+','+a}
function bipColor(d,G){let A=Array.from({length:d},()=>[]);for(let[a,b]of G){A[a].push(b);A[b].push(a)}let c=Array(d).fill(-1);for(let x=0;x<d;x++)if(c[x]<0){c[x]=0;let V=[x];for(let v of V)for(let u of A[v])if(c[u]<0){c[u]=1-c[v];V.push(u)}else if(c[u]===c[v])return null;}return c}
function makeInput(S,d,T,c,seed=[]){
 let P=new Map(S.map((v,i)=>[v,i])),ek=(a,b)=>a<b?a+','+b:b+','+a,H=new Map,sp=[],C=(a,b,c,d)=>cross(P.get(a),P.get(b),P.get(c),P.get(d));
 let adj=(x,a)=>T[x-d]>>a&1,add=(a,b)=>{ck(c[a]!==c[b]);H.set(ek(a,b),[a,b])};for(let e of seed)add(...e);
 for(let x of S)if(x>=d)for(let a=0;a<d;a++)if(adj(x,a))sp.push([a,x]);
 for(let i=0;i<sp.length;i++)for(let j=i+1;j<sp.length;j++){let[a,x]=sp[i],[b,y]=sp[j];if(!C(a,x,b,y))continue;
  if(c[a]===c[b]){if(!adj(x,b)||!adj(y,a))return null;}else add(a,b);
 }
 for(let again=true;again;){let old=H.size;for(let[a,b]of H.values())for(let[u,x]of sp)if(C(a,b,u,x)){let k=c[u]===c[a]?a:b,l=k===a?b:a;if(!adj(x,k))return null;add(u,l);}
 let G=[...H.values()];for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)if(C(...G[i],...G[j])){let[a,b]=G[i],[x,y]=G[j];if(c[a]===1)[a,b]=[b,a];if(c[x]===1)[x,y]=[y,x];add(a,y);add(x,b);}
 again=H.size>old;}
 return {S,d,T,c,G:[...H.values()]};
}
function relInput(I,x,y){let{d,T,G}=I;if(x===y)return 0;if(x<d&&y<d)return +G.some(e=>e.includes(x)&&e.includes(y));if(x>=d&&y>=d)return -1;if(x>=d)[x,y]=[y,x];return T[y-d]>>x&1}
function validateOriginal(I,st){let{S,d,T}=I,n=S.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(relInput(I,S[i],S[j])===1)E.push([i,j]);let K=(a,b)=>relInput(I,S[a],S[b]);
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let[a,b]=E[i],[c,f]=E[j],plus=K(a,f)!==0&&K(b,c)!==0,minus=K(a,c)!==0&&K(b,f)!==0;ck(plus||minus,'all original local checks');let g=[...E[i],...E[j]].filter(v=>S[v]<d).length;st.crossOriginal++;st['crossG'+g]++}
 return E;
}

function splitInput(I,st,perRoot=true){let singles=new Map;for(let mask of I.T)if(mask&&!(mask&(mask-1))){if(singles.has(mask))st.repeatedSingleton++;singles.set(mask,true)}let{S,d,T,c}=I,P=new Map(S.map((v,i)=>[v,i])),n=S.length,V=[],portMap=new Map,rootMap=new Map;
 for(let x of S){
  if(x<d){portMap.set(x,V.length);V.push({x,side:c[x],roots:[]});continue;}
  let roots=Array.from({length:d},(_,i)=>i).filter(a=>T[x-d]>>a&1).sort((a,b)=>(P.get(b)-P.get(x)+n)%n-(P.get(a)-P.get(x)+n)%n),runs=[];
  for(let a of roots){let side=1-c[a];if(perRoot||!runs.length||runs.at(-1).side!==side)runs.push({side,roots:[]});runs.at(-1).roots.push(a);}
  if(!runs.length){runs.push({side:0,roots:[]});st.empty++}
  if(new Set(runs.map(r=>r.side)).size===2){st.mixed++;if(roots.length>2)st.highMixed=(st.highMixed||0)+1;if(runs.length>=4)st.multiPort=(st.multiPort||0)+1;}
  for(let R of runs){let port=V.length;V.push({x,side:R.side,roots:R.roots});for(let a of R.roots)rootMap.set(x+','+a,port);}
 }
 let E=[],sourceSink=[],put=(a,b)=>{ck(a!==b&&V[a].side!==V[b].side);E.push(a<b?[a,b]:[b,a]);sourceSink.push(V[a].side===0?[a,b]:[b,a]);};
 for(let[a,b]of I.G)put(portMap.get(a),portMap.get(b));
 for(let x of S)if(x>=d)for(let a=0;a<d;a++)if(T[x-d]>>a&1)put(portMap.get(a),rootMap.get(x+','+a));
 let original=validateOriginal(I,st);
 ck(E.length===original.length);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let[a,b]=E[i],[c,f]=E[j],old=[a,b,c,f].map(v=>P.get(V[v].x)),pro=cross(a,b,c,f),prev=cross(...old);ck(pro===prev,'splitting preserves original and no new crossing');if(pro){let[x,y]=sourceSink[i],[u,v]=sourceSink[j];ck(relInput(I,V[x].x,V[v].x)!==0&&relInput(I,V[u].x,V[y].x)!==0,'directed rectangle compatible');st.crossSplit++;}}
 return {V,E,sourceSink}
}
function orientedChords(V,E){let n=V.length,C=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j]))C.push([i,j]);let sign=C.map(([i,j])=>V[E[i][0]].side^V[E[j][0]].side);
 for(let z=0;z<30;z++){let t=[BigInt(1+rnd(100))];for(let i=1;i<n;i++)t.push(t.at(-1)+BigInt(1+rnd(100000)));let L=E.map(()=>[]),seen=new Set,ok=true;for(let k=0;k<C.length;k++){let[i,j]=C[k],[a,b]=E[i],[c,f]=E[j],den=t[a]+t[b]-t[c]-t[f];if(!den){ok=false;break}let x=frac(t[a]*t[b]-t[c]*t[f],den),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key)){ok=false;break}seen.add(key);L[i].push({k,x});L[j].push({k,x})}
  if(!ok)continue;L=L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(v=>v.k));return {E,C,L,sign,t:t.map(String),B:convertBase(n,{E,C,L,sign})};
 }throw Error('generic layout failed');
}
function realizeSplit(I,st,detail=false,perRoot=true){
 let Q=splitInput(I,st,perRoot),{V,E}=Q,X=orientedChords(V,E),B=X.B,q=auditBase(B);ck(!q.self.length);
 for(let[i,j]of q.H){let[a,b]=[V[i],V[j]];ck(a.side!==b.side&&a.x!==b.x&&relInput(I,a.x,b.x)!==0,'split pure side, no forbidden/self merge');}
 let H=new Set(q.H.map(e=>ek(...e)));ck(E.every(e=>H.has(ek(...e))));st.splitEdges+=q.H.length;
 let P=new Map(I.S.map((v,i)=>[v,i])),map=x=>x.startsWith('o')?'o'+P.get(V[Number(x.slice(1))].x):x,base={old:I.S.map((_,i)=>'o'+i),comp:B.comp.map(e=>e.map(map)),match:B.match,rot:{}};
 for(let [v,R]of Object.entries(B.rot)){let w=map(v);if(v.startsWith('o'))base.rot[w]=R.map(map).concat(base.rot[w]||[]);else base.rot[w]=R.map(map);}
 let r=auditBase(base);ck(!r.self.length);let U=new Set(r.H.map(e=>ek(...e)));for(let a=0;a<I.S.length;a++)for(let b=a+1;b<I.S.length;b++){let rel=relInput(I,I.S[a],I.S[b]);if(rel!==-1)ck(U.has(ek(a,b))===!!rel,'merged exact prescribed relation');}
 st.stocks++;st.originalOld+=I.S.length;st.splitOld+=V.length;st.paid+=r.paid;st.darts+=r.darts;st.mergedEdges+=r.H.length;if(detail)return{I,Q,X,q,base,r};
}
function sampleInput(st,N=2000){let examples=[],attempt=0,nonground=0,unique=new Set;while(st.stocks<N&&attempt<500000){attempt++;let d=3+rnd(8),b=2+rnd(12),c=Array.from({length:d},(_,i)=>i===0?0:i===1?1:rnd(2)),S=Array.from({length:d},(_,i)=>i),T=[],used=new Set;
 for(let i=0;i<b;i++){let a=rnd(d),x=1<<a;if(rnd(9)===0)x=0;else if(rnd(4)!==0){let y=(a+1+rnd(d-1))%d,p=x|1<<y;if(!used.has(p)){x=p;used.add(p)}}T.push(x);S.splice(1+rnd(S.length),0,d+i)}
 let seed=[];for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)if(c[a]!==c[b]&&rnd(13)===0)seed.push([a,b]);
 let I=makeInput(S,d,T,c,seed);if(!I)continue;
 let k=JSON.stringify([I.S,I.T,I.G]);if(unique.has(k))continue;unique.add(k);
 let before=st.crossG4,q=realizeSplit(I,st,examples.length<3||st.crossG4===0);if(st.crossG4>before&&examples.filter(x=>x.tag==='ground-cross').length<3){if(!q)q=realizeSplit(I,statsSplit(),true);examples.push({tag:'ground-cross',...q})}else if(q&&examples.length<3)examples.push({tag:'mixed',...q})
 }
 return{attempt,examples}
}
function statsSplit(){return{stocks:0,mixed:0,empty:0,repeatedSingleton:0,originalOld:0,splitOld:0,paid:0,darts:0,crossOriginal:0,crossSplit:0,crossG2:0,crossG3:0,crossG4:0,splitEdges:0,mergedEdges:0}}
function splitPacket(){let st=statsSplit(),bank=sampleInput(st,1600);ck(st.stocks===1600&&st.crossG4>0&&st.mixed>0&&st.empty>0);
 // Fixed alternating ground K2,2, and actual mixed-port singleton/empty-repeat controls.
 let I=makeInput([0,4,1,5,2,6,3,7],4,[3,6,12,9],[0,0,1,1],[[0,2],[0,3],[1,2],[1,3]]);
 // Keep a precise explicit nonouter example even when chosen mixed stock local checks reject.
 if(!I)I=makeInput([0,1,2,3,4,5],4,[1,4],[0,0,1,1],[[0,2],[0,3],[1,2],[1,3]]);
 ck(I);let fixed=realizeSplit(I,statsSplit(),true);let d=6,c=[0,0,0,1,1,1],G=[];for(let i=0;i<3;i++)for(let j=3;j<6;j++)G.push([i,j]);let J=makeInput([0,6,7,8,1,2,3,4,5],6,[1,1,0],c,G);ck(J);let dense=realizeSplit(J,statsSplit(),true);return {st,bank,fixed,dense};
}


function pop(x){let y=0;while(x){x&=x-1;y++}return y}
function admissibleBlocks(S,d,T,c){let P=new Map(S.map((v,i)=>[v,i])),n=S.length;for(let i=0;i<T.length;i++){let R=Array.from({length:d},(_,a)=>a).filter(a=>T[i]>>a&1).sort((a,b)=>(P.get(a)-P.get(d+i)+n)%n-(P.get(b)-P.get(d+i)+n)%n).map(a=>c[a]);if(R.length&&R.filter((v,j)=>v!==R[(j+1)%R.length]).length>2)return false;}return true}

function componentColorTest(I){let{S,d,T,c,G}=I,P=new Map(S.map((x,i)=>[x,i])),adj=Array.from({length:d},()=>[]);for(let[a,b]of G){adj[a].push(b);adj[b].push(a)}
 let interleaved=0,components=0;for(let mask of T){let V=Array.from({length:d},(_,i)=>i).filter(a=>mask>>a&1),cyc=(R)=>{let L=R.sort((a,b)=>P.get(a)-P.get(b)).map(a=>c[a]);return L.filter((v,i)=>v!==L[(i+1)%L.length]).length};if(cyc(V.slice())>2)interleaved++;let seen=new Set;for(let a of V)if(!seen.has(a)){let C=[a];seen.add(a);for(let u of C)for(let v of adj[u])if((mask>>v&1)&&!seen.has(v)){seen.add(v);C.push(v)}components++;if(cyc(C)>2)return null;}}
 return{interleaved,components}
}

function edgeCap(I){let {S,d,T,c,G}=I,P=new Map(S.map((v,i)=>[v,i])),n=S.length,arc=(a,b,x)=>0<(P.get(x)-P.get(a)+n)%n&&(P.get(x)-P.get(a)+n)%n<(P.get(b)-P.get(a)+n)%n,tests=0;
 for(let[a,b]of G){if(c[a]===1)[a,b]=[b,a];for(let k=0;k<T.length;k++){let x=d+k,fwd=!arc(a,b,x),V=Array.from({length:d},(_,i)=>i).filter(v=>v!==a&&v!==b&&(T[k]>>v&1)&&(fwd?arc(a,b,v):arc(b,a,v))).sort((u,v)=>fwd?(P.get(u)-P.get(a)+n)%n-(P.get(v)-P.get(a)+n)%n:(P.get(a)-P.get(u)+n)%n-(P.get(a)-P.get(v)+n)%n);tests++;let seen=false;for(let v of V){if(c[v]===1)seen=true;else if(seen)return{bad:true,x,a,b,V,tests};}}}
 return{tests,bad:false}
}
function randomLinearHigh(N){let st=statsSplit(),attempt=0,A=[],highStock=0,rootMass=0,maxTrace=0;while(st.stocks<N&&attempt<1000000){attempt++;let d=5+rnd(8),b=2+rnd(7),c=Array.from({length:d},(_,i)=>i===0?0:i===1?1:rnd(2)),S=Array.from({length:d},(_,i)=>i),T=[];
 for(let i=0;i<b;i++){let x=0,w=rnd(7);for(let k=0;k<50&&pop(x)<w;k++){let p=x|1<<rnd(d);if(T.every(y=>pop(p&y)<=1))x=p;}T.push(x);S.splice(1+rnd(S.length),0,d+i)}
 if(!T.some(t=>pop(t)>=3))continue;let G=[];for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)if(c[a]!==c[b]&&rnd(19)===0)G.push([a,b]);
 let I=makeInput(S,d,T,c,G);if(!I)continue;let cap=edgeCap(I);if(cap.bad)continue;let Ct=componentColorTest(I),badComp=!Ct;if(badComp)Ct={interleaved:1,components:0};st.interleavedRoots=(st.interleavedRoots||0)+Ct.interleaved;st.traceComponents=(st.traceComponents||0)+Ct.components;if(Ct.interleaved)st.strictStocks=(st.strictStocks||0)+1;if(badComp)st.badComp=(st.badComp||0)+1;st.capTests=(st.capTests||0)+cap.tests;let before=st.highMixed||0,detail=A.length<3||A.filter(x=>x.badComp).length<3&&badComp,q;try{q=realizeSplit(I,st,detail)}catch(e){return{st,attempt,A,highStock,rootMass,maxTrace,fail:{I,msg:e.message,cap}}}highStock++;rootMass+=T.reduce((s,x)=>s+pop(x),0);maxTrace=Math.max(maxTrace,...T.map(pop));if(q&&(A.length<3||badComp&&A.filter(x=>x.badComp).length<3))A.push({...q,highMixed:st.highMixed>before,badComp});}
 return{st,attempt,A,highStock,rootMass,maxTrace}
}
function denseHigh(p,q){let d=p+q,c=Array.from({length:d},(_,i)=>+(i>=p)),T=[(1<<d)-1,1,1,0],S=[...Array.from({length:d},(_,i)=>i),d,d+1,d+2,d+3],G=[];for(let a=0;a<p;a++)for(let b=p;b<d;b++)G.push([a,b]);S.splice(d+1,3);S.splice(1,0,d+1,d+2,d+3);S=S.filter(v=>v!==d);S.splice(S.indexOf(1)+1,0,d);let I={S,d,c,T,G};ck(admissibleBlocks(S,d,T,c));let z=realizeSplit(I,statsSplit(),true);return z}
function highPacket(){let r=randomLinearHigh(1000);ck(r.st.stocks===1000&&r.st.highMixed>0&&r.st.multiPort>0&&r.st.strictStocks>0);let dense=[denseHigh(3,4),denseHigh(5,6),denseHigh(7,8)];let fixed={S:[0,1,2,3,4,5,6],d:6,T:[51],c:[0,1,0,1,0,1],G:[[0,1],[1,2],[2,3],[3,4],[4,5]]};ck(componentColorTest(fixed).interleaved===1);let strict=realizeSplit(fixed,statsSplit(),true);let regrouped=realizeSplit(dense[0].I,statsSplit(),true,false);let summary=z=>({I:z.I,old:z.I.S.length,learned:z.r.H.length,split:z.Q.V.length,paid:z.r.paid,darts:z.r.darts,cross:z.X.C.length});return{...r,dense:[dense[0],summary(dense[1]),summary(dense[2])],regrouped,strict}}

function exposeNonlinear(I){let{S,d,T,c}=I,P=new Map(S.map((x,i)=>[x,i])),G=new Set(I.G.map(e=>ek(...e))),M=T.map(mask=>{let Z=new Set;for(let a=0;a<d;a++)if(mask>>a&1)Z.add(c[a]);return Z.size===2;});let E=[];for(let x of S)if(x>=d)for(let a=0;a<d;a++)if(T[x-d]>>a&1)E.push([a,x]);
 let st={sameColorUnmixedCross:0,oppositeOverlapCross:0,nonlinearPairs:0};for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(pop(T[i]&T[j])>=2)st.nonlinearPairs++;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let[a,x]=E[i],[b,y]=E[j];if(!cross(...E[i].concat(E[j]).map(v=>P.get(v))))continue;if(c[a]!==c[b]){ck(G.has(ek(a,b)));if((T[x-d]>>b&1)&&(T[y-d]>>a&1))st.oppositeOverlapCross++;}else{ck(!M[x-d]&&!M[y-d]);ck((T[x-d]>>b&1)&&(T[y-d]>>a&1));st.sameColorUnmixedCross++;}}
 return st
}
function closeRelax(S,d,T,c,seed=[]){let P=new Map(S.map((x,i)=>[x,i])),H=new Map,sp=[],C=(a,b,c,d)=>cross(P.get(a),P.get(b),P.get(c),P.get(d)),adj=(x,a)=>T[x-d]>>a&1,add=(a,b)=>{if(c[a]===c[b])return false;H.set(ek(a,b),[a,b]);return true},M=T.map(mask=>{let Z=new Set;for(let a=0;a<d;a++)if(mask>>a&1)Z.add(c[a]);return Z.size===2;});
 for(let[a,b]of seed)ck(add(a,b));for(let x of S)if(x>=d)for(let a=0;a<d;a++)if(adj(x,a))sp.push([a,x]);
 for(let i=0;i<sp.length;i++)for(let j=i+1;j<sp.length;j++){let[a,x]=sp[i],[b,y]=sp[j];if(!C(a,x,b,y))continue;if(c[a]===c[b]){if(M[x-d]||M[y-d]||!adj(x,b)||!adj(y,a))return null;}else add(a,b);}
 for(let again=true;again;){let old=H.size;for(let[a,b]of H.values())for(let[u,x]of sp)if(C(a,b,u,x)){let k=c[u]===c[a]?a:b,l=k===a?b:a;if(!adj(x,k)||!add(u,l))return null;}
 let G=[...H.values()];for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)if(C(...G[i],...G[j])){let[a,b]=G[i],[x,y]=G[j];if(c[a]===1)[a,b]=[b,a];if(c[x]===1)[x,y]=[y,x];add(a,y);add(x,b);}
 again=H.size>old;}return{S,d,T,c,G:[...H.values()]};
}
function relaxedControl(N=1500){let st=statsSplit(),es={sameColorUnmixedCross:0,oppositeOverlapCross:0,nonlinearPairs:0,nonlinearStocks:0},attempt=0,A=[];
 while(st.stocks<N&&attempt<300000){attempt++;let d=3+rnd(7),b=2+rnd(9),c=Array.from({length:d},(_,i)=>i===0?0:i===1?1:rnd(2)),S=Array.from({length:d},(_,i)=>i),T=[];
 for(let i=0;i<b;i++){let want=rnd(6),x=0;while(pop(x)<Math.min(want,d))x|=1<<rnd(d);T.push(x);S.splice(1+rnd(S.length),0,d+i)}
 let seed=[];for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)if(c[a]!==c[b]&&rnd(13)===0)seed.push([a,b]);let I=closeRelax(S,d,T,c,seed);if(!I||edgeCap(I).bad)continue;let t=exposeNonlinear(I);for(let k of Object.keys(t))es[k]+=t[k];es.nonlinearStocks+=+(t.nonlinearPairs>0);
 let p=realizeSplit(I,st,A.length<2||t.nonlinearPairs&&A.length<4);if(p)A.push({...p,es:t});
 }
 let fixedMixed={S:[0,3,1,4,2],d:3,T:[7,7],c:[0,0,1],G:[[0,2],[1,2]]},fixedPure={S:[0,1,2,3],d:2,T:[3,3],c:[0,0],G:[]};ck(!edgeCap(fixedMixed).bad&&!edgeCap(fixedPure).bad);
 return{st,es,attempt,A,fixed:[{...realizeSplit(fixedMixed,statsSplit(),true),es:exposeNonlinear(fixedMixed)},{...realizeSplit(fixedPure,statsSplit(),true),es:exposeNonlinear(fixedPure)}]}
}

if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(relaxedControl()));
