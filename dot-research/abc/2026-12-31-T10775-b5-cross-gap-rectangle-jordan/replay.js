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
 if(!verifyRotation)return {ok:true,hidden:h,reaches:reaches/2,learned,self};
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

function layoutGeneric(n,E){let C=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j]))C.push([i,j]);
 for(let z=0;z<30;z++){let t=[BigInt(1+rnd(100))];for(let i=1;i<n;i++)t.push(t.at(-1)+BigInt(1+rnd(100000)));let L=E.map(()=>[]),seen=new Set,ok=true;for(let k=0;k<C.length;k++){let[i,j]=C[k],[a,b]=E[i],[c,f]=E[j],den=t[a]+t[b]-t[c]-t[f];if(!den){ok=false;break}let x=frac(t[a]*t[b]-t[c]*t[f],den),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key)){ok=false;break}seen.add(key);L[i].push({k,x});L[j].push({k,x})}if(!ok)continue;L=L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(v=>v.k));return{n,E,C,L,t:t.map(String)};}throw Error('layout')}
function tryGeneral(I,layouts=5){let d=I.n,n=d+1,E=[...I.G,...Array.from({length:d},(_,i)=>[i,d])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),H=new Set(E.map(e=>ek(...e))),K=(a,b)=>H.has(ek(a,b)),tries=0,ambig=0;
 for(let z=0;z<layouts;z++){let X=layoutGeneric(n,E),opts=X.C.map(([i,j])=>{let[a,b]=E[i],[c,d]=E[j],p=K(a,d)&&K(c,b),m=K(a,c)&&K(b,d);ck(p||m);return p&&m?[0,1]:p?[0]:[1]}),S=opts.map(o=>o[0]),amb=[];for(let i=0;i<opts.length;i++)if(opts[i].length===2)amb.push(i);ambig=Math.max(ambig,amb.length);
  if(amb.length>25)continue;
  for(let k=0;k<(1<<amb.length);k++){for(let j=0;j<amb.length;j++)S[amb[j]]=k>>j&1;tries++;let G={...X,sign:S};if(directedCounterRotation(n,G,false,false).ok){let B=convertBase(n,G),q=auditBase(B);ck(!q.self.length&&q.H.length===E.length);let want=new Set(E.map(e=>ek(...e)));ck(q.H.every(e=>want.has(ek(...e))));return{ok:true,I,tries,ambig,X:{...X,sign:S.slice()},B,q}}}
 }return{ok:false,I,tries,ambig}
}
function fullCap(n,G){let H=new Set(G.map(e=>ek(...e))),K=(a,b)=>H.has(ek(a,b)),cuts=[];for(let[a,b]of G){if(a>b)[a,b]=[b,a];let good=[];for(let k=a;k<b;k++){let ok=true;for(let i=a;i<=k;i++)for(let j=k+1;j<=b;j++)if(!K(i,j))ok=false;if(ok)good.push(k)}if(!good.length)return{ok:false,bad:[a,b]};cuts.push([a,b,good]);}return{ok:true,cuts}}

