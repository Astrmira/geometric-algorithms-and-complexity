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
function splitInput(I,st){let singles=new Map;for(let mask of I.T)if(mask&&!(mask&(mask-1))){if(singles.has(mask))st.repeatedSingleton++;singles.set(mask,true)}let{S,d,T,c}=I,P=new Map(S.map((v,i)=>[v,i])),n=S.length,V=[],portMap=new Map;
 for(let x of S){let roles;
  if(x<d)roles=[c[x]];else{let roots=Array.from({length:d},(_,i)=>i).filter(a=>T[x-d]>>a&1),sides=[...new Set(roots.map(a=>1-c[a]))];if(sides.length===2){ck(roots.length===2);roots.sort((a,b)=>(P.get(b)-P.get(x)+n)%n-(P.get(a)-P.get(x)+n)%n);sides=roots.map(a=>1-c[a]);st.mixed++}if(!sides.length){sides=[0];st.empty++}roles=sides;}
  for(let side of roles){portMap.set(x+','+side,V.length);V.push({x,side});}
 }
 let E=[],sourceSink=[];for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)if(V[i].side!==V[j].side&&relInput(I,V[i].x,V[j].x)===1){E.push([i,j]);sourceSink.push(V[i].side===0?[i,j]:[j,i]);}
 let original=validateOriginal(I,st);
 ck(E.length===original.length);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let[a,b]=E[i],[c,f]=E[j],old=[a,b,c,f].map(v=>P.get(V[v].x)),pro=cross(a,b,c,f),prev=cross(...old);ck(pro===prev,'splitting preserves original and no new crossing');if(pro){let[x,y]=sourceSink[i],[u,v]=sourceSink[j];ck(relInput(I,V[x].x,V[v].x)!==0&&relInput(I,V[u].x,V[y].x)!==0,'directed rectangle compatible');st.crossSplit++;}}
 return {V,E,sourceSink}
}
function orientedChords(V,E){let n=V.length,C=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j]))C.push([i,j]);let sign=C.map(([i,j])=>V[E[i][0]].side^V[E[j][0]].side);
 for(let z=0;z<30;z++){let t=[BigInt(1+rnd(100))];for(let i=1;i<n;i++)t.push(t.at(-1)+BigInt(1+rnd(100000)));let L=E.map(()=>[]),seen=new Set,ok=true;for(let k=0;k<C.length;k++){let[i,j]=C[k],[a,b]=E[i],[c,f]=E[j],den=t[a]+t[b]-t[c]-t[f];if(!den){ok=false;break}let x=frac(t[a]*t[b]-t[c]*t[f],den),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key)){ok=false;break}seen.add(key);L[i].push({k,x});L[j].push({k,x})}
  if(!ok)continue;L=L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(v=>v.k));return {E,C,L,sign,t:t.map(String),B:convertBase(n,{E,C,L,sign})};
 }throw Error('generic layout failed');
}
function realizeSplit(I,st,detail=false){
 let Q=splitInput(I,st),{V,E}=Q,X=orientedChords(V,E),B=X.B,q=auditBase(B);ck(!q.self.length);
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


function triFree(d,G){let A=Array.from({length:d},()=>new Set);for(let[a,b]of G){A[a].add(b);A[b].add(a)}for(let a=0;a<d;a++)for(let b of A[a])for(let c of A[b])if(A[a].has(c))return false;return true}
function closeTF(S,d,T,seed=[]){let P=new Map(S.map((v,i)=>[v,i])),H=new Map,sp=[],C=(a,b,c,d)=>cross(P.get(a),P.get(b),P.get(c),P.get(d)),adj=(x,a)=>T[x-d]>>a&1,good=Z=>triFree(d,[...H.values(),...Z]);
 function add(Z){if(!good(Z))return false;for(let [a,b]of Z)H.set(ek(a,b),[a,b]);return true}
 if(!add(seed))return null;
 for(let x of S)if(x>=d)for(let a=0;a<d;a++)if(adj(x,a))sp.push([a,x]);
 for(let i=0;i<sp.length;i++)for(let j=i+1;j<sp.length;j++){let[a,x]=sp[i],[b,y]=sp[j];if(C(a,x,b,y)&&!add([[a,b]]))return null;}
 for(let again=true;again;){let old=H.size;
  for(let[a,b]of H.values())for(let[c,x]of sp)if(C(a,b,c,x)){let i=adj(x,a),j=adj(x,b);if(!i&&!j)return null;let opts=[...(i?[[c,b]]:[]),...(j?[[c,a]]:[])];if(!opts.some(e=>H.has(ek(...e)))){let goodOpts=opts.filter(e=>good([e]));if(!goodOpts.length||!add([goodOpts[rnd(goodOpts.length)]]))return null;}}
  let G=[...H.values()];for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)if(C(...G[i],...G[j])){let[a,b]=G[i],[c,d]=G[j],X=[[a,c],[b,d]],Y=[[a,d],[b,c]];if(X.every(e=>H.has(ek(...e)))||Y.every(e=>H.has(ek(...e))))continue;
   let opts=[X,Y].filter(good);if(!opts.length)return null;ck(opts.length>=1);if(!add(opts[rnd(opts.length)]))return null;
  }
  again=H.size>old;
 }return{S,d,T,G:[...H.values()]};
}
function orientTF(I,E){let n=I.S.length,C=[],sign=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let[a,b]=E[i],[c,d]=E[j],K=(u,v)=>relInput(I,I.S[u],I.S[v])!==0,p=K(a,d)&&K(c,b),m=K(a,c)&&K(b,d);ck(p!==m,'exact forced switch');C.push([i,j]);sign.push(+m)}
 for(let z=0;z<30;z++){let t=[BigInt(1+rnd(100))];for(let i=1;i<n;i++)t.push(t.at(-1)+BigInt(1+rnd(100000)));let L=E.map(()=>[]),seen=new Set,ok=true;for(let k=0;k<C.length;k++){let[i,j]=C[k],[a,b]=E[i],[c,f]=E[j],den=t[a]+t[b]-t[c]-t[f];if(!den){ok=false;break}let x=frac(t[a]*t[b]-t[c]*t[f],den),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key)){ok=false;break}seen.add(key);L[i].push({k,x});L[j].push({k,x})}
  if(!ok)continue;L=L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(v=>v.k));return {E,C,L,sign,t:t.map(String),B:convertBase(n,{E,C,L,sign})};
 }throw Error('generic layout failure')
}
function statsTF(){return{stocks:0,nonbip:0,nonouter:0,both:0,old:0,paid:0,darts:0,learned:0,crossOriginal:0,crossG2:0,crossG3:0,crossG4:0}}
function realizeTF(I,st,detail=false){ck(triFree(I.d,I.G));let c=bipColor(I.d,I.G),P=new Map(I.S.map((v,i)=>[v,i])),outer=!I.G.some((e,i)=>I.G.slice(i+1).some(f=>cross(...e.map(v=>P.get(v)),...f.map(v=>P.get(v)))));st.nonbip+=+!c;st.nonouter+=+!outer;st.both+=+(!c&&!outer);let E=validateOriginal(I,st),X=orientTF(I,E),q=auditBase(X.B);ck(!q.self.length);let U=new Set(q.H.map(e=>ek(...e)));for(let a=0;a<I.S.length;a++)for(let b=a+1;b<I.S.length;b++){let r=relInput(I,I.S[a],I.S[b]);if(r!==-1)ck(U.has(ek(a,b))===!!r,'trianglefree full exact');}
 st.stocks++;st.old+=I.S.length;st.paid+=q.paid;st.darts+=q.darts;st.learned+=q.H.length;
 if(detail)return{I,X,q,nonbip:!c,nonouter:!outer};
}
function pop3(x){let c=0;while(x){x&=x-1;c++}return c}
function taggedCap(I){let{S,d,T,G}=I,P=new Map(S.map((x,i)=>[x,i])),H=new Set(G.map(e=>ek(...e))),n=S.length,tests=0,roots=0,has=(a,b)=>H.has(ek(a,b)),arc=(a,b,x)=>0<(P.get(x)-P.get(a)+n)%n&&(P.get(x)-P.get(a)+n)%n<(P.get(b)-P.get(a)+n)%n;
 for(let[a,b]of G)for(let k=0;k<T.length;k++){let x=d+k,fw=!arc(a,b,x),V=Array.from({length:d},(_,i)=>i).filter(v=>v!==a&&v!==b&&(T[k]>>v&1)&&(fw?arc(a,b,v):arc(b,a,v))).sort((u,v)=>fw?(P.get(u)-P.get(a)+n)%n-(P.get(v)-P.get(a)+n)%n:(P.get(a)-P.get(u)+n)%n-(P.get(a)-P.get(v)+n)%n);tests++;let seen=false;
  for(let v of V){roots++;let p=has(v,a),m=has(v,b);if(p===m)return{bad:'local',a,b,x,V,v,tests,roots};if(p)seen=true;else if(seen)return{bad:'F',a,b,x,V,v,tests,roots};}
 }return{bad:null,tests,roots}
}

