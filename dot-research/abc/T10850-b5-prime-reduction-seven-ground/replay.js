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

function comparisonOrientation(d,G){
 let idx=Array.from({length:d},()=>Array(d).fill(-1)),E=G.map(e=>e.slice().sort((a,b)=>a-b));for(let i=0;i<E.length;i++){let[a,b]=E[i];idx[a][b]=idx[b][a]=i}
 let P=E.map((e,i)=>i),par=E.map(()=>0),find=i=>{if(P[i]!==i){let p=P[i],r=find(p);par[i]^=par[p];P[i]=r}return P[i]},join=(a,b,t)=>{let x=find(a),y=find(b),z=par[a]^par[b]^t;if(x===y)return !z;P[x]=y;par[x]=z;return true};
 for(let v=0;v<d;v++)for(let u=0;u<d;u++)if(idx[v][u]>=0)for(let w=u+1;w<d;w++)if(idx[v][w]>=0&&idx[u][w]<0)if(!join(idx[v][u],idx[v][w],(v>u)^(v>w)))return {ok:false,why:'induced-path parity'};
 let C=new Map;for(let i=0;i<E.length;i++){let p=find(i);if(!C.has(p))C.set(p,C.size)}
 let clauses=[];for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)for(let c=b+1;c<d;c++){let i=idx[a][b],j=idx[b][c],k=idx[a][c];if(i<0||j<0||k<0)continue;clauses.push([i,j,k].map((t,g)=>[C.get(find(t)),par[t]^(g===2?1:0)]))}
 let vals=Array(C.size).fill(-1),vars=Array.from({length:C.size},(_,i)=>i).sort((a,b)=>clauses.filter(c=>c.some(t=>t[0]===b)).length-clauses.filter(c=>c.some(t=>t[0]===a)).length);
 function rec(k){for(let cl of clauses){let v=cl.map(([i,p])=>vals[i]<0?-1:vals[i]^p);if(v.every(x=>x===0)||v.every(x=>x===1))return false}if(k===vars.length)return true;let i=vars[k];for(let a of [0,1]){vals[i]=a;if(rec(k+1))return true;}vals[i]=-1;return false;}
 if(!rec(0))return {ok:false,why:'triangle cycles'};
 let D=E.map(([a,b],i)=>vals[C.get(find(i))]^par[i]?[b,a]:[a,b]);let H=new Set(D.map(e=>e.join(',')));for(let[a,b]of D)for(let[c,d]of D)if(b===c)ck(H.has([a,d].join(',')),'transitive orientation');return{ok:true,D}
}
function orderedGeneral(n,z,idx){let has=(a,b)=>!!(z>>idx[a][b]&1);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!has(a,b))for(let c=b+1;c<n;c++)if(!has(b,c)&&has(a,c))return [false,false,false];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(has(a,c))for(let d=c+1;d<n;d++)if(has(b,d)&&!(has(a,b)&&has(c,d)||has(a,d)&&has(b,c)))return [true,false,false];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(has(a,b)){let plus=false;for(let r=a+1;r<b;r++){let p=has(a,r),m=has(b,r);ck(p||m);if(p&&!m)plus=true;if(m&&!p&&plus)return [true,true,false]}}
 return [true,true,true]
}
function scanGeneral(max=7){let counts=[],examples=[],allFbad=[];for(let n=0;n<=max;n++){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let c={n,all:1<<P.length,poset:0,J:0,F:0,noncompJ:0,noncompF:0};for(let z=0;z<(1<<P.length);z++){let [p,j,f]=orderedGeneral(n,z,idx);c.poset+=+p;c.J+=+j;c.F+=+f;if(!j)continue;let G=P.filter((e,i)=>z>>i&1),w=comparisonOrientation(n,G);if(!w.ok){c.noncompJ++;if(f){c.noncompF++;if(examples.length<20)examples.push({n,z,G,w});allFbad.push({n,z,G,w});}}}counts.push(c)}return{counts,examples,allFbad}}

function fullCap(n,G){let H=new Set(G.map(e=>ek(...e))),K=(a,b)=>H.has(ek(a,b)),cuts=[];for(let[a,b]of G){if(a>b)[a,b]=[b,a];let good=[];for(let k=a;k<b;k++){let ok=true;for(let i=a;i<=k;i++)for(let j=k+1;j<=b;j++)if(!K(i,j))ok=false;if(ok)good.push(k)}if(!good.length)return{ok:false,bad:[a,b]};cuts.push([a,b,good]);}return{ok:true,cuts}}

