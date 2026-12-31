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

function purePair(R,S){let {l,k,r}=R,{l:p,k:q,r:s}=S;if(k>q)return purePair(S,R);return k<q&&!(l<p&&p<=k||q+1<=r&&r<s||p<l&&r>s)}
function pureCover(n,G){let H=new Set(G.map(e=>ek(...e))),E=G,options=[],byEdge=E.map(()=>[]),K=(a,b)=>H.has(ek(a,b));
 for(let k=0;k<n-1;k++)for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let ok=true;for(let i=l;i<=k;i++)for(let j=k+1;j<=r;j++)if(!K(i,j))ok=false;if(!ok)continue;let z={k,l,r,id:options.length};z.cover=E.map(([i,j],e)=>i>=l&&i<=k&&j>=k+1&&j<=r?e:-1).filter(e=>e>=0);options.push(z);for(let e of z.cover)byEdge[e].push(z.id)}
 let C=options.map((a,i)=>options.map((b,j)=>i===j?true:purePair(a,b))),selected=Array(n-1).fill(-1),covered=Array(E.length).fill(0),nodes=0;
 function rec(){nodes++;let e=-1,o=[];for(let i=0;i<E.length;i++)if(!covered[i]){let p=byEdge[i].filter(j=>selected[options[j].k]<0&&selected.every(id=>id<0||C[id][j]));if(!p.length)return false;if(e<0||p.length<o.length){e=i;o=p}}if(e<0)return true;for(let id of o){let z=options[id];selected[z.k]=id;for(let i of z.cover)covered[i]++;if(rec())return true;for(let i of z.cover)covered[i]--;selected[z.k]=-1;}return false}
 let ok=rec();return{ok,nodes,rect:ok?selected.filter(i=>i>=0).map(i=>options[i]):[]}
}
function hasModule(n,G){let H=Array.from({length:n},()=>0);for(let[a,b]of G){H[a]|=1<<b;H[b]|=1<<a}for(let l=0;l<n;l++)for(let r=l+1;r<n;r++){if(l===0&&r===n-1)continue;let mask=((1<<(r-l+1))-1)<<l,ok=true;for(let a=0;a<n;a++)if(!(mask>>a&1)){let q=H[a]&mask;if(q!==0&&q!==mask){ok=false;break}}if(ok)return[l,r];}return null}
function naturalScan(n=8,layouts=5){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let all=(1<<P.length)-1,stats={n,posets:0,J:0,F:0,R:0,nonprime:0,prime:0,actualPrime:0,checks:0,nodes:0,paid:0,darts:0,layouts:{},capHit:0,coverNodes:0},bad=[],pred=[];
 function rec(j,z){if(j===n){stats.posets++;let Gmask=all^z,[p,J,F]=orderedGeneral(n,Gmask,idx);ck(p);stats.J+=+J;stats.F+=+F;if(!J||!F)return;let G=P.filter((e,i)=>Gmask>>i&1),q=pureCover(n,G);stats.coverNodes+=q.nodes;if(!q.ok)return;stats.R++;if(hasModule(n,G)){stats.nonprime++;return}stats.prime++;let r=tryFast(n,G,layouts);stats.checks+=r.checks;stats.nodes+=r.nodes;stats.capHit+=+!!r.capHit;if(!r.ok){bad.push({z:Gmask,G,q:r,rect:q.rect});return}stats.actualPrime++;stats.paid+=r.r.paid;stats.darts+=r.r.darts;stats.layouts[r.layout]=(stats.layouts[r.layout]||0)+1;return}
  for(let a=0;a<(1<<j);a++){let ok=true;for(let i=0;i<j;i++)if((a>>i&1)&&((pred[i]&a)!==pred[i])){ok=false;break}if(!ok)continue;let y=z;for(let i=0;i<j;i++)if(a>>i&1)y|=1<<idx[i][j];pred[j]=a;rec(j+1,y);}
 }
 rec(0,0);return{stats,bad}
}