function traceInterval(I){let{S,d,T,G}=I,P=new Map(S.map((v,i)=>[v,i])),n=S.length,H=new Set(G.map(e=>ek(...e))),tests=0;for(let k=0;k<T.length;k++){let x=d+k,V=Array.from({length:d},(_,i)=>i).filter(v=>T[k]>>v&1).sort((a,b)=>(P.get(a)-P.get(x)+n)%n-(P.get(b)-P.get(x)+n)%n);
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let a=V[i],b=V[j];if(!H.has(ek(a,b)))continue;tests++;let seen=false;for(let m=i+1;m<j;m++){let v=V[m],p=H.has(ek(a,v)),q=H.has(ek(b,v));ck(p!==q,'dominating one endpoint by J and trianglefree');if(p)seen=true;else if(seen)return{bad:true,tests};}}}return{bad:false,tests}}
function posetCheck(I){let{d,T,G,S}=I,P=new Map(S.map((x,i)=>[x,i])),H=new Set(G.map(e=>ek(...e))),n=S.length,trans=0,roots=0,stocks=0;
 for(let k=0;k<T.length;k++){let x=d+k,V=Array.from({length:d},(_,i)=>i).filter(v=>T[k]>>v&1).sort((a,b)=>(P.get(a)-P.get(x)+n)%n-(P.get(b)-P.get(x)+n)%n);stocks++;roots+=V.length;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++){let[a,b,c]=[V[i],V[j],V[k]];if(!H.has(ek(a,b))&&!H.has(ek(b,c))){ck(!H.has(ek(a,c)),'nonedges orient transitive by J');trans++;}}
 let W=new Map(V.map((v,i)=>[v,i])),E=G.filter(e=>e.every(v=>W.has(v))).map(e=>e.map(v=>W.get(v)));ck(bipColor(V.length,E),'trace induced bipartite incomparability');
 }return{trans,roots,stocks}
}
function localCheck(I){let S=I.S,E=[];for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)if(relInput(I,S[i],S[j])===1)E.push([i,j]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let[a,b]=E[i],[c,d]=E[j],K=(a,b)=>relInput(I,S[a],S[b])!==0;if(!(K(a,d)&&K(b,c)||K(a,c)&&K(b,d)))return false}return true}
function tfSample(N=2000){let st=statsTF(),A=[],seen=new Set,attempt=0;while(st.stocks<N&&attempt<500000){attempt++;let d=5+rnd(5),b=2+rnd(10),S=Array.from({length:d},(_,i)=>i),T=[],U=new Set;for(let i=0;i<b;i++){let target=rnd(7),x=0;for(let z=0;z<40&&pop3(x)<target;z++){let p=x|1<<rnd(d);if(T.every(y=>pop3(p&y)<=1))x=p;}T.push(x);S.splice(1+rnd(S.length),0,d+i)}
 let seed=[];if(rnd(3)===0)seed=[[0,1],[1,2],[2,3],[3,4],[4,0]];else for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)if(rnd(17)===0&&triFree(d,[...seed,[a,b]]))seed.push([a,b]);
 let I=closeTF(S,d,T,seed);if(!I)continue;ck(localCheck(I));let pc=posetCheck(I);st.posetOrders=(st.posetOrders||0)+pc.stocks;st.posetRoots=(st.posetRoots||0)+pc.roots;st.posetTrans=(st.posetTrans||0)+pc.trans;let cap=taggedCap(I),inter=traceInterval(I);ck(cap.bad!=='local'&&!!cap.bad===inter.bad,'equivalent induced ordered interval condition');st.intervalTests=(st.intervalTests||0)+inter.tests;st.Fchecked=(st.Fchecked||0)+1;if(cap.bad){st.Frejected=(st.Frejected||0)+1;continue;}st.Ftests=(st.Ftests||0)+cap.tests;st.Froots=(st.Froots||0)+cap.roots;if(T.some(t=>pop3(t)>=4)){st.highRank=(st.highRank||0)+1;if(!bipColor(d,I.G))st.highOdd=(st.highOdd||0)+1;}let k=JSON.stringify(I);if(seen.has(k))continue;seen.add(k);if(T.some(t=>pop3(t)>=4)){st.actualHighRank=(st.actualHighRank||0)+1;if(!bipColor(d,I.G))st.actualHighOdd=(st.actualHighOdd||0)+1;}let want=statsTF(),before=st.nonbip,other=st.both,q;try{q=realizeTF(I,st,A.length<2||A.filter(x=>x.nonbip).length<3||A.filter(x=>x.nonouter&&x.nonbip).length<2);}catch(e){return{st,A,attempt,fail:{I,msg:e.message}}}
 if(q&&((!q.nonbip&&A.length<2)||(q.nonbip&&A.filter(x=>x.nonbip).length<3)||(q.nonbip&&q.nonouter&&A.filter(x=>x.nonouter&&x.nonbip).length<2)))A.push(q);
 }return{st,A,attempt}
}
function denseCycle(m,r=5){let d=r*m,G=[],S=Array.from({length:d},(_,i)=>i),T=[];for(let k=0;k<r;k++)for(let i=k*m;i<(k+1)*m;i++)for(let j=((k+1)%r)*m;j<((k+1)%r+1)*m;j++)G.push([i,j]);for(let i=d-1;i>=0;i--){T.push(1<<i);S.splice(i+1,0,d+T.length-1)}let I={S,d,T,G};return realizeTF(I,statsTF(),true)}
function tfPacket(){let r=tfSample(2200);ck(r.st.stocks===2200&&r.st.nonbip>0&&r.st.nonouter>0&&r.st.both>0);let dense=[denseCycle(2),denseCycle(3),denseCycle(2,7),denseCycle(3,7)];return{...r,dense}}