function gapCover(n,G){let H=new Set(G.map(e=>ek(...e))),E=G.map(e=>e.slice().sort((a,b)=>a-b)),options=[],byEdge=E.map(()=>[]),K=(a,b)=>H.has(ek(a,b));
 for(let k=0;k<n-1;k++){let R=[];for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let ok=true;for(let i=l;i<=k;i++)for(let j=k+1;j<=r;j++)if(!K(i,j))ok=false;if(ok)R.push({k,l,r})}for(let z of R)if(!R.some(q=>q!==z&&q.l<=z.l&&q.r>=z.r)){z.id=options.length;z.cover=E.map(([i,j],e)=>i>=z.l&&i<=k&&j>=k+1&&j<=z.r?e:-1).filter(e=>e>=0);options.push(z);for(let e of z.cover)byEdge[e].push(z.id)}}
 let selected=Array(n-1).fill(-1),covered=Array(E.length).fill(0),nodes=0;function rec(){nodes++;let e=-1,o=[];for(let i=0;i<E.length;i++)if(!covered[i]){let p=byEdge[i].filter(j=>selected[options[j].k]<0);if(!p.length)return false;if(e<0||p.length<o.length){e=i;o=p}}if(e<0)return true;for(let id of o){let z=options[id];selected[z.k]=id;for(let i of z.cover)covered[i]++;if(rec())return true;for(let i of z.cover)covered[i]--;selected[z.k]=-1;}return false}
 let ok=rec();return{ok,nodes,rect:ok?selected.filter(i=>i>=0).map(i=>options[i]):[],options}
}
function coverScan(max=7){let counts=[],bad=[];for(let n=2;n<=max;n++){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let c={n,J:0,F:0,Q:0,C:0,nodes:0,fail:0};for(let z=0;z<(1<<P.length);z++){let [p,j,f]=orderedGeneral(n,z,idx);if(!j)continue;c.J++;c.F+=+f;if(!f)continue;let G=P.filter((e,i)=>z>>i&1),q=fullCap(n,G);c.Q+=+q.ok;if(!q.ok)continue;let w=gapCover(n,G);c.C+=+w.ok;c.nodes+=w.nodes;c.fail+=+!w.ok;if(!w.ok&&bad.length<20)bad.push({n,z,G,w})}counts.push(c)}return{counts,bad}}

function compatibleRects(n,G,R,S){let H=new Set(G.map(e=>ek(...e))),has=(a,b)=>a!==b&&H.has(ek(a,b)),A=Array.from({length:R.k-R.l+1},(_,i)=>R.l+i),B=Array.from({length:R.r-R.k},(_,i)=>R.k+1+i),C=Array.from({length:S.k-S.l+1},(_,i)=>S.l+i),D=Array.from({length:S.r-S.k},(_,i)=>S.k+1+i),full=(X,Y)=>X.every(a=>Y.every(b=>has(a,b)));
 let same=full(A,D)&&full(C,B),op=full(A,C)&&full(B,D);
 if(same||op)return{ok:true,same,op};
 for(let a of A)for(let b of B)for(let c of C)for(let d of D)if(cross(a,b,c,d)&&!(C.includes(a)&&A.includes(c)||D.includes(b)&&B.includes(d)||D.includes(a)&&A.includes(d)||C.includes(b)&&B.includes(c)))return{ok:false,ends:[a,b,c,d],same,op};
 return{ok:true,same,op};
}
function rectCompatibleCover(n,G,ordinary=false){let H=new Set(G.map(e=>ek(...e))),E=G.map(e=>e.slice().sort((a,b)=>a-b)),options=[],byEdge=E.map(()=>[]),K=(a,b)=>H.has(ek(a,b));
 for(let k=0;k<n-1;k++)for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let ok=true;for(let i=l;i<=k;i++)for(let j=k+1;j<=r;j++)if(!K(i,j))ok=false;if(!ok)continue;let z={k,l,r,id:options.length};z.cover=E.map(([i,j],e)=>i>=l&&i<=k&&j>=k+1&&j<=r?e:-1).filter(e=>e>=0);options.push(z);for(let e of z.cover)byEdge[e].push(z.id)}
 let C=options.map((a,i)=>options.map((b,j)=>i===j?true:a.k!==b.k&&(ordinary||compatibleRects(n,G,a,b).ok))),selected=Array(n-1).fill(-1),covered=Array(E.length).fill(0),nodes=0;
 function rec(){nodes++;let e=-1,o=[];for(let i=0;i<E.length;i++)if(!covered[i]){let p=byEdge[i].filter(j=>selected[options[j].k]<0&&selected.every(id=>id<0||C[id][j]));if(!p.length)return false;if(e<0||p.length<o.length){e=i;o=p}}if(e<0)return true;for(let id of o){let z=options[id];selected[z.k]=id;for(let i of z.cover)covered[i]++;if(rec())return true;for(let i of z.cover)covered[i]--;selected[z.k]=-1;}return false}
 let ok=rec();return{ok,nodes,rect:ok?selected.filter(i=>i>=0).map(i=>options[i]):[],options,compatibility:C}
}
function compatScan(max=7){let counts=[],bad=[];for(let n=2;n<=max;n++){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let c={n,J:0,F:0,Q:0,C:0,R:0,nodes:0,fail:0};for(let z=0;z<(1<<P.length);z++){let [p,j,f]=orderedGeneral(n,z,idx);if(!j)continue;c.J++;c.F+=+f;if(!f)continue;let G=P.filter((e,i)=>z>>i&1),q=fullCap(n,G);c.Q+=+q.ok;if(!q.ok)continue;let w=gapCover(n,G);c.C+=+w.ok;if(!w.ok)continue;let t=rectCompatibleCover(n,G);c.R+=+t.ok;c.nodes+=t.nodes;c.fail+=+!t.ok;if(!t.ok&&bad.length<30)bad.push({n,z,G,t})}counts.push(c)}return{counts,bad}}

function fourCompatible(n,G,R,S){let {l,k,r}=R,{l:p,k:q,r:s}=S;if(k>q)return fourCompatible(n,G,S,R);ck(k<q);let f1=l<p&&p<=k,f2=q+1<=r&&r<s,f3=p<l&&r>s,ok=!(f1||f2||f3);
 let A=Array.from({length:k-l+1},(_,i)=>l+i),B=Array.from({length:r-k},(_,i)=>k+1+i),C=Array.from({length:q-p+1},(_,i)=>p+i),D=Array.from({length:s-q},(_,i)=>q+1+i),bad=null;for(let a of A)for(let b of B)for(let c of C)for(let d of D)if(cross(a,b,c,d)&&!(C.includes(a)&&A.includes(c)||D.includes(b)&&B.includes(d)||D.includes(a)&&A.includes(d)||C.includes(b)&&B.includes(c)))bad=[a,b,c,d];ck(ok===!bad,'interval forbidden patterns exactly four case');return{ok,f1,f2,f3,bad}}