function intervalHinge(B){
 let n=B.old.length,d=n-1,x=B.old[d],mate=new Map,O=new Map;for(let[a,b]of B.match){mate.set(a,b);mate.set(b,a)}for(let a of B.old){mate.set(a,'z:'+a);mate.set('z:'+a,a)}
 function arc(a,b){if(!O.has(a))O.set(a,[]);O.get(a).push(b)}
 for(let [a,b]of B.comp){arc(a,mate.get(b));arc(b,mate.get(a))}
 const bfs=a=>{let Q=[a],pre=new Map([[a,null]]);for(let v of Q)for(let w of O.get(v)||[])if(!pre.has(w)){Q.push(w);pre.set(w,v)}return pre};
 const R=new Map([...mate.keys()].map(a=>[a,bfs(a)])),P=new Set(R.get(x).keys()),M=new Set([...P].map(a=>mate.get(a))),D=new Map,oldH=new Set(B.H.map(e=>ek(...e)));ck(P.size===M.size&&!([...P].some(a=>M.has(a))),'P and mate P disjoint');
 let stat={P:P.size,intervals:0,totalDesc:0,maxDesc:0,hiddenInterval:0,edgeHinges:0,neutralHinges:0,directHinges:0,maxNeutral:0,completePairs:0,midRoots:0,projectedVertices:0,treeCrossings:0};
 for(let a of P){for(let b of O.get(a)||[])ck(P.has(b),'P forward closed');let roots=Array.from({length:d},(_,i)=>i).filter(i=>R.get(a).has(mate.get(B.old[i])));D.set(a,roots);if(roots.length){ck(roots.at(-1)-roots[0]+1===roots.length,'all descendant roots form interval');stat.intervals++;stat.totalDesc+=roots.length;stat.maxDesc=Math.max(stat.maxDesc,roots.length);if(a!==x&&!a.startsWith('z:'))stat.hiddenInterval++;}}
 for(let[a,b]of B.H)if(b<d){
  let pre=R.get(B.old[a]),end=mate.get(B.old[b]);ck(pre.has(end));let path=[];for(let t=end;t!==null;t=pre.get(t))path.push(t);path.reverse();
  let loc=t=>M.has(t)?0:P.has(t)?2:1,tags=path.map(loc);ck(tags[0]===0&&tags.at(-1)===2&&tags.every((v,i)=>!i||tags[i-1]<=v),'bar-P neutral P order');
  let u=tags.lastIndexOf(0),v=tags.indexOf(2),A=D.get(mate.get(path[u])),C=D.get(path[v]);ck(A.includes(a)&&C.includes(b)&&A.every(i=>!C.includes(i)));
  stat.edgeHinges++;stat.neutralHinges+=+(v-u>1);stat.directHinges+=+(v-u===1);stat.maxNeutral=Math.max(stat.maxNeutral,v-u-1);
  for(let i of A)for(let j of C){ck(oldH.has(ek(i,j)),'complete actual hinge rectangle');stat.completePairs++}
  let phys=t=>[t,mate.get(t)].sort()[0];ck(new Set(path.map(phys)).size===path.length,'carrier projection simple');stat.projectedVertices+=path.length;
  let prefix=new Set(path.slice(0,u+1).map(phys)),suffix=new Set(path.slice(v).map(phys)),mid=new Set(path.slice(u+1,v).map(phys)),PV=new Set([...P].map(phys));ck([...mid].every(t=>!PV.has(t)));
  let ordered=[...A,...C].sort((a,b)=>a-b);ck(ordered.at(-1)-ordered[0]+1===ordered.length,'desc intervals adjacent');
  for(let r=a+1;r<b;r++){stat.midRoots++;let q=[],p=R.get(x),z=mate.get(B.old[r]);for(let k=z;k!==null;k=p.get(k))q.push(k);let hits=q.filter(t=>prefix.has(phys(t))||suffix.has(phys(t)));ck(hits.length>0,'actual root path meets prefix/suffix');for(let t of hits){stat.treeCrossings++;if(prefix.has(phys(t))){ck(A.includes(r)&&R.get(mate.get(path[u])).has(t)&&R.get(t).has(mate.get(B.old[r])),'real contra prefix splice')}if(suffix.has(phys(t))){ck(C.includes(r)&&R.get(path[v]).has(t)&&R.get(t).has(mate.get(B.old[r])),'real forward suffix splice')}}}
 }return stat;
}
function maxClique(d,G){let H=new Set(G.map(e=>ek(...e))),max=0;for(let z=1;z<(1<<d);z++){let U=Array.from({length:d},(_,i)=>i).filter(i=>z>>i&1);if(U.length<=max)continue;if(U.every((a,i)=>U.slice(i+1).every(b=>H.has(ek(a,b)))))max=U.length;}return max}
function hingeSample(N=2500){let st={stocks:0,noSelf:0,dedup:0,triangular:0,clique4:0,clique5:0,noncomp:0,old:0,paid:0,darts:0,learned:0,properCrossings:0},mats=[],seen=new Set,attempt=0;while(st.stocks<N&&attempt<1000000){attempt++;let d=3+rnd(8),n=d+1,E=[],p=8+rnd(65);for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)if(rnd(101)<p)E.push([a,b]);for(let a=0;a<d;a++)E.push([a,d]);E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign};let f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;st.noSelf++;let G=f.learned.filter(e=>e[1]<d),key=JSON.stringify([d,G]);if(seen.has(key)){st.dedup++;continue;}seen.add(key);
 let B=convertBase(n,Q),r=auditBase(B),w=intervalHinge(B);ck(!r.self.length&&JSON.stringify(r.H)===JSON.stringify(f.learned));let c=maxClique(d,G),ori=comparisonOrientation(d,G);ck(fullCap(d,G).ok);st.stocks++;st.triangular+=+(c>=3);st.clique4+=+(c>=4);st.clique5+=+(c>=5);st.noncomp+=+!ori.ok;st.old+=n;st.paid+=r.paid;st.darts+=r.darts;st.learned+=r.H.length;st.properCrossings+=X.C.length;for(let[k,v]of Object.entries(w))st[k]=k.startsWith('max')?Math.max(st[k]||0,v):(st[k]||0)+v;
 if(mats.length<3||(!ori.ok&&!mats.some(q=>!q.comp))||(c>=5&&!mats.some(q=>q.clique>=5)))mats.push({d,G,Q,clique:c,comp:ori.ok,q:r,w});
 }return{st,attempt,mats}}