function constructPureCover(d,G,cover,prefs=[],sufs=[],detail=false){
 let E=new Map,hidden=[],F=[],V=new Set,expectedDesc=new Map,serial=0,counts={splits:0,leaves:0,grid:0,hinges:0,scaffolds:0,admissiblePrefixes:0,admissibleSuffixes:0,maxGrid:0},old=Array.from({length:d},(_,i)=>'o'+i),x='x';
 for(let v of old)V.add(v);V.add(x);
 const key=(a,b)=>a<b?a+'|'+b:b+'|'+a;
 const h=(l,r)=>{let v='v'+serial++;hidden.push(v);V.add(v);expectedDesc.set(v,[l,r]);return v};
 const add=(a,b,type)=>{ck(a!==b&&V.has(a)&&V.has(b)&&!E.has(key(a,b)),'edge unique '+[a,b,type]);E.set(key(a,b),{a,b,type});};
 const pos=(a,b)=>add(a,b,'P'),hinge=(a,b,on)=>{add(a,b,on?'H':'S');if(on)counts.hinges++;else counts.scaffolds++};
 const uniq=A=>[...new Set(A)];
 function solve(l,r,rect,P,S){
  P=uniq([...P,r]).sort((a,b)=>b-a);S=uniq([...S,l]).sort((a,b)=>a-b);ck(P.every(b=>b>=l&&b<=r)&&S.every(a=>a>=l&&a<=r));
  for(let b of P){ck(rect.every(z=>!(z.k+1<=b&&b<z.r)),'prefix admissible '+JSON.stringify({l,r,b,rect}));counts.admissiblePrefixes++}
  for(let a of S){ck(rect.every(z=>!(z.l<a&&a<=z.k)),'suffix admissible '+JSON.stringify({l,r,a,rect}));counts.admissibleSuffixes++}
  ck(rect.every(z=>l<=z.l&&z.l<=z.k&&z.k<z.r&&z.r<=r));
  if(l===r){counts.leaves++;ck(rect.length===0);let root=h(l,r),p=h(l,r),s=h(l,r),v=old[l];pos(root,p);pos(root,s);pos(p,v);pos(s,v);F.push([root,s,v,p]);return{l,r,root,left:[root,p,v],right:[root,s,v],bound:[root,p,v,s],pref:new Map([[r,p]]),suf:new Map([[l,s]])};}
  counts.splits++;let C=rect.length?rect.reduce((a,b)=>b.r-b.l>a.r-a.l?b:a):null,k=C?C.k:Math.floor((l+r)/2),aa=C?C.l:k,bb=C?C.r:k+1;
  ck(rect.every(z=>z.k===k||z.k<k&&(z.r<=k||aa<=z.l&&z.r<=bb)||z.k>k&&(z.l>k||aa<=z.l&&z.r<=bb)),'max span exact cross support');
  let Lrec=rect.filter(z=>z.k<k).map(z=>({l:z.l,k:z.k,r:Math.min(z.r,k)})),Rrec=rect.filter(z=>z.k>k).map(z=>({l:Math.max(z.l,k+1),k:z.k,r:z.r}));
  let left=solve(l,k,Lrec,P.filter(b=>b<=k),[...S.filter(a=>a<=k),aa]),right=solve(k+1,r,Rrec,[...P.filter(b=>b>=k+1),bb],S.filter(a=>a>=k+1));
  ck(S.filter(a=>a<=k).every(a=>a<=aa));ck(P.filter(b=>b>=k+1).every(b=>b>=bb));
  let Lkeys=[...left.suf.keys()].sort((a,b)=>a-b),Rkeys=[...right.pref.keys()].sort((a,b)=>b-a);
  ck(Lkeys.at(-1)===aa&&Rkeys.at(-1)===bb&&Lkeys[0]===l&&Rkeys[0]===r);
  let Ag=left.suf.get(aa),Bg=right.pref.get(bb),Li=[left.root,...Lkeys.filter(a=>a!==l).map(a=>left.suf.get(a))],Rj=[right.root,...Rkeys.filter(b=>b!==r).map(b=>right.pref.get(b))],ss=Li.length-1,tt=Rj.length-1;
  ck(Ag!==left.root&&Bg!==right.root);let IL=Li.map(v=>left.right.indexOf(v)),IR=Rj.map(v=>right.left.indexOf(v));ck(IL.every((z,i)=>z>=0&&(!i||IL[i-1]<z))&&IR.every((z,i)=>z>=0&&(!i||IR[i-1]<z)),'ordered boundary exposed gates');
  let U=Array.from({length:ss+1},(_,i)=>Array.from({length:tt+1},(_,j)=>h(expectedDesc.get(Li[i])[0],expectedDesc.get(Rj[j])[1])));
  counts.grid+=(ss+1)*(tt+1);counts.maxGrid=Math.max(counts.maxGrid,(ss+1)*(tt+1));
  for(let i=0;i<=ss;i++)for(let j=0;j<=tt;j++){pos(U[i][j],i<ss?U[i+1][j]:Rj[j]);pos(U[i][j],j<tt?U[i][j+1]:Li[i]);}
  hinge(Ag,Bg,!!C);
  for(let i=0;i<ss;i++)for(let j=0;j<tt;j++)F.push([U[i][j],U[i+1][j],U[i+1][j+1],U[i][j+1]]);
  for(let i=0;i<ss;i++)F.push([U[i][tt],U[i+1][tt],...left.right.slice(IL[i],IL[i+1]+1).reverse()]);
  for(let j=0;j<tt;j++)F.push([U[ss][j],...right.left.slice(IR[j],IR[j+1]+1),U[ss][j+1]]);
  let iA=left.right.indexOf(Ag),iB=right.left.indexOf(Bg);ck(iA>=IL[ss]&&iB>=IR[tt]&&iA>0&&iB>0);F.push([U[ss][tt],...right.left.slice(IR[tt],iB+1),...left.right.slice(IL[ss],iA+1).reverse()]);
  let center=U[0][0],gp0=U[0].concat(left.root),gs0=U.map(A=>A[0]).concat(right.root),root=h(l,r),pf=h(l,r),sf=h(l,r),vv=gp0[1],ww=gs0[1];pos(root,pf);pos(root,sf);pos(pf,center);pos(sf,center);pos(pf,vv);pos(sf,ww);
  F.push([center,vv,pf],[center,pf,root,sf],[center,sf,ww]);
  let gp=[root,pf,...gp0.slice(1)],gs=[root,sf,...gs0.slice(1)],leftPath=gp.concat(left.left.slice(1)),rightPath=gs.concat(right.right.slice(1)),iL=left.bound.indexOf(Ag),iR=right.bound.indexOf(Bg);ck(iL>0&&iR>0);
  let bound=gp.concat(left.bound.slice(1,iL+1),right.bound.slice(iR),right.root,gs.slice(1,-1).reverse());ck(new Set(bound).size===bound.length,'simple parent boundary');ck(bound.slice(0,leftPath.length).join()===leftPath.join()&&[bound[0],...bound.slice(-(rightPath.length-1)).reverse()].join()===rightPath.join(),'actual exposed boundary paths');ck(leftPath.slice(1).every(v=>!rightPath.includes(v)),'parent positive outer paths disjoint away from root');let olds=bound.filter(v=>old.includes(v));ck(olds.join()===old.slice(l,r+1).join(),'old boundary order');
  let pref=new Map,suf=new Map;for(let b of P){if(b===r)pref.set(b,pf);else if(b<=k)pref.set(b,left.pref.get(b));else{let j=Rj.indexOf(right.pref.get(b));ck(j>=1);pref.set(b,U[0][j]);}}
  for(let a of S){if(a===l)suf.set(a,sf);else if(a>=k+1)suf.set(a,right.suf.get(a));else{let i=Li.indexOf(left.suf.get(a));ck(i>=1);suf.set(a,U[i][0]);}}
  ck(pref.get(r)===pf&&suf.get(l)===sf);
  let ip=[...pref.values()].map(v=>leftPath.indexOf(v)),is=[...suf.values()].map(v=>rightPath.indexOf(v));ck(ip.every((z,i)=>z>0&&(!i||ip[i-1]<z))&&is.every((z,i)=>z>0&&(!i||is[i-1]<z)),'parent exposed gate order');
  return{l,r,root,left:leftPath,right:rightPath,bound,pref,suf};
 }
 if(d===0)return null;let Q=solve(0,d-1,cover,prefs,sufs),root=Q.root;
 pos(x,root);let outer=[root,x,...Q.bound],O=old.concat(x),ring=[];for(let i=0;i<O.length;i++){let a=O[i],b=O[(i+1)%O.length],v='bd:'+i;V.add(v);add(a,v,'R');add(v,b,'R');ring.push(a,v);let j=outer.indexOf(a),z=[a];ck(j>=0);do{j=(j+1)%outer.length;z.push(outer[j]);ck(z.length<=outer.length+1)}while(outer[j]!==b);ck(z.slice(1,-1).every(v=>!O.includes(v)));F.push(z.concat(v));}
 F.push(ring);let next=new Map([...V].map(v=>[v,new Map()])),darts=new Set;
 for(let A of F){ck(A.length>=3);for(let i=0;i<A.length;i++){let u=A[i],v=A[(i+1)%A.length],w=A[(i+2)%A.length],z=u+'>'+v;ck(E.has(key(u,v))&&!darts.has(z)&&!next.get(v).has(u),'face directed dart '+z);darts.add(z);next.get(v).set(u,w);}}
 ck(darts.size===2*E.size&&V.size-E.size+F.length===2,'contracted plane Euler');
 let rot={};for(let v of V){let M=next.get(v),a=[...M.keys()][0],u=a,A=[];ck(a!==undefined);do{A.push(u);u=M.get(u);ck(u!==undefined&&A.length<=M.size)}while(u!==a);ck(A.length===M.size,'one cyclic rotation');rot[v]=A.filter(w=>E.get(key(v,w)).type!=='S');}
 let hset=new Set(hidden),sgn=(a,b)=>{let e=E.get(key(a,b));if(e.type==='H')return '-';ck(e.type==='P');return e.a===a?'+':'-';},port=(a,b)=>hset.has(a)?a+sgn(a,b):a;
 let match=hidden.map(v=>[v+'+',v+'-']),comp=[...E.values()].filter(e=>e.type==='P'||e.type==='H').map(({a,b})=>[port(a,b),port(b,a)]),R={};
 for(let v of V)if(!hset.has(v))R[v]=rot[v].map(w=>port(w,v));else{let A=rot[v];for(let bit of ['+','-']){let i=A.findIndex((w,i)=>sgn(v,w)===bit&&sgn(v,A[(i+A.length-1)%A.length])!==bit);ck(i>=0,'both polarity blocks '+v);let B=A.slice(i).concat(A.slice(0,i)),L=B.filter(w=>sgn(v,w)===bit);ck(B.slice(0,L.length).every(w=>sgn(v,w)===bit),'bimodal actual contracted '+v);R[v+bit]=L.map(w=>port(w,v)).concat(v+(bit==='+'?'-':'+'));}}
 let q=physicalAudit(comp,match,R,O,ring),want=[...G,...Array.from({length:d},(_,i)=>[i,d])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(want),'exact universal center support');
 let adj=new Map([...V].map(v=>[v,[]]));for(let e of E.values())if(e.type==='P')adj.get(e.a).push(e.b);let checkCount=0;for(let v of hidden){let Q=[v],S=new Set(Q);for(let u of Q)for(let a of adj.get(u))if(!S.has(a)){S.add(a);Q.push(a)}let A=old.map((a,i)=>S.has(a)?i:-1).filter(i=>i>=0),[l,r]=expectedDesc.get(v);ck(A.length===r-l+1&&A[0]===l&&A.at(-1)===r,'actual descendants exact '+v);checkCount+=A.length;}
 counts.descChecks=checkCount;counts.paid=q.paid;counts.darts=q.darts;counts.edges=q.H.length;counts.ground=d;counts.contractedDarts=darts.size;let labels=new Set([...expectedDesc.values()].map(e=>e.join(',')));counts.labelCount=labels.size;counts.duplicates=q.paid-labels.size;ck(counts.duplicates===5*d-3,'constant per split duplicate bank count');ck(q.paid<=d*(d-1)/2+6*d-3,'improved quadratic construction bound');return{q,counts,...(detail?{G,cover,prefs,sufs,physical:{old:O,comp,match,rot:R,ring},contracted:{E:[...E.values()],faces:F,expectedDesc:[...expectedDesc],outer:Q.bound}}:{})};
}
function coverConstruct(n,G){let R=pureCover(n,G);ck(R.ok);return constructPureCover(n,G,R.rect)}
function sampleConstruct(N=1000){let st={stocks:0,old:0,paid:0,darts:0,hinges:0,descChecks:0,nonbip:0,prime:0,maxPaid:0,maxGrid:0},examples=[],seen=new Set,tries=0;
 while(st.stocks<N&&tries<500000){tries++;let n=2+rnd(18),R=[];for(let k=0;k<n-1;k++)if(rnd(101)<65){let options=[];for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let z={l,k,r};if(R.every(q=>purePair(q,z)))options.push(z)}if(options.length)R.push(options[rnd(options.length)])}let H=new Map;for(let z of R)for(let a=z.l;a<=z.k;a++)for(let b=z.k+1;b<=z.r;b++)H.set(ek(a,b),[a,b]);let G=[...H.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),key=JSON.stringify([n,G,R]);if(seen.has(key))continue;seen.add(key);let q=constructPureCover(n,G,R);st.stocks++;st.old+=n+1;st.paid+=q.q.paid;st.darts+=q.q.darts;st.hinges+=q.counts.hinges;st.descChecks+=q.counts.descChecks;st.nonbip+=+!bipColor(n,G);st.prime+=+!hasModule(n,G);st.maxPaid=Math.max(st.maxPaid,q.q.paid);st.maxGrid=Math.max(st.maxGrid,q.counts.maxGrid);if(examples.length<3&&n>=7)examples.push({n,G,R,q});}
 return{st,tries,examples}}