function fourRectCover(n,G,ordinary=false){let H=new Set(G.map(e=>ek(...e))),E=G.map(e=>e.slice().sort((a,b)=>a-b)),options=[],byEdge=E.map(()=>[]),K=(a,b)=>H.has(ek(a,b));
 for(let k=0;k<n-1;k++)for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let ok=true;for(let i=l;i<=k;i++)for(let j=k+1;j<=r;j++)if(!K(i,j))ok=false;if(!ok)continue;let z={k,l,r,id:options.length};z.cover=E.map(([i,j],e)=>i>=l&&i<=k&&j>=k+1&&j<=r?e:-1).filter(e=>e>=0);options.push(z);for(let e of z.cover)byEdge[e].push(z.id)}
 let C=options.map((a,i)=>options.map((b,j)=>i===j?true:a.k!==b.k&&(ordinary||fourCompatible(n,G,a,b).ok))),selected=Array(n-1).fill(-1),covered=Array(E.length).fill(0),nodes=0;
 function rec(){nodes++;let e=-1,o=[];for(let i=0;i<E.length;i++)if(!covered[i]){let p=byEdge[i].filter(j=>selected[options[j].k]<0&&selected.every(id=>id<0||C[id][j]));if(!p.length)return false;if(e<0||p.length<o.length){e=i;o=p}}if(e<0)return true;for(let id of o){let z=options[id];selected[z.k]=id;for(let i of z.cover)covered[i]++;if(rec())return true;for(let i of z.cover)covered[i]--;selected[z.k]=-1;}return false}
 let ok=rec();return{ok,nodes,rect:ok?selected.filter(i=>i>=0).map(i=>options[i]):[],options,compatibility:C}
}
function fourScan(max=7){let counts=[],bad=[];for(let n=2;n<=max;n++){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let c={n,J:0,F:0,Q:0,C:0,R:0,nodes:0,fail:0};for(let z=0;z<(1<<P.length);z++){let [p,j,f]=orderedGeneral(n,z,idx);if(!j)continue;c.J++;c.F+=+f;if(!f)continue;let G=P.filter((e,i)=>z>>i&1),q=fullCap(n,G);c.Q+=+q.ok;if(!q.ok)continue;let w=gapCover(n,G);c.C+=+w.ok;if(!w.ok)continue;let t=fourRectCover(n,G);c.R+=+t.ok;c.nodes+=t.nodes;c.fail+=+!t.ok;if(!t.ok&&bad.length<30)bad.push({n,z,G,t})}counts.push(c)}return{counts,bad}}
function layoutGeneric(n,E){let C=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j]))C.push([i,j]);
 for(let z=0;z<30;z++){let t=[BigInt(1+rnd(100))];for(let i=1;i<n;i++)t.push(t.at(-1)+BigInt(1+rnd(100000)));let L=E.map(()=>[]),seen=new Set,ok=true;for(let k=0;k<C.length;k++){let[i,j]=C[k],[a,b]=E[i],[c,f]=E[j],den=t[a]+t[b]-t[c]-t[f];if(!den){ok=false;break}let x=frac(t[a]*t[b]-t[c]*t[f],den),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key)){ok=false;break}seen.add(key);L[i].push({k,x});L[j].push({k,x})}if(!ok)continue;L=L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(v=>v.k));return{n,E,C,L,t:t.map(String)};}throw Error('layout')}
function tryGeneral(I,layouts=5){let d=I.n,n=d+1,E=[...I.G,...Array.from({length:d},(_,i)=>[i,d])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),H=new Set(E.map(e=>ek(...e))),K=(a,b)=>H.has(ek(a,b)),tries=0,ambig=0;
 for(let z=0;z<layouts;z++){let X=layoutGeneric(n,E),opts=X.C.map(([i,j])=>{let[a,b]=E[i],[c,d]=E[j],p=K(a,d)&&K(c,b),m=K(a,c)&&K(b,d);ck(p||m);return p&&m?[0,1]:p?[0]:[1]}),S=opts.map(o=>o[0]),amb=[];for(let i=0;i<opts.length;i++)if(opts[i].length===2)amb.push(i);ambig=Math.max(ambig,amb.length);
  if(amb.length>25)continue;
  for(let k=0;k<(1<<amb.length);k++){for(let j=0;j<amb.length;j++)S[amb[j]]=k>>j&1;tries++;let G={...X,sign:S};if(directedCounterRotation(n,G,false,false).ok){let B=convertBase(n,G),q=auditBase(B);ck(!q.self.length&&q.H.length===E.length);let want=new Set(E.map(e=>ek(...e)));ck(q.H.every(e=>want.has(ek(...e))));return{ok:true,I,tries,ambig,X:{...X,sign:S.slice()},B,q}}}
 }return{ok:false,I,tries,ambig}
}