function gapHinges(B){let n=B.old.length,d=n-1,x=B.old[d],mate=new Map,O=new Map;for(let[a,b]of B.match){mate.set(a,b);mate.set(b,a)}for(let a of B.old){mate.set(a,'z:'+a);mate.set('z:'+a,a)}for(let[a,b]of B.comp){for(let[u,v]of [[a,mate.get(b)],[b,mate.get(a)]]){if(!O.has(u))O.set(u,[]);O.get(u).push(v)}}
 const bfs=a=>{let Q=[a],pre=new Map([[a,null]]);for(let v of Q)for(let w of O.get(v)||[])if(!pre.has(w)){Q.push(w);pre.set(w,v)}return pre};let P=new Set(bfs(x).keys()),M=new Set([...P].map(v=>mate.get(v))),D=new Map,oldH=new Set(B.H.map(e=>ek(...e))),groups=new Map,all=0;
 for(let v of P){let p=bfs(v),A=Array.from({length:d},(_,i)=>i).filter(i=>p.has(mate.get(B.old[i])));if(A.length)D.set(v,A)}
 for(let [v,A]of D){let src=mate.get(v),Q=[src],seen=new Set(Q),ends=new Set;for(let t of Q)for(let w of O.get(t)||[]){if(P.has(w)){if(D.has(w))ends.add(w);continue}if(M.has(w)||seen.has(w))continue;seen.add(w);Q.push(w)}
  for(let w of ends){let C=D.get(w),a=A,b=C;if(a[0]>b[0])[a,b]=[b,a];ck(a.at(-1)+1===b[0]);let k=a.at(-1),r=groups.get(k);if(!r)groups.set(k,r={left:a[0],right:b.at(-1),hinges:[]});r.left=Math.min(r.left,a[0]);r.right=Math.max(r.right,b.at(-1));r.hinges.push({v,w,A,C});all++}}
 let bad=[];for(let [k,{left,right,hinges}]of groups)for(let i=left;i<=k;i++)for(let j=k+1;j<=right;j++)if(!oldH.has(ek(i,j)))bad.push({i,j,k,left,right,hinges});
 return{ok:!bad.length,all,gaps:groups.size,bad:bad.slice(0,1),groups:[...groups]}}
function gapSample(N=1000){let stats={stocks:0,triangle:0,hinges:0,gaps:0,noncomp:0},seen=new Set,attempt=0,fail=null;while(stats.stocks<N&&attempt<1000000){attempt++;let d=3+rnd(8),n=d+1,E=[],p=8+rnd(65);for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)if(rnd(101)<p)E.push([a,b]);for(let a=0;a<d;a++)E.push([a,d]);E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign};let f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let G=f.learned.filter(e=>e[1]<d),key=JSON.stringify([d,G]);if(seen.has(key))continue;seen.add(key);let B=convertBase(n,Q),r=auditBase(B),w=gapHinges(B);stats.stocks++;stats.triangle+=+(maxClique(d,G)>=3);stats.hinges+=w.all;stats.gaps+=w.gaps;if(!w.ok){fail={d,G,Q,B,r,w};break;}}
 return{stats,attempt,fail}}