function allAdmissible(n,R){return{P:Array.from({length:n},(_,b)=>b).filter(b=>R.every(z=>!(z.k+1<=b&&b<z.r))),S:Array.from({length:n},(_,a)=>a).filter(a=>R.every(z=>!(z.l<a&&a<=z.k)))}}
function stressConstruct(N=600){let st={stocks:0,old:0,paid:0,darts:0,hinges:0,descChecks:0,requests:0,maxPaid:0,maxGrid:0,maxN:0},tries=0;while(st.stocks<N){tries++;let n=2+rnd(44),R=[];for(let k=0;k<n-1;k++)if(rnd(101)<68){let options=[];for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let z={l,k,r};if(R.every(q=>purePair(q,z)))options.push(z)}if(options.length)R.push(options[rnd(options.length)])}
 let H=new Map;for(let z of R)for(let a=z.l;a<=z.k;a++)for(let b=z.k+1;b<=z.r;b++)H.set(ek(a,b),[a,b]);let G=[...H.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),{P,S}=allAdmissible(n,R),q=constructPureCover(n,G,R,P,S);st.stocks++;st.old+=n+1;st.paid+=q.q.paid;st.darts+=q.q.darts;st.hinges+=q.counts.hinges;st.descChecks+=q.counts.descChecks;st.requests+=P.length+S.length;st.maxPaid=Math.max(st.maxPaid,q.q.paid);st.maxGrid=Math.max(st.maxGrid,q.counts.maxGrid);st.maxN=Math.max(st.maxN,n)}
 return{st,tries}}