function chordSignSearch(n,X,H,cap=200000){let {E,C,L}=X,N=2*n,inc=[];for(let i=0;i<E.length;i++){let m=new Map;for(let k of L[i]){m.set(k,N);N+=2;}inc.push(m)}let O=Array.from({length:N},()=>[]);const a=(u,v)=>O[u].push(v);
 for(let i=0;i<E.length;i++){let[u,v]=E[i],S=L[i].map(k=>inc[i].get(k));let F=[2*u,...S,2*v+1],R=[2*v,...S.slice().reverse().map(j=>j+1),2*u+1];for(let k=1;k<F.length;k++){a(F[k-1],F[k]);a(R[k-1],R[k]);}}
 let opts=C.map(([i,j])=>{let[a,b]=E[i],[c,d]=E[j],p=H.has(ek(a,d))&&H.has(ek(c,b)),m=H.has(ek(a,c))&&H.has(ek(b,d));ck(p||m);return p&&m?[0,1]:p?[0]:[1]});let S=Array(C.length).fill(-1),nodes=0,validChecks=0;
 function set(k,b){ck(S[k]===-1);S[k]=b;let[i,j]=C[k],u=inc[i].get(k),v=inc[j].get(k)^b;for(let r=0;r<2;r++){a(u^r,v^r);a(v^r,u^r)}}
 function del(k){let b=S[k];ck(b>=0);let[i,j]=C[k],u=inc[i].get(k),v=inc[j].get(k)^b;for(let r=0;r<2;r++){ck(O[u^r].pop()===(v^r));ck(O[v^r].pop()===(u^r))}S[k]=-1;}
 let seen=new Int32Array(N),stamp=0,Q=new Int32Array(N);
 function valid(){validChecks++;for(let a=0;a<n;a++){stamp++;let t=0,h=0;Q[t++]=2*a;seen[2*a]=stamp;while(h<t){let u=Q[h++];for(let v of O[u])if(seen[v]!==stamp){if(v<2*n&&v%2===1){let b=v>>1;if(a===b||!H.has(ek(a,b)))return false}seen[v]=stamp;Q[t++]=v}}}return true}
 for(let k=0;k<C.length;k++)if(opts[k].length===1)set(k,opts[k][0]);if(!valid())return{ok:false,nodes,validChecks};
 function rec(){nodes++;if(nodes>cap)return false;let k=-1,choice=null,stack=[];for(;;){let forced=false;k=-1;choice=null;for(let i=0;i<S.length;i++)if(S[i]<0){let good=[];for(let b of opts[i]){set(i,b);if(valid())good.push(b);del(i)}if(!good.length){for(let j=stack.length-1;j>=0;j--)del(stack[j]);return false;}if(good.length===1){set(i,good[0]);stack.push(i);forced=true;break;}if(k<0){k=i;choice=good}}
 if(!forced)break}
 if(k<0)return true;
 for(let b of choice){set(k,b);if(rec())return true;del(k)}for(let j=stack.length-1;j>=0;j--)del(stack[j]);return false}
 let ok=rec();return{ok,nodes,validChecks,sign:ok?S:undefined,capHit:nodes>cap}
}
function tryFast(d,G,layouts=3){let n=d+1,E=[...G,...Array.from({length:d},(_,i)=>[i,d])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),H=new Set(E.map(e=>ek(...e))),nodes=0,checks=0,capHit=false;for(let i=0;i<layouts;i++){let X=layoutGeneric(n,E),q=chordSignSearch(n,X,H);nodes+=q.nodes;checks+=q.validChecks;capHit||=!!q.capHit;if(!q.ok)continue;let Z={...X,sign:q.sign},B=convertBase(n,Z),r=auditBase(B);ck(!r.self.length&&JSON.stringify(r.H)===JSON.stringify(E));return{ok:true,layout:i+1,nodes,checks,Z,r}}
 return{ok:false,nodes,checks,capHit}}
function fastScan(n=6){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let stats={n,J:0,F:0,R:0,actual:0,checks:0,nodes:0,paid:0,darts:0,layouts:{},capHit:0},bad=[];for(let z=0;z<(1<<P.length);z++){let[p,j,f]=orderedGeneral(n,z,idx);stats.J+=+j;stats.F+=+f;if(!j||!f)continue;let G=P.filter((e,i)=>z>>i&1);if(!fourRectCover(n,G).ok)continue;stats.R++;let q=tryFast(n,G,5);stats.checks+=q.checks;stats.nodes+=q.nodes;stats.capHit+=+!!q.capHit;if(!q.ok){bad.push({z,G,q});continue}stats.actual++;stats.paid+=q.r.paid;stats.darts+=q.r.darts;stats.layouts[q.layout]=(stats.layouts[q.layout]||0)+1}return{stats,bad}}