function packingAudit(B){
 let base=gapHinges(B);ck(base.ok);let n=B.old.length,d=n-1,x=B.old[d],mate=new Map,O=new Map;for(let[a,b]of B.match){mate.set(a,b);mate.set(b,a)}for(let a of B.old){mate.set(a,'z:'+a);mate.set('z:'+a,a)}
 for(let[a,b]of B.comp)for(let[u,v]of [[a,mate.get(b)],[b,mate.get(a)]]){if(!O.has(u))O.set(u,[]);O.get(u).push(v)}
 const bfs=(a,allow=()=>true)=>{let Q=[a],pre=new Map([[a,null]]);for(let v of Q)for(let w of O.get(v)||[])if(!pre.has(w)&&allow(w)){Q.push(w);pre.set(w,v)}return pre};
 const path=(p,z)=>{ck(p.has(z));let Q=[];for(let i=z;i!==null;i=p.get(i))Q.push(i);return Q.reverse()};
 let P=new Set(bfs(x).keys()),M=new Set([...P].map(v=>mate.get(v))),region=v=>M.has(v)?0:P.has(v)?2:1,phys=t=>[t,mate.get(t)].sort()[0];
 const central=(v,w)=>path(bfs(mate.get(v),t=>region(t)===1||t===w),w);
 const carrier=(z,a,b)=>{let L=path(bfs(z.v),mate.get(B.old[a])).map(v=>mate.get(v)).reverse(),C=central(z.v,z.w),R=path(bfs(z.w),mate.get(B.old[b]));let Q=L.concat(C.slice(1,-1),R);ck(Q[0]===B.old[a]&&Q.at(-1)===mate.get(B.old[b])&&new Set(Q.map(phys)).size===Q.length);return Q}
 let checks={all:base.all,gaps:base.gaps,maxRect:0,orderedHinges:0,antiPairs:0,neutralMeetings:0,mergedLength:0,fullPairChecks:0},rectangles=[],oldH=new Set(B.H.filter(e=>e[1]<d).map(e=>ek(...e))),cover=new Set;
 for(let [k,g]of base.groups){let T=new Map;for(let q of g.hinges){let z=q.A[0]<q.C[0]?{v:q.v,w:q.w,A:q.A,B:q.C}:{v:q.w,w:q.v,A:q.C,B:q.A};T.set(z.v+'>'+z.w,z)}T=[...T.values()];checks.orderedHinges+=T.length;
  let maximal=T.find(z=>z.A[0]===g.left&&z.B.at(-1)===g.right);ck(maximal,'maximal gap rectangle is an actual productive neutral hinge');checks.maxRect++;for(let a of maximal.A)for(let b of maximal.B){checks.fullPairChecks++;ck(oldH.has(ek(a,b)));cover.add(ek(a,b))}
  for(let z of T)for(let y of T)if(z.A[0]<y.A[0]&&z.B.at(-1)<y.B.at(-1)){checks.antiPairs++;let a=z.A[0],b=y.B.at(-1),L=carrier(z,a,k+1),R=carrier(y,k,b),hits=[];let Q=new Map(R.map((t,i)=>[phys(t),[i,t]]));for(let i=0;i<L.length;i++)if(Q.has(phys(L[i]))){let [j,u]=Q.get(phys(L[i]));ck(region(L[i])===1&&region(u)===1&&L[i]===u,'all physical intersections identical neutral state');hits.push([i,j]);checks.neutralMeetings++}ck(hits.length>0,'alternating actual carriers meet');let[i,j]=hits[0],a0=L.indexOf(mate.get(z.v)),b0=R.indexOf(y.w);ck(a0<i&&j<b0);let merged=L.slice(a0,i+1).concat(R.slice(j+1,b0+1));ck(merged.every((u,k)=>!k||O.get(merged[k-1])?.includes(u))&&merged[0]===mate.get(z.v)&&merged.at(-1)===y.w&&merged.slice(1,-1).every(v=>region(v)===1));checks.mergedLength+=merged.length;ck(T.some(q=>q.v===z.v&&q.w===y.w),'merged actual neutral reach present');}
  rectangles.push({k,left:g.left,right:g.right,v:maximal.v,w:maximal.w});
 }
 ck(cover.size===oldH.size&&[...oldH].every(e=>cover.has(e)),'all learned ground support exactly per-gap maximal rectangles');
 return{checks,rectangles}
}
function packingSample(N=1500){let stats={stocks:0,triangle:0,old:0,paid:0,darts:0,cross:0},seen=new Set,attempt=0,examples=[];while(stats.stocks<N&&attempt<1000000){attempt++;let d=3+rnd(8),n=d+1,E=[],p=8+rnd(65);for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)if(rnd(101)<p)E.push([a,b]);for(let a=0;a<d;a++)E.push([a,d]);E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign};let f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let G=f.learned.filter(e=>e[1]<d),key=JSON.stringify([d,G]);if(seen.has(key))continue;seen.add(key);let B=convertBase(n,Q),r=auditBase(B),w=packingAudit(B);stats.stocks++;stats.triangle+=+(maxClique(d,G)>=3);stats.old+=n;stats.paid+=r.paid;stats.darts+=r.darts;stats.cross+=X.C.length;for(let[k,v]of Object.entries(w.checks))stats[k]=(stats[k]||0)+v;if(w.checks.antiPairs>0&&examples.length<4)examples.push({d,G,Q,r,w})}
 return{stats,attempt,examples}}