function extremeConstruct(){let A=[];for(let n of [1,2,3,5,10,20,40,70])for(let full of [false,true]){let R=full?Array.from({length:n-1},(_,k)=>({l:0,k,r:n-1})):[],G=[];if(full)for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)G.push([a,b]);let {P,S}=allAdmissible(n,R),q=constructPureCover(n,G,R,P,S);A.push({n,full,requests:P.length+S.length,counts:q.counts})}return A}
function exhaustiveConstruct(n=7){let P=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=P.length;P.push([a,b])}let all=(1<<P.length)-1,st={posets:0,J:0,F:0,R:0,old:0,paid:0,darts:0,hinges:0,descChecks:0,requests:0,maxPaid:0,maxGrid:0,prime:0},pred=[];function rec(j,z){if(j===n){st.posets++;let Gmask=all^z,[p,J,F]=orderedGeneral(n,Gmask,idx);ck(p);st.J+=+J;st.F+=+F;if(!J||!F)return;let G=P.filter((e,i)=>Gmask>>i&1),q=pureCover(n,G);if(!q.ok)return;let{P:Pr,S:Su}=allAdmissible(n,q.rect),w=constructPureCover(n,G,q.rect,Pr,Su);st.R++;st.prime+=+!hasModule(n,G);st.old+=n+1;st.paid+=w.q.paid;st.darts+=w.q.darts;st.hinges+=w.counts.hinges;st.descChecks+=w.counts.descChecks;st.requests+=Pr.length+Su.length;st.maxPaid=Math.max(st.maxPaid,w.q.paid);st.maxGrid=Math.max(st.maxGrid,w.counts.maxGrid);return}
 for(let a=0;a<(1<<j);a++){let ok=true;for(let i=0;i<j;i++)if((a>>i&1)&&((pred[i]&a)!==pred[i])){ok=false;break}if(!ok)continue;let y=z;for(let i=0;i<j;i++)if(a>>i&1)y|=1<<idx[i][j];pred[j]=a;rec(j+1,y);}}rec(0,0);return st}


function strongCover(R){for(let z of R)for(let w of R)for(let C of [[w.l,w.k],[w.k+1,w.r]])if(C[0]<=z.k&&z.k+1<=C[1]&&!(C[0]<=z.l&&z.r<=C[1]))return false;return true}
function closureLabels(d,R){let S=new Map,add=(a,b)=>{if(a<=b)S.set(a+','+b,[a,b])};add(0,d-1);for(let i=0;i<d;i++)add(i,i);for(let z of R){add(z.l,z.k);add(z.k+1,z.r)}let A=[...S.values()];for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)add(Math.max(A[i][0],A[j][0]),Math.min(A[i][1],A[j][1]));return [...S.values()].sort((a,b)=>a[0]-b[0]||b[1]-a[1])}
function extractStrong(W){let D=new Map(W.contracted.expectedDesc),R=[];for(let e of W.contracted.E)if(e.type==='H'){let a=D.get(e.a),b=D.get(e.b);if(a[0]>b[0])[a,b]=[b,a];ck(a[1]+1===b[0]);R.push({l:a[0],k:a[1],r:b[1]})}R.sort((a,b)=>a.k-b.k);ck(strongCover(R),'perfect actual direct grid hinge strong condition '+JSON.stringify(R));return R}