function directMultiControls(){let raw=(function(){
'use strict';
const assert=(b,m)=>{if(!b)throw Error(m||'assert')};assert.equal=(a,b,m)=>assert(a===b,m||JSON.stringify({a,b}));
let seed=0x25c0b84d;function rn(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
const key=(a,b)=>a<b?a+','+b:b+','+a;
const S={partitions:0,criterionPositive:0,criterionNegative:0,forbidden5:0,forbidden6:0,compressedStocks:0,compressedOlds:0,compressedColors:0,compressedPaid:0,splitNodes:0,baseNodes:0,physicalInsertions:0,rotationDarts:0,projectionChecks:0,bankChecks:0,expandedStocks:0,expandedOlds:0,expandedPaid:0,expandedLongRuns:0,expandedDarts:0,expandedProjectionChecks:0,maxCompressedN:0,maxExpandedN:0};
function combos(n,k,cb){let A=[];function rec(i){if(A.length===k){cb(A.slice());return;}for(let a=i;a<=n-(k-A.length);a++){A.push(a);rec(a+1);A.pop();}}rec(0);}
function classification(C){
 let n=C.length,k=new Set(C).size;if(k<3)return null;
 let crossing=false;combos(n,4,L=>{let A=L.map(i=>C[i]);if(A[0]===A[2]&&A[1]===A[3]&&A[0]!==A[1])crossing=true;});
 let runs=new Map;for(let i=0;i<n;i++)if(C[i]!==C[(i+n-1)%n])runs.set(C[i],1+(runs.get(C[i])||0));
 let badrun=[...runs.values()].some(x=>x>2),f5=false,f6=false;
 combos(n,5,L=>{let A=L.map(i=>C[i]);for(let rev of [false,true]){let B=rev?A.slice().reverse():A;for(let j=0;j<5;j++){let V=B.slice(j).concat(B.slice(0,j));if(V[0]===V[3]&&V[2]===V[4]&&new Set(V.slice(0,3)).size===3)f5=true;}}});
 combos(n,6,L=>{let A=L.map(i=>C[i]);for(let j=0;j<2;j++){let U=[A[j],A[j+2],A[j+4]],V=[A[1-j],A[3-j],A[5-j]];if(new Set(U).size===1&&V.every(v=>v!==U[0])&&new Set(V).size>=2)f6=true;}});
 assert.equal(!crossing&&!badrun,!f5&&!f6,JSON.stringify({C,crossing,badrun,f5,f6}));S.partitions++;S.criterionPositive+=+(!crossing&&!badrun);S.criterionNegative+=+(crossing||badrun);S.forbidden5+=+f5;S.forbidden6+=+f6;
 return !crossing&&!badrun;
}

function graph(n){
 let rim=Array.from({length:n},(_,i)=>i),F=[rim.slice()],E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%n]))),match=[],comp=[],N=n,dummyColor=10000;
 function addEdge(a,b,M=false){assert(!E.has(key(a,b)));E.add(key(a,b));(M?match:comp).push([a,b]);}
 function replace(L,...Ls){let i=F.indexOf(L);assert(i>=0);F.splice(i,1,...Ls);}
 function pair(L,a){
  let ix=L.indexOf(a);assert(ix>=0&&L.lastIndexOf(a)===ix);let p=N++,q=N++;addEdge(p,q,true);addEdge(a,p);
  let K=L.slice(0,ix).concat([a,p,q,p],L.slice(ix));replace(L,K);S.physicalInsertions++;return{L:K,p,q};
 }
 function split(L,i,j){if(i>j)[i,j]=[j,i];assert(i!==j);let a=L[i],b=L[j];assert(a!==b);addEdge(a,b);
  let A=L.slice(i,j+1),B=L.slice(j).concat(L.slice(0,i+1));assert(A.length>=3&&B.length>=3);replace(L,A,B);S.physicalInsertions++;return[A,B];}
 function splitUnique(L,a,b){let i=L.indexOf(a),j=L.indexOf(b);assert(i>=0&&j>=0&&L.lastIndexOf(a)===i&&L.lastIndexOf(b)===j);return split(L,i,j);}
 function activeOrder(L,A){let B=L.filter(a=>A.has(a));assert.equal(B.length,A.size);assert.equal(new Set(B).size,B.length);return B;}
 function base(L,R){
  S.baseNodes++;if(R.length<=1)return;
  let a=[],b=[],u=R[0];for(let j=0;j<R.length-1;j++){let X=pair(L,u);L=X.L;a.push(X.p);b.push(X.q);u=X.q;}
  let sides=splitUnique(L,b.at(-1),R.at(-1));if(R.length===2)return;
  L=sides.find(K=>R.slice(1,-1).every(a=>K.includes(a)));assert(L);
  for(let i=1;i<R.length-1;i++){
   let F=splitUnique(L,R[i],b[i-1]);let K=F.find(F=>F.includes(a[i]));assert(K);
   let P=splitUnique(K,R[i],a[i]);if(i<R.length-2){L=P.find(F=>F.includes(R[i+1])&&F.includes(b[i]));assert(L);}
  }
 }
 function solve(L,A){
  let order=activeOrder(L,A),by=new Map;for(let a of order){let c=A.get(a);if(!by.has(c))by.set(c,[]);by.get(c).push(a);}
  assert([...by.values()].every(X=>X.length<=2));let rep=[...by.values()].find(X=>X.length===2);
  if(!rep){base(L,order);return;}
  S.splitNodes++;let [A1,A2]=rep,idx=order.indexOf(A1),rot=order.slice(idx).concat(order.slice(0,idx)),j=rot.indexOf(A2),left=rot.slice(1,j),right=rot.slice(j+1);
  assert(left.length&&right.length);let LL=new Set(left.map(a=>A.get(a)));assert(right.every(a=>!LL.has(A.get(a))));
  let X=pair(L,A1),p=X.p,q=X.q;L=X.L;
  let ix=L.findIndex((a,i)=>a===p&&L[(i+L.length-1)%L.length]===q);assert(ix>=0);
  let [U,V]=split(L,ix,L.indexOf(A2)),FR=[U,V].find(K=>K.includes(q)),FL=FR===U?V:U;assert(left.every(a=>FL.includes(a))&&right.every(a=>FR.includes(a)));
  let Y=pair(FL,A1),z=Y.p,w=Y.q;FL=Y.L;
  ix=FL.findIndex((a,i)=>a===z&&FL[(i+1)%FL.length]===w);assert(ix>=0);
  [U,V]=split(FL,ix,FL.indexOf(A2));let Fleft=[U,V].find(K=>K.includes(w)),center=Fleft===U?V:U;assert(left.every(a=>Fleft.includes(a)));assert(center.includes(p)&&center.includes(z));
  splitUnique(center,p,z);
  let Lmap=new Map(left.map(a=>[a,A.get(a)])),Rmap=new Map(right.map(a=>[a,A.get(a)]));Lmap.set(w,dummyColor++);Rmap.set(q,dummyColor++);
  solve(Fleft,Lmap);solve(FR,Rmap);
 }
 return{get n(){return n},get N(){return N},get t(){return (N-n)/2},rim,F,E,match,comp,solve};
}
function rotation(g){
 let F=g.F.concat([g.rim.slice().reverse()]),R=Array.from({length:g.N},()=>new Map()),seen=new Set;
 for(let L of F){assert(L.length>=3);for(let i=0;i<L.length;i++){let a=L[i],b=L[(i+1)%L.length],c=L[(i+2)%L.length],k=a+','+b;assert(g.E.has(key(a,b))&&!seen.has(k));seen.add(k);assert(!R[b].has(a));R[b].set(a,c);}}
 assert.equal(seen.size,2*g.E.size);assert.equal(g.N-g.E.size+F.length,2);
 const loops=R.map(M=>{let a=[...M.keys()][0],u=a,L=[];assert(a!==undefined);do{L.push(u);u=M.get(u);assert(u!==undefined&&L.length<=M.size);}while(u!==a);assert.equal(L.length,M.size);return L;});
 S.rotationDarts+=seen.size;return loops;
}
function project(n,t,E,C,exp=false){
 let N=n+2*t,G=Array.from({length:N},()=>[]),mate=a=>n+((a-n)^1);
 for(let[a,b]of E){if(b>=n)G[a].push(mate(b));if(a>=n)G[b].push(mate(a));}
 let H=new Set;for(let a=0;a<n;a++){let Q=[a],V=new Set(Q);for(let u of Q)for(let v of G[u])if(!V.has(v)){V.add(v);Q.push(v);}for(let[x,y]of E){if(x<n&&V.has(y))H.add(key(a,x));if(y<n&&V.has(x))H.add(key(a,y));}}
 for(let a=0;a<n;a++)for(let b=a;b<n;b++){assert.equal(H.has(key(a,b)),C[a]!==C[b],JSON.stringify({n,t,C,a,b}));if(exp)S.expandedProjectionChecks++;else S.projectionChecks++;}
 if(t<=7&&!exp){let W=Array.from({length:n},()=>[]),D=[];for(let[a,b]of E){if(a<n)W[a].push(b);else if(b<n)W[b].push(a);else D.push([a,b]);}
  let neg=(s,p)=>((s>>((p-n)>>1))&1)===((p-n)&1),T=W.map(()=>0n),k=0;
  for(let s=0;s<1<<t;s++)if(D.every(([a,b])=>neg(s,a)||neg(s,b))){for(let a=0;a<n;a++)if(W[a].every(p=>neg(s,p)))T[a]|=1n<<BigInt(k);k++;}
  assert(T.every(x=>x!==0n));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)assert.equal((T[a]&T[b])===0n,C[a]!==C[b]);S.bankChecks++;
 }
}
function expand(g,R,C,sizes){
 const oldN=sizes.reduce((a,b)=>a+b,0),newT=g.t+sizes.filter(x=>x>1).length,N=oldN+2*newT,mp=new Map,roots=[],mateOf=new Map,labels=[];let start=0,next=oldN+2*g.t;
 for(let a=0;a<g.n;a++){let L=Array.from({length:sizes[a]},()=>start++);roots.push(L);labels.push(...L.map(()=>C[a]));if(L.length===1)mp.set(a,L[0]);else{mp.set(a,next);mateOf.set(a,next+1);next+=2;}}
 assert.equal(next,N);for(let j=0;j<2*g.t;j++)mp.set(g.n+j,oldN+j);
 const rim=Array.from({length:oldN},(_,i)=>i),match=g.match.map(e=>e.map(a=>mp.get(a))),comp=g.comp.map(e=>e.map(a=>mp.get(a))),RR=Array.from({length:N},()=>[]);
 for(let a=0;a<g.n;a++){
  let L=roots[a],p=mp.get(a),u=mateOf.get(a),prev=(a+g.n-1)%g.n,next=(a+1)%g.n,ix=R[a].indexOf(prev);assert(ix>=0);
  let fan=R[a].slice(ix+1).concat(R[a].slice(0,ix)).filter(v=>v!==next).map(v=>mp.get(v));
  if(L.length===1){let r=L[0];RR[r]=[(r+oldN-1)%oldN,...fan,(r+1)%oldN];}
  else{RR[p]=[u,...fan];RR[u]=[p,...L.slice().reverse()];match.push([p,u]);for(let r of L){RR[r]=[(r+oldN-1)%oldN,u,(r+1)%oldN];comp.push([r,u]);}}
 }
 for(let a=g.n;a<g.N;a++)RR[mp.get(a)]=R[a].map(v=>mp.get(v));
 let E=new Set(rim.map((a,i)=>key(a,rim[(i+1)%oldN])));for(let e of match.concat(comp)){let k=key(...e);assert(!E.has(k));E.add(k);}
 let D=new Set,faces=[],sum=0;for(let a=0;a<N;a++){assert(new Set(RR[a]).size===RR[a].length);for(let b of RR[a])assert(E.has(key(a,b))&&RR[b].includes(a));sum+=RR[a].length;}assert.equal(sum,2*E.size);
 for(let a=0;a<N;a++)for(let b of RR[a])if(!D.has(a+','+b)){let u=a,v=b,L=[];do{assert(!D.has(u+','+v));D.add(u+','+v);L.push(u);let A=RR[v],i=A.indexOf(u);[u,v]=[v,A[(i+1)%A.length]];}while(u!==a||v!==b);faces.push(L);}
 assert.equal(N-E.size+faces.length,2);assert.equal(D.size,2*E.size);let exterior=faces.find(L=>L.length===oldN&&L.every(x=>x<oldN));assert(exterior);for(let i=0;i<exterior.length;i++)assert.equal(exterior[(i+1)%exterior.length],(exterior[i]+oldN-1)%oldN);
 S.expandedStocks++;S.expandedOlds+=oldN;S.expandedPaid+=newT;S.expandedLongRuns+=sizes.filter(x=>x>1).length;S.expandedDarts+=D.size;S.maxExpandedN=Math.max(S.maxExpandedN,oldN);project(oldN,newT,comp,labels,true);return{oldN,newT,N,match,comp,RR,labels};
}
function allMatch(n,cb){
 function rec(lo,hi,fn){if(lo>hi){fn([]);return;}rec(lo+1,hi,fn);for(let j=lo+2;j<=hi;j++){if(lo===0&&j===n-1)continue;rec(lo+1,j-1,L=>rec(j+1,hi,R=>fn([[lo,j],...L,...R])));}}
 rec(0,n-1,cb);
}