function fixedMerge(){
 let old=['o0','o1','o2','o3','o4'],coord={o0:[-3,-2],o1:[-1,-3],o2:[1,-3],o3:[3,-2],o4:[0,3],L:[-1,1],l:[-1,-1],R:[1,1],r:[1,-1],n:[0,0]},
 comp=[['o4','L-'],['L+','o0'],['L+','l-'],['l+','o1'],['o4','R-'],['R+','o3'],['R+','r-'],['r+','o2'],['L-','n-'],['l-','n-'],['n+','r-'],['n+','R-']],match=['L','l','R','r','n'].map(a=>[a+'+',a+'-']),phys=v=>v.startsWith('o')?v:v.slice(0,-1),
 arms=new Map,rot={};for(let [a,b]of comp){let u=phys(a),v=phys(b);if(!arms.has(u))arms.set(u,[]);if(!arms.has(v))arms.set(v,[]);arms.get(u).push({pole:a,dest:b});arms.get(v).push({pole:b,dest:a})}
 const vec=(a,b)=>[coord[b][0]-coord[a][0],coord[b][1]-coord[a][1]],half=([x,y])=>y>0||y===0&&x>=0?0:1,cmpVec=(a,b)=>half(a)-half(b)||Math.sign(b[0]*a[1]-b[1]*a[0]);
 for(let [v,A]of arms){let L=A.slice().sort((a,b)=>cmpVec(vec(v,phys(a.dest)),vec(v,phys(b.dest))));if(v.startsWith('o')){
   let i=old.indexOf(v),marker=old[(i+1)%old.length],X=vec(v,marker);L.push({marker:true,dest:marker});L.sort((a,b)=>cmpVec(vec(v,phys(a.dest)),vec(v,phys(b.dest))));let p=L.findIndex(x=>x.marker);rot[v]=L.slice(p+1).concat(L.slice(0,p)).map(x=>x.dest);
  }else for(let pole of [v+'+',v+'-']){let i=L.findIndex((a,j)=>a.pole===pole&&L[(j+L.length-1)%L.length].pole!==pole);ck(i>=0);let Z=L.slice(i).concat(L.slice(0,i)),Q=Z.filter(a=>a.pole===pole);ck(Z.slice(0,Q.length).every(a=>a.pole===pole));rot[pole]=Q.map(x=>x.dest).concat(v+(pole.endsWith('+')?'-':'+'))}
 }
 let H=[[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,4],[3,4]],B={old,comp,match,rot,H},q=auditBase(B),w=packingAudit(B);ck(JSON.stringify(q.H)===JSON.stringify(H)&&!q.self.length&&w.checks.antiPairs>0);return{coord,B,q,w}
}