function pathVC(d,R,force=[]){
 const F=new Set(force),K=new Set(R.filter(z=>z.l===z.k&&z.k+1===z.r).map(z=>z.k));let dp=[{cost:0,sel:[]},null];
 for(let i=0;i<d;i++){let Q=[null,null];for(let p of [0,1])if(dp[p])for(let b of [0,1]){if(F.has(i)&&!b||i>0&&K.has(i-1)&&!p&&!b)continue;let z={cost:dp[p].cost+b,sel:dp[p].sel.concat(b?[i]:[])};if(!Q[b]||z.cost<Q[b].cost)Q[b]=z}dp=Q}
 return dp.filter(Boolean).sort((a,b)=>a.cost-b.cost)[0]
}
function priceCover(d,R){let A=closureLabels(d,R),M=A.filter(([l,r])=>l<r&&!(l===0&&r===d-1)).length,U=Array.from({length:d},(_,i)=>i).filter(i=>!A.some(([l,r])=>l<r&&!(l===0&&r===d-1)&&l<=i&&i<=r)),p=pathVC(d,R),q=pathVC(d,R,U),full=q.cost!==p.cost;return{M,tau:p.cost,U,forcedTau:q.cost,useFull:full,selected:(full?p:q).sel,price:M+p.cost+Number(full)}}
function hassePrice(d,R,detail=false){
 ck(d>=1&&new Set(R.map(z=>z.k)).size===R.length&&strongCover(R),'strong cover');
 const P=priceCover(d,R),sel=new Set(P.selected);if(d===1){let old=['o0','x'],comp=[['x','h-'],['h+','o0']],match=[['h+','h-']],ring=['o0','bd:0','x','bd:1'],rot={'x':['bd:0','bd:1','h-'],'h-':['x','h+'],'h+':['h-','o0'],'o0':['bd:1','bd:0','h+'],'bd:0':['o0','x'],'bd:1':['x','o0']},q=physicalAudit(comp,match,rot,old,ring,[[0,1]]);return{d,labels:1,nonSingleton:0,bothSingleton:0,...P,paid:q.paid,darts:q.darts,descChecks:1,segChecks:0,nHasse:0,hinges:0,edges:0,...(detail?{physical:{comp,match,rot,old,ring}}:{})}}
 let A=closureLabels(d,R), V=new Map,E=new Map,rot=new Map,labs=new Map,old=Array.from({length:d},(_,i)=>'o'+i).concat('x'),root=P.useFull?'i0_'+(d-1):'x',vn=(l,r)=>l===0&&r===d-1&&!P.useFull?'x':l===r&&!sel.has(l)?'o'+l:'i'+l+'_'+r, key=(a,b)=>a<b?a+'|'+b:b+'|'+a,addV=(v,xy,kind)=>{ck(!V.has(v));V.set(v,{xy,kind});rot.set(v,[])},addE=(a,b,t,p=null)=>{let k=key(a,b);ck(!E.has(k)&&V.has(a)&&V.has(b)&&a!==b,'unique edge');E.set(k,{a,b,t,p});rot.get(a).push(b);rot.get(b).push(a)},contains=(a,b)=>a[0]<=b[0]&&b[1]<=a[1];
 for(let [l,r]of A){let v=vn(l,r),k=v==='x'||v.startsWith('o')?'old':'I';addV(v,[4*l,4*r],k);if(k==='I')labs.set(v,[l,r]);if(l===r&&sel.has(l)){let o='o'+l;addV(o,[4*l+1,4*l-1],'old');addE(v,o,'P')}}
 let nHasse=0;
 for(let a of A){let end=-1;for(let b of A)if(a!==b&&contains(a,b)&&b[1]>end){addE(vn(...a),vn(...b),'P');end=b[1];nHasse++}}
 if(P.useFull){addV('x',[-4,4*d],'old');addE('x',root,'P')}
 let bothSingleton=0,H=new Map;
 for(let z of R){let a=vn(z.l,z.k),b=vn(z.k+1,z.r);for(let i=z.l;i<=z.k;i++)for(let j=z.k+1;j<=z.r;j++)H.set(ek(i,j),[i,j]);
  if(z.l===z.k&&z.k+1===z.r)bothSingleton++;ck(V.get(a).kind==='I'||V.get(b).kind==='I','covered singleton hinge');addE(a,b,'H');
 }
 // Independently check all segment meetings using exact integer orientation.
 let allE=[...E.values()],orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),on=(a,b,c)=>orient(a,b,c)===0&&Math.min(a[0],b[0])<=c[0]&&c[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=c[1]&&c[1]<=Math.max(a[1],b[1]),segChecks=0;
 for(let i=0;i<allE.length;i++)for(let j=0;j<i;j++){let e=allE[i],f=allE[j],A=[e.a,e.b],B=[f.a,f.b],common=A.filter(v=>B.includes(v)),[a,b]=A.map(v=>V.get(v).xy),[c,d]=B.map(v=>V.get(v).xy);ck(common.length<=1);if(common.length){let p=V.get(common[0]).xy,q=A.filter(v=>v!==common[0]).map(v=>V.get(v).xy)[0],r=B.filter(v=>v!==common[0]).map(v=>V.get(v).xy)[0];ck(!on(p,q,r)&&!on(p,r,q),'overlapping edges at common endpoint')}else{let z=[orient(a,b,c),orient(a,b,d),orient(c,d,a),orient(c,d,b)];ck(!(z[0]*z[1]<0&&z[2]*z[3]<0)&&!on(a,b,c)&&!on(a,b,d)&&!on(c,d,a)&&!on(c,d,b),'geometric crossing '+JSON.stringify({e,f,z}));}segChecks++}
 let half=(x,y)=>+(y<0||y===0&&x<0);
 for(let [v,C]of rot){let [x,y]=V.get(v).xy;C.sort((a,b)=>{let p=V.get(a).xy,q=V.get(b).xy,ax=p[0]-x,ay=p[1]-y,bx=q[0]-x,by=q[1]-y;return half(ax,ay)-half(bx,by)-(ax*by-ay*bx)})}
 function faces(){let seen=new Set,F=[];for(let [v,C]of rot)for(let w of C){let key=v+'>'+w;if(seen.has(key))continue;let a=v,b=w,U=[];do{let k=a+'>'+b;ck(!seen.has(k));seen.add(k);U.push(a);let D=rot.get(b),c=D[(D.indexOf(a)+1)%D.length];a=b;b=c}while(a!==v||b!==w);F.push(U)}ck(seen.size===2*E.size&&V.size-E.size+F.length===2,'rotation Euler');return F}
 let F=faces(),outer=F.find(U=>old.every(v=>U.includes(v)));ck(outer&&old.slice(0,d).every(v=>outer.filter(w=>w===v).length===1),'unique ground outer corners');let k=outer.indexOf(old[0]),order=outer.slice(k).concat(outer.slice(0,k)).filter(v=>old.slice(0,d).includes(v));
 if(order.join()!==old.slice(0,d).join()){ck(order.join()===[old[0],...old.slice(1,d).reverse()].join(),'old order');for(let C of rot.values())C.reverse();F=faces();outer=F.find(U=>old.every(v=>U.includes(v)));k=outer.indexOf(old[0]);order=outer.slice(k).concat(outer.slice(0,k)).filter(v=>old.slice(0,d).includes(v));ck(order.join()===old.slice(0,d).join())}
 let ix=new Map(old.slice(0,d).map(v=>[v,outer.indexOf(v)])),p=ix.get(old[d-1]);do{p=(p+1)%outer.length;ck(p!==ix.get(old[0]),'source outer return corner')}while(outer[p]!=='x');ix.set('x',p);
 let ring=[];for(let i=0;i<old.length;i++){let a=old[i],b=old[(i+1)%old.length],v='bd:'+i,p=ix.get(a),q=ix.get(b),an=outer[(p+1)%outer.length],bp=outer[(q+outer.length-1)%outer.length];addV(v,[0,0],'rim');addE(a,v,'R');addE(v,b,'R');let C=rot.get(a),D=rot.get(b);C.pop();C.splice(C.indexOf(an),0,v);D.pop();D.splice(D.indexOf(bp)+1,0,v);ring.push(a,v)}
 F=faces();ck(F.some(U=>U.length===ring.length&&U.every(v=>ring.includes(v))),'outer rim');
 let pAdj=new Map([...V.keys()].map(v=>[v,[]]));for(let e of E.values())if(e.t==='P')pAdj.get(e.a).push(e.b);
 let descChecks=0;for(let [v,[l,r]]of labs){let Q=[v],S=new Set(Q);for(let w of Q)for(let u of pAdj.get(w))if(!S.has(u)){S.add(u);Q.push(u)}let U=old.slice(0,d).map((a,i)=>S.has(a)?i:-1).filter(i=>i>=0);ck(U.length===r-l+1&&U[0]===l&&U.at(-1)===r,'descendant exact');descChecks+=U.length}
 let hidden=[...V].filter(([v,q])=>q.kind==='I'||q.kind==='N').map(e=>e[0]),hset=new Set(hidden),sgn=(v,w)=>{let e=E.get(key(v,w));if(e.t==='N'){ck(V.get(v).kind==='N');return e.p}if(e.t==='H')return '-';ck(e.t==='P');return e.a===v?'+':'-'},port=(v,w)=>hset.has(v)?v+sgn(v,w):v;
 let comp=[...E.values()].filter(e=>e.t!=='R').map(e=>[port(e.a,e.b),port(e.b,e.a)]),match=hidden.map(v=>[v+'+',v+'-']),physRot={};
 for(let [v,C]of rot){if(!hset.has(v))physRot[v]=C.map(w=>port(w,v));else for(let bit of ['+','-']){let i=C.findIndex((w,i)=>sgn(v,w)===bit&&sgn(v,C[(i+C.length-1)%C.length])!==bit);ck(i>=0,'both poles');let D=C.slice(i).concat(C.slice(0,i)),S=D.filter(w=>sgn(v,w)===bit);ck(D.slice(0,S.length).every(w=>sgn(v,w)===bit),'contiguous pole block');physRot[v+bit]=S.map(w=>port(w,v)).concat(v+(bit==='+'?'-':'+'))}}
 let G=[...H.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),want=G.concat(Array.from({length:d},(_,i)=>[i,d])).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),q=physicalAudit(comp,match,physRot,old,ring,want);ck(q.paid===labs.size&&q.paid===P.price,'exact price upper');ck(comp.every(([a,b])=>!old.includes(a)||!old.includes(b)),'strict no direct old-old');
 return{d,labels:A.length,nonSingleton:P.M,bothSingleton,...P,paid:q.paid,darts:q.darts,descChecks,segChecks,nHasse,hinges:R.length,edges:G.length,...(detail?{physical:{comp,match,rot:physRot,old,ring},A,R,G,contracted:{E:[...E.values()],F}}:{})};
}