function multiWitness(C,sizes){let g=graph(C.length),A=new Map(C.map((c,i)=>[i,c]));g.solve(g.F[0],A);let R=rotation(g);project(g.n,g.t,g.comp,C);let e=expand(g,R,C,sizes);return{C,sizes,e}}
function twoReal(){return [multiWitness([0,1,2,0,3],[1,2,2,1,1]),multiWitness([0,1,2,3,1,4],[1,2,1,1,1,1])]}

return twoReal();})();return raw.map(({C,sizes,e})=>{let old=Array.from({length:e.oldN},(_,i)=>'v'+i),comp=e.comp.map(a=>a.map(x=>'v'+x)),match=e.match.map(a=>a.map(x=>'v'+x)),rot=Object.fromEntries(e.RR.map((L,i)=>['v'+i,L.map(x=>'v'+x)])),q=physicalAudit(comp,match,rot,old,old);ck(!q.self.length);let H=[];for(let a=0;a<e.oldN;a++)for(let b=a+1;b<e.oldN;b++)if(e.labels[a]!==e.labels[b])H.push([a,b]);ck(JSON.stringify(q.H)===JSON.stringify(H));return{C,sizes,labels:e.labels,comp,match,rot,old,q}})}
function d6packet(){let s=fastScan(6),actual=directMultiControls();ck(s.bad.length===2&&s.bad.every(x=>[28623,30431].includes(x.z)));for(let i=0;i<2;i++){let z=s.bad[i].G,old=actual[i].q.H.filter(e=>e[1]<6);ck(JSON.stringify(z)===JSON.stringify(old));}return{fast:s,actual}}
function moduleReductions(n,G){let H=new Set(G.map(e=>ek(...e))),has=(a,b)=>a!==b&&H.has(ek(a,b)),out=[];for(let l=0;l<n;l++)for(let r=l+1;r<n;r++){if(l===0&&r===n-1)continue;let S=Array.from({length:r-l+1},(_,i)=>l+i),V=Array.from({length:n},(_,i)=>i).filter(i=>i<=l||i>r),isModule=true;for(let v=0;v<n;v++)if(v<l||v>r){let b=has(v,l);if(S.some(u=>has(v,u)!==b))isModule=false;}if(!isModule)continue;
 let T=G.filter(e=>e.every(a=>a>=l&&a<=r)).map(e=>e.map(x=>x-l)),U=G.filter(e=>e.every(a=>V.includes(a))).map(e=>e.map(x=>V.indexOf(x))),q=fourRectCover(S.length,T),w=fourRectCover(V.length,U);
 if(q.ok&&w.ok)out.push({l,r,S,V,T,U,q:q.rect,w:w.rect})
 }return out}