function mergeChain(m){
 let d=2*m,old=Array.from({length:d+1},(_,i)=>'o'+i),coord={[old[d]]:[0,2*m+2],n:[0,m-1]},comp=[],names=['n'],match,rot={},arms=new Map;
 for(let i=0;i<m;i++){let L='L'+i,R='R'+i,y=2*(m-1-i),a=old[i],b=old[d-1-i];names.push(L,R);coord[L]=[-1,y];coord[R]=[1,y];coord[a]=[-3,y];coord[b]=[3,y];comp.push([i===0?old[d]:'L'+(i-1)+'+',L+'-'],[i===0?old[d]:'R'+(i-1)+'+',R+'-'],[L+'+',a],[R+'+',b],[L+'-','n-'],['n+',R+'-'])}
 match=names.map(v=>[v+'+',v+'-']);let phys=v=>v.startsWith('o')?v:v.slice(0,-1);for(let[a,b]of comp){let u=phys(a),v=phys(b);if(!arms.has(u))arms.set(u,[]);if(!arms.has(v))arms.set(v,[]);arms.get(u).push({pole:a,dest:b});arms.get(v).push({pole:b,dest:a})}
 const vec=(a,b)=>[coord[b][0]-coord[a][0],coord[b][1]-coord[a][1]],half=([x,y])=>y>0||y===0&&x>=0?0:1,cmpVec=(a,b)=>half(a)-half(b)||Math.sign(b[0]*a[1]-b[1]*a[0]);
 for(let[v,A]of arms){let L=A.slice().sort((a,b)=>cmpVec(vec(v,phys(a.dest)),vec(v,phys(b.dest))));if(v.startsWith('o')){let i=old.indexOf(v),marker=old[(i+1)%old.length];L.push({marker:true,dest:marker});L.sort((a,b)=>cmpVec(vec(v,phys(a.dest)),vec(v,phys(b.dest))));let p=L.findIndex(x=>x.marker);rot[v]=L.slice(p+1).concat(L.slice(0,p)).map(x=>x.dest)}
 else for(let pole of [v+'+',v+'-']){let i=L.findIndex((a,j)=>a.pole===pole&&L[(j+L.length-1)%L.length].pole!==pole);ck(i>=0);let Z=L.slice(i).concat(L.slice(0,i)),Q=Z.filter(a=>a.pole===pole);ck(Z.slice(0,Q.length).every(a=>a.pole===pole));rot[pole]=Q.map(x=>x.dest).concat(v+(pole.endsWith('+')?'-':'+'))}}
 let H=[];for(let a=0;a<d;a++){for(let b=a+1;b<d;b++)if(a<m&&b>=m)H.push([a,b]);H.push([a,d])}let B={old,comp,match,rot,H},q=auditBase(B),w=packingAudit(B);ck(JSON.stringify(q.H)===JSON.stringify(H)&&!q.self.length&&w.checks.antiPairs===Math.pow(m*(m-1)/2,2));return{m,coord,B,q,w};
}
function packingPacket(){let a=packingSample(1500),merges=[2,3,5,8,12,16].map(mergeChain);return{sample:a,fixed:fixedMerge(),chains:merges.map(({m,q,w,coord,B})=>({m,q,w,...(m===2?{coord,B}:{})}))}}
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
function smallActual(max=4){let st={stocks:0,old:0,paid:0,darts:0,tries:0},counts=[],fail=[];for(let n=2;n<=max;n++){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let c={n,J:0,F:0,actual:0};for(let z=0;z<(1<<P.length);z++){let [p,j,f]=orderedGeneral(n,z,idx);if(!j)continue;c.J++;c.F+=+f;if(!f)continue;let G=P.filter((e,i)=>z>>i&1),q=tryGeneral({n,z,G},10);if(!q.ok){fail.push({n,z,G,q});continue}c.actual++;st.stocks++;st.old+=n+1;st.paid+=q.q.paid;st.darts+=q.q.darts;st.tries+=q.tries;}counts.push(c)}return{st,counts,fail}}