function samplePrice(N=1000){let st={stocks:0,d:0,labels:0,paid:0,bothSingleton:0,darts:0,descChecks:0,segChecks:0,hinges:0,M:0,tau:0,full:0,selected:0,oldPaid:0,maxN:0,maxPaid:0,nonbip:0,examples:[]},tries=0,seen=new Set;while(st.stocks<N){tries++;let n=2+rnd(18),R=[];for(let k=0;k<n-1;k++)if(rnd(101)<68){let options=[];for(let l=0;l<=k;l++)for(let r=k+1;r<n;r++){let z={l,k,r};if(R.every(q=>purePair(q,z)))options.push(z)}if(options.length)R.push(options[rnd(options.length)])}
 let H=new Map;for(let z of R)for(let a=z.l;a<=z.k;a++)for(let b=z.k+1;b<=z.r;b++)H.set(ek(a,b),[a,b]);let G=[...H.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),k=JSON.stringify([n,G]);if(seen.has(k))continue;seen.add(k);
 let W=constructPureCover(n,G,R,[],[],true),S=extractStrong(W),q=hassePrice(n,S);
 // Independently expand extracted rectangles and compare original support.
 let K=new Set;for(let z of S)for(let a=z.l;a<=z.k;a++)for(let b=z.k+1;b<=z.r;b++)K.add(ek(a,b));ck(K.size===H.size&&[...K].every(e=>H.has(e)),'extracted strong cover exact');
 st.stocks++;st.d+=n;for(let f of ['labels','paid','bothSingleton','darts','descChecks','segChecks','hinges'])st[f]+=q[f];st.M+=q.M;st.tau+=q.tau;st.full+=Number(q.useFull);st.selected+=q.selected.length;st.oldPaid+=W.q.paid;st.maxN=Math.max(st.maxN,n);st.maxPaid=Math.max(st.maxPaid,q.paid);st.nonbip+=+!bipColor(n,G);if(st.examples.length<3&&n>=7)st.examples.push({n,G,R,S,q});
 }return{st,tries}}