function fixedTagged(){let d=10,S=[0,5,6,10,7,8,9,1,2,3,4],T=[(1<<0)|(1<<5)|(1<<6)|(1<<7)|(1<<8)|(1<<9)],G=[[0,1],[1,2],[2,3],[3,4],[4,0],...[5,6,7,8,9].map(v=>[0,v])],high={S,d,T,G};ck(localCheck(high)&&!taggedCap(high).bad);let actual=realizeTF(high,statsTF(),true);
 let capBad={S:[0,4,1,2,3],d:4,T:[15],G:[[0,1],[1,2],[0,3]]},Jbad={S:[0,1,2,3],d:2,T:[1,2],G:[]};ck(localCheck(capBad)&&taggedCap(capBad).bad==='F'&&!localCheck(Jbad)&&!taggedCap(Jbad).bad);
 return{high:actual,poset:posetCheck(high),cap:taggedCap(high),Fbad:{I:capBad,cap:taggedCap(capBad),poset:posetCheck(capBad)},Jbad:{I:Jbad,cap:taggedCap(Jbad)}}}
function taggedPacket(){let r=tfSample(5000);ck(r.st.stocks===5000&&!r.fail&&r.st.highOdd>0&&r.st.Frejected>0);return{...r,fixed:fixedTagged()}}