function baseFromMulti(q){let old=q.old.slice(),rot={};for(let[v,A]of Object.entries(q.rot)){let L=A.slice().reverse();if(old.includes(v)){let i=old.indexOf(v),prev=old[(i+old.length-1)%old.length],next=old[(i+1)%old.length],p=L.indexOf(prev);L=L.slice(p).concat(L.slice(0,p));ck(L[1]===next);L=L.slice(2)}rot[v]=L}
 let B={old,comp:q.comp,match:q.match,rot,H:q.q.H},w=auditBase(B);ck(!w.self.length&&JSON.stringify(w.H)===JSON.stringify(q.q.H));return B}
function actualSmall(d,G){let q=tryFast(d,G,100);if(q.ok)return{B:convertBase(d+1,q.Z),method:'straight',q:q.r};let C=directMultiControls().find(r=>d===6&&JSON.stringify(r.q.H.filter(e=>e[1]<d))===JSON.stringify(G));ck(C,'small stock must have known physical witness '+JSON.stringify({d,G,q}));return{B:baseFromMulti(C),method:'multipartite',q:C.q}}
function substituteBlock(B,L,idx){
 let nb=B.old.length,nl=L.old.length,m=nl-1,N=nb+m-1,old=Array.from({length:N},(_,i)=>'o'+i),p='gateP',q='gateQ';let bmap=new Map,lmap=new Map;
 for(let i=0;i<nb;i++)bmap.set(B.old[i],i===idx?p:old[i+(i>idx?m-1:0)]);
 for(let i=0;i<nl;i++)lmap.set(L.old[i],i===m?q:old[idx+i]);
 for(let[a,b]of B.match){bmap.set(a,'B:'+a);bmap.set(b,'B:'+b)}for(let[a,b]of L.match){lmap.set(a,'L:'+a);lmap.set(b,'L:'+b)}
 let comp=B.comp.map(e=>e.map(v=>bmap.get(v))).concat(L.comp.map(e=>e.map(v=>lmap.get(v)))),match=B.match.map(e=>e.map(v=>bmap.get(v))).concat(L.match.map(e=>e.map(v=>lmap.get(v))),[[p,q]]),rot={};
 for(let[v,A]of Object.entries(B.rot)){let u=bmap.get(v);rot[u]=A.map(w=>bmap.get(w));if(u===p)rot[u].push(q)}
 for(let[v,A]of Object.entries(L.rot)){let u=lmap.get(v);rot[u]=A.map(w=>lmap.get(w));if(u===q)rot[u].push(p)}
 return{old,comp,match,rot}
}
function moduleWitness(d,G){let Ms=moduleReductions(d,G);ck(Ms.length>0);let M=Ms.slice().sort((a,b)=>Math.max(a.S.length,a.V.length)-Math.max(b.S.length,b.V.length)||a.S.length-b.S.length)[0],outer=actualSmall(M.V.length,M.U),inner=actualSmall(M.S.length,M.T),B=substituteBlock(outer.B,inner.B,M.l),q=auditBase(B),E=[...G,...Array.from({length:d},(_,i)=>[i,d])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(E),'actual substitution exact');return{M,outer:{method:outer.method,paid:outer.q.paid},inner:{method:inner.method,paid:inner.q.paid},B,q}}
function d7ModuleControls(bad){let st={stocks:0,paid:0,darts:0,old:0,types:{},multipartite:0},stocks=[];for(let{z,G}of bad){let w=moduleWitness(7,G);st.stocks++;st.paid+=w.q.paid;st.darts+=w.q.darts;st.old+=w.B.old.length;let m=w.M.S.length;st.types[m]=(st.types[m]||0)+1;st.multipartite+=+(w.outer.method==='multipartite')+ +(w.inner.method==='multipartite');stocks.push({z,G,M:w.M,outer:w.outer,inner:w.inner,paid:w.q.paid,darts:w.q.darts,...(stocks.length<3?{B:w.B,q:w.q}:{})})}return{st,stocks}}
function purePair(R,S){let {l,k,r}=R,{l:p,k:q,r:s}=S;if(k>q)return purePair(S,R);return k<q&&!(l<p&&p<=k||q+1<=r&&r<s||p<l&&r>s)}
function pureCover(n,G){let H=new Set(G.map(e=>ek(...e))),E=G,options=[],byEdge=E.map(()=>[]),K=(a,b)=>H.has(ek(a,b));
 for(let k=0;k<n-1;k++)for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let ok=true;for(let i=l;i<=k;i++)for(let j=k+1;j<=r;j++)if(!K(i,j))ok=false;if(!ok)continue;let z={k,l,r,id:options.length};z.cover=E.map(([i,j],e)=>i>=l&&i<=k&&j>=k+1&&j<=r?e:-1).filter(e=>e>=0);options.push(z);for(let e of z.cover)byEdge[e].push(z.id)}
 let C=options.map((a,i)=>options.map((b,j)=>i===j?true:purePair(a,b))),selected=Array(n-1).fill(-1),covered=Array(E.length).fill(0),nodes=0;
 function rec(){nodes++;let e=-1,o=[];for(let i=0;i<E.length;i++)if(!covered[i]){let p=byEdge[i].filter(j=>selected[options[j].k]<0&&selected.every(id=>id<0||C[id][j]));if(!p.length)return false;if(e<0||p.length<o.length){e=i;o=p}}if(e<0)return true;for(let id of o){let z=options[id];selected[z.k]=id;for(let i of z.cover)covered[i]++;if(rec())return true;for(let i of z.cover)covered[i]--;selected[z.k]=-1;}return false}
 let ok=rec();return{ok,nodes,rect:ok?selected.filter(i=>i>=0).map(i=>options[i]):[]}
}
function hasModule(n,G){let H=Array.from({length:n},()=>0);for(let[a,b]of G){H[a]|=1<<b;H[b]|=1<<a}for(let l=0;l<n;l++)for(let r=l+1;r<n;r++){if(l===0&&r===n-1)continue;let mask=((1<<(r-l+1))-1)<<l,ok=true;for(let a=0;a<n;a++)if(!(mask>>a&1)){let q=H[a]&mask;if(q!==0&&q!==mask){ok=false;break}}if(ok)return[l,r];}return null}