function necessityStrong(B){
 let mt=new Map,O=new Map,old=B.old,n=old.length,H=new Set(B.match.flat());
 for(let[a,b]of B.match){mt.set(a,b);mt.set(b,a)}for(let a of old){mt.set(a,'z:'+a);mt.set('z:'+a,a)}
 for(let[a,b]of B.comp)for(let[u,v]of [[a,mt.get(b)],[b,mt.get(a)]]){if(!O.has(u))O.set(u,[]);O.get(u).push(v)}
 function bfs(a){let Q=[a],S=new Set(Q);for(let u of Q)for(let v of O.get(u)||[])if(!S.has(v)){S.add(v);Q.push(v)}return S}
 let reach=new Map([...mt.keys()].map(v=>[v,bfs(v)])),st={roots:0,hinges:0,neutralHinges:0,actualCrossChecks:0,strongCovers:0,ground:0,nonSingleton:0,tau:0,full:0,price:0,twoOrMore:0};
 for(let xi=0;xi<n;xi++){let x=old[xi],P=reach.get(x),N=new Set([...P].map(v=>mt.get(v))),T=old.slice(xi+1).concat(old.slice(0,xi)).filter(a=>P.has(mt.get(a))),d=T.length;if(!d)continue;st.roots++;st.ground+=d;
  let labs=new Map;for(let v of P){let S=reach.get(v),A=T.map((a,i)=>S.has(mt.get(a))?i:-1).filter(i=>i>=0);if(A.length){ck(A.length===A.at(-1)-A[0]+1);labs.set(v,[A[0],A.at(-1)])}}
  let byGap=new Map;
  for(let [u,a]of labs){let initial=mt.get(u),Q=[initial],S=new Set(Q),V=new Map;for(let w of Q)for(let v of O.get(w)||[]){if(P.has(v)){if(labs.has(v))V.set(v,w!==initial);continue}if(N.has(v)||S.has(v))continue;S.add(v);Q.push(v)}
   for(let [v,neutral]of V){let b=labs.get(v),[A,Z]=a[0]<b[0]?[a,b]:[b,a];ck(A[1]+1===Z[0],'actual hinge adjacent');let z={l:A[0],k:A[1],r:Z[1]},K=byGap.get(z.k)||[];K.push(z);byGap.set(z.k,K);st.hinges++;st.neutralHinges+=+neutral;
    for(let[c,C]of labs)if(C[0]<=z.k&&z.k+1<=C[1]){ck(reach.get(c).has(u)&&reach.get(c).has(v),'all actual crossing-label banks reach BOTH hinge endpoint states '+JSON.stringify({x,c,C,u,a,v,b,z,B}));st.actualCrossChecks++}
   }
  }
  let R=[];for(let [k,L]of byGap){let l=Math.min(...L.map(z=>z.l)),r=Math.max(...L.map(z=>z.r));ck(L.some(z=>z.l===l&&z.r===r),'maximal actual fused rectangle');R.push({l,k,r});st.twoOrMore+=+(L.length>1)}
  ck(strongCover(R));let E=new Set;for(let z of R)for(let a=z.l;a<=z.k;a++)for(let b=z.k+1;b<=z.r;b++)E.add(ek(a,b));
  for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)ck(E.has(ek(a,b))===reach.get(T[a]).has(mt.get(T[b])),'exact maximal hinge cover');
  let q=priceCover(d,R);ck(q.price<=B.match.length,'arbitrary actual bank count lower');st.strongCovers++;st.nonSingleton+=q.M;st.tau+=q.tau;st.full+=+q.useFull;st.price+=q.price;
 }return st;
}
function randomNecessity(N=1000){let st={stocks:0,old:0,paid:0,darts:0},seen=new Set,attempt=0;while(st.stocks<N&&attempt<1000000){attempt++;let n=5+rnd(7),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=convertBase(n,Q),r=auditBase(B),w=necessityStrong(B);st.stocks++;st.old+=n;st.paid+=r.paid;st.darts+=r.darts;for(let[k,v]of Object.entries(w))st[k]=(st[k]||0)+v}
 return{st,attempt}
}