function actualRectAudit(B){let p=packingAudit(B),R=p.rectangles,n=B.old.length,d=n-1,x=B.old[d],mate=new Map,O=new Map;for(let[a,b]of B.match){mate.set(a,b);mate.set(b,a)}for(let a of B.old){mate.set(a,'z:'+a);mate.set('z:'+a,a)}
 for(let[a,b]of B.comp)for(let[u,v]of [[a,mate.get(b)],[b,mate.get(a)]]){if(!O.has(u))O.set(u,[]);O.get(u).push(v)}
 const bfs=(a,allow=()=>true)=>{let Q=[a],pre=new Map([[a,null]]);for(let v of Q)for(let w of O.get(v)||[])if(!pre.has(w)&&allow(w)){Q.push(w);pre.set(w,v)}return pre};
 const path=(p,z)=>{ck(p.has(z));let Q=[];for(let i=z;i!==null;i=p.get(i))Q.push(i);return Q.reverse()};
 let P=new Set(bfs(x).keys()),M=new Set([...P].map(v=>mate.get(v))),region=v=>M.has(v)?0:P.has(v)?2:1,phys=t=>[t,mate.get(t)].sort()[0],oldH=new Set(B.H.filter(e=>e[1]<d).map(e=>ek(...e))),G=B.H.filter(e=>e[1]<d),full=(A,C)=>A.every(a=>C.every(c=>a!==c&&oldH.has(ek(a,c))));
 const central=(v,w)=>path(bfs(mate.get(v),t=>region(t)===1||t===w),w);
 const carrier=(z,a,b)=>{let L=path(bfs(z.v),mate.get(B.old[a])).map(v=>mate.get(v)).reverse(),C=central(z.v,z.w),R=path(bfs(z.w),mate.get(B.old[b]));let Q=L.concat(C.slice(1,-1),R);ck(Q[0]===B.old[a]&&Q.at(-1)===mate.get(B.old[b])&&new Set(Q.map(phys)).size===Q.length);return Q}
 let stats={rects:R.length,rectPairs:0,alternating:0,PP:0,SS:0,PS:0,SP:0,NS:0,NO:0};
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
  let Z=R[i],Y=R[j],z={l:Z.left,k:Z.k,r:Z.right},y={l:Y.left,k:Y.k,r:Y.right};stats.rectPairs++;ck(compatibleRects(d,G,z,y).ok);
  let A=Array.from({length:z.k-z.l+1},(_,i)=>z.l+i),B=Array.from({length:z.r-z.k},(_,i)=>z.k+1+i),C=Array.from({length:y.k-y.l+1},(_,i)=>y.l+i),D=Array.from({length:y.r-y.k},(_,i)=>y.k+1+i);
  for(let a of A)for(let b of B)for(let c of C)for(let d of D)if(cross(a,b,c,d)){stats.alternating++;let L=carrier(Z,a,b),T=carrier(Y,c,d),Q=new Map(T.map(h=>[phys(h),h])),hits=0;
   for(let h of L)if(Q.has(phys(h))){hits++;let g=Q.get(phys(h)),r=region(h),s=region(g);if(r===0&&s===0){ck(h===g&&C.includes(a)&&A.includes(c));stats.PP++}else if(r===2&&s===2){ck(h===g&&D.includes(b)&&B.includes(d));stats.SS++}else if(r===0&&s===2){ck(mate.get(h)===g&&D.includes(a)&&A.includes(d));stats.PS++}else if(r===2&&s===0){ck(mate.get(h)===g&&C.includes(b)&&B.includes(c));stats.SP++}else if(r===1&&s===1){if(h===g){ck(full(A,D)&&full(C,B));stats.NS++}else{ck(mate.get(h)===g&&full(A,C)&&full(B,D));stats.NO++}}else ck(false,'neutral/nonneutral impossible')}
   ck(hits>0,'actual Jordan alternating carriers');
  }
 }return stats
}
function rectPhysicalSample(N=1000){let stats={stocks:0,triangle:0,old:0,paid:0,darts:0},seen=new Set,attempt=0,examples=[];while(stats.stocks<N&&attempt<1000000){attempt++;let d=3+rnd(8),n=d+1,E=[],p=8+rnd(65);for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)if(rnd(101)<p)E.push([a,b]);for(let a=0;a<d;a++)E.push([a,d]);E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign};let f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let G=f.learned.filter(e=>e[1]<d),key=JSON.stringify([d,G]);if(seen.has(key))continue;seen.add(key);let B=convertBase(n,Q),r=auditBase(B),w=actualRectAudit(B);stats.stocks++;stats.triangle+=+(maxClique(d,G)>=3);stats.old+=n;stats.paid+=r.paid;stats.darts+=r.darts;for(let[k,v]of Object.entries(w))stats[k]=(stats[k]||0)+v;if((w.PP||w.SS||w.PS||w.SP||w.NS||w.NO)&&examples.length<4)examples.push({d,G,Q,r,w})}return{stats,attempt,examples}}
function fixedPositiveP5(){let order=[0,1,2,4,3,5],G=[[0,1],[0,2],[1,2],[1,4],[2,3],[2,4],[3,4]],n=6,t=['40','83207','121293','165102','241742','300833'].map(BigInt),sign=[1,1,0,0,0],E=[...G,...Array.from({length:5},(_,i)=>[i,5])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),C=[],L=E.map(()=>[]),seen=new Set;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let[a,b]=E[i],[c,f]=E[j],den=t[a]+t[b]-t[c]-t[f];ck(den!==0n);let x=frac(t[a]*t[b]-t[c]*t[f],den),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);ck(!seen.has(key));seen.add(key);let k=C.length;C.push([i,j]);L[i].push({k,x});L[j].push({k,x});}
 L=L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(v=>v.k));let X={n,E,C,L,sign,t:t.map(String)},B=convertBase(n,X),q=auditBase(B);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(E));let w=actualRectAudit(B);return{order,G,X,B,q,w}}