function primeInventory(n=7){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let all=(1<<P.length)-1,stats={n,posets:0,J:0,F:0,R:0,nonprime:0,prime:0,coverNodes:0},pred=[];function rec(j,z){if(j===n){stats.posets++;let Gmask=all^z,[p,J,F]=orderedGeneral(n,Gmask,idx);ck(p);stats.J+=+J;stats.F+=+F;if(!J||!F)return;let G=P.filter((e,i)=>Gmask>>i&1),q=pureCover(n,G);stats.coverNodes+=q.nodes;if(!q.ok)return;stats.R++;if(hasModule(n,G))stats.nonprime++;else stats.prime++;return}for(let a=0;a<(1<<j);a++){let ok=true;for(let i=0;i<j;i++)if((a>>i&1)&&((pred[i]&a)!==pred[i])){ok=false;break}if(!ok)continue;let y=z;for(let i=0;i<j;i++)if(a>>i&1)y|=1<<idx[i][j];pred[j]=a;rec(j+1,y);}}rec(0,0);return stats}
function d7packet(){let s=fastScan(7);rng=0x849f135e;let g=d7ModuleControls(s.bad),p=primeInventory(7);ck(s.stats.actual+g.st.stocks===s.stats.R&&s.bad.length===78);return{fast:s,modules:g,prime:p}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(d7packet()));