function runsFor(V,c){let R=[];for(let v of V){if(!R.length||c[R[R.length-1][0]]!==c[v])R.push([]);R[R.length-1].push(v)}return R}
function runRectangles(V,c,G){let H=new Set(G.map(e=>ek(...e))),R=runsFor(V,c),M=new Map(R.flatMap((r,i)=>r.map(v=>[v,i])));for(let[a,b]of G)if(Math.abs(M.get(a)-M.get(b))!==1)return false;let gaps=[],rowCount=0;
 for(let k=0;k+1<R.length;k++){let A=R[k],B=R[k+1],S=A.filter(u=>B.some(v=>H.has(ek(u,v)))),T=B.filter(v=>A.some(u=>H.has(ek(u,v))));if(S.length!==0||T.length!==0){ck(S.length&&T.length);if(S.join()!==A.slice(A.length-S.length).join()||T.join()!==B.slice(0,T.length).join())return false;for(let a of S)for(let b of T)if(!H.has(ek(a,b)))return false;}gaps.push([S.length,T.length]);rowCount+=S.length;
 }return{groups:R,gaps,rowCount}
}
function universal(d,G){return {d,S:Array.from({length:d+1},(_,i)=>i),T:[(1<<d)-1],G}}
function exhaustiveRuns(max=6){let st=statsTF(),counts=[],anyColorings=0,maxRect=0,maxRuns=0;for(let d=0;d<=max;d++){let P=[];for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)P.push([i,j]);let count={d,all:1<<P.length,trianglefree:0,J:0,JF:0,rect:0,properColorings:0,admittedColorings:0};for(let z=0;z<(1<<P.length);z++){let G=P.filter((e,j)=>z>>j&1);if(!triFree(d,G))continue;count.trianglefree++;let I=universal(d,G),j=localCheck(I),f=j&&!taggedCap(I).bad,c=bipColor(d,G),run=c&&runRectangles(Array.from({length:d},(_,i)=>i),c,G);
 count.J+=+j;count.JF+=+f;count.rect+=+!!run;ck(f===!!run,'JF iff run rectangles');if(c){for(let k=0;k<(1<<d);k++){let C=Array.from({length:d},(_,i)=>k>>i&1);if(G.some(([a,b])=>C[a]===C[b]))continue;count.properColorings++;ck(!!runRectangles(Array.from({length:d},(_,i)=>i),C,G)===f,'any proper coloring');count.admittedColorings+=+f;}}
 if(f){if(d>=2)realizeTF(I,st);maxRect=Math.max(maxRect,...run.gaps.map(([a,b])=>a*b));maxRuns=Math.max(maxRuns,run.groups.length);}
 }counts.push(count)}return{st,counts,maxRect,maxRuns}
}
function generatedRuns(N=3000){let st=statsTF(),stats={maxRunCount:0,maxDegree:0,maxRectangle:0,rectanglePairs:0,differentColorings:0},fixed=[],seen=new Set;while(st.stocks<N){let d=2+rnd(25),c=[],pos=0;while(c.length<d){let q=Math.min(d-c.length,1+rnd(8));c.push(...Array(q).fill(pos++%2));}let R=runsFor(Array.from({length:d},(_,i)=>i),c),G=[];for(let j=0;j+1<R.length;j++){let A=R[j],B=R[j+1],a=rnd(A.length+1),b=rnd(B.length+1);if(!a||!b)continue;for(let u of A.slice(-a))for(let v of B.slice(0,b))G.push([u,v]);stats.maxRectangle=Math.max(stats.maxRectangle,a*b);stats.rectanglePairs++}let I=universal(d,G),k=JSON.stringify(I);if(seen.has(k))continue;seen.add(k);ck(localCheck(I)&&!taggedCap(I).bad&&runRectangles(Array.from({length:d},(_,i)=>i),c,G));let b=bipColor(d,G);ck(b&&runRectangles(Array.from({length:d},(_,i)=>i),b,G));stats.differentColorings+=+(c.join()!==b.join());stats.maxRunCount=Math.max(stats.maxRunCount,R.length);for(let v=0;v<d;v++)stats.maxDegree=Math.max(stats.maxDegree,G.filter(e=>e.includes(v)).length);
 realizeTF(I,st);if(fixed.length<3&&R.length>=4&&G.length>=8)fixed.push({I,c,run:runRectangles(Array.from({length:d},(_,i)=>i),c,G)});
 }return{st,stats,fixed}
}
function runPacket(){return{exhaustive:exhaustiveRuns(6),generated:generatedRuns(2000)}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(runPacket()));