function strongPair(a,b){for(let [z,w]of [[a,b],[b,a]])for(let C of [[w.l,w.k],[w.k+1,w.r]])if(C[0]<=z.k&&z.k+1<=C[1]&&!(C[0]<=z.l&&z.r<=C[1]))return false;return true}
function enumeratePrice(d,fullAudit=true){let ep=Array.from({length:d},()=>Array(d));let bit=0;for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)ep[a][b]=2**(bit++);
 let lists=Array.from({length:Math.max(0,d-1)},(_,k)=>{let A=[];for(let l=0;l<=k;l++)for(let r=k+1;r<d;r++){let z={l,k,r},mask=0;for(let a=l;a<=k;a++)for(let b=k+1;b<=r;b++)mask+=ep[a][b];A.push({z,mask})}return A});
 let S=new Map,R=[],nR=0,nS=0;
 function rec(k,mask){if(k===d-1){nS++;let p=priceCover(d,R),q=S.get(mask);if(!q||p.price<q.price)S.set(mask,{price:p.price,R:R.slice()});return}rec(k+1,mask);for(let {z,mask:m}of lists[k])if(R.every(q=>strongPair(q,z))){R.push(z);rec(k+1,(mask|m)>>>0);R.pop()}}
 rec(0,0);
 let T=new Set;function rec4(k,mask){if(k===d-1){nR++;T.add(mask);return}rec4(k+1,mask);for(let {z,mask:m}of lists[k])if(R.every(q=>purePair(q,z))){R.push(z);rec4(k+1,(mask|m)>>>0);R.pop()}}rec4(0,0);
 ck(S.size===T.size&&[...T].every(k=>S.has(k)),'all supported R4 stocks have strong covers');
 let dist={},max=0,extrema=[],audit=0,darts=0,segChecks=0,verified=new Set;
 for(let [mask,p]of S){dist[p.price]=(dist[p.price]||0)+1;if(p.price>max){max=p.price;extrema=[]}if(p.price===max&&extrema.length<50)extrema.push({mask,...p});if(fullAudit||mask%101===0){let q=hassePrice(d,p.R);ck(q.paid===p.price);audit++;verified.add(mask);darts+=q.darts;segChecks+=q.segChecks}}for(let z of extrema)if(!verified.has(z.mask)){let q=hassePrice(d,z.R);ck(q.paid===z.price);audit++;darts+=q.darts;segChecks+=q.segChecks}
 return{d,nStrongCovers:nS,nR4Covers:nR,stocks:S.size,dist,max,extrema,audit,darts,segChecks};
}
function quadraticFamily(m){ck(m>=2);let s=2*m,d=5*m,R=[],Gm=new Map,forcedL=[],forcedR=[];for(let i=1;i<=s;i++){let b=2*s-i+1;R.push({l:i-1,k:i-1,r:b-1});forcedL.push({a:i-1,b:b-1,D:[i,b-1]})}
 for(let j=1;j<=s;j++){let a=s+m-j+1,r=s+m+j;R.push({l:a-1,k:r-2,r:r-1});forcedR.push({a:a-1,b:r-1,D:[a-1,r-2]})}
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)ck(purePair(R[i],R[j]),'family compatible');
 for(let z of R)for(let a=z.l;a<=z.k;a++)for(let b=z.k+1;b<=z.r;b++)Gm.set(ek(a,b),[a,b]);let G=[...Gm.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 return{m,s,d,R,G,forcedL,forcedR}
}
const fixed={"old":["o0","o1","o2","o3"],"comp":[["o3","v-"],["v+","p-"],["p+","q-"],["q+","v-"],["p+","o0"],["q+","o2"],["v-","n-"],["v+","h-"],["o1","m-"],["m+","q-"]],"match":[["v+","v-"],["p+","p-"],["q+","q-"],["n+","n-"],["h+","h-"],["m+","m-"]],"rot":{"o3":["v-"],"v+":["h-","p-","v-"],"v-":["n-","q+","o3","v+"],"p+":["o0","q-","p-"],"p-":["v+","p+"],"q+":["o2","v-","q-"],"q-":["p+","m+","q+"],"o0":["p+"],"o2":["q+"],"n+":["n-"],"n-":["v-","n+"],"h+":["h-"],"h-":["v+","h+"],"o1":["m-"],"m+":["q-","m-"],"m-":["o1","m+"]},"H":[[0,1],[0,3],[1,2],[2,3]]};
function fromCoordinates(old,coord,match,comp){let phys=v=>v.startsWith('o')?v:v.slice(0,-1),arms=new Map,rot={};for(let[a,b]of comp){let u=phys(a),v=phys(b);if(!arms.has(u))arms.set(u,[]);if(!arms.has(v))arms.set(v,[]);arms.get(u).push({pole:a,dest:b});arms.get(v).push({pole:b,dest:a})}
 const vec=(a,b)=>[coord[b][0]-coord[a][0],coord[b][1]-coord[a][1]],half=([x,y])=>y>0||y===0&&x>=0?0:1,cmpVec=(a,b)=>half(a)-half(b)||Math.sign(b[0]*a[1]-b[1]*a[0]);
 for(let[v,A]of arms){let L=A.slice().sort((a,b)=>cmpVec(vec(v,phys(a.dest)),vec(v,phys(b.dest))));if(v.startsWith('o')){let i=old.indexOf(v),marker=old[(i+1)%old.length];L.push({marker:true,dest:marker});L.sort((a,b)=>cmpVec(vec(v,phys(a.dest)),vec(v,phys(b.dest))));let p=L.findIndex(x=>x.marker);rot[v]=L.slice(p+1).concat(L.slice(0,p)).map(x=>x.dest)}
 else for(let pole of [v+'+',v+'-']){let Q=L.filter(a=>a.pole===pole);if(!Q.length){rot[pole]=[v+(pole.endsWith('+')?'-':'+')];continue}if(Q.length!==L.length){let i=L.findIndex((a,j)=>a.pole===pole&&L[(j+L.length-1)%L.length].pole!==pole);ck(i>=0);let Z=L.slice(i).concat(L.slice(0,i));Q=Z.filter(a=>a.pole===pole);ck(Z.slice(0,Q.length).every(a=>a.pole===pole));}rot[pole]=Q.map(x=>x.dest).concat(v+(pole.endsWith('+')?'-':'+'))}}
 for(let a of old)if(!rot[a])rot[a]=[];let B={old,comp,match,rot},q=auditBase(B);ck(!q.self.length);B.H=q.H;return{coord,B,q}
}

function sccHingeControl(){let old=['o0','o1','o2'],coord={o0:[-5,-5],o1:[5,-5],o2:[0,7],c:[0,4],a:[-2,1],b:[2,1],u:[-3,-2],v:[3,-2]},match=['c','a','b','u','v'].map(w=>[w+'+',w+'-']),comp=[['o2','c-'],['c+','a-'],['a+','b-'],['b+','c-'],['a+','u-'],['b+','v-'],['u+','o0'],['v+','o1'],['u-','v-']],W=fromCoordinates(old,coord,match,comp),st=necessityStrong(W.B);ck(st.actualCrossChecks>=4&&st.hinges>=1,'positive SCC crossing hinge test');return{...W,st}}

function strongPricePacket(mode='default'){
 let M=mode==='small',ex=[];
 rng=0x849f135e;let construction=samplePrice(M?500:3000);
 rng=0x751b069a;let necessity=randomNecessity(M?300:1500);
 let exhaustive=Array.from({length:M?6:8},(_,i)=>enumeratePrice(i+1,i+1<=6));
 let controls=[
 {d:1,R:[]},{d:2,R:[]},{d:2,R:[{l:0,k:0,r:1}]},
 {d:5,R:[{l:0,k:0,r:1},{l:1,k:2,r:4}]},
 {d:8,R:[{l:0,k:1,r:3},{l:4,k:5,r:7}]},
 {d:8,R:Array.from({length:7},(_,k)=>({l:k,k,r:k+1}))}
 ].map(z=>hassePrice(z.d,z.R,true));
 ck(controls[3].U.length===1&&controls[3].U[0]===0&&!controls[3].useFull&&controls[3].selected.includes(0),'minimum VC covering all U');
 ck(!controls[4].useFull&&controls[4].M===4&&controls[4].price===4,'old source shared by otherwise separate positive components');
 for(let m of [2,3,4,6,10,16]){let w=quadraticFamily(m),q=hassePrice(w.d,w.R);ck(q.price===(5*m*m+m+2)/2);ex.push({m,...q})}
 let audit=auditBase(fixed);ck(!audit.self.length);let fixedNecessity=necessityStrong(fixed);
 return {scope:'general fixed-order universal-center B5 exact paid price over strong interval covers',construction,necessity,exhaustive,controls,twoChains:ex,fixedNecessity,fixed,scc:sccHingeControl()};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(strongPricePacket(process.argv[2]||'default'),null,2));