function compatPacket(){let scan=compatScan(7),small=smallActual(5);ck(small.fail.length===2&&small.fail.every(q=>[757,947].includes(q.z)));return{scan,small:{counts:small.counts,st:small.st,fail:small.fail.map(({n,z,G,q})=>({n,z,G,tries:q.tries,ambig:q.ambig}))},positive:fixedPositiveP5(),physical:rectPhysicalSample(1000)}}
function fourCompatible(n,G,R,S){let {l,k,r}=R,{l:p,k:q,r:s}=S;if(k>q)return fourCompatible(n,G,S,R);ck(k<q);let f1=l<p&&p<=k,f2=q+1<=r&&r<s,f3=p<l&&r>s,ok=!(f1||f2||f3);
 let A=Array.from({length:k-l+1},(_,i)=>l+i),B=Array.from({length:r-k},(_,i)=>k+1+i),C=Array.from({length:q-p+1},(_,i)=>p+i),D=Array.from({length:s-q},(_,i)=>q+1+i),bad=null;for(let a of A)for(let b of B)for(let c of C)for(let d of D)if(cross(a,b,c,d)&&!(C.includes(a)&&A.includes(c)||D.includes(b)&&B.includes(d)||D.includes(a)&&A.includes(d)||C.includes(b)&&B.includes(c)))bad=[a,b,c,d];ck(ok===!bad,'interval forbidden patterns exactly four case');return{ok,f1,f2,f3,bad}}
function fourRectCover(n,G,ordinary=false){let H=new Set(G.map(e=>ek(...e))),E=G.map(e=>e.slice().sort((a,b)=>a-b)),options=[],byEdge=E.map(()=>[]),K=(a,b)=>H.has(ek(a,b));
 for(let k=0;k<n-1;k++)for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let ok=true;for(let i=l;i<=k;i++)for(let j=k+1;j<=r;j++)if(!K(i,j))ok=false;if(!ok)continue;let z={k,l,r,id:options.length};z.cover=E.map(([i,j],e)=>i>=l&&i<=k&&j>=k+1&&j<=r?e:-1).filter(e=>e>=0);options.push(z);for(let e of z.cover)byEdge[e].push(z.id)}
 let C=options.map((a,i)=>options.map((b,j)=>i===j?true:a.k!==b.k&&(ordinary||fourCompatible(n,G,a,b).ok))),selected=Array(n-1).fill(-1),covered=Array(E.length).fill(0),nodes=0;
 function rec(){nodes++;let e=-1,o=[];for(let i=0;i<E.length;i++)if(!covered[i]){let p=byEdge[i].filter(j=>selected[options[j].k]<0&&selected.every(id=>id<0||C[id][j]));if(!p.length)return false;if(e<0||p.length<o.length){e=i;o=p}}if(e<0)return true;for(let id of o){let z=options[id];selected[z.k]=id;for(let i of z.cover)covered[i]++;if(rec())return true;for(let i of z.cover)covered[i]--;selected[z.k]=-1;}return false}
 let ok=rec();return{ok,nodes,rect:ok?selected.filter(i=>i>=0).map(i=>options[i]):[],options,compatibility:C}
}
function fourScan(max=7){let counts=[],bad=[];for(let n=2;n<=max;n++){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let c={n,J:0,F:0,Q:0,C:0,R:0,nodes:0,fail:0};for(let z=0;z<(1<<P.length);z++){let [p,j,f]=orderedGeneral(n,z,idx);if(!j)continue;c.J++;c.F+=+f;if(!f)continue;let G=P.filter((e,i)=>z>>i&1),q=fullCap(n,G);c.Q+=+q.ok;if(!q.ok)continue;let w=gapCover(n,G);c.C+=+w.ok;if(!w.ok)continue;let t=fourRectCover(n,G);c.R+=+t.ok;c.nodes+=t.nodes;c.fail+=+!t.ok;if(!t.ok&&bad.length<30)bad.push({n,z,G,t})}counts.push(c)}return{counts,bad}}

function completePacket(){let r=compatPacket(),z=fourScan(7);return{scan:{counts:r.scan.counts,bad:r.scan.bad.slice(0,2)},small:r.small,positive:r.positive,physical:r.physical,four:{counts:z.counts,bad:z.bad.slice(0,2)}}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(completePacket()));
