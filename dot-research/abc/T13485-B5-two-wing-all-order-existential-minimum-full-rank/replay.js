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
function extractRootModel(B,xid){
 let n=B.old.length,x=B.old[xid],mate=new Map,O=new Map,phys=new Map;for(let i=0;i<B.match.length;i++){let[a,b]=B.match[i];mate.set(a,b);mate.set(b,a);phys.set(a,'m'+i);phys.set(b,'m'+i)}for(let a of B.old){mate.set(a,'z:'+a);mate.set('z:'+a,a);phys.set(a,a);phys.set('z:'+a,a)}
 function arc(a,b){if(!O.has(a))O.set(a,[]);O.get(a).push(b)}for(let[a,b]of B.comp){arc(a,mate.get(b));arc(b,mate.get(a))}
 const bfs=a=>{let Q=[a],pre=new Map([[a,null]]);for(let v of Q)for(let w of O.get(v)||[])if(!pre.has(w)){pre.set(w,v);Q.push(w)}return pre},reach=new Map([...mate.keys()].map(a=>[a,bfs(a)])),P=new Set(reach.get(x).keys()),M=new Set([...P].map(v=>mate.get(v)));ck(![...P].some(a=>M.has(a)));
 let order=B.old.slice(xid+1).concat(B.old.slice(0,xid)),T=order.filter(a=>P.has(mate.get(a))),Z=order.filter(a=>!P.has(mate.get(a)));if(!T.length)return null;
 let D=new Map,Pp=new Set;for(let a of P){let A=T.filter(t=>reach.get(a).has(mate.get(t)));if(A.length){D.set(a,A);Pp.add(a)}}
 ck(Pp.has(x));let dead=new Set([...P].filter(a=>!Pp.has(a)).map(a=>phys.get(a))),Pphys=new Set([...Pp].map(a=>phys.get(a))),Pstate=new Map([...Pp].map(a=>[phys.get(a),a]));ck(!dead.has(x));let pt=new Map,edges=new Map,rot=new Map,original=new Map,cmpID=new Map,serial=0,key=(a,b)=>a<b?a+'|'+b:b+'|'+a;
 for(let[a,b]of B.comp){let u=phys.get(a),v=phys.get(b),k=cmpID.size;cmpID.set(key(a,b),k);if(dead.has(u)||dead.has(v))continue;let dir=Pp.has(a)&&Pp.has(mate.get(b))?[u,v]:Pp.has(b)&&Pp.has(mate.get(a))?[v,u]:null;edges.set(k,{id:k,u,v,dir,raw:[a,b]});serial=Math.max(serial,k+1);}
 const cycAfter=(A,v)=>{let i=A.indexOf(v);ck(i>=0);return A.slice(i+1).concat(A.slice(0,i))};
 for(let i=0;i<B.match.length;i++){let[a,b]=B.match[i],v=phys.get(a);if(dead.has(v))continue;let L=cycAfter(B.rot[a],b).map(w=>cmpID.get(key(a,w))).concat(cycAfter(B.rot[b],a).map(w=>cmpID.get(key(b,w)))).filter(k=>edges.has(k));rot.set(v,L);original.set(v,v);}
 for(let a of B.old){rot.set(a,B.rot[a].map(w=>cmpID.get(key(a,w))).filter(k=>edges.has(k)));original.set(a,a)}

 // Decorate the physical outside rim before positive SCC contractions, so all old gaps are retained.
 let rimIDs=[],ring=[];
 for(let i=0;i<n;i++){let a=B.old[i],b=B.old[(i+1)%n],v='bd:'+i,k=serial++,j=serial++;edges.set(k,{id:k,u:a,v,dir:null,rim:true});edges.set(j,{id:j,u:v,v:b,dir:null,rim:true});rot.set(v,[k,j]);original.set(v,v);rimIDs.push([k,j]);ring.push(a,v)}
 for(let i=0;i<n;i++){let a=B.old[i];rot.set(a,[rimIDs[(i+n-1)%n][1],rimIDs[i][0],...rot.get(a)])}
 // SCC of productive P directed graph, independent from original literal reach equivalence.
 let cls=new Map,classes=[];for(let v of Pphys)if(!cls.has(v)){let a=Pstate.get(v),L=[...Pphys].filter(w=>!cls.has(w)&&reach.get(a).has(Pstate.get(w))&&reach.get(Pstate.get(w)).has(a));ck(L.includes(v));for(let w of L)cls.set(w,classes.length);classes.push(L)}
 let stat={P:Pphys.size,dead:dead.size,T:T.length,outside:Z.length,SCC:classes.length,nontrivialSCC:classes.filter(a=>a.length>1).length,contracted:0,faces:0,zFaces:0,interiorFaces:0,neutralComponents:0,interiorNeutral:0,removedPairs:0,removedComparisons:0,deletedNetworkChecks:0,sectorBranches:0,nestedChecks:0,maxEntryTrace:0,directHinges:0,demandTT:0,demandZT:0,demandZZ:0,entryWitnesses:0,traceChecks:0};
 function deleteEdge(k){let e=edges.get(k);if(!e)return;for(let v of new Set([e.u,e.v]))rot.set(v,rot.get(v).filter(i=>i!==k));edges.delete(k)}
 function contract(k){let e=edges.get(k),u=e.u,v=e.v;ck(u!==v&&e.dir);let A=cycAfter(rot.get(u),k),C=cycAfter(rot.get(v),k);rot.set(u,A.concat(C));rot.delete(v);edges.delete(k);for(let[j,w]of original)if(w===v)original.set(j,u);for(let w of edges.values()){if(w.u===v)w.u=u;if(w.v===v)w.v=u;if(w.dir)w.dir=w.dir.map(a=>a===v?u:a)}
  for(let w of [...edges.values()])if(w.u===w.v){ck(w.dir,'non-positive loop after SCC contraction');deleteEdge(w.id)}stat.contracted++;
 }
 for(let L of classes)while(new Set(L.map(v=>original.get(v))).size>1){let Q=new Set(L.map(v=>original.get(v))),e=[...edges.values()].find(e=>e.dir&&Q.has(e.u)&&Q.has(e.v));ck(e);contract(e.id)}
 let core=new Set([...Pphys].map(v=>original.get(v))),label=new Map;for(let v of Pphys){let a=Pstate.get(v),u=original.get(v);if(label.has(u))ck(D.get(a).join()===label.get(u).join());else label.set(u,D.get(a))}
 let z='sinkZ',seq=[x,...T],zEdges=[];rot.set(z,[]);for(let a of seq){let k=serial++;edges.set(k,{id:k,u:a,v:z,dir:[a,z],dummy:true});rot.get(a).splice(1,0,k);zEdges.push(k)}rot.set(z,zEdges.slice().reverse());core.add(z);
 let R=new Map([...core].map(v=>[v,rot.get(v).filter(k=>!!edges.get(k).dir)])),other=(k,u)=>{let e=edges.get(k);ck(e.u===u||e.v===u);return e.u===u?e.v:e.u},seen=new Set,faces=[],faceOf=new Map;
 for(let u of core)for(let k of R.get(u)){let id=u+'>'+k;if(seen.has(id))continue;let a=u,b=k,W=[],K=[];do{let id=a+'>'+b;ck(!seen.has(id));seen.add(id);faceOf.set(id,faces.length);W.push(a);K.push(b);let v=other(b,a),L=R.get(v),j=L.indexOf(b);ck(j>=0);a=v;b=L[(j+1)%L.length];}while(a!==u||b!==k);let src=[],sink=[];for(let j=0;j<W.length;j++){let v=W[j],e=edges.get(K[(j+K.length-1)%K.length]).dir,f=edges.get(K[j]).dir;if(e[0]===v&&f[0]===v)src.push(v);if(e[1]===v&&f[1]===v)sink.push(v)}ck(src.length===1&&sink.length===1,'bipolar face source/sink');let rec={W,K,src:src[0],sink:sink[0]};if(W.includes(z)){let J=K.filter(k=>edges.get(k).dummy);ck(J.length===2);let i=W.indexOf(z),prev=edges.get(K[(i+K.length-1)%K.length]).u,next=edges.get(K[i]).u;rec.sector=next+'>'+prev;stat.zFaces++}else stat.interiorFaces++;faces.push(rec);}
 stat.faces=faces.length;ck(core.size-seen.size/2+faces.length===2,'positive plane Euler');ck(stat.zFaces===seq.length);
 for(let f of faces)if(f.sector){let i=f.W.indexOf(f.src),branches=[];for(let step of [1,-1]){let j=i,L=[f.W[i]];for(let t=0;f.W[j]!==z;t++){ck(t<f.W.length);let g=(j+step+f.W.length)%f.W.length,e=edges.get(f.K[step===1?j:g]).dir;ck(e[0]===f.W[j]&&e[1]===f.W[g],'directed face boundary branch');j=g;L.push(f.W[j]);}L.pop();for(let k=0;k<L.length-1;k++){ck(label.get(L[k+1]).every(v=>label.get(L[k]).includes(v)));stat.nestedChecks++;}branches.push(L);stat.sectorBranches++;}f.branches=branches;}

 let sectorOf=new Map;for(let i=0;i<seq.length;i++){let a=seq[i],b=seq[(i+1)%seq.length],k=a+'>'+b;ck(faces.some(f=>f.sector===k));let j=B.old.indexOf(a);while(B.old[(j+1)%n]!==b){j=(j+1)%n;let y=B.old[j];ck(Z.includes(y));sectorOf.set(y,k)}}
 function corner(u,k){let L=rot.get(u),i=L.indexOf(k);ck(i>=0&&core.has(u)&&!edges.get(k).dir);for(let j=1;j<=L.length;j++){let v=L[(i+L.length-j)%L.length];if(edges.get(v).dir)return faceOf.get(other(v,u)+'>'+v);}throw Error('core corner no positive edge')}
 let non=[...rot.keys()].filter(v=>!core.has(v)),components=[],cid=new Map;
 for(let v of non)if(!cid.has(v)){let id=components.length,Q=[v],ports=[];cid.set(v,id);for(let u of Q)for(let k of rot.get(u)){let e=edges.get(k),w=other(k,u);ck(!e.dir);if(core.has(w)){ports.push({v:w,k,face:corner(w,k)});continue}if(!cid.has(w)){cid.set(w,id);Q.push(w)}}let face=ports.length?ports[0].face:null;ck(ports.every(p=>p.face===face),'neutral comp one face');let ys=Q.filter(v=>Z.includes(v)),secs=new Set(ys.map(y=>sectorOf.get(y)));ck(secs.size<=1);if(face!==null&&ys.length)ck(faces[face].sector===[...secs][0]);if(face!==null&&!faces[face].sector)stat.interiorNeutral++;components.push({Q,ports,face,sector:ys.length?[...secs][0]:face===null?null:faces[face].sector});}
 stat.neutralComponents=components.length;

 let keep=new Set;for(let c of components)if(c.face!==null&&faces[c.face].sector){for(let v of c.Q)keep.add(v)}
 let keptEdges=new Set;for(let e of edges.values())if(!e.dir){let A=core.has(e.u),C=core.has(e.v);if(A&&C){let i=corner(e.u,e.id),j=corner(e.v,e.id);ck(i===j&&faces[i].sector,'direct neutral hinge exterior');keptEdges.add(e.id)}else if((A||keep.has(e.u))&&(C||keep.has(e.v)))keptEdges.add(e.id)}
 // Count original productive hidden banks per exact D label, and demand ports in the designated sector corner.
 let counts=new Map,labels=new Map,ix=new Map(T.map((a,i)=>[a,i]));for(let v of Pphys){let p=Pstate.get(v),A=D.get(p).map(a=>ix.get(a)),l=A[0],r=A.at(-1),k=l+','+r;ck(A.length===r-l+1);labels.set(k,[l,r]);if(!B.old.includes(v))counts.set(k,(counts.get(k)||0)+1)}
 let sourceCross=new Map;for(let f of faces)if(f.sector){let [a,b]=f.sector.split('>'),k=ix.get(a),j=ix.get(b);if(k===undefined||j===undefined)continue;for(let v of f.W)if(v!==z&&label.get(v).includes(a)&&label.get(v).includes(b)&&rot.get(v).some(e=>keptEdges.has(e)&&corner(v,e)===faces.indexOf(f)&&!edges.get(e).rim)){ck(v===f.src,'crossing port at actual SCC face source');let K=label.get(v).map(x=>ix.get(x)),key=K[0]+','+K.at(-1);if(!sourceCross.has(key))sourceCross.set(key,new Set);sourceCross.get(key).add(f.sector)}}
 for(let [k,Q]of sourceCross)ck((counts.get(k)||0)>=Q.size+1,'SCC bank count funds exposed source copies');
 return {T,Z,x,z,seq,core,label,labels,counts,sourceCross,faces,rot,edges,keep,keptEdges,original,phys,mate,Pp,Pstate,ring,serial,stat,dead};
}

function normalizeRoot(B,xid,detail=false){
 let Q=extractRootModel(B,xid);if(!Q)return null;let {T,Z,x,z,seq,labels,counts,sourceCross,ring}=Q,d=T.length,old=B.old,ix=new Map(T.map((a,i)=>[a,i])),L=[...labels.values()].sort((a,b)=>a[0]-b[0]||b[1]-a[1]),E=new Map,rot=new Map,V=new Map,vLabel=new Map,serial=Q.serial+1,key=(l,r)=>l+','+r,
 full=key(0,d-1),node=(l,r)=>{let K=key(l,r);if(counts.get(K))return 'I'+l+'_'+r;if(K===full)return x;ck(l===r);return T[l]},
 addV=(v,xy,kind,lab=null)=>{ck(!V.has(v),'new vertex '+v);V.set(v,{xy,kind,lab});rot.set(v,[]);if(lab)vLabel.set(v,lab)},
 addE=(u,v,dir,extra={})=>{let id=serial++;ck(V.has(u)&&V.has(v)&&u!==v);E.set(id,{id,u,v,dir,...extra});rot.get(u).push(id);rot.get(v).push(id);return id},other=(e,v)=>{let w=E.get(e);ck(w&&(w.u===v||w.v===v),'new other '+e+' '+v);return w.u===v?w.v:w.u};
 for(let a of L)for(let b of L){let l=Math.max(a[0],b[0]),r=Math.min(a[1],b[1]);if(l<=r)ck(labels.has(key(l,r)),'actual D closure')}
 for(let [l,r]of L){let v=node(l,r),hidden=!!counts.get(key(l,r));addV(v,[4*l,4*r],hidden?'P':'old',[l,r]);if(hidden&&l===r){addV(T[l],[4*l+1,4*l-1],'old',[l,r]);addE(v,T[l],[v,T[l]])}}
 let root=node(0,d-1);if(root!==x){addV(x,[-4,4*d],'old',[0,d-1]);addE(x,root,[x,root])}
 let contains=(a,b)=>a[0]<=b[0]&&b[1]<=a[1],posEdges=0;
 for(let a of L){let end=-1;for(let b of L)if(a!==b&&contains(a,b)&&b[1]>end){let u=node(...a),v=node(...b);ck(!(old.includes(u)&&old.includes(v)),'no direct old-old from Hasse');addE(u,v,[u,v]);posEdges++;end=b[1]}}
 let half=(x,y)=>+(y<0||y===0&&x<0);for(let[v,C]of rot){let [x,y]=V.get(v).xy;C.sort((a,b)=>{let p=V.get(other(a,v)).xy,q=V.get(other(b,v)).xy,ax=p[0]-x,ay=p[1]-y,bx=q[0]-x,by=q[1]-y;return half(ax,ay)-half(bx,by)-(ax*by-ay*bx)})}
 function faces(bipolar=false){let seen=new Set,F=[];for(let [u,C]of rot)for(let e of C){let id=u+'>'+e;if(seen.has(id))continue;let a=u,b=e,W=[],K=[];do{let k=a+'>'+b;ck(!seen.has(k),'new face repeated');seen.add(k);W.push(a);K.push(b);let v=other(b,a),D=rot.get(v);b=D[(D.indexOf(b)+1)%D.length];a=v}while(a!==u||b!==e);let f={W,K};if(bipolar){let ss=[],tt=[];for(let j=0;j<W.length;j++){let v=W[j],p=E.get(K[(j+K.length-1)%K.length]).dir,q=E.get(K[j]).dir;if(p[0]===v&&q[0]===v)ss.push(v);if(p[1]===v&&q[1]===v)tt.push(v)}ck(ss.length===1&&tt.length===1,'new bipolar');f.src=ss[0];f.sink=tt[0];if(W.includes(z)){let i=W.indexOf(z),prev=other(K[(i+K.length-1)%K.length],z),next=other(K[i],z);f.sector=next+'>'+prev}}F.push(f)}
 ck(seen.size===2*E.size&&V.size-E.size+F.length===2,'new Euler '+JSON.stringify({verts:V.size,edges:E.size,faces:F.length}));return F}
 let F=faces(),outer=F.find(f=>seq.every(v=>f.W.includes(v)));ck(outer&&T.every(v=>outer.W.filter(a=>a===v).length===1),'all new old anchors outer');let k=outer.W.indexOf(T[0]),order=outer.W.slice(k).concat(outer.W.slice(0,k)).filter(v=>T.includes(v));
 if(order.join()!==T.join()){ck(order.join()===[T[0],...T.slice(1).reverse()].join());for(let C of rot.values())C.reverse();F=faces();outer=F.find(f=>seq.every(v=>f.W.includes(v)));k=outer.W.indexOf(T[0]);order=outer.W.slice(k).concat(outer.W.slice(0,k)).filter(v=>T.includes(v));ck(order.join()===T.join())}
 let indices=new Map(T.map(v=>[v,outer.W.indexOf(v)])),p=indices.get(T.at(-1));do{p=(p+1)%outer.W.length;ck(p!==indices.get(T[0]),'x return corner')}while(outer.W[p]!==x);indices.set(x,p);
 addV(z,[0,0],'dummy');let dummy=[];
 for(let v of seq){let i=indices.get(v),prev=outer.K[(i+outer.K.length-1)%outer.K.length],e=addE(v,z,[v,z],{dummy:true}),C=rot.get(v);C.pop();C.splice(C.indexOf(prev)+1,0,e);dummy.push(e)}rot.set(z,dummy.slice().reverse());
 F=faces(true);let newSectors=new Map(F.filter(f=>f.sector).map(f=>[f.sector,f]));ck(newSectors.size===seq.length);
 // Retain the original neutral networks and decorative old rim. Build exact old-face slot lists.
 let mapPort=(v,e)=>{if(!Q.core.has(v))return v;if(e.rim){ck(seq.includes(v),'rim anchor');return v}let A=Q.label.get(v),l=ix.get(A[0]),r=ix.get(A.at(-1));return node(l,r)};
 for(let v of Q.keep){let kind=ring.includes(v)&&!old.includes(v)?'rim':old.includes(v)?'old':'N';addV(v,[0,0],kind)}
 let slotLists=new Map,edgeMap=new Map,portSlots=0,mergedSlots=0,sourceSlots=0;
 for(let f of Q.faces)if(f.sector){let g=newSectors.get(f.sector);ck(g);let L=[],zi=f.W.indexOf(z),order=[];for(let p=1;p<f.W.length;p++){let i=(zi+p)%f.W.length,v=f.W[i],prev=f.K[(i+f.K.length-1)%f.K.length],next=f.K[i],A=Q.rot.get(v),j=A.indexOf(prev),k=0;ck(j>=0);for(;;){j=(j+1)%A.length;ck(++k<=A.length);if(A[j]===next)break;if(!Q.keptEdges.has(A[j]))continue;let id=A[j],e=Q.edges.get(id),w=mapPort(v,e);ck(g.W.includes(w),'exposed Hasse port '+JSON.stringify({v,w,f:f.sector,g:g.W,e,label:Q.label.get(v)}));L.push({id,orig:v,target:w});}}
  let start=g.W.indexOf(z),last=-1,slots=new Map;for(let {id,orig,target}of L){let j=g.W.indexOf(target),p=(j-start+g.W.length)%g.W.length;ck(p>=last,'boundary slot order preserved '+JSON.stringify({f:f.sector,target,j,last,g:g.W,L}));last=p;let a=slots.get(target)||[];a.push(id);slots.set(target,a);let e=edgeMap.get(id)||{};e[orig]=target;edgeMap.set(id,e);portSlots++}
  for(let [v,A]of slots){let j=g.W.indexOf(v),prev=g.K[(j+g.K.length-1)%g.K.length],next=g.K[j],K=rot.get(v);ck(K[(K.indexOf(prev)+1)%K.length]===next,'new corner still empty');K.splice(K.indexOf(prev)+1,0,...A);slotLists.set(f.sector+'|'+v,A);if(v===g.src&&!seq.includes(v))sourceSlots++;if(A.length>1)mergedSlots++}
 }
 for(let k of Q.keptEdges){let e=Q.edges.get(k),u=mapPort(e.u,e),v=mapPort(e.v,e);ck(V.has(u)&&V.has(v)&&u!==v,'mapped neutral endpoint');ck(!E.has(k));E.set(k,{...e,u,v,dir:null,origU:e.u,origV:e.v});if(Q.core.has(e.u))ck(edgeMap.get(k)?.[e.u]===u,'old slot u');if(Q.core.has(e.v))ck(edgeMap.get(k)?.[e.v]===v,'old slot v')}
 for(let v of Q.keep)rot.set(v,Q.rot.get(v).filter(e=>Q.keptEdges.has(e)));
 F=faces(); // all neutral pieces and rim embedded together with auxiliary z
 function drop(e){let w=E.get(e);if(!w)return;for(let v of [w.u,w.v]){let A=rot.get(v),i=A.indexOf(e);ck(i>=0);A.splice(i,1)}E.delete(e)}
 for(let e of dummy)drop(e);rot.delete(z);V.delete(z);
 F=faces();ck(F.some(f=>f.W.length===ring.length&&f.W.every(v=>ring.includes(v))),'actual original old rim');
 let pSign=(v,e)=>{let w=E.get(e);ck(w&&!w.rim);if(w.dir)return w.dir[0]===v?'+':'-';return '-'};
 let copies=0,allocation=new Map;
 for(let [v,item]of [...V])if(item.kind==='P'){
  let C=rot.get(v),i=C.findIndex((e,i)=>pSign(v,e)==='-'&&pSign(v,C[(i+C.length-1)%C.length])==='+');ck(i>=0,'positive bank both sign groups');let A=C.slice(i).concat(C.slice(0,i)),G=[],U=[];for(let e of A){if(pSign(v,e)==='-'&&U.length&&pSign(v,U.at(-1))==='+'){G.push(U);U=[]}U.push(e)}if(U.length)G.push(U);let lab=item.lab.join(),budget=counts.get(lab);ck(G.length<=budget,'copies do not exceed actual label budget '+JSON.stringify({v,lab,groups:G.length,budget,source:[...(sourceCross.get(lab)||[])]}));allocation.set(lab,G.length);
  if(G.length===1)continue;
  ck(G.length===1+(sourceCross.get(lab)?.size||0),'only crossing-source ports interrupt outgoing block');copies+=G.length-1;
  let W=G.map((_,i)=>v+'@'+i);rot.delete(v);V.delete(v);for(let i=0;i<G.length;i++){let u=W[i];V.set(u,{...item});rot.set(u,G[i]);for(let e of G[i]){let w=E.get(e);if(w.u===v)w.u=u;else{ck(w.v===v);w.v=u}if(w.dir)w.dir=w.dir.map(a=>a===v?u:a)}}
  let Cids=[];for(let i=0;i<W.length;i++){let a=W[i],b=W[(i+1)%W.length],e=serial++;E.set(e,{id:e,u:a,v:b,dir:[a,b],cycle:true});Cids.push(e)}
  for(let i=0;i<W.length;i++)rot.set(W[i],[Cids[(i+W.length-1)%W.length],...G[i],Cids[i]]);
 }
 F=faces();ck(F.some(f=>f.W.length===ring.length&&f.W.every(v=>ring.includes(v))),'cycle gadget preserves plane rim');
 let H=[...V].filter(([v,q])=>q.kind==='P'||q.kind==='N').map(e=>e[0]),HS=new Set(H),sgn=(v,e)=>{let w=E.get(e),k=V.get(v).kind;if(k==='P')return pSign(v,e);ck(k==='N'&&w.raw);let a=w.raw.find(a=>Q.phys.get(a)===v);ck(a!==undefined,'neutral original pole');return B.match[Number(v.slice(1))][0]===a?'+':'-'},port=(v,e)=>HS.has(v)?v+sgn(v,e):v;
 // Collapsed equal-D ports can induce duplicate comparisons, but only identical literal endpoints.
 let used=new Map,dups=0;for(let e of [...E.values()])if(!e.rim){let a=port(e.u,e.id),b=port(e.v,e.id),k=a<b?a+'|'+b:b+'|'+a;ck(!(old.includes(a)&&old.includes(b)),'no old-old after graft');if(used.has(k)){drop(e.id);dups++}else used.set(k,e.id)}
 F=faces();
 let match=H.map(v=>[v+'+',v+'-']),comp=[...E.values()].filter(e=>!e.rim).map(e=>[port(e.u,e.id),port(e.v,e.id)]),R={};
 for(let [v,A]of rot){if(!HS.has(v))R[v]=A.map(e=>port(other(e,v),e));else for(let bit of ['+','-']){let L=A.filter(e=>sgn(v,e)===bit),m=v+(bit==='+'?'-':'+');if(!L.length){R[v+bit]=[m];continue}if(L.length!==A.length){let i=A.findIndex((e,i)=>sgn(v,e)===bit&&sgn(v,A[(i+A.length-1)%A.length])!==bit);ck(i>=0);let D=A.slice(i).concat(A.slice(0,i));L=D.filter(e=>sgn(v,e)===bit);ck(D.slice(0,L.length).every(e=>sgn(v,e)===bit),'neutral and positive block exact')}R[v+bit]=L.map(e=>port(other(e,v),e)).concat(m)}}
 let q=physicalAudit(comp,match,R,old,ring,B.H);ck(q.paid<=B.match.length,'normalization no cost increase');
 
 let mt=new Map,O=new Map;for(let [a,b]of match){mt.set(a,b);mt.set(b,a)}for(let a of old){mt.set(a,'z:'+a);mt.set('z:'+a,a)}
 for(let[a,b]of comp)for(let[u,v]of [[a,mt.get(b)],[b,mt.get(a)]]){if(!O.has(u))O.set(u,[]);O.get(u).push(v)}
 function reach(a){let Q=[a],S=new Set(Q);for(let u of Q)for(let v of O.get(u)||[])if(!S.has(v)){S.add(v);Q.push(v)}return S}
 let P=reach(x),descChecks=0,actualCycleChecks=0;
 for(let v of H){let h=V.get(v);if(h.kind==='P'){ck(P.has(v+'+')&&!P.has(v+'-'),'new P literal unique');let S=reach(v+'+'),A=T.map((a,i)=>S.has(mt.get(a))?i:-1).filter(i=>i>=0),[l,r]=h.lab;ck(A.length===r-l+1&&A[0]===l&&A.at(-1)===r,'actual normalized desc exact');descChecks+=A.length;for(let w of H)if(w!==v&&V.get(w).kind==='P'&&V.get(w).lab.join()===h.lab.join()){ck(S.has(w+'+'),'cycle copies mutually reachable');actualCycleChecks++}}else ck(!P.has(v+'+')&&!P.has(v+'-'),'neutral remains neutral')}
 let posCount=H.filter(v=>V.get(v).kind==='P').length,oldPos=[...counts.values()].reduce((a,b)=>a+b,0),neutralCount=H.length-posCount;
 ck(posCount<=oldPos&&neutralCount<=B.match.length-oldPos-Q.dead.size,'separate cost nonincrease');
 return{root:x,T:d,Z:Z.length,oldPaid:B.match.length,paid:q.paid,posCount,oldPos,neutralCount,copies,labels:L.length,portSlots,mergedSlots,sourceSlots,dups,descChecks,actualCycleChecks,darts:q.darts,dead:Q.dead.size,...(detail?{physical:{comp,match,rot:R,old,ring},allocation:[...allocation],labels:L,sourceCross:[...sourceCross].map(([k,S])=>[k,[...S]]),original:B}: {})}
}

function normSample(N=500){let st={stocks:0,roots:0,old:0,originalPaid:0,oldPaid:0,paid:0,posCount:0,oldPos:0,neutralCount:0,copies:0,darts:0,labels:0,portSlots:0,mergedSlots:0,sourceSlots:0,dups:0,dead:0,Z:0,T:0,improved:0},examples=[],seen=new Set,attempt=0;while(st.stocks<N&&attempt<1000000){attempt++;let n=5+rnd(7),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=convertBase(n,Q),r=auditBase(B);st.stocks++;st.old+=n;st.originalPaid+=r.paid;for(let i=0;i<n;i++){let w=normalizeRoot(B,i);if(!w)continue;st.roots++;st.improved+=+(w.paid<w.oldPaid);for(let [k,v]of Object.entries(w))if(k!=='root')st[k]=(st[k]||0)+v;if(examples.length<3&&w.paid<w.oldPaid&&w.Z>0)examples.push({n,i,Q,w});}}return{st,examples,attempt}}
function fixedSectors(){let old=['o0','o1','o2','o3'],a=fromCoordinates(old,{o0:[-12,-4],o1:[0,-6],o2:[12,-4],o3:[0,8],v:[0,4],p:[-2,0],q:[2,0],n:[0,2],h:[-3,3],m:[0,-3]},['v','p','q','n','h','m'].map(a=>[a+'+',a+'-']),
 [['o3','v-'],['v+','p-'],['p+','q-'],['q+','v-'],['p+','o0'],['q+','o2'],['v-','n-'],['v+','h-'],['o1','m-'],['m+','q-']]);
 let b=fromCoordinates(old,{o0:[-12,-4],o1:[0,-6],o2:[12,-4],o3:[0,8],u:[-2,4],p:[-4,2],q:[0,2],w:[-2,0],r:[4,2],n:[-2,2],m:[2,-2]},['u','p','q','w','r','n','m'].map(a=>[a+'+',a+'-']),
 [['o3','u-'],['o3','r-'],['u+','p-'],['u+','q-'],['p+','w-'],['q+','w-'],['w+','o0'],['r+','o2'],['p-','n-'],['w-','r-'],['o1','m-'],['m+','r-']]);
 return {cycle:a,diamond:b};}

function crossingSCCPortControl(){let old=['o0','o1','o2','o3'],coord={o0:[-5,-5],o1:[0,-6],o2:[5,-5],o3:[0,7],c:[0,4],a:[-2,1],b:[2,1],u:[-3,-2],v:[3,-2]},match=['c','a','b','u','v'].map(w=>[w+'+',w+'-']),comp=[['o3','c-'],['c+','a-'],['a+','b-'],['b+','c-'],['a+','u-'],['b+','v-'],['u+','o0'],['v+','o2'],['o1','b-']],W=fromCoordinates(old,coord,match,comp);return W}

function twoCrossSCCControl(){let old=['o0','o1','o2','o3','o4','o5'],coord={o0:[-8,-3],o1:[-6,-7],o2:[0,-9],o3:[6,-7],o4:[8,-3],o5:[0,12],c:[0,5],a:[-3,0],b:[3,0]},match=['c','a','b'].map(w=>[w+'+',w+'-']),comp=[['o5','c-'],['c+','a-'],['a+','b-'],['b+','c-'],['c+','o0'],['a+','o2'],['b+','o4'],['o1','a-'],['o3','b-']],W=fromCoordinates(old,coord,match,comp);return W}

function rootedNormalizePacket(mode='default'){
 rng=0x24197309;let random=normSample(mode==='small'?500:2000),f=fixedSectors(),W=[
  normalizeRoot(f.cycle.B,3,true),normalizeRoot(f.diamond.B,3,true),
  normalizeRoot(crossingSCCPortControl().B,3,true),normalizeRoot(twoCrossSCCControl().B,5,true),normalizeRoot(sccHingeControl().B,2,true)
 ];
 ck(W[0].dead>0&&W[0].copies===1&&W[1].paid===3&&W[1].neutralCount===1&&W[2].copies===1&&W[3].copies===2&&W[3].paid===W[3].oldPaid&&W[4].copies===0);
 return {scope:'arbitrary fixed-circular B5 rooted productive positive interval-Hasse normal form, no paid-pair increase',random,fixed:W};
}

function literalData(B){let mt=new Map,O=new Map;for(let [a,b]of B.match){mt.set(a,b);mt.set(b,a)}for(let a of B.old){mt.set(a,'z:'+a);mt.set('z:'+a,a)}for(let[a,b]of B.comp)for(let[u,v]of [[a,mt.get(b)],[b,mt.get(a)]]){if(!O.has(u))O.set(u,[]);O.get(u).push(v)}
 function bfs(a){let Q=[a],S=new Set(Q);for(let v of Q)for(let w of O.get(v)||[])if(!S.has(w)){S.add(w);Q.push(w)}return S}
 let reach=new Map([...mt.keys()].map(v=>[v,bfs(v)])),desc=new Map([...mt.keys()].map(v=>[v,B.old.filter(a=>reach.get(v).has(mt.get(a)))])),size=[...reach.values()].reduce((s,v)=>s+v.size,0);return{mt,reach,desc,size}
}
function baseNormalized(W){let {comp,match,rot,old,ring}=W.physical,bd=new Set(ring.filter(x=>!old.includes(x))),R=Object.fromEntries(Object.entries(rot).filter(([v])=>!bd.has(v)).map(([v,A])=>{if(old.includes(v)){let next='bd:'+old.indexOf(v),j=A.indexOf(next);ck(j>=0);A=A.slice(j+1).concat(A.slice(0,j))}return[v,A.filter(w=>!bd.has(w))]})),B={comp,match,rot:R,old},q=auditBase(B);ck(!q.self.length);B.H=q.H;return B}
function reachPreserve(B,xid,W=null,detail=false){if(!W)W=normalizeRoot(B,xid,true);if(!W)return null;
 let C=baseNormalized(W),A=literalData(B),D=literalData(C),x=B.old[xid],P=A.reach.get(x),Q=D.reach.get(x),M=new Map,grp=(B,P,F)=>{let G=new Map;for(let [a,b]of B.match){let v=P.has(a)?a:P.has(b)?b:null;if(v===null)continue;let key=F.desc.get(v).join('|');let L=G.get(key)||[];L.push(v);G.set(key,L)}return G},G=grp(B,P,A),J=grp(C,Q,D),equal=B.match.length===C.match.length;
 for(let a of B.old){M.set(a,a);M.set(A.mt.get(a),D.mt.get(a))}
 for(let [k,L]of G){let T=J.get(k);if(!T)continue;ck(T.length<=L.length,'normalized label multiplicity');if(equal)ck(T.length===L.length);for(let i=0;i<L.length;i++){let a=L[i],b=T[i%T.length];M.set(a,b);M.set(A.mt.get(a),D.mt.get(b))}
 if(equal&&L.length>1)for(let a of L)for(let b of L)ck(A.reach.get(a).has(b),'minimum-count equal-label SCC') }
 for(let i=0;i<B.match.length;i++){let [a,b]=B.match[i];if(M.has(a)||M.has(b))continue;let c='m'+i+'+',d='m'+i+'-';if(D.reach.has(c)){ck(D.reach.has(d));M.set(a,c);M.set(b,d)}}
 if(equal)ck(M.size===A.reach.size&&new Set(M.values()).size===D.reach.size,'literal bijection equal cost');
 let keptPairs=0,added=0;for(let [a,c]of M)for(let [b,d]of M){let p=A.reach.get(a).has(b),q=D.reach.get(c).has(d);if(p){ck(q,'full retained literal reach preservation '+JSON.stringify({a,b,c,d,x,B,W}));keptPairs++}else if(q)added++}
 if(equal)ck(D.size===A.size+added);
 return{equal,oldPaid:B.match.length,paid:C.match.length,oldReach:A.size,newReach:D.size,keptPairs,added,mapped:M.size,...(detail?{base:C,map:[...M]}:{})}
}
function signatureAudit(B){let C=literalData(B),H=B.match.flat(),count=0,origins=0,equalSCC=0,joinChecks=0,meetChecks=0;
 let sets=new Map([...C.desc].map(([v,A])=>[v,new Set(A)])),incl=(a,b)=>[...a].every(x=>b.has(x)),meet=(a,b)=>[...a].filter(x=>b.has(x));
 for(let p of H){let A=sets.get(p),B=sets.get(C.mt.get(p));ck(A.size&&B.size,'all optimal banks productive');for(let q of H){let U=sets.get(q),V=sets.get(C.mt.get(q)),r=C.reach.get(p).has(q),cond=incl(U,A)&&incl(B,V);ck(r===cond,'global product signature reach');count++;
  if(meet(B,V).length){ck(r===incl(U,A));origins++;if(U.size===A.size&&incl(U,A)){ck(C.reach.get(q).has(p));equalSCC++}}
  if(p<q&&meet(A,U).length&&meet(B,V).length){
   let L=meet(A,U),J=H.filter(v=>C.reach.get(p).has(v)&&C.reach.get(q).has(v)&&sets.get(v).size===L.length&&L.every(x=>sets.get(v).has(x)));
   // Singleton common descendant can be an old terminal rather than a hidden bank; check including that terminal.
   if(!J.length&&L.length===1)J=['z:'+L[0]];ck(J.length>0);let w=J[0];for(let z of J)ck(C.reach.get(w).has(z)&&C.reach.get(z).has(w),'unique meet SCC');for(let u of H)if(C.reach.get(p).has(u)&&C.reach.get(q).has(u))ck(C.reach.get(w).has(u),'least common hidden descendant');joinChecks++;
  }
 }}
 return{count,origins,equalSCC,joinChecks,reach:C.size}
}
function saturateWitness(B){let steps=0,attempts=0,added=0,initial=literalData(B).size;for(;;){let change=false;for(let i=0;i<B.old.length;i++){let W=normalizeRoot(B,i,true);if(!W)continue;let R=reachPreserve(B,i,W,true);ck(R.equal,'known minimum-price witness');attempts++;if(R.added){B=R.base;steps++;added+=R.added;change=true;break}}if(!change)break;ck(steps<=(2*(B.match.length+B.old.length))**2,'finite monotone saturation')}
 let audit=signatureAudit(B);ck(initial+added===audit.reach);return{steps,attempts,added,initial,final:audit.reach,audit,paid:B.match.length,old:B.old.length,base:B}}
function preserveSample(N=500){let st={stocks:0,roots:0,equal:0,oldPaid:0,paid:0,keptPairs:0,added:0,equalAdded:0,mapped:0,extraRoots:0},seen=new Set,attempt=0,examples=[];while(st.stocks<N&&attempt<1000000){attempt++;let n=5+rnd(7),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=convertBase(n,Q);st.stocks++;for(let i=0;i<n;i++){let R=reachPreserve(B,i);if(!R)continue;st.roots++;st.equal+=+R.equal;for(let k of ['oldPaid','paid','keptPairs','added','mapped'])st[k]+=R[k];if(R.equal&&R.added){st.equalAdded+=R.added;st.extraRoots++;if(examples.length<3)examples.push({Q,i,R})}}}
 return{st,attempt,examples}}

function exactCoverMap(d){let ep=Array.from({length:d},()=>Array(d)),bit=0;for(let a=0;a<d;a++)for(let b=a+1;b<d;b++)ep[a][b]=2**(bit++);
 let lists=Array.from({length:Math.max(0,d-1)},(_,k)=>{let A=[];for(let l=0;l<=k;l++)for(let r=k+1;r<d;r++){let z={l,k,r},mask=0;for(let a=l;a<=k;a++)for(let b=k+1;b<=r;b++)mask+=ep[a][b];A.push({z,mask})}return A});
 let S=new Map,R=[];
 function rec(k,mask){if(k===d-1){let p=priceCover(d,R),q=S.get(mask);if(!q||p.price<q.price)S.set(mask,{price:p.price,R:R.slice()});return}rec(k+1,mask);for(let {z,mask:m}of lists[k])if(R.every(q=>strongPair(q,z))){R.push(z);rec(k+1,(mask|m)>>>0);R.pop()}}
 rec(0,0);return S;
}
function optimalSaturationSample(){let st={stocks:0,paid:0,old:0,steps:0,attempts:0,added:0,initial:0,final:0,count:0,origins:0,equalSCC:0,joinChecks:0,maxSteps:0,improved:0},examples=[],sizes=[];for(let d of [1,2,3,4,5,6,7]){let S=exactCoverMap(d),k=0,max=0;for(let p of S.values())max=Math.max(max,p.price);for(let [mask,p]of S){if(d>=6&&mask%(d===6?13:97)!==0&&p.price!==max)continue;let W=hassePrice(d,p.R,true),B=baseNormalized(W),q=saturateWitness(B);ck(q.paid===p.price);st.stocks++;st.paid+=q.paid;st.old+=d+1;for(let f of ['steps','attempts','added','initial','final'])st[f]+=q[f];for(let f of ['count','origins','equalSCC','joinChecks'])st[f]+=q.audit[f];st.maxSteps=Math.max(st.maxSteps,q.steps);st.improved+=+(q.added>0);k++;if(examples.length<4&&q.steps>0&&d>=4)examples.push({d,mask,p,initial:B,final:q});}sizes.push({d,stocks:k,max})}
 return{st,sizes,examples}
}

function normalizeUntilStable(B){let steps=0,reductions=0,addSteps=0,attempts=0,added=0,initial=literalData(B).size,oldPaid=B.match.length;for(;;){let change=false;for(let i=0;i<B.old.length;i++){let W=normalizeRoot(B,i,true);if(!W)continue;let R=reachPreserve(B,i,W,true);attempts++;if(!R.equal||R.added){if(R.equal){addSteps++;added+=R.added}else{ck(R.paid<R.oldPaid);reductions++}B=R.base;steps++;change=true;break}}if(!change)break;ck(steps<10000,'normalization finite Lex potential')}
 let audit=signatureAudit(B);return{steps,reductions,addSteps,attempts,added,initial,final:audit.reach,audit,oldPaid,paid:B.match.length,old:B.old.length,base:B}}
function stableSample(N=300){let st={stocks:0,old:0,oldPaid:0,paid:0,steps:0,reductions:0,addSteps:0,attempts:0,added:0,initial:0,final:0,count:0,origins:0,equalSCC:0,joinChecks:0,maxSteps:0,improved:0,nonUniversal:0},seen=new Set,attempt=0,examples=[];while(st.stocks<N&&attempt<1000000){attempt++;let n=5+rnd(6),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=convertBase(n,Q),q=normalizeUntilStable(B);st.stocks++;st.nonUniversal+=+!Array.from({length:n},(_,i)=>i).some(i=>B.H.filter(e=>e.includes(i)).length===n-1);for(let k of ['old','oldPaid','paid','steps','reductions','addSteps','attempts','added','initial','final'])st[k]+=q[k];for(let k of ['count','origins','equalSCC','joinChecks'])st[k]+=q.audit[k];st.maxSteps=Math.max(st.maxSteps,q.steps);st.improved+=+(q.steps>0);if(examples.length<5&&q.addSteps>0)examples.push({Q,B,q})}
 return{st,attempt,examples}}

function saturationPacket(mode='default'){
 rng=0x74b9a19c;let preservation=preserveSample(mode==='small'?200:1000);
 rng=0x4a19b931;let stable=stableSample(mode==='small'?100:500);
 let optimal=optimalSaturationSample(),f=fixedSectors(),fixed=[f.cycle.B,f.diamond.B,crossingSCCPortControl().B,twoCrossSCCControl().B,sccHingeControl().B].map(B=>normalizeUntilStable(B));
 return {scope:'arbitrary fixed-circular B5 reach-saturated productive signature SCC poset by no-price-increase rooted normalization',preservation,stable,optimal,fixed}
}

function runMultiplicityAudit(B){let D=literalData(B),H=B.match.flat(),seen=new Set,st={SCCs:0,productiveOrientedBanks:0,runSum:0,surplus:0,nontrivial:0,maxH:0,maxR:0,unusedOriented:0},rows=[];
 for(let v of H)if(!seen.has(v)){let C=H.filter(w=>D.reach.get(v).has(w)&&D.reach.get(w).has(v));for(let w of C)seen.add(w);let A=D.desc.get(v),B0=D.desc.get(D.mt.get(v));if(!A.length||!B0.length){st.unusedOriented+=C.length;continue}let seq=B.old.filter(w=>A.includes(w)||B0.includes(w)),runs=seq.filter((w,i)=>A.includes(w)&&B0.includes(seq[(i+seq.length-1)%seq.length])).length;
  ck(runs>=1&&runs<=C.length,'actual signature SCC circular alternation lower '+JSON.stringify({B,C,A,B0,seq,runs}));st.SCCs++;st.productiveOrientedBanks+=C.length;st.runSum+=runs;st.surplus+=C.length-runs;st.nontrivial+=+(C.length>1);st.maxH=Math.max(st.maxH,C.length);st.maxR=Math.max(st.maxR,runs);rows.push({states:C,A,B:B0,seq,h:C.length,runs})
 }
 ck(st.productiveOrientedBanks+st.unusedOriented===2*B.match.length);return{...st,rows}
}
function multiplicitySample(N=1000){let st={stocks:0,old:0,paid:0,SCCs:0,productiveOrientedBanks:0,runSum:0,surplus:0,nontrivial:0,maxH:0,maxR:0,unusedOriented:0},seen=new Set,attempt=0,examples=[];while(st.stocks<N&&attempt<1000000){attempt++;let n=5+rnd(8),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=convertBase(n,Q),{rows,...z}=runMultiplicityAudit(B);st.stocks++;st.old+=n;st.paid+=B.match.length;for(let[k,v]of Object.entries(z))st[k]=k==='maxH'||k==='maxR'?Math.max(st[k]||0,v):(st[k]||0)+v;if(z.surplus&&examples.length<3)examples.push({B,rows:rows.filter(r=>r.h>r.runs)})}
 return{st,attempt,examples}}
function exactOptimalMultiplicity(){let st={stocks:0,old:0,paid:0,SCCs:0,productiveOrientedBanks:0,runSum:0,surplus:0,nontrivial:0,maxH:0,maxR:0,unusedOriented:0,deletedWits:0,unsaturated:0,deletedSCCs:0,deletedRunSum:0},examples=[];
 for(let d of [1,2,3,4,5,6,7]){let S=exactCoverMap(d),high=0;for(let p of S.values())high=Math.max(high,p.price);for(let [mask,p]of S){if(d>=6&&mask%(d===6?13:97)!==0&&p.price!==high)continue;let W=hassePrice(d,p.R,true),B=baseNormalized(W),{rows,...z}=runMultiplicityAudit(B);ck(z.surplus===0&&z.unusedOriented===0,'known optimal run equality');st.stocks++;st.old+=d+1;st.paid+=p.price;for(let[k,v]of Object.entries(z))st[k]=k==='maxH'||k==='maxR'?Math.max(st[k]||0,v):(st[k]||0)+v;
  if(d<=5)for(let k=0;k<B.comp.length;k++){let[a,b]=B.comp[k],C={...B,comp:B.comp.filter((_,i)=>i!==k),rot:Object.fromEntries(Object.entries(B.rot).map(([v,L])=>[v,v===a?L.filter(w=>w!==b):v===b?L.filter(w=>w!==a):L]))},Q=literalData(C),same=B.old.every((u,i)=>B.old.every((v,j)=>i===j?!Q.reach.get(u).has(Q.mt.get(v)):Q.reach.get(u).has(Q.mt.get(v))===B.H.some(e=>e.includes(i)&&e.includes(j))));if(!same)continue;let check=auditBase(C);ck(!check.self.length);C.H=check.H;let {rows,...w}=runMultiplicityAudit(C);ck(w.surplus===0&&w.unusedOriented===0,'same price after deletion (optimal) run equality');st.deletedWits++;st.deletedSCCs+=w.SCCs;st.deletedRunSum+=w.runSum;let H=C.match.flat(),uns=H.some(u=>H.some(v=>{let A=Q.desc.get(u),B=Q.desc.get(Q.mt.get(u)),D=Q.desc.get(v),F=Q.desc.get(Q.mt.get(v));return Q.reach.get(u).has(v)!==(D.every(a=>A.includes(a))&&B.every(a=>F.includes(a)))}));if(uns){st.unsaturated++;if(examples.length<3)examples.push({d,mask,p,C,rows})}}
 }}
 return{st,examples}
}
function stableMultiplicity(N=300){let st={stocks:0,old:0,oldPaid:0,paid:0,SCCs:0,productiveOrientedBanks:0,runSum:0,surplus:0,nontrivial:0,maxH:0,maxR:0,unusedOriented:0},seen=new Set,attempt=0,examples=[];while(st.stocks<N&&attempt<1000000){attempt++;let n=5+rnd(8),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let Z=normalizeUntilStable(convertBase(n,Q)),B=Z.base,{rows,...z}=runMultiplicityAudit(B);st.stocks++;st.old+=n;st.oldPaid+=Z.oldPaid;st.paid+=B.match.length;for(let[k,v]of Object.entries(z))st[k]=k==='maxH'||k==='maxR'?Math.max(st[k]||0,v):(st[k]||0)+v;if(z.surplus&&examples.length<3)examples.push({B,rows:rows.filter(r=>r.h>r.runs)})}
 return{st,attempt,examples}}

function alternationCycle(r,h=r){ck(h>=r&&r>=1);let old=[],comp=[],match=[],rot={};
 for(let i=0;i<h;i++){let v='v'+i,a=v+'+',b=v+'-',prev='v'+((i+h-1)%h)+'+',next='v'+((i+1)%h)+'-';match.push([a,b]);let NR=[],PR=[];if(h>1){NR.push(prev);PR.push(next);comp.push([a,next])}if(i<r){let x='o'+(2*i),y='o'+(2*i+1);old.push(x,y);NR.push(x);PR.unshift(y);rot[x]=[b];rot[y]=[a];comp.push([x,b],[a,y])}
  rot[b]=NR.concat(a);rot[a]=PR.concat(b)
 }
 let B={old,comp,match,rot},q=auditBase(B);ck(!q.self.length&&q.H.length===r*r);B.H=q.H;let z=runMultiplicityAudit(B);ck(z.SCCs===2&&z.runSum===2*r&&z.surplus===2*(h-r));return {B,r,h,actual:z,paid:q.paid,darts:q.darts}
}

function edgeWeightAudit(B, strict=true){
 let D=literalData(B),R=runMultiplicityAudit(B),rows=R.rows,stats={old:B.old.length,paid:B.match.length,edges:B.H.length,corridors:0,cells:0,extraUnits:0,base:0,extra:0,maxBase:0,maxExtra:0,maxTotal:0,gapChecks:0,distinctOrigins:0,rootCount:0,multiplicityMismatch:0,missingOrigin:0,largestS:0,extraPaid2:R.productiveOrientedBanks-R.SCCs,rootGapBudget2:0,exactBaseChecks:0,exactGlobalCharges:0},records=[];
 const old=B.old,cut=(a)=>{let i=old.indexOf(a);return old.slice(i+1).concat(old.slice(0,i))},M=new Map(old.map((x,i)=>[x,i]));
 function N(x){return cut(x).filter(a=>D.reach.get(x).has(D.mt.get(a)))}
 function distset(x,arr,t){let p=arr.indexOf(x);ck(p>=0);return Math.abs(p-t)}
 for(let x of old){
  let T=N(x);if(!T.length)continue;
  let Q=extractRootModel(B,M.get(x));ck(Q.T.join()===T.join());stats.rootCount++;stats.rootGapBudget2+=T.length-1;
  let groups=rows.filter(C=>C.B.includes(x)),gapInfo=new Map,used=new Set;
  for(let C of groups){
   let i=T.indexOf(C.A[0]);let idx=C.A.map(a=>T.indexOf(a)).sort((a,b)=>a-b),l=idx[0],r=idx.at(-1);ck(idx.length===r-l+1);
   let G=[...(Q.sourceCross.get(l+','+r)||[])];if(C.h!==G.length+1){stats.multiplicityMismatch++;ck(!strict,'exact crossing count');continue}
   let L=[];for(let g of G){let [u,v]=g.split('>'),k=T.indexOf(u);ck(k>=l&&k<r&&T[k+1]===v&&!used.has(g),'unique charged gap');used.add(g);let Y=cut(u),s=Y.indexOf(v);let y=Y.slice(0,s).find(y=>C.B.includes(y));if(!y){stats.missingOrigin++;ck(!strict,'actual outside origin');continue}ck(!T.includes(y)&&y!==x);L.push({u,v,k,y});stats.gapChecks++}
   gapInfo.set(C,L);
  }
  for(let a of T){
   let C=groups.filter(C=>C.A.includes(a));let S=N(a),i=T.indexOf(a),j=S.indexOf(x),base=0,extra=0,BF=[0n,1n],R=[],s0=Infinity,origins=new Set,da=new Map,db=new Map,invA=new Map,invB=new Map;
   for(let p of C){let n=p.A.length,m=p.B.length;ck(n>0&&m>0);let A=p.A.map(x=>T.indexOf(x)).sort((a,b)=>a-b),B=p.B.map(x=>S.indexOf(x)).sort((a,b)=>a-b);ck(B.at(-1)-B[0]+1===m&&B[0]>=0);
    let ka=A.join(),kb=B.join();ck(!invA.has(ka)&&!invB.has(kb),'unique corridor signatures');invA.set(ka,p);invB.set(kb,p);base+=1/(n*m);BF=add(BF,frac(1n,BigInt(n*m)));extra+=(p.h-1)/(n*m);s0=Math.min(s0,Math.max(n,m));stats.cells++;
    for(let {k,y} of gapInfo.get(p)||[]){let d1=Math.max(Math.abs(k-i),Math.abs(k+1-i)),d2=Math.abs(S.indexOf(y)-j);ck(d1>=1&&d2>=1&&n>=d1+1&&m>=d2+1&&!origins.has(y));origins.add(y);da.set(d1,(da.get(d1)||0)+1);db.set(d2,(db.get(d2)||0)+1);ck(da.get(d1)<=2&&db.get(d2)<=2);R.push({d1,d2,n,m});stats.extraUnits++;}
   }
   if(strict)ck(Math.abs(R.reduce((t,p)=>t+1/(p.n*p.m),0)-extra)<1e-8,'extra all charged');
   ck(cmp(BF,frac(BigInt(3*s0-1),BigInt(s0)))<=0,'exact rational base');stats.exactBaseChecks++;ck(base<=3-1/s0+1e-8&&(!strict||extra<=Math.PI**2/3-2+1e-8));stats.corridors++;stats.base+=base;stats.extra+=extra;stats.maxBase=Math.max(stats.maxBase,base);stats.maxExtra=Math.max(stats.maxExtra,extra);stats.maxTotal=Math.max(stats.maxTotal,base+extra);stats.largestS=Math.max(stats.largestS,s0);stats.distinctOrigins+=origins.size;
   if(base+extra>1.02)records.push({x,a,base,extra,s:s0,cells:C.map(p=>({A:p.A,B:p.B,h:p.h})),R});
  }
 }
 ck(Math.abs(stats.base+stats.extra-2*B.match.length)<1e-7);if(strict){ck(2*stats.extraPaid2<=stats.rootGapBudget2,'global crossing gap bound');stats.exactGlobalCharges++;}return{stats,records}
}
function sparsePricePacket(mode='default'){
 let st={stocks:0,old:0,paid:0,edges:0,corridors:0,cells:0,extraUnits:0,base:0,extra:0,maxBase:0,maxExtra:0,maxTotal:0,gapChecks:0,distinctOrigins:0,rootCount:0,multiplicityMismatch:0,missingOrigin:0,largestS:0,extraPaid2:0,rootGapBudget2:0,exactBaseChecks:0,exactGlobalCharges:0},examples=[];
 const append=(B,strict=true)=>{let z=edgeWeightAudit(B,strict);st.stocks++;for(let [k,v]of Object.entries(z.stats))st[k]=['maxBase','maxExtra','maxTotal','largestS'].includes(k)?Math.max(st[k],v):st[k]+v;if(z.records.length&&examples.length<4)examples.push({old:B.old,paid:B.match.length,edges:B.H.length,stats:z.stats,record:{x:z.records[0].x,a:z.records[0].a,base:z.records[0].base,extra:z.records[0].extra,s:z.records[0].s,cells:z.records[0].cells.length,charges:z.records[0].R.length}});return z};
 let cycles=[];
 for(let r=1;r<=20;r++){let W=alternationCycle(r);let z=append(W.B);cycles.push({r,stats:z.stats})}
 let counts=[];
 for(let d=1;d<=(mode==='small'?5:7);d++){let S=exactCoverMap(d),mx=0,c=0;for(let p of S.values())mx=Math.max(mx,p.price);for(let [mask,p]of S){if(d>=6&&mask%(d===6?13:97)!==0&&p.price!==mx)continue;let W=hassePrice(d,p.R,true),B=saturateWitness(baseNormalized(W)).base;append(B,true);c++}counts.push({d,stocks:c})}
 let grids=[];for(let k of (mode==='small'?[3,5]:[2,3,4,5,8,12])){let P=Array.from({length:k*k},(_,i)=>[Math.floor(i/k),i%k]),W=realizeDoubleSlim(P,true),B=baseNormalized(W),z=append(B,true);let p=z.records.find(t=>t.x==='o0'&&t.a==='o1');let F=[0n,1n];for(let i=0;i<k;i++)for(let j=0;j<k;j++)if(i+j!==0&&i+j!==2*k-2)F=add(F,frac(1n,BigInt((1+i+j)*(2*k-1-i-j))));if(k>=5){ck(p&&Math.abs(p.base-Number(F[0])/Number(F[1]))<1e-12&&p.extra===0)}grids.push({k,stats:z.stats,centralWeight:F.map(String)})}
 let before={...st};rng=0x0a0e4e5e;let seen=new Set,attempt=0,accepted=0,N=mode==='small'?80:500,normSkipped=0;while(accepted<N&&attempt<1000000){attempt++;let n=5+rnd(9),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=normalizeUntilStable(convertBase(n,Q)).base;let z=edgeWeightAudit(B,false);
   if(z.stats.multiplicityMismatch||z.stats.missingOrigin){normSkipped++;continue}
   append(B,true);accepted++;
 }
 return{scope:'actual replay of interval corridor weighted price for known optima, exact cycle and normalized arbitrary controls whose gap conditions verified',st,before,cycles,counts,grids,normSkipped,attempt,accepted,examples}
}

function latticeData(points){
 let n=points.length,le=(i,j)=>points[i][0]<=points[j][0]&&points[i][1]<=points[j][1],E=[],inD=Array(n).fill(0),outD=Array(n).fill(0),lo=points.findIndex(([a,b])=>a===Math.min(...points.map(x=>x[0]))&&b===Math.min(...points.map(x=>x[1]))),hi=points.findIndex(([a,b])=>a===Math.max(...points.map(x=>x[0]))&&b===Math.max(...points.map(x=>x[1])));
 if(lo<0||hi<0||lo===hi)return null;
 let S=new Set(points.map(x=>x.join()));for(let a of points)for(let b of points)if(!S.has(Math.min(a[0],b[0])+','+Math.min(a[1],b[1])))return null;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&le(i,j)&&!points.some((_,k)=>k!==i&&k!==j&&le(i,k)&&le(k,j))){E.push([i,j]);inD[j]++;outD[i]++}
 let J=Array.from({length:n},(_,i)=>i).filter(i=>inD[i]===1),M=Array.from({length:n},(_,i)=>i).filter(i=>outD[i]===1),width2=A=>!A.some((a,i)=>A.slice(i+1).some((b,j)=>!le(a,b)&&!le(b,a)&&A.slice(i+j+2).some(c=>!le(a,c)&&!le(c,a)&&!le(b,c)&&!le(c,b))));
 return{n,le,E,lo,hi,J,M,slim:width2(J),dualSlim:width2(M)}
}
function realizeDoubleSlim(points,detail=false){
 let Q=latticeData(points);ck(Q&&Q.n>=3&&Q.slim&&Q.dualSlim,'double slim lattice');let{n,le,E:cover,lo,hi,J,M}=Q,J1=J.filter(i=>i!==hi),M1=M.filter(i=>i!==lo),x='o0',a='o1',node=i=>i===lo?x:i===hi?a:'I'+i,V=new Map,E=new Map,R=new Map,serial=0;
 let addV=(v,xy,k)=>{ck(!V.has(v));V.set(v,{xy,k});R.set(v,[])},addE=(u,v,t='P')=>{ck(V.has(u)&&V.has(v)&&u!==v);let e=serial++;E.set(e,{u,v,t});R.get(u).push(e);R.get(v).push(e);return e},other=(e,v)=>{let w=E.get(e);ck(w.u===v||w.v===v);return w.u===v?w.v:w.u};
 for(let i=0;i<n;i++){let[l,r]=points[i];addV(node(i),[l-r,l+r],i===lo||i===hi?'old':'H')}
 for(let[i,j]of cover)addE(node(i),node(j));
 const half=(x,y)=>+(y<0||y===0&&x<0);for(let[v,C]of R){let [x,y]=V.get(v).xy;C.sort((a,b)=>{let p=V.get(other(a,v)).xy,q=V.get(other(b,v)).xy,ax=p[0]-x,ay=p[1]-y,bx=q[0]-x,by=q[1]-y;return half(ax,ay)-half(bx,by)-(ax*by-ay*bx)})}
 function faces(){let F=[],seen=new Set;for(let[v,C]of R)for(let e of C){let k=v+'>'+e;if(seen.has(k))continue;let a=v,b=e,W=[],K=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);W.push(a);K.push(b);let u=other(b,a),D=R.get(u);b=D[(D.indexOf(b)+1)%D.length];a=u}while(a!==v||b!==e);F.push({W,K})}ck(seen.size===2*E.size&&V.size-E.size+F.length===2,'lattice Hasse Euler');return F}
 let F=faces(),outer=F.find(f=>f.W.includes(x)&&f.W.includes(a));ck(outer,'lattice outer face');for(let i of [...J1,...M1])ck(outer.W.includes(node(i)),'all irreducibles exterior');
 // Insert old source/sink leaves in each selected original exterior corner, source before sink in climbing order.
 let oldSources=new Map([[x,lo]]),oldSinks=new Map([[a,hi]]);
 for(let i of new Set([...J1,...M1])){let v=node(i),k=outer.W.indexOf(v),prev=outer.K[(k+outer.K.length-1)%outer.K.length],next=outer.K[k],up=E.get(prev).v===v;ck(up?E.get(next).u===v:E.get(next).v===v,'monotone outer boundary');let L=[];
  if(J1.includes(i)){let u='oJ'+i;addV(u,[0,0],'old');oldSources.set(u,i);L.push(addE(u,v))}
  if(M1.includes(i)){let u='oM'+i;addV(u,[0,0],'old');oldSinks.set(u,i);L.push(addE(v,u))}
  if(!up)L.reverse();let C=R.get(v);C.splice(C.length-L.length,L.length);ck(C[(C.indexOf(prev)+1)%C.length]===next);C.splice(C.indexOf(prev)+1,0,...L)
 }
 F=faces();outer=F.find(f=>[...oldSources.keys(),...oldSinks.keys()].every(v=>f.W.includes(v)));ck(outer,'all old leaves on outer lattice rim');
 let k=outer.W.indexOf(x),old=outer.W.slice(k).concat(outer.W.slice(0,k)).filter(v=>oldSources.has(v)||oldSinks.has(v));ck(new Set(old).size===oldSources.size+oldSinks.size&&old.length===new Set(old).size,'unique outer old vertices');let idx=new Map(old.map((v,i)=>[v,i]));
 let ring=[];for(let i=0;i<old.length;i++){let u=old[i],v=old[(i+1)%old.length],w='bd:'+i,p=outer.W.indexOf(u),q=outer.W.indexOf(v),pe=outer.K[p],qe=outer.K[(q+outer.K.length-1)%outer.K.length];addV(w,[0,0],'rim');let e=addE(u,w,'R'),f=addE(w,v,'R'),C=R.get(u),D=R.get(v);C.pop();C.splice(C.indexOf(pe),0,e);D.pop();D.splice(D.indexOf(qe)+1,0,f);ring.push(u,w)}
 F=faces();ck(F.some(f=>f.W.length===ring.length&&f.W.every(v=>ring.includes(v))));
 let H=[...V].filter(([v,x])=>x.k==='H').map(z=>z[0]),HS=new Set(H),sign=(v,e)=>{let w=E.get(e);ck(w.t==='P');return w.u===v?'+':'-'},port=(v,e)=>HS.has(v)?v+sign(v,e):v,comp=[...E].filter(([e,w])=>w.t==='P').map(([e,w])=>[port(w.u,e),port(w.v,e)]),match=H.map(v=>[v+'+',v+'-']),rot={};
 for(let [v,C]of R){if(!HS.has(v))rot[v]=C.map(e=>port(other(e,v),e));else for(let bit of ['-','+']){let i=C.findIndex((e,i)=>sign(v,e)===bit&&sign(v,C[(i+C.length-1)%C.length])!==bit);ck(i>=0);let D=C.slice(i).concat(C.slice(0,i)),L=D.filter(e=>sign(v,e)===bit);ck(D.slice(0,L.length).every(e=>sign(v,e)===bit));rot[v+bit]=L.map(e=>port(other(e,v),e)).concat(v+(bit==='+'?'-':'+'))}}
 let want=[];for(let [u,i]of oldSources)for(let [v,j]of oldSinks)if(le(i,j))want.push([idx.get(u),idx.get(v)].sort((a,b)=>a-b));want.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let q=physicalAudit(comp,match,rot,old,ring,want);ck(q.paid===n-2&&comp.every(([a,b])=>!old.includes(a)||!old.includes(b)));
 let W={physical:{comp,match,rot,old,ring}},B=baseNormalized(W),D=literalData(B),P=D.reach.get(x),corridor=[...P].filter(v=>D.reach.get(v).has(D.mt.get(a))),L=Array.from({length:n},(_,i)=>i===lo?x:i===hi?D.mt.get(a):node(i)+'+');
 ck(corridor.length===n&&L.every(v=>corridor.includes(v)),'exact whole lattice corridor');for(let i=0;i<n;i++)for(let j=0;j<n;j++)ck(D.reach.get(L[i]).has(L[j])===le(i,j),'exact corridor order');
 let sig=signatureAudit(B),T=old.filter(v=>oldSinks.has(v)),A=new Map;for(let i=0;i<n;i++)if(i!==lo&&i!==hi){let u=node(i)+'+',Z=D.desc.get(u);ck(Z.length>=2);let k=Z.join();ck(!A.has(k),'distinct internal A labels');A.set(k,i)}
 let traceChecks=0;for(let [u,i]of oldSources)if(u!==x){let trace=new Set(D.desc.get(u)),k=idx.get(u),prev=null,next=null;for(let z=1;z<=old.length;z++){let v=old[(k+old.length-z)%old.length];if(v===x||oldSinks.has(v)){prev=v;break}}for(let z=1;z<=old.length;z++){let v=old[(k+z)%old.length];if(v===x||oldSinks.has(v)){next=v;break}}ck(Number(trace.has(prev))+Number(trace.has(next))===1,'one-sided actual source trace '+JSON.stringify({points,i,u,old,trace:[...trace],prev,next}));ck(trace.size>=2);traceChecks++}
 // Each internal element label is a nonempty intersection of the included join-irreducible source traces.
 for(let i=0;i<n;i++)if(i!==lo&&i!==hi){let S=J1.filter(j=>le(j,i));ck(S.length);let A0=T.filter(t=>S.every(j=>le(j,oldSinks.get(t))));ck(A0.join()===T.filter(t=>le(i,oldSinks.get(t))).join(),'exact meet closure labels')}
 return{elements:n,old:old.length,joinIrreducibles:J.length,meetIrreducibles:M.length,paid:q.paid,exactLower:n-2,comparisons:comp.length,darts:q.darts,traceChecks,labels:A.size,sig,...(detail?{points,cover,physical:W.physical,oldSources:[...oldSources],oldSinks:[...oldSinks],corridor:L}: {})}
}


function gaugeComponents(B){
 let D=literalData(B),V=[...B.old,...B.match.flat()],A=new Map(V.map(v=>[v,[]])),seen=new Set,components=[],free=[];
 for(let [a,b]of B.comp){A.get(a).push(b);A.get(b).push(a)}
 for(let v of V)if(!seen.has(v)){let Q=[v],color=new Map([[v,1]]),bip=true;seen.add(v);
  for(let x of Q)for(let y of A.get(x)){if(!color.has(y)){color.set(y,-color.get(x));seen.add(y);Q.push(y)}else if(color.get(x)===color.get(y))bip=false}
  let old=Q.filter(x=>B.old.includes(x)),g={Q,bip,old};if(bip&&!old.length){let c=B.match.map(([a,b])=>(color.get(a)||0)+(color.get(b)||0));ck(c.some(x=>x!==0));g.c=c;free.push(g)}components.push(g)
 }return{components,free,rank:B.match.length-free.length,paid:B.match.length,edges:B.H.length}
}

function macroCycleBlowup(k,m=2){
 ck(k>=5&&m===2);let old=[],coord={},match=[],comp=[],centers=[];
 // Start a strictly convex integer k-gon by putting k approximate unit directions at radius 10000.
 // Rounding error bounded by 1 in each coordinate; exact determinant checks below independently verify it.
 for(let i=0;i<k;i++){let a=2*Math.PI*i/k,v=[Math.round(10000*Math.cos(a)),Math.round(10000*Math.sin(a))];centers.push(v);coord['f'+i]=v}
 for(let i=0;i<k;i++){let [x,y]=centers[i],a='o'+(2*i),b='o'+(2*i+1),v='f'+i;old.push(a,b);coord[a]=[20*x+y,20*y-x];coord[b]=[20*x-y,20*y+x];match.push([v+'+',v+'-']);comp.push([v+'+',a],[v+'+',b],[v+'-','f'+((i+1)%k)+'-'])}
 const orient=(a,b,c)=>(BigInt(b[0])-BigInt(a[0]))*(BigInt(c[1])-BigInt(a[1]))-(BigInt(b[1])-BigInt(a[1]))*(BigInt(c[0])-BigInt(a[0])),on=(a,b,c)=>orient(a,b,c)===0n&&Math.min(a[0],b[0])<=c[0]&&c[0]<=Math.max(a[0],b[0])&&Math.min(a[1],b[1])<=c[1]&&c[1]<=Math.max(a[1],b[1]),phys=v=>v.startsWith('o')?v:v.slice(0,-1),segments=comp.map(e=>e.map(phys));
 let segChecks=0,convexChecks=0;for(let i=0;i<old.length;i++){let a=old[i],b=old[(i+1)%old.length];for(let v of old)if(v!==a&&v!==b){ck(orient(coord[a],coord[b],coord[v])>0n,'strict convex exterior');convexChecks++}for(let v of Object.keys(coord).filter(v=>v.startsWith('f'))){ck(orient(coord[a],coord[b],coord[v])>0n,'inner banks');convexChecks++}}
 for(let i=0;i<segments.length;i++)for(let j=0;j<i;j++){let e=segments[i],f=segments[j],I=e.filter(v=>f.includes(v));if(I.length){ck(I.length===1);let x=coord[I[0]],a=coord[e.find(v=>v!==I[0])],b=coord[f.find(v=>v!==I[0])];ck(!on(x,a,b)&&!on(x,b,a),'no collinear overlap')}else{let [a,b]=e.map(v=>coord[v]),[c,d]=f.map(v=>coord[v]),O=[orient(a,b,c),orient(a,b,d),orient(c,d,a),orient(c,d,b)];ck(!(O[0]*O[1]<0n&&O[2]*O[3]<0n)&&!on(a,b,c)&&!on(a,b,d)&&!on(c,d,a)&&!on(c,d,b),'disjoint segment interiors')}segChecks++}
 let W=fromCoordinates(old,coord,match,comp),want=[];for(let i=0;i<2*k;i++)for(let j=i+1;j<2*k;j++){let a=Math.floor(i/2),b=Math.floor(j/2);if(b-a===1||b-a===k-1)want.push([i,j])}ck(JSON.stringify(W.B.H)===JSON.stringify(want),'exact full cycle blowup');
 let sig=signatureAudit(W.B);ck(runMultiplicityAudit(W.B).surplus===0);return{W,k,segChecks,convexChecks,signature:sig}
}
function walkSpanRank(B,p=101){
 let D=literalData(B),H=B.match.flat(),t=B.match.length,idx=new Map;for(let k=0;k<t;k++)for(let v of B.match[k])idx.set(v,k);
 let V=[...D.mt.keys()],O=new Map(V.map(v=>[v,[]]));for(let[a,b]of B.comp){O.get(a).push(D.mt.get(b));O.get(b).push(D.mt.get(a))}
 let inv=Array(p).fill(0);for(let i=1;i<p;i++){let j=1;while(i*j%p!==1)j++;inv[i]=j}
 function reduce(u,M){let a=u.slice();for(let i=0;i<a.length;i++)if(a[i]){if(M.has(i)){let b=M.get(i),c=a[i];for(let j=i;j<a.length;j++)a[j]=(a[j]+p-(c*b[j])%p)%p;}else{let c=inv[a[i]];for(let j=i;j<a.length;j++)a[j]=a[j]*c%p;M.set(i,a);return a}}return null}
 let global=new Map,st={roots:0,literalBasis:0,propagations:0,sinkBases:0},perRoot=[];
 for(let x of B.old){let bases=new Map(V.map(v=>[v,new Map])),Q=[],init=Array(t+1).fill(0);init[t]=1;Q.push([x,reduce(init,bases.get(x))]);let root={x,bases:0,arcs:0,sinks:0};
  for(let[v,w]of Q){root.bases++;for(let u of O.get(v)){root.arcs++;let a=w.slice(),i=idx.get(u);if(i!==undefined)a[i]=(a[i]+a[t])%p;let n=reduce(a,bases.get(u));if(n)Q.push([u,n])}}
  for(let a of B.old){let M=bases.get(D.mt.get(a));if(a===x)ck(M.size===0,'no self');for(let w of M.values()){root.sinks++;reduce(w.slice(0,t),global)}}
  st.roots++;st.literalBasis+=root.bases;st.propagations+=root.arcs;st.sinkBases+=root.sinks;perRoot.push(root)
 }
 return{p,rank:global.size,st};
}
function gaugeNative(mode='default'){
 let st={stocks:0,old:0,paid:0,edges:0,gauges:0,rank:0,withGauge:0,roots:0,literalBasis:0,propagations:0,sinkBases:0,rankChecks:0},cycles=[],fixed=[],examples=[];
 function add(B,detail=false){let a=gaugeComponents(B),b=walkSpanRank(B,101),c=walkSpanRank(B,103);ck(b.rank===a.rank&&c.rank===a.rank,'independent all-walk linear spans from actual literal graph match gauge prediction');st.stocks++;st.old+=B.old.length;st.paid+=a.paid;st.edges+=a.edges;st.gauges+=a.free.length;st.rank+=a.rank;st.withGauge+=+(a.free.length>0);st.rankChecks+=2;for(let k of ['roots','literalBasis','propagations','sinkBases'])st[k]+=b.st[k]+c.st[k];if(detail)return{a,b,c};if(a.free.length&&examples.length<3)examples.push({B,a,b,c})}
 for(let k=5;k<=(mode==='small'?10:20);k++){let W=macroCycleBlowup(k),z=add(W.W.B,true);ck(z.a.free.length===+(k%2===0));ck(z.a.rank===k-+(k%2===0));cycles.push({k,paid:k,edges:W.W.B.H.length,rank:z.a.rank,gauges:z.a.free.length,segChecks:W.segChecks,convexChecks:W.convexChecks,...(k===6?{W,z}:{})})}
 for(let k of [2,3,4,5]){let P=Array.from({length:k*k},(_,i)=>[Math.floor(i/k),i%k]),W=realizeDoubleSlim(P,true),B=baseNormalized(W),z=add(B,true);fixed.push({grid:k,paid:z.a.paid,gauges:z.a.free.length,rank:z.a.rank})}
 for(let r=1;r<=10;r++){let W=alternationCycle(r),z=add(W.B,true);fixed.push({cycle:r,paid:z.a.paid,gauges:z.a.free.length,rank:z.a.rank})}
 for(let B of [fixedSectors().cycle.B,fixedSectors().diamond.B,crossingSCCPortControl().B,twoCrossSCCControl().B,sccHingeControl().B])add(B);
 rng=0x09c15db7;let seen=new Set,attempt=0,N=mode==='small'?80:350,count=0;while(count<N&&attempt<1000000){attempt++;let n=5+rnd(7),E=[],p=10+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=normalizeUntilStable(convertBase(n,Q)).base;add(B);count++}
 return{scope:'productive actual B5 all-walk incidence rank exact bipartite hidden-only comparison-factor gauge dimension; minimum cycle blowup gauge counterexample',st,cycles,fixed,examples,attempt,count}
}


function allWeightRank(B,p=101){
 let D=literalData(B),C=B.comp.length,t=B.match.length,k=C+t,idx=new Map;for(let i=0;i<t;i++)for(let v of B.match[i])idx.set(v,C+i);
 let V=[...D.mt.keys()],O=new Map(V.map(v=>[v,[]]));for(let i=0;i<C;i++){let[a,b]=B.comp[i];O.get(a).push([D.mt.get(b),i]);O.get(b).push([D.mt.get(a),i])}
 let inv=Array(p).fill(0);for(let i=1;i<p;i++){let j=1;while(i*j%p!==1)j++;inv[i]=j}
 function reduce(u,M){let a=u.slice();for(let i=0;i<a.length;i++)if(a[i]){if(M.has(i)){let b=M.get(i),c=a[i];for(let j=i;j<a.length;j++)a[j]=(a[j]+p-(c*b[j])%p)%p;}else{let c=inv[a[i]];for(let j=i;j<a.length;j++)a[j]=a[j]*c%p;M.set(i,a);return a}}return null}
 let global=new Map,st={roots:0,basis:0,arcs:0,sinks:0};
 for(let x of B.old){let bases=new Map(V.map(v=>[v,new Map])),Q=[],init=Array(k+1).fill(0);init[k]=1;Q.push([x,reduce(init,bases.get(x))]);st.roots++;
  for(let[v,w]of Q){st.basis++;for(let [u,j]of O.get(v)){st.arcs++;let a=w.slice(),i=idx.get(u);a[j]=(a[j]+a[k])%p;if(i!==undefined)a[i]=(a[i]+a[k])%p;let n=reduce(a,bases.get(u));if(n)Q.push([u,n])}}
  for(let a of B.old){let M=bases.get(D.mt.get(a));if(a===x)ck(M.size===0);for(let w of M.values()){st.sinks++;reduce(w.slice(0,k),global)}}
 }
 return{rank:global.size,expected:C-t,p,st};
}
function thinContract(B,detail=false){
 let D=literalData(B),H=new Set(B.match.flat()),A=new Map([...H].map(v=>[v,[]]));for(let [u,v]of B.comp){if(H.has(u))A.get(u).push(v);if(H.has(v))A.get(v).push(u)}
 let p=[...H].find(v=>A.get(v).length===1&&H.has(A.get(v)[0])&&A.get(v)[0]!==D.mt.get(v));if(!p)return null;
 let q=A.get(p)[0],r=D.mt.get(p),R=D.mt.get(q),nbr=A.get(r);ck(!nbr.includes(q),'loop would imply old self on retained q');let isDuplicate=z=>B.comp.some(([a,b])=>a===q&&b===z||a===z&&b===q),skip=new Set(nbr.filter(z=>z===R||isDuplicate(z))),after=(A,x)=>{let i=A.indexOf(x);ck(i>=0);return A.slice(i+1).concat(A.slice(0,i))},comp=B.comp.filter(e=>!e.includes(p)&&!e.includes(r)).concat(nbr.filter(z=>!skip.has(z)).map(z=>[q,z])),match=B.match.filter(e=>!e.includes(p)),rot={};
 for(let [v,L]of Object.entries(B.rot))if(v!==p&&v!==r){if(v===q){rot[v]=after(L,p).concat(after(B.rot[r],p).filter(z=>!skip.has(z)));continue}rot[v]=L.flatMap(z=>z!==r?[z]:skip.has(v)?[]:[q])}
 let W={old:B.old,comp,match,rot},audit=auditBase(W);ck(!audit.self.length&&JSON.stringify(audit.H)===JSON.stringify(B.H),'old support exact after actual surgery');W.H=audit.H;
 let F=literalData(W),checks=0;for(let u of F.mt.keys())for(let v of F.mt.keys()){ck(D.reach.get(u).has(v)===F.reach.get(u).has(v),'all retained literal reach exact');checks++}
 return{W,p,q,r,skipped:skip.size,redirected:nbr.length-skip.size,checks,...(detail?{B}: {})}
}
function thinReduce(B){let steps=0,skipped=0,redirected=0,checks=0,last=null;for(;;){let z=thinContract(B,true);if(!z)break;last=z;B=z.W;steps++;skipped+=z.skipped;redirected+=z.redirected;checks+=z.checks}let H=new Set(B.match.flat()),s=0,I=0,O=0;for(let v of H){let N=B.comp.filter(e=>e.includes(v));ck(N.length>=1,'productive');I+=N.length;if(N.length===1){s++;ck(N[0].some(z=>B.old.includes(z)),'every surviving thin attaches old')}}for(let e of B.comp)O+=e.filter(v=>B.old.includes(v)).length;
 ck(O>=s&&2*B.comp.length===I+O&&B.comp.length>=2*B.match.length,'C>=2t after thin reduction');return{B,steps,skipped,redirected,checks,last,s,I,O}
}
// Force controlled thin contractions by inserting one serial pair on an actual comparison.
function subdivideComparison(B,k){
 let [a,b]=B.comp[k],u='thin'+B.match.length+'+',v='thin'+B.match.length+'-',rot=Object.fromEntries(Object.entries(B.rot).map(([x,L])=>[x,L.map(y=>x===a&&y===b?u:x===b&&y===a?v:y)]));rot[u]=[a,v];rot[v]=[b,u];let W={old:B.old,comp:B.comp.filter((_,i)=>i!==k).concat([[a,u],[v,b]]),match:B.match.concat([[u,v]]),rot};let z=auditBase(W);ck(!z.self.length&&JSON.stringify(z.H)===JSON.stringify(B.H));W.H=z.H;return W;
}

function splitPoleFan(B,q,l,r){
 let D=literalData(B),mate=D.mt.get(q),L=B.rot[q],A=L.slice(L.indexOf(mate)+1).concat(L.slice(0,L.indexOf(mate)));ck(l>=0&&r>l&&r<=A.length&&r-l>=2&&r-l<A.length);
 let Z=A.slice(l,r),p='newP'+B.match.length+'-',u='newP'+B.match.length+'+',rot=Object.fromEntries(Object.entries(B.rot).map(([v,K])=>[v,Z.includes(v)?K.map(w=>w===q?u:w):K.slice()]));rot[q]=A.slice(0,l).concat(p,A.slice(r),mate);rot[p]=[q,u];rot[u]=Z.concat(p);
 let comp=B.comp.filter(e=>!(e.includes(q)&&e.some(v=>Z.includes(v)))).concat([[q,p],...Z.map(z=>[u,z])]),match=B.match.concat([[p,u]]),W={old:B.old,comp,match,rot},a=auditBase(W);ck(!a.self.length&&JSON.stringify(a.H)===JSON.stringify(B.H),'split fan support');W.H=a.H;let F=literalData(W);for(let u of D.mt.keys())for(let v of D.mt.keys())ck(D.reach.get(u).has(v)===F.reach.get(u).has(v),'split fan retained reach');return{W,p,q,u,redirects:Z.length};
}

function fullWeightPacket(mode='default'){
 let st={stocks:0,old:0,paid:0,comparisons:0,rank:0,rankChecks:0,roots:0,basis:0,arcs:0,sinks:0,thinStocks:0,reductions:0,retainedReachChecks:0,duplicatesDeleted:0,redirected:0,reducedPaid:0,reducedComparisons:0},examples=[],fixed=[];
 function add(B,detail=false){let a=allWeightRank(B,101),b=allWeightRank(B,103);ck(a.rank===a.expected&&b.rank===b.expected,'all physical edge span C−t');st.stocks++;st.old+=B.old.length;st.paid+=B.match.length;st.comparisons+=B.comp.length;st.rank+=a.rank;st.rankChecks+=2;for(let k of ['roots','basis','arcs','sinks'])st[k]+=a.st[k]+b.st[k];let z=thinReduce(B);st.thinStocks+=+(z.steps>0);st.reductions+=z.steps;st.retainedReachChecks+=z.checks;st.duplicatesDeleted+=z.skipped;st.redirected+=z.redirected;st.reducedPaid+=z.B.match.length;st.reducedComparisons+=z.B.comp.length;if(z.steps&&examples.length<3)examples.push({a,b,last:z.last,steps:z.steps});if(detail)return{paid:B.match.length,C:B.comp.length,rank:a.rank,steps:z.steps,reducedPaid:z.B.match.length,reducedC:z.B.comp.length}}
 for(let k=5;k<=12;k++){let W=macroCycleBlowup(k).W,B=W.B;fixed.push({macroCycle:k,...add(B,true)});let A=subdivideComparison(B,2);fixed.push({serialSubdivideCycle:k,...add(A,true)})}
 for(let d=3;d<=10;d++){let W=hassePrice(d,[],true),B=baseNormalized(W),q=B.match.flat().find(v=>B.rot[v].length>=d+1);ck(q);let fan=splitPoleFan(B,q,0,d-1),z=thinContract(fan.W,true);ck(z&&z.p===fan.p&&z.redirected===d-1&&z.W.match.length===B.match.length);fixed.push({fanSplit:d,redirects:d-1,...add(fan.W,true)})}
 for(let k of [2,3,4,5]){let P=Array.from({length:k*k},(_,i)=>[Math.floor(i/k),i%k]),W=realizeDoubleSlim(P,true);fixed.push({grid:k,...add(baseNormalized(W),true)})}
 for(let r=1;r<=10;r++)fixed.push({cycle:r,...add(alternationCycle(r).B,true)});
 for(let B of [fixedSectors().cycle.B,fixedSectors().diamond.B,crossingSCCPortControl().B,twoCrossSCCControl().B,sccHingeControl().B])add(B);
 rng=0x2091f3b7;let seen=new Set,attempt=0,N=mode==='small'?60:300,count=0;
 while(count<N&&attempt<1000000){attempt++;let n=5+rnd(7),E=[],p=10+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=convertBase(n,Q); // arbitrary productive restriction; normalize drops inactive pairs
  let R=runMultiplicityAudit(B);if(R.unusedOriented)B=normalizeUntilStable(B).base;add(B);count++}
 return{scope:'all physical edge incidence span C−t and exact thin-pole geometric contraction',st,fixed,examples,attempt,count}
}


function localCandidateMaps(n,H,brute=false){
 ck(n<31);let A=Array.from({length:n},()=>0),T=Array.from({length:n},()=>[]);for(let [u,v]of H){A[u]|=1<<v;A[v]|=1<<u}
 for(let x=0;x<n;x++)for(let i=1;i<n;i++){let u=(x+i)%n;if(A[x]>>u&1)T[x].push(u)}
 let full=(1<<n)-1,bits=m=>{let L=[];while(m){let z=m&-m;L.push(31-Math.clz32(z));m^=z}return L},interval=(m,x)=>{let a=T[x].map(v=>m>>v&1).join(''),q=a.indexOf('1'),r=a.lastIndexOf('1');return q>=0&&!a.slice(q,r+1).includes('0')&&((m&A[x])===m)},ok=(X,Y)=>{if(!X||!Y||(X&Y))return false;for(let b of bits(Y))if((A[b]&X)!==X||!interval(X,b))return false;for(let a of bits(X))if(!interval(Y,a))return false;return true},h=(X,Y)=>{let S=bits(X|Y),r=0;for(let i=0;i<S.length;i++)if((Y>>S[i]&1)&&(X>>S[(i+1)%S.length]&1))r++;return r},key=(X,Y)=>X+','+Y,V=new Map,tuples=0,simple=0,alt=0,nonalt=0,raw=0,bound=0,singleSide=0,runSum=0,nontriv=0;
 for(let b=0;b<n;b++)for(let a of T[b]){bound+=T[b].length*T[a].length;let i=T[b].indexOf(a),j=T[a].indexOf(b),X=0;for(let u=i;u<T[b].length;u++){let aa=T[b][u];X|=1<<aa;let Y=0;for(let v=j;v>=0;v--){let bb=T[a][v];Y|=1<<bb;raw++;if(!ok(X,Y))continue;let K=key(X,Y),C=V.get(K)||{X,Y,h:h(X,Y),tuples:[]};ck(C.h>=1);C.tuples.push([b,a,aa,bb]);V.set(K,C);tuples++;if(a===aa||b===bb)simple++;else{
   ck(new Set([b,a,aa,bb]).size===4);let cr=(bb-b+n)%n<(aa-b+n)%n;ck(cr===(C.h>=2),'alternating endpoint iff multi runs');if(cr)alt++;else nonalt++;
  }}}}
 for(let C of V.values()){ck(C.tuples.length===C.h,'exact tuple multiplicity');runSum+=C.h;nontriv+=+(C.h>=2);singleSide+=+(bits(C.X).length===1||bits(C.Y).length===1)}
 let deg2=T.reduce((s,L)=>s+L.length**2,0),C4alt=0,C4non=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  if((A[a]>>c&1)&&(A[a]>>d&1)&&(A[b]>>c&1)&&(A[b]>>d&1))C4non++;
  if((A[a]>>b&1)&&(A[a]>>d&1)&&(A[c]>>b&1)&&(A[c]>>d&1))C4alt++;
  if((A[a]>>b&1)&&(A[a]>>c&1)&&(A[d]>>b&1)&&(A[d]>>c&1))C4non++;
 }
 ck(singleSide===deg2&&simple===deg2&&runSum===tuples&&nonalt<=2*C4non&&alt<=4*C4alt&&tuples<=deg2+2*C4non+4*C4alt&&tuples<=raw&&raw<=bound&&bound<=4*H.length**2,'all candidate bounds');
 if(brute){let count=0;for(let X=1;X<=full;X++)for(let Y=(full^X);Y;Y=(Y-1)&(full^X))if(ok(X,Y)){count++;ck(V.has(key(X,Y)),'brute candidate missed')}ck(count===V.size,'exact direct vs tuple maps')}
 return{V,stats:{n,edges:H.length,candidates:V.size,tuples,raw,bound,deg2,C4alt,C4non,alt,nonalt,nontriv,singleSide,brute:+brute}}
}
function localCandidatePacket(mode='default'){
 let st={stocks:0,n:0,edges:0,candidates:0,tuples:0,raw:0,bound:0,deg2:0,C4alt:0,C4non:0,alt:0,nonalt:0,nontriv:0,singleSide:0,brute:0,actualStocks:0,actualSCCCandidates:0,actualRunWeight:0},sizes=[],controls=[];
 function add(n,H,brute=false,B=null){let z=localCandidateMaps(n,H,brute);st.stocks++;for(let[k,v]of Object.entries(z.stats))st[k]+=v;
  if(B){st.actualStocks++;let L=runMultiplicityAudit(B);for(let C of L.rows){let X=C.A.reduce((m,v)=>m|1<<B.old.indexOf(v),0),Y=C.B.reduce((m,v)=>m|1<<B.old.indexOf(v),0);ck(z.V.has(X+','+Y),'actual oriented SCC captured by tuples');ck(z.V.get(X+','+Y).h===C.runs);st.actualSCCCandidates++;st.actualRunWeight+=C.runs}}
  return z.stats}
 for(let n=2;n<=(mode==='small'?4:5);n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let cnt=0;for(let mask=0;mask<(1<<E.length);mask++){add(n,E.filter((_,i)=>mask>>i&1),true);cnt++}sizes.push({n,graphs:cnt})}
 rng=0x6e450847;for(let k=0;k<(mode==='small'?60:250);k++){let n=6+rnd(6),p=rnd(101),H=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(101)<p)H.push([i,j]);add(n,H,n<=9)}
 for(let n=2;n<=16;n++){let H=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)H.push([i,j]);let z=add(n,H,n<=9);ck(z.candidates===n*n*(n*n-1)/6&&z.nontriv===0);controls.push({type:'complete',...z});if(n>=5){let H=Array.from({length:n},(_,i)=>[i,(i+1)%n].sort((a,b)=>a-b)),z=add(n,H,n<=9);ck(z.candidates===4*n&&z.nontriv===0);controls.push({type:'cycle',...z})}}
 for(let k=5;k<=12;k++){let W=macroCycleBlowup(k).W,B=W.B;add(B.old.length,B.H,false,B)}
 for(let k=2;k<=5;k++){let P=Array.from({length:k*k},(_,i)=>[Math.floor(i/k),i%k]),B=baseNormalized(realizeDoubleSlim(P,true));add(B.old.length,B.H,false,B)}
 for(let r=1;r<=10;r++){let B=alternationCycle(r).B;add(B.old.length,B.H,false,B)}
 rng=0xa5e9cb12;let seen=new Set,attempt=0,N=mode==='small'?60:300,count=0;while(count<N&&attempt<1000000){attempt++;let n=5+rnd(7),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=normalizeUntilStable(convertBase(n,Q)).base;add(B.old.length,B.H,n<=8,B);count++}
 return{scope:'locally admissible mate signatures exactly O(m^2) transition endpoint tuples, inclusion checked against direct enumeration and actual literal signatures',st,sizes,controls,count,attempt}
}


function makeOrbitChoices(n,H){
 let V=localCandidateMaps(n,H,false).V,E=new Map(H.map(([a,b],i)=>[ek(a,b),i])),C=[];
 const bits=x=>Array.from({length:n},(_,i)=>i).filter(i=>x>>i&1);for(let z of V.values())if(z.X<z.Y){let m=0;for(let x of bits(z.X))for(let y of bits(z.Y))m|=1<<E.get(ek(x,y));C.push({A:z.X,B:z.Y,r:z.h,mask:m})}
 C.sort((a,b)=>a.r-b.r||b.mask-a.mask);return C
}
function compatibleOrbit(x,y){
 let incl=(a,b)=>(a&b)===a;for(let a of [x,{A:x.B,B:x.A}])for(let b of [y,{A:y.B,B:y.A}]){
  if(a.B&b.B){if(incl(a.A,b.A)&&!incl(b.B,a.B))return false;if(incl(b.A,a.A)&&!incl(a.B,b.B))return false}
  if(a.A&b.A){if(incl(a.B,b.B)&&!incl(b.A,a.A))return false;if(incl(b.B,a.B)&&!incl(a.A,b.A))return false}
 }return true
}
function signedOrbitGraph(n,H,S){
 let old=Array.from({length:n},(_,i)=>'o'+i),P=S.flatMap((z,i)=>[{v:'z'+i,s:'+',A:z.A,B:z.B},{v:'z'+i,s:'-',A:z.B,B:z.A}]),incl=(a,b)=>(a&b)===a,le=(a,b)=>incl(b.A,a.A)&&incl(a.B,b.B),E=[],seen=new Set;
 function add(u,v,su,sv,rim=false){let key=[u+(su||''),v+(sv||'')].sort().join('|');if(seen.has(key))return;seen.add(key);E.push({u,v,su,sv,rim})}
 for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++)if(i!==j&&le(P[i],P[j])&&!P.some((w,k)=>k!==i&&k!==j&&le(P[i],w)&&le(w,P[j]))){ck(P[i].v!==P[j].v);add(P[i].v,P[j].v,P[i].s,P[j^1].s)}
 for(let b=0;b<n;b++){let W=P.map((p,i)=>p.B>>b&1?i:-1).filter(i=>i>=0);for(let j of W)if(!W.some(i=>i!==j&&le(P[i],P[j])))add(old[b],P[j].v,null,P[j^1].s)}
 let ring=[],ri=[];for(let i=0;i<n;i++){let v='bd:'+i,e=E.length;add(old[i],v,null,null,true);let f=E.length;add(v,old[(i+1)%n],null,null,true);ri.push([e,f]);ring.push(old[i],v)}
 let R=new Map([...old,...S.map((_,i)=>'z'+i),...ring.filter(v=>v.startsWith('bd:'))].map(v=>[v,[]]));for(let i=0;i<E.length;i++){R.get(E[i].u).push(i);R.get(E[i].v).push(i)}
 for(let i=0;i<n;i++)R.set(old[i],[ri[(i+n-1)%n][1],ri[i][0],...R.get(old[i]).filter(e=>!E[e].rim)]);
 return{old,P,E,R,ring,labels:new Map(S.map((z,i)=>['z'+i,z]))}
}
function planeOrbitRotation(G,stat){
 let {E,R,old,ring,labels}=G,V=[...R.keys()],other=(v,e)=>E[e].u===v?E[e].v:E[e].u,sign=(v,e)=>E[e].u===v?E[e].su:E[e].sv,keys=new Set(E.map(e=>[e.u,e.v].sort().join('|')));
 if(keys.size>3*V.length-6)return null;let choices=[];
 function perms(A){if(!A.length)return [[]];let out=[];for(let i=0;i<A.length;i++)for(let Q of perms(A.filter((_,j)=>j!==i)))out.push([A[i],...Q]);return out}
 for(let v of V){let A=R.get(v),C=[];if(old.includes(v)){if(A.length===2)C=[A];else C=perms(A.slice(2)).map(L=>A.slice(0,2).concat(L))}else if(v.startsWith('bd:'))C=[A];else if(labels.has(v)){let r=labels.get(v).r,plus=A.filter(e=>sign(v,e)==='+').length,minus=A.length-plus;if(plus<r||minus<r)return null;C=perms(A.slice(1)).map(L=>[A[0],...L]).filter(L=>L.filter((e,i)=>sign(v,e)==='+'&&sign(v,L[(i+L.length-1)%L.length])==='-').length===r)}else throw Error('unknown v');
  if(!C.length)return null;choices.push({v,C})}
 choices.sort((a,b)=>a.C.length-b.C.length);let active=new Map,found=null;
 function faces(){let seen=new Set,F=[],rim=false,expect=2-V.length+E.length;
  for(let v of V)for(let e of active.get(v)){let id=v+'>'+e;if(seen.has(id))continue;let x=v,y=e,Z=[];do{let k=x+'>'+y;ck(!seen.has(k));seen.add(k);Z.push(x);let w=other(x,y),L=active.get(w);y=L[(L.indexOf(y)+1)%L.length];x=w}while(x!==v||y!==e);F.push(Z);if(F.length>expect)return false;if(Z.length===ring.length&&Z.every(v=>ring.includes(v))&&new Set(Z).size===ring.length)rim=true}
  return F.length===expect&&rim
 }
 function rec(i){if(i===choices.length){stat.rotations++;if(faces()){found=new Map([...active].map(([v,L])=>[v,L.slice()]));return true}return false}let {v,C}=choices[i];for(let L of C){active.set(v,L);if(rec(i+1))return true}return false}
 rec(0);return found
}
function expandOrbit(G,rotation){
 let E=G.E.map(x=>({...x})),old=G.old,ring=G.ring,labels=new Map(G.labels),R=new Map([...rotation].map(([v,L])=>[v,L.slice()])),other=(e,v)=>E[e].u===v?E[e].v:E[e].u,sgn=(v,e)=>E[e].u===v?E[e].su:E[e].sv;
 for(let[v,z]of [...labels]){let C=R.get(v),i=C.findIndex((e,i)=>sgn(v,e)==='-'&&sgn(v,C[(i+C.length-1)%C.length])==='+');ck(i>=0);let Q=C.slice(i).concat(C.slice(0,i)),G=[],W=[];for(let e of Q){if(sgn(v,e)==='-'&&W.length&&sgn(v,W.at(-1))==='+'){G.push(W);W=[]}W.push(e)}if(W.length)G.push(W);ck(G.length===z.r);
  if(G.length===1)continue;let k=G.length,N=G.map((_,i)=>v+'@'+i);R.delete(v);labels.delete(v);for(let i=0;i<k;i++){let u=N[i];labels.set(u,z);R.set(u,G[i]);for(let e of G[i]){let w=E[e];if(w.u===v)w.u=u;else{ck(w.v===v);w.v=u}}}let J=[];for(let i=0;i<k;i++){J.push(E.length);E.push({u:N[i],v:N[(i+1)%k],su:'+',sv:'-',rim:false})}for(let i=0;i<k;i++)R.set(N[i],[J[(i+k-1)%k],...G[i],J[i]])
 }
 let port=(v,e)=>labels.has(v)?v+sgn(v,e):v,match=[...labels.keys()].map(v=>[v+'+',v+'-']),comp=E.flatMap((e,i)=>e.rim?[]:[[port(e.u,i),port(e.v,i)]]),rot={};
 for(let [v,C]of R){if(!labels.has(v))rot[v]=C.map(e=>port(other(e,v),e));else for(let bit of ['+','-']){let i=C.findIndex((e,i)=>sgn(v,e)===bit&&sgn(v,C[(i+C.length-1)%C.length])!==bit);ck(i>=0);let Q=C.slice(i).concat(C.slice(0,i)),A=Q.filter(e=>sgn(v,e)===bit);ck(Q.slice(0,A.length).every(e=>sgn(v,e)===bit));rot[v+bit]=A.map(e=>port(other(e,v),e)).concat(v+(bit==='+'?'-':'+'))}}
 let W={physical:{old,ring,comp,match,rot}},B=baseNormalized(W);for(let[v,z]of labels){let D=literalData(B),bits=L=>L.reduce((m,x)=>m|1<<old.indexOf(x),0);ck(bits(D.desc.get(v+'+'))===z.A&&bits(D.desc.get(v+'-'))===z.B,'actual signature reconstructed')}
 signatureAudit(B);return B
}
function solveSmall(n,H,cap=null,method='canonical'){
 if(!H.length)return{price:0,candidates:0,stat:{families:0,rotations:0,nodes:0,covered:0},B:{old:Array.from({length:n},(_,i)=>'o'+i),match:[],comp:[],rot:Object.fromEntries(Array.from({length:n},(_,i)=>['o'+i,[]])),H}};
 let C=makeOrbitChoices(n,H),full=(1<<H.length)-1,limit=cap??Math.floor(2.5*H.length),stat={families:0,rotations:0,nodes:0,covered:0,canonicalTests:0,sameRot:0},S=[],found=null,cache=new Map,tail=Array(C.length+1).fill(0);for(let i=C.length-1;i>=0;i--)tail[i]=tail[i+1]|C[i].mask;
 const cp=(i,j)=>{let k=i+','+j;if(!cache.has(k))cache.set(k,compatibleOrbit(C[i],C[j]));return cache.get(k)};
 function run(start,left,mask){stat.nodes++;if(!left){if(mask!==full)return false;stat.covered++;let F=S.map(i=>C[i]);let G=signedOrbitGraph(n,H,F);stat.families++;let rot=method==='exhaust'?planeOrbitRotation(G,stat):canonicalOrbitRotation(G,stat);if(method==='both'){let V=planeOrbitRotation(G,stat);ck(!!V===!!rot,'exhaustive vs deterministic family feasibility');if(V){for(let[v,L]of V){let Q=rot.get(v);ck(L.length===Q.length&&(!L.length||L.some((_,i)=>L.slice(i).concat(L.slice(0,i)).join()===Q.join())),'actual exhaustive rotation equals deterministic');}stat.sameRot++}}if(rot){let B=expandOrbit(G,rot);ck(JSON.stringify(B.H)===JSON.stringify(H));found={F,B};return true}return false}
  if(start>=C.length||(mask|tail[start])!==full)return false;for(let i=start;i<C.length;i++){let z=C[i];if(z.r>left)break;if(S.every(j=>cp(j,i))){S.push(i);if(run(i+1,left-z.r,mask|z.mask))return true;S.pop()}}return false
 }
 let price=null;for(let t=1;t<=limit;t++)if(run(0,t,0)){price=t;break}return{price,candidates:C.length,stat,...(found||{})}
}
function exactSmallPacket(mode='default'){
 let st={stocks:0,feasible:0,infeasible:0,price:0,candidates:0,families:0,rotations:0,nodes:0,covered:0,knownChecks:0},data=[],examples=[];
 function add(n,H,cap=null,expected=null){let z=solveSmall(n,H,cap);st.stocks++;st.feasible+=+(z.price!==null);st.infeasible+=+(z.price===null);st.price+=z.price||0;st.candidates+=z.candidates;for(let[k,v]of Object.entries(z.stat))st[k]+=v;if(expected!==null){ck(z.price===expected,'known exact price');st.knownChecks++}if(z.price!==null&&z.price>0)ck(z.B.match.length===z.price);data.push({n,H,price:z.price,candidates:z.candidates,stat:z.stat});if(examples.length<6&&z.price&&z.price>=3)examples.push({n,H,z});return z}
 for(let n=2;n<=4;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let mask=0;mask<(1<<E.length);mask++)add(n,E.filter((_,i)=>mask>>i&1))}
 for(let d=3;d<=(mode==='small'?4:5);d++){let Q=exactCoverMap(d),max=0;for(let p of Q.values())max=Math.max(max,p.price);let tested=0;for(let [mask,p]of Q){if(d===5&&mask%19!==0&&p.price!==max)continue;let B=baseNormalized(hassePrice(d,p.R,true));add(d+1,B.H,p.price,p.price);tested++}}
 return{scope:'specialized exact B5 small-stock endpoint-signature family and actual physical Hasse rotation search',st,data,examples}
}


function canonicalOrbitRotation(G,stat=null){
 let {E,R,old,ring,labels,P}=G,n=old.length,idx=new Map(old.map((x,i)=>[x,i])),other=(v,e)=>E[e].u===v?E[e].v:E[e].u,sign=(v,e)=>E[e].u===v?E[e].su:E[e].sv,bit=(a,x)=>a>>x&1,sc=(v,s)=>{let z=labels.get(v);return s==='+'?z:{A:z.B,B:z.A}},Aout=(v,e)=>{let w=other(v,e);if(idx.has(w))return 1<<idx.get(w);let s=sign(w,e);return sc(w,s==='+'?'-':'+').A},Bin=(v,e)=>{let w=other(v,e);if(idx.has(w))return 1<<idx.get(w);let s=sign(w,e);return sc(w,s).B},incl=(a,b)=>(a&b)===a,Q=new Map;
 function sortIntervals(L,mask,order,label){
  let V=[];for(let e of L){let X=label(e);if(!X||(X&mask)!==X)return null;let pos=order.map((x,i)=>bit(X,x)?i:-1).filter(i=>i>=0);if(!pos.length||pos.at(-1)-pos[0]+1!==pos.length)return null;V.push({e,l:pos[0],r:pos.at(-1),X})}
  V.sort((a,b)=>a.l-b.l);for(let i=1;i<V.length;i++)if(V[i-1].l>=V[i].l||V[i-1].r>=V[i].r)return null;return V.map(z=>z.e)
 }
 for(let v of old){let A=R.get(v),L=A.slice(2),i=idx.get(v),T=Array.from({length:n-1},(_,k)=>(i+k+1)%n);
  // The labels are intervals in N(v), not all old points; restrict to union of demanded neighbor labels.
  let mask=L.reduce((m,e)=>m|Aout(v,e),0),W=T.filter(x=>bit(mask,x)),C=sortIntervals(L,mask,W,e=>Aout(v,e));if(!C)return null;Q.set(v,A.slice(0,2).concat(C))
 }
 for(let v of ring)if(!idx.has(v))Q.set(v,R.get(v).slice());
 for(let [v,z]of labels){
  let word=Array.from({length:n},(_,i)=>i).filter(i=>bit(z.A|z.B,i)),runs=[],start=word.findIndex((u,i)=>bit(z.B,u)&&bit(z.A,word[(i+word.length-1)%word.length]));ck(start>=0);
  let W=word.slice(start).concat(word.slice(0,start)),last=null;for(let x of W){let s=bit(z.A,x)?'+':'-';if(s!==last){runs.push({s,L:[],mask:0,edges:[]});last=s}let r=runs.at(-1);r.L.push(x);r.mask|=1<<x}ck(runs.length===2*z.r);
  for(let e of R.get(v)){let s=sign(v,e),X=s==='+'?Aout(v,e):Bin(v,e),F=runs.filter(r=>r.s===s&&(X&r.mask)===X);if(!X||F.length!==1)return null;F[0].edges.push(e)}
  let rot=[];for(let r of runs){if(!r.edges.length)return null;let C=sortIntervals(r.edges,r.mask,r.L,e=>r.s==='+'?Aout(v,e):Bin(v,e));if(!C)return null;rot.push(...C)}Q.set(v,rot)
 }
 if(stat){stat.canonicalTests=(stat.canonicalTests||0)+1}let V=[...R.keys()],seen=new Set,F=[],rim=false;for(let v of V)for(let e of Q.get(v)){let k=v+'>'+e;if(seen.has(k))continue;let a=v,b=e,W=[];do{let x=a+'>'+b;ck(!seen.has(x));seen.add(x);W.push(a);let u=other(a,b),L=Q.get(u);b=L[(L.indexOf(b)+1)%L.length];a=u;}while(a!==v||b!==e);F.push(W);if(W.length===ring.length&&W.every(v=>ring.includes(v))&&new Set(W).size===ring.length)rim=true}
 if(F.length!==2-V.length+E.length||!rim)return null;return Q
}

function strictReachRunNesting(B){
 let D=literalData(B),R=runMultiplicityAudit(B).rows,st={relations:0,multiRunSource:0,multiRunTarget:0};
 function runs(C,A){let X=new Set(A?C.A:C.B),word=C.seq,out=[];for(let i=0;i<word.length;i++)if(X.has(word[i])&&!X.has(word[(i+word.length-1)%word.length])){let j=i,L=[];while(X.has(word[j])){L.push(word[j]);j=(j+1)%word.length}out.push(new Set(L))}return out}
 for(let C of R)for(let F of R)if(C!==F&&D.reach.get(C.states[0]).has(F.states[0])){ck(runs(C,true).some(X=>F.A.every(a=>X.has(a)))&&runs(F,false).some(X=>C.B.every(b=>X.has(b))),'strict reach run nesting');st.relations++;st.multiRunSource+=+(C.runs>1);st.multiRunTarget+=+(F.runs>1)}return st
}

function checkActualCanonical(B){
 let R=runMultiplicityAudit(B).rows,old=B.old,bits=L=>L.reduce((m,v)=>m|1<<old.indexOf(v),0),S=R.map(C=>({A:bits(C.A),B:bits(C.B),r:C.runs})).filter(z=>z.A<z.B),G=signedOrbitGraph(old.length,B.H,S),Q=canonicalOrbitRotation(G);ck(Q,'actual signature family must accept canonical rotation '+JSON.stringify({B,S,G:{old:G.old,E:G.E,R:[...G.R],labels:[...G.labels]}}));let W=expandOrbit(G,Q);ck(JSON.stringify(W.H)===JSON.stringify(B.H)&&W.match.length===S.reduce((s,z)=>s+z.r,0));
 // Compare the predicted rotation to actual canonical Hasse geometry after contraction.
 let D=literalData(B),phys=new Map,sgn=new Map,states=R.map(C=>({C,A:bits(C.A),B:bits(C.B)}));for(let C of states){let i=S.findIndex(z=>z.A===Math.min(C.A,C.B)&&z.B===Math.max(C.A,C.B));ck(i>=0);for(let v of C.C.states){phys.set(v,'z'+i);sgn.set(v,C.A<C.B?'+':'-')}}
 for(let x of old){let i=old.indexOf(x);phys.set(x,'o'+i)}
 const key=(a,b)=>[a,b].sort().join('|'),edgeMap=new Map;for(let i=0;i<G.E.length;i++){let e=G.E[i];if(!e.rim)edgeMap.set(key(e.u+(e.su||''),e.v+(e.sv||'')),i)}
 let eID=(a,b)=>edgeMap.get(key(phys.get(a)+(sgn.get(a)||''),phys.get(b)+(sgn.get(b)||''))),after=(L,x)=>{let i=L.indexOf(x);ck(i>=0);return L.slice(i+1).concat(L.slice(0,i))},cyc=(A,B)=>A.length===B.length&&(!A.length||A.some((_,i)=>A.slice(i).concat(A.slice(0,i)).join()===B.join())),external=0,rootChecks=0;
 for(let x of old){let L=B.rot[x].map(y=>eID(x,y)).filter(e=>e!==undefined),V=Q.get(phys.get(x)).slice(2);ck(L.join()===V.join(),'actual old rotation exact '+JSON.stringify({old,x,L,V}));rootChecks++}

 for(let[i,z]of S.entries()){
  let pairs=B.match.filter(([a])=>phys.get(a)==='z'+i),poleOf=new Map,pv=new Map,internal=[],idMap=new Map,serial=0;
  for(let j=0;j<pairs.length;j++)for(let v of pairs[j])poleOf.set(v,j);
  for(let [u,v]of B.comp)if(poleOf.has(u)&&poleOf.has(v)){let id='int'+serial++;internal.push({id,u:poleOf.get(u),v:poleOf.get(v)});idMap.set(key(u,v),id)}
  for(let j=0;j<pairs.length;j++){let[a,b]=pairs[j],L=[];for(let[u,w]of [[a,b],[b,a]])for(let v of after(B.rot[u],w)){let e=idMap.get(key(u,v));if(e===undefined)e=eID(u,v);if(e!==undefined)L.push(e)}pv.set(j,L)}
  let J=internal.slice();while(pv.size>1){let x=J.find(e=>e.u!==e.v);ck(x,'actual SCC connected');let u=x.u,v=x.v,A=after(pv.get(u),x.id),B0=after(pv.get(v),x.id);pv.set(u,A.concat(B0));pv.delete(v);J=J.filter(e=>e!==x);for(let e of J){if(e.u===v)e.u=u;if(e.v===v)e.v=u}for(let e of J.filter(e=>e.u===e.v))pv.set(e.u,pv.get(e.u).filter(x=>x!==e.id));J=J.filter(e=>e.u!==e.v)}
  let L=[...pv.values()][0];ck(cyc(L,Q.get('z'+i)),'actual contracted SCC rotation exact '+JSON.stringify({z,L,Q:Q.get('z'+i)}));external++
 }

 return{rootChecks,external,paid:W.match.length,...strictReachRunNesting(W)}
}
function canonicalRotationPacket(mode='default'){
 let st={stocks:0,old:0,paid:0,rootChecks:0,external:0,known:0,arbitrary:0,relations:0,multiRunSource:0,multiRunTarget:0},examples=[];
 function verify(B){let z=checkActualCanonical(B);st.stocks++;st.old+=B.old.length;st.paid+=B.match.length;st.rootChecks+=z.rootChecks;st.external+=z.external;st.relations+=z.relations;st.multiRunSource+=z.multiRunSource;st.multiRunTarget+=z.multiRunTarget}
 for(let d=1;d<=(mode==='small'?5:7);d++){let S=exactCoverMap(d);for(let [mask,p]of S){if(d>=6&&mask%(d===6?13:97)!==0)continue;let B=saturateWitness(baseNormalized(hassePrice(d,p.R,true))).base;verify(B);st.known++}}
 for(let k=2;k<=8;k++){let P=Array.from({length:k*k},(_,i)=>[Math.floor(i/k),i%k]);verify(baseNormalized(realizeDoubleSlim(P,true)));st.known++}
 for(let r=1;r<=15;r++){verify(alternationCycle(r).B);st.known++}for(let k=5;k<=15;k++){verify(macroCycleBlowup(k).W.B);st.known++}
 rng=0x318b1e2f;let seen=new Set,attempt=0,N=mode==='small'?50:300;while(st.arbitrary<N&&attempt<1000000){attempt++;let n=5+rnd(7),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=normalizeUntilStable(convertBase(n,Q)).base;try{verify(B);st.arbitrary++}catch(e){return{st,attempt,failed:{B,error:String(e.stack)}}}}
 return{st,attempt,examples}
}


function jordanOK(n,H){let M=new Set(H.map(([a,b])=>ek(a,b)));for(let i=0;i<H.length;i++)for(let j=0;j<i;j++){let[a,b]=H[i],[c,d]=H[j];if(cross(a,b,c,d)&&!(M.has(ek(a,c))&&M.has(ek(b,d)))&&!(M.has(ek(a,d))&&M.has(ek(b,c))))return false}return true}
function canonicalFullPacket(mode='default'){
 let geom=canonicalRotationPacket(mode);ck(!geom.failed);let n4={stocks:0,feasible:0,infeasible:0,canonicalTests:0,families:0,rotations:0,sameRot:0,hist:{}},smallExamples=[];
 for(let n=2;n<=4;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let mask=0;mask<(1<<E.length);mask++){let H=E.filter((_,i)=>mask>>i&1),z=solveSmall(n,H,null,'both');n4.stocks++;n4.feasible+=+(z.price!==null);n4.infeasible+=+(z.price===null);for(let k of ['canonicalTests','families','rotations','sameRot'])n4[k]+=z.stat[k]||0;let key=n+':'+z.price;n4.hist[key]=(n4.hist[key]||0)+1}}
 let five={stocks:0,feasible:0,jordanNo:0,searchNo:0,price:0,canonicalTests:0,nodes:0,families:0,covered:0,candidates:0,hist:{},data:[],representatives:{},globalNo:[]},E=[];
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
 for(let mask=0;mask<(1<<E.length);mask++){let H=E.filter((_,i)=>mask>>i&1);five.stocks++;if(!jordanOK(5,H)){five.jordanNo++;five.data.push({mask,price:null,jordan:false});continue}let z=solveSmall(5,H);if(z.price===null){five.searchNo++;five.globalNo.push(mask)}else{five.feasible++;five.price+=z.price;five.hist[z.price]=(five.hist[z.price]||0)+1;if(!five.representatives[z.price])five.representatives[z.price]={mask,H,B:z.B,F:z.F??[]}}five.candidates+=z.candidates;for(let k of ['canonicalTests','nodes','families','covered'])five[k]+=z.stat[k]||0;five.data.push({mask,price:z.price,jordan:true,candidates:z.candidates,nodes:z.stat.nodes,tests:z.stat.canonicalTests||0})}
 let M=exactCoverMap(4),univ={graphs:0,rootChecks:0,globalNoChecks:0,feasibleChecks:0,noUniversal:0,noUniversalNo:0},other={stocks:0,rotations:0,families:0,nodes:0,maxRotations:0};
 for(let v of five.data){let H=E.filter((_,i)=>v.mask>>i&1),S=new Set(H.map(e=>ek(...e))),roots=Array.from({length:5},(_,i)=>i).filter(i=>H.filter(e=>e.includes(i)).length===4);if(!roots.length){univ.noUniversal++;univ.noUniversalNo+=+(v.price===null);if(v.price!==null&&mode!=='small'){let z=solveSmall(5,H,v.price,'exhaust');ck(z.price===v.price,'independent exhaustive rotation n5 nonuniversal');other.stocks++;for(let k of ['rotations','families','nodes'])other[k]+=z.stat[k];other.maxRotations=Math.max(other.maxRotations,z.stat.rotations)}continue}univ.graphs++;
  for(let x of roots){let T=Array.from({length:4},(_,j)=>(x+j+1)%5),k=0,mask=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){if(S.has(ek(T[i],T[j])))mask|=1<<k;k++}let q=M.get(mask),price=q?q.price:null;ck(price===v.price,'independent universal strong-cover table');univ.rootChecks++;univ.feasibleChecks+=+(price!==null);univ.globalNoChecks+=+(price===null&&v.jordan)}
 }
 return{scope:'unique deterministic rotation for compatible signature-Hasse family; actual contraction replay, exhaustive small fixed-circle classification and independent rotation/strong-cover crosschecks',geom,n4,five,univ,other}
}


function literalPaths(B,weights,full=false,cap=2000){
 let D=literalData(B),V=[...D.mt.keys()],O=new Map(V.map(v=>[v,[]])),I=new Map;for(let i=0;i<B.match.length;i++)for(let v of B.match[i])I.set(v,i);for(let i=0;i<B.comp.length;i++){let[a,b]=B.comp[i];O.get(a).push([D.mt.get(b),i,weights[i]]);O.get(b).push([D.mt.get(a),i,weights[i]])}
 let acyclic=true;for(let[u,L]of O)for(let[v]of L)if(D.reach.get(v).has(u))acyclic=false;
 if(full&&!acyclic)return null;let n=B.old.length,P=Array.from({length:n},()=>Array.from({length:n},()=>[])),dist=Array.from({length:n},()=>Array(n).fill(Infinity)),truncated=false,arcs=0;
 for(let i=0;i<n;i++){let x=B.old[i],S=new Map([[x,0]]),done=new Set;for(;;){let u=null,d=Infinity;for(let[v,w]of S)if(w<d&&!done.has(v)){u=v;d=w}if(u===null)break;done.add(u);for(let[v,e,w]of O.get(u))if(!S.has(v)||d+w<S.get(v))S.set(v,d+w)}
  for(let j=i+1;j<n;j++)if(S.has(D.mt.get(B.old[j])))dist[i][j]=dist[j][i]=S.get(D.mt.get(B.old[j]));
  let stack=[{u:x,W:0,M:0n,E:[]}];while(stack.length){let q=stack.pop(),u=q.u;if(u.startsWith('z:')){let j=B.old.indexOf(u.slice(2));ck(j>=0&&j!==i,'no self old terminus');if(j>i){let L=P[i][j];if(L.length>=cap){truncated=true;break}L.push({W:q.W,M:q.M,E:q.E.sort((a,b)=>a-b)})}continue;}for(let[v,e,w]of O.get(u)){if(!full&&S.get(v)!==S.get(u)+w)continue;let M=q.M;if(I.has(v)){let b=1n<<BigInt(I.get(v));ck(!(M&b),'old productive path cannot revisit physical bank');M|=b}arcs++;stack.push({u:v,W:q.W+w,M,E:q.E.concat(e)})}}
  if(truncated)break
 }
 return{P,dist,truncated,acyclic,arcs};
}
function pairings(S,D){
 let P=[];function rec(T,E,w,sign){if(!T.length){P.push({E:E.slice(),w,sign});return}let a=T[0];for(let i=1;i<T.length;i++){let b=T[i],q=D[a][b];if(!Number.isFinite(q))continue;E.push([a,b]);rec(T.filter((_,j)=>j!==0&&j!==i),E,w+q,sign*(i%2?1:-1));E.pop()}}rec(S,[],0,1);return P;
}
function allEven(B,Q,full=false,cap=200000){
 let n=B.old.length,S=Array.from({length:n},(_,i)=>i),stats={subsets:0,finite:0,noncrossingOptima:0,optimalPairings:0,systems:0,monomials:0,positive:0,cancelled:0,zeroCoefficients:0,skip:0,maxDegree:0,bankDisjoint:0},examples=[];
 for(let mask=1;mask<1<<n;mask++){let A=S.filter(i=>mask>>i&1);if(A.length%2)continue;stats.subsets++;let P=pairings(A,Q.dist);if(!P.length)continue;stats.finite++;let w=Math.min(...P.map(q=>q.w)),min=P.filter(q=>q.w===w),nc=q=>q.E.every((e,i)=>q.E.slice(i+1).every(f=>!cross(...e,...f)));ck(min.some(nc),'noncrossing minimum weighted pairing');stats.noncrossingOptima++;stats.optimalPairings+=min.length;
 if(Q.truncated){stats.skip++;continue}let A0=full?P:min,prod=A0.reduce((s,q)=>s+q.E.reduce((t,[i,j])=>t*Q.P[i][j].length,1),0);if(prod>cap){stats.skip++;continue}
 let signed=new Map,disjoint=new Map,systems=0,dCount=0,minSigned=0n,minDisjoint=0n,minDegree=Infinity;
 for(let q of A0){function rec(i,L,M,good,weight){if(i===q.E.length){let k=L.slice().sort((a,b)=>a-b).join(',');signed.set(k,(signed.get(k)||0n)+BigInt(q.sign));if(good){ck(q.sign===1,'physically bank-disjoint pairs noncrossing');disjoint.set(k,(disjoint.get(k)||0n)+1n);dCount++}systems++;if(weight===w){minSigned+=BigInt(q.sign);minDisjoint+=BigInt(good)}minDegree=Math.min(minDegree,weight);return}
 let[a,b]=q.E[i];for(let p of Q.P[a][b])rec(i+1,L.concat(p.E),M|p.M,good&&!(M&p.M),weight+p.W)}rec(0,[],0n,true,0)}
 ck(systems===prod&&minDegree===w);for(let[k,v]of signed)ck(v===(disjoint.get(k)||0n)&&v>=0n,'exact signed Pfaffian coefficient equals disjoint paths');ck(minSigned===minDisjoint,'minimum sum leading coefficient');
 stats.systems+=systems;stats.monomials+=signed.size;stats.positive+=disjoint.size;stats.zeroCoefficients+=[...signed.values()].filter(v=>!v).length;stats.cancelled+=+(minSigned===0n);stats.bankDisjoint+=dCount;stats.maxDegree=Math.max(stats.maxDegree,w);
 if(examples.length<2&&minSigned===0n)examples.push({A,w,nmin:min.length,systems,minSigned:String(minSigned),minDisjoint:String(minDisjoint),positiveMonomials:disjoint.size})
 }
 return{stats,examples}
}
function shiftExample(){
 let B={old:['o0','o1','o2','o3'],match:[['p+','p-'],['q+','q-']],comp:[['o0','p-'],['o1','p-'],['p+','o2'],['p+','o3'],['o0','q-'],['q+','o3']],rot:{'p-':['o0','o1','p+'],'p+':['o2','o3','p-'],'q-':['o0','q+'],'q+':['o3','q-'],'o0':['p-','q-'],'o1':['p-'],'o2':['p+'],'o3':['q+','p+']}};
 let z=auditBase(B);ck(!z.self.length&&z.H.length===4);B.H=z.H;let w=[1,1,1,1,4,4],Q=literalPaths(B,w,true),a=allEven(B,Q,true),P=pairings([0,1,2,3],Q.dist),mon=new Map;for(let q of P)for(let a of Q.P[q.E[0][0]][q.E[0][1]])for(let b of Q.P[q.E[1][0]][q.E[1][1]]){let k=a.E.concat(b.E).sort((a,b)=>a-b).join(',');mon.set(k,(mon.get(k)||0)+q.sign)}let coeff=[...mon].map(([k,c])=>({k,c,w:k.split(',').reduce((s,x)=>s+w[+x],0)}));ck(Math.min(...P.map(q=>q.w))===4&&coeff.some(q=>q.c===0&&q.w===4)&&coeff.some(q=>q.c===1&&q.w===10),'actual leading cancellation and higher nonzero term');return{B,z,w,coeff,a}
}
function pfPacket(mode='default'){
 let stats={stocks:0,weightedCases:0,acyclic:0,cyclic:0,truncated:0,min:{subsets:0,finite:0,noncrossingOptima:0,optimalPairings:0,systems:0,monomials:0,positive:0,cancelled:0,zeroCoefficients:0,skip:0,maxDegree:0,bankDisjoint:0},full:{subsets:0,finite:0,noncrossingOptima:0,optimalPairings:0,systems:0,monomials:0,positive:0,cancelled:0,zeroCoefficients:0,skip:0,maxDegree:0,bankDisjoint:0}},examples=[];
 function sum(k,z){for(let[a,v]of Object.entries(z.stats))stats[k][a]=a==='maxDegree'?Math.max(stats[k][a],v):stats[k][a]+v}
 function add(B){if(!B.H.length)return;stats.stocks++;for(let i=0;i<2;i++){let w=B.comp.map(e=>i?1+rnd(5):1),Q=literalPaths(B,w,false,1000);stats.weightedCases++;stats.truncated+=+Q.truncated;let z=allEven(B,Q,false);sum('min',z);if(z.examples.length&&examples.length<3)examples.push({B,w,z:z.examples})}let Q=literalPaths(B,B.comp.map(e=>1),true,500);if(Q){stats.acyclic++;stats.truncated+=+Q.truncated;sum('full',allEven(B,Q,true))}else stats.cyclic++}
 for(let n=2;n<=(mode==='small'?4:5);n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let k=1;k<1<<E.length;k++){let H=E.filter((_,i)=>k>>i&1);if(!jordanOK(n,H))continue;let q=solveSmall(n,H);if(q.price!==null)add(q.B)}}
 let N=mode==='small'?50:250,got=0,attempt=0,seen=new Set;while(got<N&&attempt<N*100){attempt++;let n=5+rnd(4),E=[],p=15+rnd(55);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},w=directedCounterRotation(n,Q,false,true);if(w.self.length||w.hidden>15)continue;let k=JSON.stringify([n,w.learned]);if(seen.has(k))continue;seen.add(k);got++;add(convertBase(n,Q))}
 for(let r=2;r<=(mode==='small'?3:4);r++)add(alternationCycle(r).B);for(let k=5;k<=(mode==='small'?5:6);k++)add(macroCycleBlowup(k).W.B);return{stats,got,attempt,examples,shift:shiftExample()}
}

function renameBase(B,p){return{old:B.old.map(x=>p+x),match:B.match.map(e=>e.map(x=>p+x)),comp:B.comp.map(e=>e.map(x=>p+x)),rot:Object.fromEntries(Object.entries(B.rot).map(([v,Q])=>[p+v,Q.map(x=>p+x)]))}}
function glueBase(P,Q,i,j,k=1){P=renameBase(P,'L:');Q=renameBase(Q,'R:');let A=P.old.slice(i).concat(P.old.slice(0,i)),B=Q.old.slice(j).concat(Q.old.slice(0,j)),match=P.match.concat(Q.match),comp=P.comp.concat(Q.comp),rot={...P.rot,...Q.rot};for(let x=0;x<k;x++){let a=A[x],b=B[k-1-x];match.push([a,b]);rot[a]=[b,...rot[a]];rot[b]=[a,...rot[b]]}let G={old:A.slice(k).concat(B.slice(k)),match,comp,rot};let z=auditBase(G);if(z.self.length)return null;G.H=z.H;return G}
function allFaces(R){let F=[],seen=new Set;for(let[v,A]of Object.entries(R))for(let w of A){let key=v+'>'+w;if(seen.has(key))continue;let a=v,b=w,P=[];do{let z=a+'>'+b;ck(!seen.has(z));seen.add(z);P.push(a);let C=R[b];[a,b]=[b,C[(C.indexOf(a)+1)%C.length]]}while(a+'>'+b!==key);F.push(P)}return F}
function augmentBase(B,tries=30){let {rot,ring}=portCoreGraph(B),old=new Set(B.old),rd=new Set(ring),E=allFaces(rot).filter(F=>!(F.length===ring.length&&F.every(v=>rd.has(v)))),D=literalData(B),candidates=[];
 for(let F of E)for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){let a=F[i],b=F[j];if(a===b||a.startsWith('bd:')||b.startsWith('bd:')||old.has(a)&&old.has(b)||rot[a].includes(b)||D.mt.get(a)===b)continue;candidates.push([F,i,j])}
 for(let k=0;k<tries&&candidates.length;k++){let ix=rnd(candidates.length),[F,i,j]=candidates.splice(ix,1)[0],a=F[i],b=F[j],R=Object.fromEntries(Object.entries(rot).map(([v,A])=>[v,A.slice()]));for(let[v,w,z]of[[a,b,F[(i+F.length-1)%F.length]],[b,a,F[(j+F.length-1)%F.length]]])R[v].splice(R[v].indexOf(z)+1,0,w);
 let G={old:B.old.slice(),comp:B.comp.concat([[a,b]]),match:B.match.map(e=>e.slice()),rot:Object.fromEntries(Object.entries(R).filter(([v])=>!v.startsWith('bd:')).map(([v,L])=>{if(old.has(v)){let p=L.indexOf('bd:'+B.old.indexOf(v));L=L.slice(p+1).concat(L.slice(0,p));}return[v,L.filter(w=>!w.startsWith('bd:'))]}))};let q=auditBase(G);if(q.self.length)continue;G.H=q.H;return G}
 return null}
function oldWalks(B,L=12,cap=100000){let d=literalData(B),out=new Map;for(let i=0;i<B.comp.length;i++){let[a,b]=B.comp[i];for(let[u,v]of[[a,d.mt.get(b)],[b,d.mt.get(a)]]){if(!out.has(u))out.set(u,[]);out.get(u).push([v,i])}}let P=Array.from({length:B.old.length},()=>Array.from({length:B.old.length},()=>[])),count=0,truncated=false;for(let i=0;i<B.old.length;i++){function dfs(S,E){if(truncated)return;let v=S.at(-1),b=B.old.indexOf(d.mt.get(v));if(b>=0&&E.length){ck(b!==i,'old self');if(b>i){P[i][b].push({S:S.slice(),E:E.slice()});if(++count>cap)truncated=true}return}if(E.length===L)return;for(let[u,e]of out.get(v)||[]){S.push(u);E.push(e);dfs(S,E);S.pop();E.pop()}}dfs([B.old[i]],[])}return{P,d,count,truncated,out}}
function pathKey(p){return p.S.join('|')+';'+p.E.join(',')}
function revPath(p,d){return{S:p.S.slice().reverse().map(v=>d.mt.get(v)),E:p.E.slice().reverse()}}
function checkPath(p,Q){for(let i=0;i<p.E.length;i++)ck((Q.out.get(p.S[i])||[]).some(([v,e])=>v===p.S[i+1]&&e===p.E[i]));return p}
function switch4(P,Q,W,B){let d=W.d,le=[];for(let i=0;i<P.S.length;){let v=P.S[i];le.push(v);i=P.S.lastIndexOf(v)+1}let v=le.slice(1,-1).find(v=>Q.S.includes(v)||Q.S.includes(d.mt.get(v)));if(!v)return null;if(!Q.S.includes(v))Q=revPath(Q,d);ck(Q.S.includes(v)&&!Q.S.includes(d.mt.get(v)));let i=P.S.lastIndexOf(v),j=Q.S.lastIndexOf(v),A={S:P.S.slice(0,i).concat(Q.S.slice(j)),E:P.E.slice(0,i).concat(Q.E.slice(j))},C={S:Q.S.slice(0,j).concat(P.S.slice(i)),E:Q.E.slice(0,j).concat(P.E.slice(i))};checkPath(A,W);checkPath(C,W);let start=B.old.indexOf(C.S[0]),end=B.old.indexOf(d.mt.get(C.S.at(-1)));ck(start>=0&&end>=0&&start!==end);if(start>end)C=revPath(C,d);return[A,C]}
function pf4Cyclic(B,L=12,cap=100000){let W=oldWalks(B,L,cap),stats={walks:W.count,truncated:+W.truncated,subsets:0,negative:0,injections:0,positive:0,monomials:0,zero:0,pos:0,cyclic:B.match.some(([a,b])=>W.d.reach.get(a).has(a)&&(W.out.get(a)||[]).some(([v])=>W.d.reach.get(v).has(a))),nonpure:!bipColor(B.old.length,B.H)};if(W.truncated)return{stats};let n=B.old.length;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){stats.subsets++;let M=new Map,I=new Set;for(let[p,q,s]of[[[a,b],[c,d],1],[[a,c],[b,d],-1],[[a,d],[b,c],1]])for(let P of W.P[p[0]][p[1]])for(let Q of W.P[q[0]][q[1]]){if(P.E.length+Q.E.length>L)continue;let k=P.E.concat(Q.E).sort((x,y)=>x-y).join(',');M.set(k,(M.get(k)||0)+s);if(s>0){stats.positive++;continue}stats.negative++;let T=switch4(P,Q,W,B);ck(T,'Jordan crossing LE meeting');let[A,C]=T,em=A.E.concat(C.E).sort((x,y)=>x-y).join(',');ck(em===k);let key=pathKey(A)+'//'+pathKey(C);ck(!I.has(key),'injective');I.add(key);let U=switch4(A,C,W,B);ck(U&&pathKey(U[0])===pathKey(P)&&pathKey(U[1])===pathKey(Q),'involution');stats.injections++}
 for(let v of M.values()){ck(v>=0,'all cyclic 4 monomial positivity');stats.monomials++;stats.zero+=+(v===0);stats.pos+=+(v>0)}}
 return{stats}}
function pfSeries(B,L=20,w=null){w??=B.comp.map(x=>1);let D=literalData(B),N=B.old.length,V=[...D.mt.keys()],idx=new Map(V.map((v,i)=>[v,i])),out=Array.from({length:V.length},()=>[]);for(let i=0;i<B.comp.length;i++){let[a,b]=B.comp[i];for(let[u,v]of[[a,D.mt.get(b)],[b,D.mt.get(a)]])out[idx.get(u)].push([idx.get(v),w[i]])}let R=Array.from({length:N},()=>Array.from({length:N},()=>Array(L+1).fill(0n)));for(let i=0;i<N;i++){let A=Array.from({length:L+1},()=>Array(V.length).fill(0n));A[0][idx.get(B.old[i])]=1n;for(let l=0;l<=L;l++)for(let v=0;v<V.length;v++)if(A[l][v])for(let[u,c]of out[v])if(l+c<=L)A[l+c][u]+=A[l][v];for(let j=i+1;j<N;j++)for(let l=0;l<=L;l++)R[i][j][l]=A[l][idx.get(D.mt.get(B.old[j]))]}
 let memo=new Map([[0,[1n,...Array(L).fill(0n)]]]),pf=mask=>{if(memo.has(mask))return memo.get(mask);let a=31-Math.clz32(mask&-mask),rest=mask^(1<<a),A=Array(L+1).fill(0n),s=1n;for(let b=a+1;b<N;b++)if(rest>>b&1){let F=R[a][b],G=pf(rest^(1<<b));for(let i=0;i<=L;i++)if(F[i])for(let j=0;i+j<=L;j++)if(G[j])A[i+j]+=s*F[i]*G[j];s=-s}memo.set(mask,A);return A};
 let stats={subsets:0,coefficients:0,positive:0,negative:0,zero:0};for(let m=1;m<1<<N;m++){let c=m.toString(2).split('1').length-1;if(c%2||c<4)continue;let A=pf(m);stats.subsets++;stats.coefficients+=L+1;for(let l=0;l<=L;l++){let v=A[l];stats[v===0n?'zero':v>0n?'positive':'negative']++;if(v<0n)return{stats,negative:{m,l,v:String(v),w,B,coeff:A.map(String)}}}}return{stats}}
function cyclicPacket(mode='small'){let stats={stocks:0,glue:0,aug:0,cyclic:0,nonpure:0,nonpureCyclic:0,pf4:{},series:{},truncated:0},examples=[],bank=[],data=[];function add(B,k){let d=literalData(B),cyc=B.match.some(([a,b])=>B.comp.some(([x,y])=>x===a&&d.reach.get(d.mt.get(y)).has(a)||y===a&&d.reach.get(d.mt.get(x)).has(a)||x===b&&d.reach.get(d.mt.get(y)).has(b)||y===b&&d.reach.get(d.mt.get(x)).has(b))),np=!bipColor(B.old.length,B.H);stats.stocks++;stats[k]++;stats.cyclic+=+cyc;stats.nonpure+=+np;stats.nonpureCyclic+=+(cyc&&np);
 if(!cyc)return;let q=pf4Cyclic(B,mode==='small'?12:14);for(let[a,b]of Object.entries(q.stats))if(typeof b==='number')stats.pf4[a]=(stats.pf4[a]||0)+b;stats.truncated+=q.stats.truncated;
 let w=B.comp.map(e=>1+rnd(3));for(let x of [null,w]){let r=pfSeries(B,mode==='small'?20:28,x);for(let[a,b]of Object.entries(r.stats))stats.series[a]=(stats.series[a]||0)+b;if(r.negative){examples.push(r.negative);return}}if(np&&data.length<4)data.push({old:B.old.length,paid:B.match.length,E:B.H.length,B})}
 for(let n=3;n<=5;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let k=1;k<1<<E.length;k++){let H=E.filter((_,i)=>k>>i&1);if(!jordanOK(n,H)||H.length<n-1)continue;let q=solveSmall(n,H);if(q.price!==null)bank.push(q.B)}}
 let cycle=Array.from({length:4},(_,x)=>alternationCycle(x+2).B);
 for(let i=0;i<(mode==='small'?50:400)&&!examples.length;i++){let P=cycle[rnd(cycle.length)],Q=bank[rnd(bank.length)],k=1+rnd(2),B=glueBase(P,Q,rnd(P.old.length),rnd(Q.old.length),k);if(!B||B.old.length>10)continue;add(B,'glue');for(let j=0;j<3&&!examples.length;j++){let G=augmentBase(B);if(!G)break;B=G;add(B,'aug')}}
 return{stats,examples,data}}


function simpleCycleData(B){
 let D=literalData(B),V=B.match.flat(),out=new Map(V.map(v=>[v,[]]));for(let e=0;e<B.comp.length;e++){let[a,b]=B.comp[e];for(let[u,v]of[[a,D.mt.get(b)],[b,D.mt.get(a)]])if(out.has(u))out.get(u).push([v,e])}
 for(let v of V)if(!D.desc.get(v).length||!B.old.some(x=>D.reach.get(x).has(v)))return null;
 let seen=new Set,cycles=[],owner=new Map,internal=new Set,sccCount=0,bankSingles=0;
 for(let v of V)if(!seen.has(v)){let C=V.filter(u=>D.reach.get(v).has(u)&&D.reach.get(u).has(v)),set=new Set(C),mates=C.map(u=>D.mt.get(u));if(mates.some(u=>set.has(u)))return null;for(let u of C.concat(mates))seen.add(u);sccCount+=2;if(C.length===1){if((out.get(v)||[]).some(([u])=>u===v))return null;bankSingles++;continue}
 let next=new Map,indeg=new Map(C.map(u=>[u,0]));for(let u of C){let A=(out.get(u)||[]).filter(([x])=>set.has(x));if(A.length!==1)return null;let[x,e]=A[0];next.set(u,A[0]);indeg.set(x,indeg.get(x)+1)}if([...indeg.values()].some(x=>x!==1))return null;
 let E=[],u=v;do{let[z,e]=next.get(u);E.push(e);u=z}while(u!==v);ck(E.length===C.length&&new Set(E).size===E.length,'cycle one full ring');let k=cycles.length;for(let e of E){ck(!internal.has(e));internal.add(e)}for(let u of C.concat(mates)){ck(!owner.has(u));owner.set(u,k)}cycles.push({C,mates,E})
 }
 let ports=B.comp.map(([u,v],e)=>internal.has(e)?[]:[owner.get(u),owner.get(v)].filter(x=>x!==undefined));if(ports.some(A=>A.length===2&&A[0]===A[1]))return null;return{cycles,ports,internal,owner,bankSingles,sccCount}
}
function pfSeriesAll(B,L,w){
 let D=literalData(B),N=B.old.length,V=[...D.mt.keys()],idx=new Map(V.map((v,i)=>[v,i])),out=Array.from({length:V.length},()=>[]);for(let i=0;i<B.comp.length;i++){let[a,b]=B.comp[i];for(let[u,v]of[[a,D.mt.get(b)],[b,D.mt.get(a)]])out[idx.get(u)].push([idx.get(v),w[i]])}let R=Array.from({length:N},()=>Array.from({length:N},()=>Array(L+1).fill(0n)));for(let i=0;i<N;i++){let A=Array.from({length:L+1},()=>Array(V.length).fill(0n));A[0][idx.get(B.old[i])]=1n;for(let l=0;l<=L;l++)for(let v=0;v<V.length;v++)if(A[l][v])for(let[u,c]of out[v])if(l+c<=L)A[l+c][u]+=A[l][v];for(let j=i+1;j<N;j++)for(let l=0;l<=L;l++)R[i][j][l]=A[l][idx.get(D.mt.get(B.old[j]))]}
 let memo=new Map([[0,[1n,...Array(L).fill(0n)]]]),pf=mask=>{if(memo.has(mask))return memo.get(mask);let a=31-Math.clz32(mask&-mask),rest=mask^(1<<a),A=Array(L+1).fill(0n),s=1n;for(let b=a+1;b<N;b++)if(rest>>b&1){let F=R[a][b],G=pf(rest^(1<<b));for(let i=0;i<=L;i++)if(F[i])for(let j=0;i+j<=L;j++)if(G[j])A[i+j]+=s*F[i]*G[j];s=-s}memo.set(mask,A);return A};
 return{pf,R}
}
function binom(n,k){let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
function cycleFactor(d,k,L){let A=Array(L+1).fill(0n);if(k===0){for(let j=0;j*d<=L;j++)A[j*d]=j%2?-1n:1n;return A}for(let j=0;j*d<=L;j++){let v=0n;for(let i=0;i<=Math.min(j,k-1);i++)v+=binom(k-1,i)*binom(k+j-i-1,j-i);A[j*d]=v}return A}
function dimerSeriesAudit(B,X,L,w){
 let N=B.old.length,V=B.old.concat(B.match.flat()),idx=new Map(V.map((v,i)=>[v,i])),A=Array.from({length:V.length},()=>[]),D=X.cycles.map(C=>C.E.reduce((s,e)=>s+w[e],0)),stats={subsets:0,matchings:0,pfChecks:0,pfPositive:0,pfZero:0,cycleVisits:0,maxCycleVisits:0,unvisitedMatchingCycles:0,emptyMatchings:0,matchCycleEnumerationChecks:0,portParityChecks:0,maxMatchingCount:0,baselineNonzero:0},full=pfSeriesAll(B,L,w),cache=new Map;
 function edge(u,v,e){u=idx.get(u);v=idx.get(v);A[u].push([v,e]);A[v].push([u,e])}for(let[a,b]of B.match)edge(a,b,-1);for(let e=0;e<B.comp.length;e++)edge(...B.comp[e],e);
 let masks=V.map((v,i)=>1n<<BigInt(i)),hidden=((1n<<BigInt(V.length))-1n)^((1n<<BigInt(N))-1n);
 function factor(c,k){let key=c+','+k;if(!cache.has(key))cache.set(key,cycleFactor(D[c],k,L));return cache.get(key)}
 function calc(mask){let ans=Array(L+1).fill(0n),M=[],count=0,ports=Array(X.cycles.length).fill(0),baseline=Array(L+1).fill(0n);
 function dfs(U,l){if(l>L)return;if(U===0n){count++;stats.matchings++;baseline[l]++;for(let k of ports)ck(k%2===0,'cycle external matching parity');stats.portParityChecks+=ports.length;let f=Array(L-l+1).fill(0n);f[0]=1n;for(let c=0;c<ports.length;c++){let k=ports[c]/2,F=factor(c,k),g=Array(f.length).fill(0n);stats.cycleVisits+=k;stats.maxCycleVisits=Math.max(stats.maxCycleVisits,k);if(!k&&X.cycles[c].E.every(e=>M.includes(e)))stats.unvisitedMatchingCycles++;for(let i=0;i<f.length;i++)if(f[i])for(let j=0;i+j<f.length;j++)if(F[j])g[i+j]+=f[i]*F[j];f=g}for(let i=0;i<f.length;i++)ans[l+i]+=f[i];if(mask===0){let S=new Set(M);for(let c=0;c<X.cycles.length;c++){let z=X.cycles[c].E.filter(e=>S.has(e)).length;ck(z===0||z===X.cycles[c].E.length)}ck(M.every(e=>X.internal.has(e)));stats.matchCycleEnumerationChecks++}return}
 let v=-1,best=null;for(let i=0;i<V.length;i++)if(U&masks[i]){let C=A[i].filter(([j])=>U&masks[j]);if(!C.length)return;if(best===null||C.length<best.length){v=i;best=C;if(C.length===1)break}}for(let[j,e]of best){if(e>=0){M.push(e);for(let c of X.ports[e])ports[c]++}dfs(U^masks[v]^masks[j],l+(e>=0?w[e]:0));if(e>=0){for(let c of X.ports[e])ports[c]--;M.pop()}}}
 dfs(hidden|BigInt(mask),0);stats.maxMatchingCount=Math.max(stats.maxMatchingCount,count);if(mask===0){stats.emptyMatchings=count;let E=Array(L+1).fill(0n);E[0]=1n;for(let d of D)for(let j=L;j>=d;j--)E[j]+=E[j-d];for(let j=0;j<=L;j++)ck(E[j]===baseline[j],'baseline products of independent cycles');stats.baselineNonzero=E.filter(x=>x!==0n).length}
 return ans}
 for(let m=0;m<1<<N;m++){if(m.toString(2).split('1').length%2===0)continue;let F=full.pf(m),G=calc(m);stats.subsets++;for(let l=0;l<=L;l++){ck(F[l]===G[l],'walk Pfaffian versus scaled actual dimer coefficient: '+m+','+l);ck(F[l]>=0n);stats.pfChecks++;stats.pfPositive+=+(F[l]>0n);stats.pfZero+=+(F[l]===0n)}}return stats
}
function cycleDimerPacket(mode='small'){
 let stats={candidates:0,stocks:0,cycles:0,maxCycles:0,nonpure:0,nonpureMultiCycle:0,multiCycle:0,crossCycleExternal:0,rejectedComplex:0,weights:0,check:{}},data=[],seen=new Set,bank=[],cycle=Array.from({length:4},(_,i)=>alternationCycle(i+2).B);
 function add(B){stats.candidates++;if(!B||B.old.length>10||B.match.length>16)return;let X=simpleCycleData(B);if(!X){stats.rejectedComplex++;return}if(!X.cycles.length)return;let key=JSON.stringify([B.old.length,B.H,B.match.length,B.comp.length,X.cycles.map(C=>C.E.length)]);if(seen.has(key))return;seen.add(key);stats.stocks++;stats.cycles+=X.cycles.length;stats.maxCycles=Math.max(stats.maxCycles,X.cycles.length);let np=!bipColor(B.old.length,B.H);stats.nonpure+=+np;stats.multiCycle+=+(X.cycles.length>1);stats.nonpureMultiCycle+=+(np&&X.cycles.length>1);stats.crossCycleExternal+=X.ports.filter(A=>A.length===2).length;for(let w of [B.comp.map(e=>1),B.comp.map(e=>1+rnd(3))]){let Q=dimerSeriesAudit(B,X,mode==='small'?18:24,w);stats.weights++;for(let[k,v]of Object.entries(Q))stats.check[k]=k.startsWith('max')?Math.max(stats.check[k]||0,v):(stats.check[k]||0)+v}if(data.length<6&&(np||X.cycles.length>1))data.push({B,cycles:X.cycles,ports:X.ports})}
 for(let n=3;n<=5;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let k=1;k<1<<E.length;k++){let H=E.filter((_,i)=>k>>i&1);if(!jordanOK(n,H)||H.length<n-1)continue;let q=solveSmall(n,H);if(q.price!==null)bank.push(q.B)}}
 for(let B of cycle)add(B);
 let triangle=bank.find(B=>B.old.length===3&&B.H.length===3);ck(triangle);
 for(let r=2;r<=3;r++)for(let q=2;q<=3;q++){let G=glueBase(alternationCycle(r).B,alternationCycle(q).B,0,0,1);ck(G);add(G);add(thinReduce(G).B);if(G.old.length<10){let T=glueBase(G,triangle,0,0,1);ck(T);add(T);add(thinReduce(T).B)}if(r===2&&q===2){let T=glueBase(G,alternationCycle(2).B,0,0,1);ck(T);add(T);add(thinReduce(T).B);let U=glueBase(T,triangle,0,0,1);ck(U);add(U);add(thinReduce(U).B)}}
 for(let i=0;i<(mode==='small'?50:300);i++){let P=cycle[rnd(cycle.length)],Q=i%3===0?cycle[rnd(cycle.length)]:bank[rnd(bank.length)],k=1+rnd(2),B=glueBase(P,Q,rnd(P.old.length),rnd(Q.old.length),k);if(!B||B.old.length>10)continue;add(B);for(let j=0;j<2;j++){let G=augmentBase(B);if(!G)break;B=G;add(B)}if(i%3===0){let T=bank[rnd(bank.length)];if(B.old.length+T.old.length<=12){let G=glueBase(B,T,rnd(B.old.length),rnd(T.old.length),1);if(G)add(G)}}}
 return{stats,data}
}


function triangleFree(n,H){let A=Array.from({length:n},()=>new Set);for(let[a,b]of H){A[a].add(b);A[b].add(a)}return H.every(([a,b])=>![...A[a]].some(v=>A[b].has(v)))}
function rankModRows(rows,m,P){let B=[],pv=[],inv=x=>{let a=1,b=x,k=P-2;while(k){if(k&1)a=a*b%P;b=b*b%P;k>>=1}return a};for(let row of rows){let z=row.map(x=>(x%P+P)%P);for(let k=0;k<B.length;k++)if(z[pv[k]]){let a=z[pv[k]];for(let j=pv[k];j<m;j++)z[j]=(z[j]-a*B[k][j]+P*P)%P}let p=z.findIndex(v=>v!==0);if(p>=0){let a=inv(z[p]);for(let j=p;j<m;j++)z[j]=z[j]*a%P;pv.push(p);B.push(z)}}return B.length}
function footprintTopology(B,all=true){
 let n=B.old.length,D=literalData(B),{rot,ring}=portCoreGraph(B),V=B.old.concat(B.match.flat()),idx=new Map(V.map((v,i)=>[v,i])),E=B.match.concat(B.comp).map(e=>e.map(v=>idx.get(v))),K=B.match.length,C=E.length,F=[],edgeId=new Map(E.map(([u,v],i)=>[JSON.stringify([V[u],V[v]].sort()),i])),state=Array.from({length:n},()=>new Map),vLab=V.map(v=>0),eLab=E.map(e=>0),stats={old:n,paid:K,edges:B.H.length,physicalE:C,faces:0,filled:0,holes:0,oddHoles:0,betaH:0,betaK:0,components:0,pairIntersections:0,nonDemandComponents:0,demandComponents:0,intersectionChecks:0,intersectionComponents:0,tripleComponents:0,mixedTriple:0,sameTriple:0,squares:0,squareRank2:0,squareRank101:0,faceParityChecks:0,edgeTransportChecks:0,maxRootsPerComponent:0,maxNonDemandComponents:0};
 ck(n<=30&&triangleFree(n,B.H));for(let f of allFaces(rot)){let e=f.map((v,i)=>edgeId.get(JSON.stringify([v,f[(i+1)%f.length]].sort())));if(e.every(i=>i!==undefined))F.push(e)}stats.faces=F.length;
 for(let x=0;x<n;x++){let R=D.reach.get(B.old[x]);for(let i=0;i<V.length;i++){let v=V[i],a=R.has(v),b=R.has(D.mt.get(v));ck(!(a&&b));if(a||b){state[x].set(i,a?0:1);vLab[i]|=1<<x}}for(let i=0;i<C;i++){let[u,v]=E[i],a=V[u],b=V[v],hit=i<K?(R.has(a)||R.has(b)):(R.has(a)||R.has(b));if(hit){ck(state[x].has(u)&&state[x].has(v)&&state[x].get(u)!==state[x].get(v),'literal transport on reached physical edge');eLab[i]|=1<<x;stats.edgeTransportChecks++}}}
 ck(vLab.every(x=>x!==0)&&eLab.every(x=>x!==0),'all stocks productive');let fLab=F.map(A=>A.reduce((m,e)=>m&eLab[e],(1<<n)-1));for(let i=0;i<F.length;i++)if(fLab[i]){ck(F[i].length%2===0,'filled face even holonomy');stats.faceParityChecks++}stats.filled=fLab.filter(v=>v!==0).length;stats.holes=F.length-stats.filled;stats.oddHoles=F.filter((f,i)=>!fLab[i]&&f.length%2).length;
 let A=V.map(v=>[]);for(let i=0;i<C;i++){let[u,v]=E[i];A[u].push([v,i]);A[v].push([u,i])}
 function intersect(mask){let I=V.map((v,i)=>(vLab[i]&mask)===mask),P=E.map((e,i)=>(eLab[i]&mask)===mask),Z=F.map((f,i)=>(fLab[i]&mask)===mask),vis=new Set,parts=[],owner=new Map;for(let i=0;i<V.length;i++)if(I[i]&&!vis.has(i)){let Q=[i];vis.add(i);let ix=parts.length;for(let u of Q){owner.set(u,ix);for(let[v,e]of A[u])if(P[e]&&!vis.has(v)){ck(I[v]);vis.add(v);Q.push(v)}}parts.push(Q)}let nv=I.filter(Boolean).length,ne=P.filter(Boolean).length,nf=Z.filter(Boolean).length;ck(nv-ne+nf===parts.length,'every filled footprint intersection component contractible Euler');return{parts,owner,nv,ne,nf}}
 let total=intersect(0),cv=total.parts.length; // mask0 includes all faces, so recompute union K Euler by productive edges and only filled faces.
 stats.components=cv;stats.betaK=C-V.length+cv-stats.filled;ck(stats.betaK===stats.holes,'unfilled internal faces exactly holes');
 let Hmap=new Map(B.H.map(([a,b],i)=>[a+','+b,i])),neigh=Array.from({length:n},()=>new Set);for(let[a,b]of B.H){neigh[a].add(b);neigh[b].add(a)}let hc=0,seen=new Set;for(let x=0;x<n;x++)if(!seen.has(x)){let Q=[x];seen.add(x);hc++;for(let u of Q)for(let v of neigh[u])if(!seen.has(v)){seen.add(v);Q.push(v)}}ck(hc===cv,'demand and physical component equality');stats.betaH=B.H.length-n+hc;let pairMap=new Map,rows=[],squareKeys=new Set;
 function rowSquare(x,z,y,w){let L=[x,z,y,w],r=Array(B.H.length).fill(0);for(let i=0;i<4;i++){let a=L[i],b=L[(i+1)%4],e=Hmap.get(Math.min(a,b)+','+Math.max(a,b));ck(e!==undefined);r[e]+=a<b?1:-1}let t=r.map(String).join(','),q=r.map(x=>String(-x)).join(',');if(!squareKeys.has(t)&&!squareKeys.has(q)){squareKeys.add(t);rows.push(r)}}
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){let q=intersect((1<<x)|(1<<y)),d=neigh[x].has(y),rec=[];stats.pairIntersections++;if(d){ck(q.parts.length===1,'demand opposite overlap connected');stats.demandComponents++}else{stats.nonDemandComponents+=q.parts.length;stats.maxNonDemandComponents=Math.max(stats.maxNonDemandComponents,q.parts.length)}
 for(let Q of q.parts){let roots=Q.filter(v=>v<n);stats.maxRootsPerComponent=Math.max(stats.maxRootsPerComponent,roots.length);for(let v of Q)ck((state[x].get(v)!==state[y].get(v))===d,'trianglefree relative state');if(!d){ck(roots.length&&roots.every(z=>neigh[x].has(z)&&neigh[y].has(z)),'same state component reaches common old');for(let i=1;i<roots.length;i++)rowSquare(x,roots[0],y,roots[i])}rec.push(roots)}pairMap.set(x+','+y,{...q,roots:rec})}
 stats.squares=rows.length;stats.squareRank2=rankModRows(rows,B.H.length,2);stats.squareRank101=rankModRows(rows,B.H.length,101);ck(stats.betaH-stats.squareRank2===stats.betaK&&stats.betaH-stats.squareRank101===stats.betaK,'square quotient rank and planar holes');ck((stats.oddHoles>0)===!bipColor(n,B.H),'odd holes iff nonbipartite demand');
 let masks=new Set;for(let x=0;x<n;x++)masks.add(1<<x);for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){masks.add((1<<x)|(1<<y));for(let z=y+1;z<n;z++){let mask=(1<<x)|(1<<y)|(1<<z),q=intersect(mask);if(!q.parts.length)continue;masks.add(mask);for(let Q of q.parts){stats.tripleComponents++;let v=Q[0],L=[x,y,z],S=L.map(a=>state[a].get(v));let w;if(S.every(s=>s===S[0])){stats.sameTriple++;let u=V[v],lit=S[0]===0?u:D.mt.get(u),Z=D.desc.get(lit);ck(Z.length);w=B.old.indexOf(Z[0]);ck(w>=0&&L.every(a=>neigh[a].has(w)));}else{stats.mixedTriple++;w=L[S.findIndex(a=>S.filter(b=>b===a).length===1)];ck(L.filter(a=>a!==w).every(a=>neigh[a].has(w)))}for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let a=L[i],b=L[j];if(neigh[a].has(b))continue;let P=pairMap.get(a+','+b),p=P.owner.get(v);ck(P.roots[p].includes(w),'triple relation common descendant in same pair overlap component')}}}}
 if(all){for(let L of new Set(vLab))for(let m=L;m;m=(m-1)&L)masks.add(m)}else for(let L of new Set(vLab))for(let i=0;i<30;i++){let m=L;for(let x=0;x<n;x++)if(rnd(2))m&=~(1<<x);if(m)masks.add(m)}
 for(let m of masks){let q=intersect(m);stats.intersectionChecks++;stats.intersectionComponents+=q.parts.length}return{stats,faces:F.map((f,i)=>({f,filledBy:fLab[i],odd:!!(f.length%2)})),squareRows:rows}
}
function footprintPacket(mode='small'){
 let stats={stocks:0,nonpure:0,totals:{},maxima:{},augment:0,glue:0,large:0,thinSkippedUnproductive:0,thinRejected:0},data=[],seen=new Set,bank=[];
 function add(B,tag){if(!B||B.old.length>24||!triangleFree(B.old.length,B.H))return;let D=literalData(B);if(B.match.flat().some(v=>!D.desc.get(v).length||!B.old.some(x=>D.reach.get(x).has(v))))return;let key=JSON.stringify([B.old.length,B.H,B.match.length,B.comp.length,B.rot]);if(seen.has(key))return;seen.add(key);let q=footprintTopology(B,B.old.length<=13);stats.stocks++;let np=!bipColor(B.old.length,B.H);stats.nonpure+=+np;stats[tag]=(stats[tag]||0)+1;for(let[k,v]of Object.entries(q.stats)){stats.totals[k]=(stats.totals[k]||0)+v;stats.maxima[k]=Math.max(stats.maxima[k]||0,v)}if(np&&data.filter(z=>!bipColor(z.B.old.length,z.B.H)).length<5||!np&&q.stats.maxNonDemandComponents>1&&data.filter(z=>!!bipColor(z.B.old.length,z.B.H)).length<5)data.push({B,...q})}
 for(let n=2;n<=(mode==='small'?4:5);n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let k=1;k<1<<E.length;k++){let H=E.filter((_,i)=>k>>i&1);if(!triangleFree(n,H)||!jordanOK(n,H))continue;let q=solveSmall(n,H);if(q.price!==null){bank.push(q.B);add(q.B,'base')}}}
 for(let k=5;k<=(mode==='small'?7:11);k++){let B=macroCycleBlowup(k).W.B;bank.push(B);add(B,'large')}for(let r=2;r<=7;r++){let B=alternationCycle(r).B;bank.push(B);add(B,'large')}for(let k=2;k<=(mode==='small'?4:6);k++){let P=Array.from({length:k*k},(_,i)=>[Math.floor(i/k),i%k]),B=baseNormalized(realizeDoubleSlim(P,true));bank.push(B);add(B,'large')}
 for(let i=0;i<(mode==='small'?80:500);i++){let P=bank[rnd(bank.length)],Q=bank[rnd(bank.length)],B=glueBase(P,Q,rnd(P.old.length),rnd(Q.old.length),1);if(!B||B.old.length>24)continue;add(B,'glue');let D=literalData(B);if(B.match.flat().some(v=>!D.desc.get(v).length||!B.old.some(x=>D.reach.get(x).has(v)))){stats.thinSkippedUnproductive++;continue}try{add(thinReduce(B).B,'thin')}catch(e){stats.thinRejected++;throw e}for(let j=0;j<2;j++){let G=augmentBase(B);if(!G)break;B=G;add(B,'augment')}}
 return{stats,data}
}


function switchBox(r,s,p='g'){
 ck(r>=1&&s>=1);let S=Array.from({length:r},(_,i)=>p+'S'+i),T=Array.from({length:s},(_,j)=>p+'T'+j),old=S.slice().reverse().concat(T.slice().reverse()),match=[],comp=[],rot={},name=(i,j,z)=>p+'v'+i+':'+j+z;
 for(let i=0;i<r;i++)for(let j=0;j<s;j++){let a=name(i,j,'-'),b=name(i,j,'+'),W=j?name(i,j-1,'+'):S[i],N=i?name(i-1,j,'+'):null,E=j+1<s?name(i,j+1,'-'):null,Q=i+1<r?name(i+1,j,'-'):T[j];match.push([a,b]);rot[a]=[W,...(N?[N]:[]),b];rot[b]=[...(E?[E]:[]),Q,a];if(j===0){comp.push([S[i],a]);rot[S[i]]=[a]}if(E)comp.push([b,E]);comp.push([b,Q]);if(i===r-1)rot[T[j]]=[b]}
 let B={old,match,comp,rot};let z=auditBase(B);ck(!z.self.length&&z.H.length===r*s,'physical switchbox exact complete bipartite');B.H=z.H;return{B,S,T,name,r,s}
}
function amplificate(B,k=Math.ceil(B.old.length/2)){
 ck(k>=1);let edgeKey=(a,b)=>JSON.stringify([a,b].sort()),eid=new Map(B.comp.map(([a,b],e)=>[edgeKey(a,b),e])),boxes=[],portMap=new Map,rot={},comp=[],match=[],owners=new Map;
 for(let b=0;b<B.match.length;b++){let[p,q]=B.match[b],after=(v,w)=>{let A=B.rot[v],i=A.indexOf(w);ck(i>=0);return A.slice(i+1).concat(A.slice(0,i))},P=after(p,q),Q=after(q,p),X=switchBox(k*P.length,k*Q.length,'g'+b+':'),ports=[X.S.slice().reverse(),X.T.slice().reverse()];owners.set(p,{b,side:0});owners.set(q,{b,side:1});for(let [side,v,L]of[[0,p,P],[1,q,Q]])for(let i=0;i<L.length;i++){let u=L[i],e=eid.get(edgeKey(v,u));ck(e!==undefined);let A=B.comp[e];for(let j=0;j<k;j++){let lane=A[0]===v?j:k-1-j,port=ports[side][k*i+j],pole=X.B.rot[port][0];portMap.set(v+'|'+e+'|'+lane,{pole,port,b,side,index:side===0?X.S.indexOf(port):X.T.indexOf(port)})}}
 let os=new Set(X.B.old);match.push(...X.B.match);comp.push(...X.B.comp.filter(e=>!e.some(v=>os.has(v))));for(let[v,A]of Object.entries(X.B.rot))if(!os.has(v))rot[v]=A.slice();boxes.push(X)}
 let old=new Set(B.old),lanes=[];for(let e=0;e<B.comp.length;e++){let[u,v]=B.comp[e],L=[];for(let j=0;j<k;j++){let U=old.has(u)?{pole:u,old:true}:portMap.get(u+'|'+e+'|'+j),V=old.has(v)?{pole:v,old:true}:portMap.get(v+'|'+e+'|'+j);ck(U&&V&&!U.old||U&&V&&!V.old);comp.push([U.pole,V.pole]);for(let[a,b]of[[U,V],[V,U]])if(!a.old){let A=rot[a.pole],i=A.indexOf(a.port);ck(i>=0);A[i]=b.pole}L.push({U,V,p:[U.pole,V.pole]})}lanes.push(L)}
 for(let x of B.old){let L=[];for(let y of B.rot[x]){let e=eid.get(edgeKey(x,y)),A=B.comp[e],R=lanes[e];for(let j=0;j<k;j++){let t=A[0]===x?j:k-1-j,z=R[t],q=z.U.pole===x?z.V.pole:z.U.pole;L.push(q)}}rot[x]=L}
 let G={old:B.old.slice(),match,comp,rot},z=auditBase(G);ck(!z.self.length&&JSON.stringify(z.H)===JSON.stringify(B.H),'amplified exact old H/no-self');G.H=z.H;return{G,boxes,lanes,owners,k}
}
function abstractMatch(H,S){let A=new Map(S.map(x=>[x,[]]));for(let[a,b]of H)if(A.has(a)&&A.has(b)){A.get(a).push(b);A.get(b).push(a)}function dfs(L){if(!L.length)return[];let a=L[0];for(let b of A.get(a))if(L.includes(b)){let q=dfs(L.filter(x=>x!==a&&x!==b));if(q)return[[a,b],...q]}return null}return dfs(S)}
function pathEdgeList(B,a,b){let D=literalData(B),A=new Map;for(let i=0;i<B.comp.length;i++){let[u,v]=B.comp[i];for(let[x,y]of[[u,D.mt.get(v)],[v,D.mt.get(u)]]){if(!A.has(x))A.set(x,[]);A.get(x).push([y,i])}}let start=B.old[a],end=D.mt.get(B.old[b]),Q=[start],pred=new Map([[start,null]]);for(let u of Q){if(u===end)break;for(let[v,e]of A.get(u)||[])if(!pred.has(v)){pred.set(v,[u,e]);Q.push(v)}}ck(pred.has(end));let L=[],v=end;while(v!==start){let[u,e]=pred.get(v);L.push(e);v=u}return L.reverse()}
function addBoxPaths(X,I,J,visit){
 ck(I.length===J.length);I=I.slice().sort((a,b)=>a-b);J=J.slice().sort((a,b)=>b-a);let seen=new Set;for(let k=0;k<I.length;k++){let i=I[k],j=J[k];for(let c=0;c<=j;c++){let v=i+','+c;ck(!seen.has(v),'grid disjoint horizontal');seen.add(v);if(c<j)visit(X.name(i,c,'+'),X.name(i,c+1,'-'))}for(let a=i;a<X.r-1;a++){let v=(a+1)+','+j;ck(!seen.has(v),'grid disjoint vertical');seen.add(v);visit(X.name(a,j,'+'),X.name(a+1,j,'-'))}}
 return seen.size
}
function roundPorts(load,D){let A=Array.from({length:D},()=>[]),z=0;for(let i=0;i<load.length;i++){ck(Number.isInteger(load[i])&&load[i]>=0&&load[i]<=D);for(let j=0;j<load[i];j++)A[z++%D].push(i)}return A}
function materializeFlow(B,X,edgeFlow,D=1){
 let {G,boxes,lanes,k}=X,key=(a,b)=>JSON.stringify([a,b].sort()),em=new Map(G.comp.map((e,i)=>[key(...e),i])),w=G.comp.map(e=>0),port=boxes.map(Z=>[Z.S.map(x=>0),Z.T.map(x=>0)]),stats={paths:0,localCells:0,lanes:0,oldY:0,hidden:0,maxLoad:0,cycles:0};
 function inc(a,b,f=1){let e=em.get(key(a,b));ck(e!==undefined,'actual amplified comp');w[e]+=f;ck(w[e]<=D)}
 for(let e=0;e<B.comp.length;e++){let z=edgeFlow[e];ck(z<=k*D);for(let l=0;l<k&&z>0;l++){let f=Math.min(D,z);z-=f;let P=lanes[e][l];inc(...P.p,f);stats.lanes++;for(let a of[P.U,P.V])if(!a.old){port[a.b][a.side][a.index]+=f;ck(port[a.b][a.side][a.index]<=D)}}ck(z===0)}
 for(let b=0;b<boxes.length;b++){let A=roundPorts(port[b][0],D),B=roundPorts(port[b][1],D);for(let d=0;d<D;d++){ck(A[d].length===B[d].length,'balanced local slot rounds');stats.paths+=A[d].length;stats.localCells+=addBoxPaths(boxes[b],A[d],B[d],inc)}}
 let deg=new Map(Object.keys(G.rot).map(v=>[v,0]));for(let e=0;e<G.comp.length;e++)for(let v of G.comp[e])deg.set(v,deg.get(v)+w[e]);for(let[a,b]of G.match){let q=deg.get(a);ck(q===deg.get(b)&&q<=D,'amplified actual hidden capacity');stats.hidden++;stats.maxLoad=Math.max(stats.maxLoad,q)}let y=G.old.map(v=>deg.get(v));ck(y.every(v=>v<=D));stats.oldY=y.reduce((s,v)=>s+v,0);
 if(D===1){let A=new Map(Object.keys(G.rot).map(v=>[v,[]]));for(let e=0;e<G.comp.length;e++)if(w[e]){let[a,b]=G.comp[e];A.get(a).push(b);A.get(b).push(a)}for(let[a,b]of G.match)if(deg.get(a)){A.get(a).push(b);A.get(b).push(a)}let seen=new Set,paths=[];for(let v of G.old)if(deg.get(v)){if(seen.has(v))continue;let Q=[v];seen.add(v);for(let u of Q)for(let t of A.get(u))if(!seen.has(t)){seen.add(t);Q.push(t)}let O=Q.filter(u=>G.old.includes(u));ck(O.length===2,'actual separated path');let x=G.old.indexOf(O[0]),y=G.old.indexOf(O[1]);ck(G.H.some(e=>e.includes(x)&&e.includes(y)),'repaired matching pair exact H');paths.push(O)}for(let[v,L]of A)if(L.length&&!seen.has(v)){stats.cycles++;let Q=[v];seen.add(v);for(let u of Q){ck(A.get(u).length===2);for(let t of A.get(u))if(!seen.has(t)){seen.add(t);Q.push(t)}}}stats.pathComponents=paths.length;let md=new Map(Object.keys(G.rot).map(v=>[v,0]));for(let e=0;e<G.comp.length;e++)if(w[e])for(let v of G.comp[e])md.set(v,md.get(v)+1);for(let[a,b]of G.match)if(!deg.get(a)){md.set(a,md.get(a)+1);md.set(b,md.get(b)+1)}for(let[a,b]of G.match)ck(md.get(a)===1&&md.get(b)===1,'constructed actual matching each hidden pole exactly once');for(let i=0;i<G.old.length;i++)ck(md.get(G.old[i])===y[i]);stats.ordinaryMatchingValid=true}
 return{y,stats}
}
function originalMatchingOracle(B){let V=B.old.concat(B.match.flat()),idx=new Map(V.map((x,i)=>[x,i])),A=V.map(v=>[]),bits=V.map((v,i)=>1n<<BigInt(i)),hidden=((1n<<BigInt(V.length))-1n)^((1n<<BigInt(B.old.length))-1n),memo=new Map([[0n,true]]);for(let [x,y]of B.comp.concat(B.match)){let a=idx.get(x),b=idx.get(y);A[a].push(b);A[b].push(a)}function dfs(U){if(memo.has(U))return memo.get(U);let u=-1,best=null;for(let i=0;i<V.length;i++)if(U&bits[i]){let Q=A[i].filter(j=>U&bits[j]);if(!Q.length){memo.set(U,false);return false}if(best===null||Q.length<best.length){u=i;best=Q;if(Q.length===1)break}}let ans=best.some(v=>dfs(U^bits[u]^bits[v]));memo.set(U,ans);return ans}return mask=>dfs(hidden|BigInt(mask))}
function amplifyAudit(B,rounds=20){
 let k=Math.ceil(B.old.length/2),X=amplificate(B,k),n=B.old.length,stats={old:n,paidBefore:B.match.length,paidAfter:X.G.match.length,compsBefore:B.comp.length,compsAfter:X.G.comp.length,subsets:0,abstractFeasible:0,originalFeasible:0,strictlyAdded:0,ordinaryPaths:0,ordinaryCycles:0,fractionalCases:0,lanes:0,localCells:0,hiddenChecks:0,oldChecks:0,maxLoad:0},record=null,oracle=originalMatchingOracle(B),P=B.H.map(([a,b])=>pathEdgeList(B,a,b));
 function sum(q){stats.lanes+=q.stats.lanes;stats.localCells+=q.stats.localCells;stats.hiddenChecks+=q.stats.hidden;stats.oldChecks+=n;stats.maxLoad=Math.max(stats.maxLoad,q.stats.maxLoad)}
 for(let m=0;m<1<<n;m++){let S=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);if(S.length%2)continue;stats.subsets++;let M=abstractMatch(B.H,S),orig=oracle(m);ck(!orig||M,'original matching implies abstract');stats.originalFeasible+=+orig;if(!M)continue;stats.abstractFeasible++;stats.strictlyAdded+=+!orig;let f=B.comp.map(e=>0);for(let[a,b]of M)for(let e of pathEdgeList(B,a,b))f[e]++;let q=materializeFlow(B,X,f,1);ck(q.y.every((v,i)=>v===(S.includes(i)?1:0)));sum(q);stats.ordinaryPaths+=q.stats.pathComponents;stats.ordinaryCycles+=q.stats.cycles;if(S.length>=4&&(!record||!orig&&!record.strict))record={S,M,f,y:q.y,stats:q.stats,strict:!orig}}
 for(let i=0;i<rounds;i++){let D=3+rnd(9),left=Array(n).fill(D),f=B.comp.map(e=>0),h=B.H.map(e=>0),E=B.H.map((e,i)=>i);for(let j=E.length-1;j>0;j--){let u=rnd(j+1);[E[j],E[u]]=[E[u],E[j]]}for(let e of E){let[a,b]=B.H[e],v=rnd(Math.min(left[a],left[b])+1);h[e]=v;left[a]-=v;left[b]-=v;for(let k of P[e])f[k]+=v}let q=materializeFlow(B,X,f,D);ck(q.y.every((v,i)=>v===D-left[i]));sum(q);stats.fractionalCases++}
 return{stats,record,X:{G:X.G,k}}
}

function chordSpinorPacket(mode='small'){
 let stats={graphs:0,jordan:0,nonJordan:0,subsets:0,matchable:0,minPairings:0,negativeWitnesses:0,weightChecks:0},scales={};function weights(n){let A=Array.from({length:n},()=>Array(n).fill(0)),M=1e6;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A[i][j]=A[j][i]=Math.floor(M*Math.hypot(j-i,j*j-i*i));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){ck(A[a][c]+A[b][d]>A[a][b]+A[c][d]&&A[a][c]+A[b][d]>A[a][d]+A[b][c],'strict integer chord uncrossing weights');stats.weightChecks++}scales[n]=M;return A}
 function add(n,H,A){stats.graphs++;let adj=Array.from({length:n},()=>Array(n).fill(false));for(let[a,b]of H)adj[a][b]=adj[b][a]=true;if(!jordanOK(n,H)){stats.nonJordan++;let found=false;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)if(adj[a][c]&&adj[b][d]&&!(adj[a][b]&&adj[c][d])&&!(adj[a][d]&&adj[b][c]))found=true;ck(found,'negative four root Pf witness');stats.negativeWitnesses++;return}stats.jordan++;let memo=new Map([[0,{d:0,c:1,s:1}]]);function minPf(m){if(memo.has(m))return memo.get(m);let L=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1),a=L[0],best=Infinity,c=0,s=0;for(let j=1;j<L.length;j++){let b=L[j];if(!adj[a][b])continue;let q=minPf(m^(1<<a)^(1<<b)),d=A[a][b]+q.d;if(d<best){best=d;c=q.c;s=(j%2?1:-1)*q.s}else if(d===best){c+=q.c;s+=(j%2?1:-1)*q.s}}let z={d:best,c,s};memo.set(m,z);return z}for(let m=0;m<1<<n;m++)if(m.toString(2).split('1').length%2===1){let q=minPf(m);stats.subsets++;if(Number.isFinite(q.d)){ck(q.s===q.c&&q.c>0,'all minimum chord pairings have positive Pf sign');stats.matchable++;stats.minPairings+=q.c}else ck(q.c===0&&q.s===0)}}
 for(let n=2;n<=(mode==='small'?5:6);n++){let A=weights(n),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let m=0;m<1<<E.length;m++)add(n,E.filter((_,i)=>m>>i&1),A)}if(mode!=='small')for(let n=7;n<=8;n++){let A=weights(n);for(let k=0;k<2000;k++){let H=[],p=10+rnd(85);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(100)<p)H.push([a,b]);add(n,H,A)}}return{stats,scales}
}
function amplificationPacket(mode='small'){
 let stats={stocks:0,nonpure:0,totals:{},maxima:{}},data=[],seen=new Set;function add(B){if(B.old.length>8||B.match.length>10||!B.H.length)return;let D=literalData(B);if(B.match.flat().some(v=>!D.desc.get(v).length||!B.old.some(x=>D.reach.get(x).has(v))))return;let key=JSON.stringify([B.old.length,B.H,B.match.length,B.comp.length]);if(seen.has(key))return;seen.add(key);let r=amplifyAudit(B,mode==='small'?10:25);stats.stocks++;let np=!bipColor(B.old.length,B.H);stats.nonpure+=+np;for(let[k,v]of Object.entries(r.stats)){stats.totals[k]=(stats.totals[k]||0)+v;stats.maxima[k]=Math.max(stats.maxima[k]||0,v)}if(data.length<4&&(np||r.record))data.push({B,...r})}
 let star={old:['o0','o1','o2','o3'],match:[['p-','p+']],comp:[['o0','p-'],['o1','p-'],['o2','p+'],['o3','p+']],rot:{o0:['p-'],o1:['p-'],o2:['p+'],o3:['p+'],'p-':['o0','o1','p+'],'p+':['o2','o3','p-']}};let sz=auditBase(star);ck(!sz.self.length&&sz.H.length===4);star.H=sz.H;add(star);ck(data[0].record.strict,'explicit greatest completion strictly dominates one-bank star');for(let n=2;n<=4;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let k=1;k<1<<E.length;k++){let H=E.filter((_,i)=>k>>i&1);if(!jordanOK(n,H))continue;let q=solveSmall(n,H);if(q.price!==null)add(q.B)}}
 for(let r=2;r<=4;r++)add(alternationCycle(r).B);let a=0;while(a<(mode==='small'?20:100)){let n=5+rnd(4),E=[],p=20+rnd(40);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(100)<p)E.push([i,j]);if(!E.length)continue;let X=layoutGeneric(n,E),Q={...X,sign:X.C.map(()=>rnd(2))},w=directedCounterRotation(n,Q,false,true);if(w.self.length||w.hidden>10)continue;let before=stats.stocks;add(convertBase(n,Q));if(stats.stocks>before)a++}
 return{stats,data,spinor:chordSpinorPacket(mode)}
}

function modInvArray(p){let I=Array(p).fill(0);I[1]=1;for(let i=2;i<p;i++)I[i]=(p-Math.floor(p/i)*I[p%i]%p)%p;return I}
function invertMod(A,p,inv){let n=A.length,Q=A.map((L,i)=>L.slice().concat(Array.from({length:n},(_,j)=>+(i===j))));for(let i=0;i<n;i++){let r=Q.findIndex((L,j)=>j>=i&&L[i]);if(r<0)return null;[Q[i],Q[r]]=[Q[r],Q[i]];let c=inv[Q[i][i]];Q[i]=Q[i].map(v=>v*c%p);for(let j=0;j<n;j++)if(j!==i&&Q[j][i]){let c=Q[j][i];for(let k=i;k<2*n;k++)Q[j][k]=(Q[j][k]+p-(c*Q[i][k])%p)%p}}return Q.map(L=>L.slice(n))}
function rankMod(A,p,inv){let W=A.map(L=>L.slice()),r=0;for(let i=0;i<(W[0]?.length||0)&&r<W.length;i++){let j=W.findIndex((L,k)=>k>=r&&L[i]);if(j<0)continue;[W[j],W[r]]=[W[r],W[j]];let f=inv[W[r][i]];for(let k=i;k<W[r].length;k++)W[r][k]=W[r][k]*f%p;for(let j=r+1;j<W.length;j++)if(W[j][i]){let f=W[j][i];for(let k=i;k<W[j].length;k++)W[j][k]=(W[j][k]+p-(f*W[r][k])%p)%p;}r++}return r}

function numPortModel(B,X){
 let P=[],idx=new Map,slots=[];for(let b=0;b<X.boxes.length;b++){let Z=X.boxes[b],S=Z.S.map(v=>{let i=P.length;P.push(v);idx.set(v,i);return i}),T=Z.T.map(v=>{let i=P.length;P.push(v);idx.set(v,i);return i});slots.push({S,T,r:S.length,s:T.length})}
 let n=B.old.length,oid=new Map(B.old.map((v,i)=>[v,i])),dest=Array(P.length).fill(null),start=Array.from({length:n},()=>[]);for(let L of X.lanes)for(let z of L){for(let[a,b]of[[z.U,z.V],[z.V,z.U]]){if(a.old){ck(!b.old);start[oid.get(a.pole)].push(idx.get(b.port))}else{let p=idx.get(a.port);ck(dest[p]===null);dest[p]=b.old?{old:oid.get(b.pole)}:{port:idx.get(b.port)}}}}ck(dest.every(x=>x!==null));return{P,idx,slots,dest,start,n}
}
function channelSpecialization(B,X,P){
 let used=B.comp.map(e=>0),entry=Array(P.P.length).fill(null),stats={channels:0,transfers:0,maxLane:0,starts:0,deadStarts:0,identityEntries:0,reversedTransfers:0};
 for(let h=0;h<B.H.length;h++){let[a,b]=B.H[h],E=pathEdgeList(B,a,b),lan=E.map(e=>{let l=used[e]++;ck(l<X.k);stats.maxLane=Math.max(stats.maxLane,l+1);return X.lanes[e][l]});ck(lan.length>=2);for(let j=0;j<lan.length-1;j++){let U=[lan[j].U,lan[j].V].filter(z=>!z.old),V=[lan[j+1].U,lan[j+1].V].filter(z=>!z.old),C=[];for(let u of U)for(let v of V)if(u.b===v.b)C.push([u,v]);ck(C.length===1,'unique actual adjacent bank');let[u,v]=C[0];ck(u.side!==v.side);let p=P.idx.get(u.port),q=P.idx.get(v.port);ck(!entry[p]&&!entry[q]);entry[p]={to:q,h,variable:j===0};entry[q]={to:p,h,variable:j===0};stats.transfers++;stats.reversedTransfers+=+(u.side===1)}stats.channels++}
 let set=new Map,allSeen=new Set;for(let i=0;i<P.n;i++)for(let p of P.start[i]){stats.starts++;if(!entry[p]){stats.deadStarts++;continue}let channel=entry[p].h,vars=[],seen=new Set,v=p,end=-1;for(;;){ck(entry[v]&&entry[v].h===channel&&!seen.has(v),'sparse selected path channels disjoint and acyclic');seen.add(v);allSeen.add(v);let e=entry[v];if(e.variable)vars.push(e.h);let d=P.dest[e.to];if(d.old!==undefined){end=d.old;break}v=d.port}ck(end!==i&&vars.length===1&&vars[0]===channel);let E=B.H[channel];ck(E.includes(i)&&E.includes(end));let key=i+','+end;ck(!set.has(key));set.set(key,channel)}
 ck(allSeen.size===entry.filter(x=>x!==null).length,'no orphan sparse cycle states');for(let i=0;i<P.n;i++)for(let j=i+1;j<P.n;j++){let k=B.H.findIndex(e=>e[0]===i&&e[1]===j);if(k<0)ck(!set.has(i+','+j)&&!set.has(j+','+i));else{ck(set.get(i+','+j)===k&&set.get(j+','+i)===k);stats.identityEntries++}}return stats
}
function arcDataAny(B){let D=literalData(B),V=[...D.mt.keys()],idx=new Map(V.map((v,i)=>[v,i])),A=V.map(v=>[]),ind=V.map(v=>0);for(let e=0;e<B.comp.length;e++){let[a,b]=B.comp[e];for(let[u,v]of[[a,D.mt.get(b)],[b,D.mt.get(a)]]){u=idx.get(u);v=idx.get(v);A[u].push([v,e]);ind[v]++}}let Q=ind.map((d,i)=>[d,i]).filter(z=>z[0]===0).map(z=>z[1]);for(let u of Q)for(let[v]of A[u])if(--ind[v]===0)Q.push(v);return{D,V,idx,A,Q,acyclic:Q.length===V.length}}
function dagResponseRank(B,w,p,needRank=true){let X=arcDataAny(B);if(!X.acyclic)return null;let{D,V,idx,A,Q}=X,n=B.old.length,F=[];for(let x of B.old){let f=V.map(v=>0);f[idx.get(x)]=1;for(let u of Q)if(f[u])for(let[v,e]of A[u])f[v]=(f[v]+f[u]*w[e])%p;F.push(f)}let R=Array.from({length:n},(_,i)=>B.old.map(y=>F[i][idx.get(D.mt.get(y))])),J=null,r=null;if(needRank){J=B.H.map(([i,j])=>B.comp.map(([a,b])=>(F[i][idx.get(a)]*F[j][idx.get(b)]+F[i][idx.get(b)]*F[j][idx.get(a)])%p));r=rankMod(J,p,modInvArray(p))}return{R,r,F}}
function portNumeric(B,X,P,p,wLocal){
 let n=P.n,M=P.P.length,D=Array.from({length:M},(_,i)=>Array.from({length:M},(_,j)=>+(i===j))),E=[],end=Array.from({length:M},()=>Array(n).fill(0)),localRanks=[],allLocalFull=true;
 function arc(a,b,w){let q=P.dest[b];if(q.port!==undefined)D[a][q.port]=(D[a][q.port]+p-w)%p;else end[a][q.old]=(end[a][q.old]+w)%p}
 for(let b=0;b<X.boxes.length;b++){let Z=X.boxes[b],slots=P.slots[b],R=dagResponseRank(Z.B,wLocal[b],p,true);ck(R);localRanks.push(R.r);allLocalFull&&=R.r===Z.r*Z.s;let idx=new Map(Z.B.old.map((v,i)=>[v,i]));for(let i=0;i<Z.r;i++)for(let j=0;j<Z.s;j++){let a=slots.S[i],b=slots.T[j],w=R.R[idx.get(Z.S[i])][idx.get(Z.T[j])];E.push({a,b,w,box:slots});arc(a,b,w);arc(b,a,w)}}
 let inv=modInvArray(p),Y=invertMod(D,p,inv);if(!Y)return null;let F=P.start.map(L=>Array.from({length:M},(_,j)=>L.reduce((s,i)=>(s+Y[i][j])%p,0))),R=F.map(L=>Array.from({length:n},(_,j)=>L.reduce((s,v,i)=>(s+v*end[i][j])%p,0))),H=new Set(B.H.map(e=>e.join(',')));for(let i=0;i<n;i++)for(let j=i;j<n;j++){ck(R[i][j]===R[j][i]);if(!H.has(i+','+j))ck(R[i][j]===0,'port absent/no-self')}
 let J=B.H.map(([i,j])=>E.map(({a,b})=>(F[i][a]*F[j][b]+F[i][b]*F[j][a])%p)),rank=rankMod(J,p,inv);return{R,rank,localRanks,allLocalFull,variables:E.length}
}
function actualWeights(X,wLocal,p){let key=(a,b)=>JSON.stringify([a,b].sort()),W=new Map,port=new Map;for(let b=0;b<X.boxes.length;b++){let Z=X.boxes[b],O=new Set(Z.B.old);for(let e=0;e<Z.B.comp.length;e++){let[a,c]=Z.B.comp[e],w=wLocal[b][e];if(O.has(a)||O.has(c))port.set(O.has(a)?a:c,w);else W.set(key(a,c),w)}}for(let L of X.lanes)for(let z of L){let a=z.U.old?1:port.get(z.U.port),b=z.V.old?1:port.get(z.V.port);W.set(key(...z.p),a*b%p)}return X.G.comp.map(e=>{let w=W.get(key(...e));ck(w!==undefined);return w})}
function actualSeriesMod(B,w,degrees,L,p){let X=arcDataAny(B),{V,idx,A,D}=X,n=B.old.length,R=[];for(let x of B.old){let F=Array.from({length:L+1},()=>V.map(v=>0));F[0][idx.get(x)]=1;for(let k=0;k<=L;k++)for(let v=0;v<V.length;v++)if(F[k][v])for(let[u,e]of A[v])if(k+degrees[e]<=L)F[k+degrees[e]][u]=(F[k+degrees[e]][u]+F[k][v]*w[e])%p;R.push(B.old.map(y=>F.map(row=>row[idx.get(D.mt.get(y))])))}return R}
function portSeries(X,P,wLocal,L,p){let M=P.P.length,n=P.n,A=Array.from({length:M},()=>[]),R=[];for(let b=0;b<X.boxes.length;b++){let Z=X.boxes[b],slots=P.slots[b],Y=dagResponseRank(Z.B,wLocal[b],p,false),idx=new Map(Z.B.old.map((v,i)=>[v,i]));for(let i=0;i<Z.r;i++)for(let j=0;j<Z.s;j++){let a=slots.S[i],b=slots.T[j],w=Y.R[idx.get(Z.S[i])][idx.get(Z.T[j])],l=Z.r-1-i+j+2;A[a].push([P.dest[b],w,l]);A[b].push([P.dest[a],w,l])}}for(let x=0;x<n;x++){let F=Array.from({length:L+1},()=>Array(M).fill(0)),Q=Array.from({length:n},()=>Array(L+1).fill(0));for(let v of P.start[x])F[0][v]++;for(let k=0;k<=L;k++)for(let v=0;v<M;v++)if(F[k][v])for(let[d,w,l]of A[v])if(k+l<=L){let a=F[k][v]*w%p;if(d.old!==undefined)Q[d.old][k+l]=(Q[d.old][k+l]+a)%p;else F[k+l][d.port]=(F[k+l][d.port]+a)%p}R.push(Q)}return R}
function numericAmplificationPacket(mode='small'){
 let stats={stocks:0,nonpure:0,cyclic:0,paid:0,comps:0,ports:0,localVariables:0,sparseChannels:0,sparseIdentity:0,sparseTransfers:0,reversedTransfers:0,allLocalFull:0,fullPair:0,numericTrials:0,singular:0,actualDag:0,actualDagFull:0,actualDagResponseChecks:0,seriesChecks:0,seriesNonzero:0,maxPaid:0},data=[],seen=new Set;
 function add(B){let D=literalData(B);if(B.match.flat().some(v=>!D.desc.get(v).length||!B.old.some(x=>D.reach.get(x).has(v)))||!B.H.length||B.H.length>8||B.match.length>5||B.old.length>6)return;let key=JSON.stringify([B.old.length,B.H,B.match,B.comp,B.rot]);if(seen.has(key))return;seen.add(key);let X=amplificate(B,B.H.length),P=numPortModel(B,X),s=channelSpecialization(B,X,P);stats.stocks++;stats.nonpure+=+!bipColor(B.old.length,B.H);let cyc=!arcDataAny(B).acyclic;stats.cyclic+=+cyc;stats.paid+=X.G.match.length;stats.comps+=X.G.comp.length;stats.maxPaid=Math.max(stats.maxPaid,X.G.match.length);stats.ports+=P.P.length;stats.sparseChannels+=s.channels;stats.sparseIdentity+=s.identityEntries;stats.sparseTransfers+=s.transfers;stats.reversedTransfers+=s.reversedTransfers;
 let Q=null,w=null,p=1009;for(let i=0;i<4;i++){w=X.boxes.map(Z=>Z.B.comp.map(e=>1+rnd(p-1)));Q=portNumeric(B,X,P,p,w);stats.numericTrials++;if(!Q){stats.singular++;continue}if(Q.rank===B.H.length&&Q.allLocalFull)break}ck(Q&&Q.rank===B.H.length&&Q.allLocalFull,'generic actual local transfer and global response full ranks');stats.fullPair++;stats.allLocalFull++;stats.localVariables+=Q.variables;
 let W=actualWeights(X,w,p),R=dagResponseRank(X.G,W,p,true);if(R){stats.actualDag++;ck(R.r===B.H.length,'actual full physical DAG response Jacobian');stats.actualDagFull++;for(let i=0;i<B.old.length;i++)for(let j=0;j<B.old.length;j++){ck(R.R[i][j]===Q.R[i][j],'port resolvent equals actual DAG');stats.actualDagResponseChecks++}}
 let keyE=(a,b)=>JSON.stringify([a,b].sort()),deg=new Map;for(let L of X.lanes)for(let e of L)if(!e.U.old&&!e.V.old)deg.set(keyE(...e.p),2);let L=Math.max(mode==='small'?24:40,Math.max(...X.boxes.map(Z=>Z.r+Z.s+1))*(cyc?2*B.match.length+2:B.match.length)),actual=actualSeriesMod(X.G,W,X.G.comp.map(e=>deg.get(keyE(...e))||1),L,p),port=portSeries(X,P,w,L,p);
 for(let i=0;i<B.old.length;i++)for(let j=0;j<B.old.length;j++)for(let l=0;l<=L;l++){ck(actual[i][j][l]===port[i][j][l],'actual expanded walk coefficient vs local port product');stats.seriesChecks++;stats.seriesNonzero+=+(port[i][j][l]!==0)}
 if(data.length<4&&(cyc||!bipColor(B.old.length,B.H)))data.push({B,amplified:X.G,localRanks:Q.localRanks,rank:Q.rank,sparse:s,weights:w,actualWeights:W,cyc})}
 for(let n=2;n<=(mode==='small'?3:4);n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let k=1;k<1<<E.length;k++){if(mode==='default'&&n===4&&k%5!==0&&k!==63)continue;let H=E.filter((_,i)=>k>>i&1);if(!jordanOK(n,H))continue;let q=solveSmall(n,H);if(q.price!==null)add(q.B)}}add(alternationCycle(2).B);let C=glueBase(alternationCycle(2).B,solveSmall(3,[[0,1],[0,2],[1,2]]).B,0,0,1);if(C)add(C);let D=glueBase(alternationCycle(2).B,alternationCycle(2).B,0,0,1);if(D)add(D);return{stats,data}
}


function cyclicManhattan(r,s,hs,vs,want=8,seed=0){
 let V=Array.from({length:r*s},(_,k)=>[Math.floor(k/s),k%s]),name=(i,j,z)=>'v'+i+':'+j+z,at=(i,j)=>i*s+j,ports=V.map(v=>Array(4).fill(null)),match=V.map(([i,j])=>[name(i,j,'-'),name(i,j,'+')]),comp=[],rot={},old=[],boundary=[];
 function edge(i,j,a,b,d){let u=at(i,j),v=at(a,b);ck(!ports[u][d]&&!ports[v][(d+2)%4]);ports[u][d]={in:false,w:name(a,b,'-')};ports[v][(d+2)%4]={in:true,w:name(i,j,'+')};comp.push([name(i,j,'+'),name(a,b,'-')])}
 for(let i=0;i<r;i++)for(let j=0;j<s-1;j++)if(i%2===hs)edge(i,j,i,j+1,1);else edge(i,j+1,i,j,3);
 for(let j=0;j<s;j++)for(let i=0;i<r-1;i++)if(j%2===vs)edge(i,j,i+1,j,2);else edge(i+1,j,i,j,0);
 for(let j=0;j<s;j++)boundary.push([0,j,0]);for(let i=1;i<r;i++)boundary.push([i,s-1,1]);for(let j=s-2;j>=0;j--)boundary.push([r-1,j,2]);for(let i=r-2;i>=1;i--)boundary.push([i,0,3]);
 let I=boundary.map((v,i)=>i);for(let j=I.length-1;j>0;j--){let i=rnd(j+1);[I[i],I[j]]=[I[j],I[i]]}let selected=new Set(I.slice(0,want)),side=[];
 function runs(A){let Q=A.filter(Boolean);return Q.reduce((s,v,i)=>s+(v.in!==Q[(i+Q.length-1)%Q.length].in),0)}
 for(let k=0;k<boundary.length;k++)if(selected.has(k)){let[i,j,d]=boundary[k],u=at(i,j),x='o'+old.length;ck(!ports[u][d]);let ok=[];for(let b of[false,true]){ports[u][d]={in:b,w:x};if(runs(ports[u])<=2)ok.push(b)}ck(ok.length);let b=ok[rnd(ok.length)];ports[u][d]={in:b,w:x};old.push(x);side.push(b?0:1);rot[x]=[name(i,j,b?'-':'+')];comp.push([x,name(i,j,b?'-':'+')])}
 if(!side.includes(0)||!side.includes(1))return null;
 for(let u=0;u<V.length;u++){let[i,j]=V[u],Q=ports[u].filter(Boolean),z=Q.findIndex((v,k)=>v.in&&!Q[(k+Q.length-1)%Q.length].in);if(z<0)z=0;Q=Q.slice(z).concat(Q.slice(0,z));let A=Q.filter(v=>v.in).map(v=>v.w),B=Q.filter(v=>!v.in).map(v=>v.w);ck(runs(Q)<=2);rot[name(i,j,'-')]=A.concat(name(i,j,'+'));rot[name(i,j,'+')]=B.concat(name(i,j,'-'))}
 let B={old,match,comp,rot},q=auditBase(B);ck(!q.self.length);B.H=q.H;return{B,side}
}
function signedPolyPf(B,L,pairLimit=250000){
 let W=oldWalks(B,L,100000),stats={walks:W.count,trunc:+W.truncated,subsets:0,coefficients:0,negative:0,zero:0,positive:0,terms:0,cap:0};if(W.truncated)return{stats};let n=B.old.length,memo=new Map([[0,new Map([['',1]])]]),P=W.P.map(A=>A.map(L=>{let M=new Map;for(let p of L){let k=p.E.slice().sort((a,b)=>a-b).join(',');M.set(k,(M.get(k)||0)+1)}return M})),length=k=>k===''?0:k.split(',').length,mix=(a,b)=>a===''?b:b===''?a:a.split(',').concat(b.split(',')).map(Number).sort((a,b)=>a-b).join(',');
 function pf(m){if(memo.has(m))return memo.get(m);let S=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1),a=S[0],M=new Map;for(let j=1;j<S.length;j++){let b=S[j],Q=pf(m^(1<<a)^(1<<b));if(!Q)return null;for(let[k,c]of P[a][b])for(let[u,d]of Q){if(length(k)+length(u)>L)continue;let v=mix(k,u);M.set(v,(M.get(v)||0)+(j%2?1:-1)*c*d);if(++stats.terms>pairLimit){stats.cap++;return null}}}memo.set(m,M);return M}
 for(let m=1;m<1<<n;m++){let k=m.toString(2).split('1').length-1;if(k<4||k%2)continue;let M=pf(m);if(!M)break;stats.subsets++;for(let[k,c]of M){stats.coefficients++;stats[c<0?'negative':c>0?'positive':'zero']++;if(c<0)return{stats,negative:{B,m,k,c,L}}}}return{stats}
}
function complexCyclicSearch(mode='small'){
 let stats={stocks:0,complex:0,cyclic:0,nonpure:0,pruned:0,series:{},monomials:{},weighted:0,attempt:0},examples=[],bad=[];
 for(let i=0;i<(mode==='small'?120:1000);i++){let r=2+rnd(mode==='small'?3:4),s=2+rnd(mode==='small'?3:4),X=cyclicManhattan(r,s,rnd(2),rnd(2),Math.min(i%4===0?6:8,2*r+2*s-4));stats.attempt++;if(!X||!X.B.H.length)continue;let B=X.B,D=literalData(B),drop=new Set;for(let [p,q]of B.match)if(!D.desc.get(p).length||!D.desc.get(q).length||!B.old.some(x=>D.reach.get(x).has(p))||!B.old.some(x=>D.reach.get(x).has(q)))drop.add(p),drop.add(q);if(drop.size){stats.pruned+=drop.size/2;let G={old:B.old,comp:B.comp.filter(e=>!e.some(v=>drop.has(v))),match:B.match.filter(e=>!e.some(v=>drop.has(v))),rot:Object.fromEntries(Object.entries(B.rot).filter(([v])=>!drop.has(v)).map(([v,A])=>[v,A.filter(u=>!drop.has(u))]))},q=auditBase(G);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(B.H));G.H=q.H;B=G}let cyc=!arcDataAny(B).acyclic;if(!cyc)continue;stats.cyclic++;let Z=literalData(B),complex=B.match.flat().some(v=>B.comp.filter(([a,b])=>a===v&&Z.reach.get(Z.mt.get(b)).has(v)||b===v&&Z.reach.get(Z.mt.get(a)).has(v)).length>1);if(!complex)continue;ck(!simpleCycleData(B));stats.complex++;if(i%3===0){let T=solveSmall(3,[[0,1],[0,2],[1,2]]).B,Q=glueBase(B,T,rnd(B.old.length),0,1);if(Q)B=Q}stats.nonpure+=+!bipColor(B.old.length,B.H);stats.stocks++;
 for(let j=0;j<2;j++){let w=j?B.comp.map(e=>1+rnd(4)):null,Q=pfSeries(B,mode==='small'?32:56,w);stats.weighted++;for(let[k,v]of Object.entries(Q.stats))stats.series[k]=(stats.series[k]||0)+v;if(Q.negative){bad.push(Q.negative);return{stats,examples,bad}}}
 if(i%4===0&&B.old.length<=7){let Q=signedPolyPf(B,mode==='small'?12:16);for(let[k,v]of Object.entries(Q.stats))stats.monomials[k]=(stats.monomials[k]||0)+v;if(Q.negative){bad.push(Q.negative);return{stats,examples,bad}}}
 if(examples.length<4)examples.push({B,r,s,side:X.side})
 }return{stats,examples,bad}
}


function supportSearch(mode='small'){
 let stats={stocks:0,nonpure:0,subsets:0,matchingFeasible:0,pfNonzero:0,matchingButZeroTruncated:0,noMatchingNoPf:0,extraPf:0,attempt:0},examples=[],bad=[];
 for(let i=0;i<(mode==='small'?300:3000);i++){stats.attempt++;let r=2+rnd(3),s=2+rnd(3),X=cyclicManhattan(r,s,rnd(2),rnd(2),Math.min(8,2*r+2*s-4));if(!X||!X.B.H.length)continue;let B=X.B,D=literalData(B),drop=new Set;for(let[p,q]of B.match)if(!D.desc.get(p).length||!D.desc.get(q).length||!B.old.some(x=>D.reach.get(x).has(p))||!B.old.some(x=>D.reach.get(x).has(q)))drop.add(p),drop.add(q);if(drop.size){let G={old:B.old,comp:B.comp.filter(e=>!e.some(v=>drop.has(v))),match:B.match.filter(e=>!e.some(v=>drop.has(v))),rot:Object.fromEntries(Object.entries(B.rot).filter(([v])=>!drop.has(v)).map(([v,A])=>[v,A.filter(u=>!drop.has(u))]))},q=auditBase(G);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(B.H));G.H=q.H;B=G}
 let Z=literalData(B),complex=B.match.flat().some(v=>B.comp.filter(([a,b])=>a===v&&Z.reach.get(Z.mt.get(b)).has(v)||b===v&&Z.reach.get(Z.mt.get(a)).has(v)).length>1);if(!complex||B.match.length>16)continue;if(i%3===0){let T=solveSmall(3,[[0,1],[0,2],[1,2]]).B,Q=glueBase(B,T,rnd(B.old.length),0,1);if(Q)B=Q}stats.stocks++;stats.nonpure+=+!bipColor(B.old.length,B.H);let P=pfSeriesAll(B,mode==='small'?36:64,B.comp.map(e=>1+rnd(3))),oracle=originalMatchingOracle(B),n=B.old.length;for(let m=0;m<1<<n;m++){let c=m.toString(2).split('1').length-1;if(c%2)continue;stats.subsets++;let M=oracle(m),F=P.pf(m),l=F.findIndex(x=>x!==0n);stats.matchingFeasible+=+M;stats.pfNonzero+=+(l>=0);stats.matchingButZeroTruncated+=+(M&&l<0);stats.noMatchingNoPf+=+(!M&&l<0);if(!M&&l>=0){stats.extraPf++;bad.push({B,m,l,coeff:String(F[l]),F:F.map(String)});return{stats,bad,examples}}}if(examples.length<3)examples.push({B})
 }return{stats,bad,examples}
}



function productiveLocal(B){
 let D=literalData(B),drop=new Set;for(let [a,b]of B.match)if(!D.desc.get(a).length||!D.desc.get(b).length||!B.old.some(x=>D.reach.get(x).has(a))||!B.old.some(x=>D.reach.get(x).has(b)))drop.add(a),drop.add(b);
 if(!drop.size)return B;let G={old:B.old,comp:B.comp.filter(e=>!e.some(v=>drop.has(v))),match:B.match.filter(e=>!e.some(v=>drop.has(v))),rot:Object.fromEntries(Object.entries(B.rot).filter(([v])=>!drop.has(v)).map(([v,A])=>[v,A.filter(u=>!drop.has(u))]))},q=auditBase(G);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(B.H),'productive deletion');G.H=q.H;return G;
}
function physicalFaces(rot){let seen=new Set,F=[];for(let[v,A]of Object.entries(rot))for(let w of A){let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,L=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);L.push(a);let Q=rot[b],c=Q[(Q.indexOf(a)+1)%Q.length];a=b;b=c}while(a+'>'+b!==k);F.push(L)}return F}
function orbitPortData(B){
 let D=literalData(B),V=B.match.flat(),owner=new Map,side=new Map,O=[];for(let v of V)if(!owner.has(v)){let C=V.filter(u=>D.reach.get(v).has(u)&&D.reach.get(u).has(v)),mates=C.map(u=>D.mt.get(u)),k=O.length;ck(mates.every(u=>!C.includes(u)));for(let u of C){owner.set(u,k);side.set(u,0)}for(let u of mates){owner.set(u,k);side.set(u,1)}O.push({C,mates,ports:[],internal:[],rot:{},match:[],comp:[]})}
 let X=[],near=new Map;for(let[e,[a,b]]of B.comp.entries()){
 let i=owner.get(a),j=owner.get(b);if(i!==undefined&&i===j){ck(side.get(a)!==side.get(b),'internal comparison opposite orbit sides');O[i].internal.push(e);O[i].comp.push([a,b]);continue}
 let k=X.length,R=[];for(let[v,u,idx]of[[a,b,i],[b,a,j]])if(idx!==undefined){let p='p'+k+':'+R.length+'@'+idx,port={p,v,u,e,k,idx,side:side.get(v)};O[idx].ports.push(port);O[idx].comp.push([v,p]);near.set(v+'>'+u,p);R.push({idx,p})}else{ck(B.old.includes(v));R.push({old:B.old.indexOf(v)})}X.push({e,k,ends:R})}
 for(let[a,b]of B.match){let i=owner.get(a);ck(i===owner.get(b));O[i].match.push([a,b]);}
 for(let[i,S]of O.entries()){let all=S.C.concat(S.mates),ps=S.ports.map(q=>q.p),pm=new Map(S.ports.map(q=>[q.p,q]));for(let v of all)S.rot[v]=B.rot[v].map(u=>owner.get(u)===i?u:near.get(v+'>'+u));for(let q of S.ports)S.rot[q.p]=[q.v];ck(Object.values(S.rot).every(A=>A.every(v=>v!==undefined)));let F=physicalFaces(S.rot),T=F.filter(A=>ps.every(p=>A.includes(p)));ck(ps.length&&T.length===1,'all productive SCC ports lie in one outer physical face');let order=T[0].filter(u=>pm.has(u));ck(order.length===ps.length&&new Set(order).size===ps.length);S.ports=order.map(p=>pm.get(p));S.old=order;S.idx=new Map(order.map((p,j)=>[p,j]));S.oracle=originalMatchingOracle(S);let q=auditBase(S);ck(!q.self.length&&q.H.every(([a,b])=>S.ports[a].side!==S.ports[b].side)&&q.H.length===S.ports.filter(p=>p.side===0).length*S.ports.filter(p=>p.side===1).length,'actual local orbit pure complete reach');S.H=q.H;for(let q of S.ports){let a=X[q.k].ends.find(a=>a.p===q.p);a.j=S.idx.get(q.p)}}
 return{O,X,D,owner,side};
}
function pfModMatrix(Q,p){let memo=new Map([[0,1]]);function pf(m){if(memo.has(m))return memo.get(m);let a=31-Math.clz32(m&-m),L=m^(1<<a),s=0,sg=1;for(let j=a+1;j<Q.length;j++)if(L>>j&1){s=(s+sg*Q[a][j]*pf(L^(1<<j)))%p;sg=-sg}s=(s+p)%p;memo.set(m,s);return s}return pf}
function orbitLocalNumeric(B,A,w,p,stats){let iv=modInvArray(p),D=A.D;for(let S of A.O){let V=S.C.concat(S.mates),idx=new Map(V.map((v,i)=>[v,i])),M=V.map((v,i)=>V.map((u,j)=>+(i===j)));for(let e of S.internal){let[a,b]=B.comp[e];for(let[u,v]of[[a,D.mt.get(b)],[b,D.mt.get(a)]]){u=idx.get(u);v=idx.get(v);M[u][v]=(M[u][v]+p-w[e])%p}}let I=invertMod(M,p,iv);if(!I)return false;S.Q=S.ports.map(a=>S.ports.map(b=>I[idx.get(D.mt.get(a.v))][idx.get(b.v)]));ck(S.Q.every((A,i)=>A.every((q,j)=>q===S.Q[j][i])),'local response symmetry');S.pf=pfModMatrix(S.Q,p);for(let j=0;j<S.Q.length;j++){let L=S.Q.map((_,k)=>k);L.splice(j,0,j);if(L.length%2)L.splice(L.length-1===j+1?0:L.length-1,1);if(L.length>=2&&L.filter(x=>x===j).length>=2){let Q=L.map(a=>L.map(b=>S.Q[a][b]));ck(pfModMatrix(Q,p)((1<<L.length)-1)===0,'adjacent repeated local port Pf zero');stats.duplicateChecks++}}}return true}
function globalNumericPf(B,D,w,p){let iv=modInvArray(p),V=[...D.mt.keys()],idx=new Map(V.map((v,i)=>[v,i])),M=V.map((v,i)=>V.map((u,j)=>+(i===j)));for(let[e,[a,b]]of B.comp.entries())for(let[u,v]of[[a,D.mt.get(b)],[b,D.mt.get(a)]]){u=idx.get(u);v=idx.get(v);M[u][v]=(M[u][v]+p-w[e])%p}let I=invertMod(M,p,iv);if(!I)return null;return pfModMatrix(B.old.map(a=>B.old.map(b=>I[idx.get(a)][idx.get(D.mt.get(b))])),p)}
function rawPairAudit(A,masks,oldmask,stats,limit=20){
 let O=A.O,L=O.map((S,i)=>{let Q=[],M=masks[i],E=[];function rec(m,par){if(!m){Q.push({E:E.slice(),par});return}let a=31-Math.clz32(m&-m),M=m^(1<<a),jpar=0;for(let j=a+1;j<S.ports.length;j++)if(M>>j&1){if(S.ports[a].side!==S.ports[j].side){E.push([a,j]);rec(M^(1<<j),par^jpar);E.pop()}jpar^=1}}rec(M,0);return Q});if(L.some(Q=>!Q.length))return;let local=new Map;function key(e){return e.old!==undefined?'o:'+e.old:'p:'+e.idx+':'+e.j}let ext=new Map;for(let e of A.X){let[a,b]=e.ends,sel=a.old!==undefined?!!(oldmask>>a.old&1):!!(masks[a.idx]>>a.j&1),selb=b.old!==undefined?!!(oldmask>>b.old&1):!!(masks[b.idx]>>b.j&1);if(a.old!==undefined)sel=selb;if(b.old!==undefined)selb=sel;if(!sel)continue;ck(sel===selb);let u=key(a),v=key(b);ck(!ext.has(u)&&!ext.has(v));ext.set(u,v);ext.set(v,u)}
 let count=0;function rec(i,par){if(count>=limit)return;if(i<O.length){for(let Q of L[i]){for(let[a,b]of Q.E){local.set('p:'+i+':'+a,'p:'+i+':'+b);local.set('p:'+i+':'+b,'p:'+i+':'+a)}rec(i+1,par^Q.par);for(let[a,b]of Q.E){local.delete('p:'+i+':'+a);local.delete('p:'+i+':'+b)}}return}let seen=new Set,E=[];for(let v of ext.keys())if(v.startsWith('o:')&&!seen.has(v)){let u=ext.get(v),blocks=new Set;seen.add(v);while(!u.startsWith('o:')){ck(!seen.has(u)&&local.has(u));let i=Number(u.split(':')[1]),w=local.get(u);ck(!blocks.has(i),'macro path visits actual SCC orbit once');blocks.add(i);seen.add(u);seen.add(w);u=ext.get(w)}ck(!seen.has(u)&&u!==v);seen.add(u);let a=Number(v.slice(2)),b=Number(u.slice(2));E.push(a<b?[a,b]:[b,a])}ck(seen.size===ext.size,'no closed macro component');let pt=0;for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)pt^=+cross(...E[i],...E[j]);ck(pt===par,'exact local-global cyclic chord parity');count++;stats.rawConfigs++;stats.rawPaths+=E.length}
 rec(0,0);
}
function gluingAudit(B,A,w,p){let stats={subsets:0,tensorPfEqual:0,tensorMatchingEqual:0,duplicateChecks:0,edgeSelections:0,validEven:0,localNonzero:0,rawConfigs:0,rawPaths:0,zeroPf:0},P=globalNumericPf(B,A.D,w,p);if(!P||!orbitLocalNumeric(B,A,w,p,stats))return null;let n=B.old.length,O=A.O,X=A.X,ans=Array(1<<n).fill(0),feasible=Array(1<<n).fill(false),masks=O.map(o=>0),auditCount=0;let oracle=originalMatchingOracle(B);
 function rec(i,oldmask,z){if(i===X.length){stats.edgeSelections++;if(masks.some(m=>m.toString(2).split('1').length%2===0))return;stats.validEven++;let q=z,ok=true;for(let k=0;k<O.length;k++){q=q*O[k].pf(masks[k])%p;if(!O[k].oracle(masks[k]))ok=false}ans[oldmask]=(ans[oldmask]+q)%p;feasible[oldmask]||=ok;stats.localNonzero+=+(q!==0);if(auditCount<30&&masks.some(m=>m.toString(2).split('1').length>=5)&&q!==0){rawPairAudit(A,masks,oldmask,stats,20);auditCount++}return}
 rec(i+1,oldmask,z);let E=X[i],old=oldmask;for(let a of E.ends)if(a.old!==undefined){if(old>>a.old&1)return;old|=1<<a.old}for(let a of E.ends)if(a.idx!==undefined)masks[a.idx]^=1<<a.j;rec(i+1,old,z*w[E.e]%p);for(let a of E.ends)if(a.idx!==undefined)masks[a.idx]^=1<<a.j}
 rec(0,0,1);for(let m=0;m<1<<n;m++)if(m.toString(2).split('1').length%2===1){let a=P(m);ck(a===ans[m],'raw full SCC tensor equality for actual Pf over finite field');ck(oracle(m)===feasible[m],'exact physical matching support via orbit tensor');stats.subsets++;stats.tensorPfEqual++;stats.tensorMatchingEqual++;stats.zeroPf+=+(a===0)}return stats
}
function sccGluingPacket(mode='small'){
 let stats={stocks:0,nonpure:0,complex:0,cyclic:0,orbits:0,ports:0,interEdges:0,attempt:0,singular:0,skipped:0,maxInter:0,maxPorts:0,replay:{}},data=[],seen=new Set;
 function add(raw){if(!raw||raw.old.length>10||!raw.H?.length)return;stats.attempt++;let B=productiveLocal(raw),A=orbitPortData(B),key=JSON.stringify([B.old.length,B.match,B.comp,B.rot]);if(seen.has(key))return;seen.add(key);if(A.X.length>18||A.O.some(S=>S.ports.length>15)){stats.skipped++;return}let p=1009,Q=null,w;for(let k=0;k<10;k++){w=B.comp.map(e=>1+rnd(p-1));Q=gluingAudit(B,A,w,p);if(Q)break;stats.singular++}ck(Q);stats.stocks++;let np=!bipColor(B.old.length,B.H),cyc=A.O.some(S=>S.C.length>1),complex=A.O.some(S=>S.C.length>1&&S.internal.length>S.C.length);stats.nonpure+=+np;stats.cyclic+=+cyc;stats.complex+=+complex;stats.orbits+=A.O.length;stats.ports+=A.O.reduce((s,o)=>s+o.ports.length,0);stats.interEdges+=A.X.length;stats.maxInter=Math.max(stats.maxInter,A.X.length);stats.maxPorts=Math.max(stats.maxPorts,...A.O.map(o=>o.ports.length));for(let[k,v]of Object.entries(Q))stats.replay[k]=(stats.replay[k]||0)+v;if(data.length<5&&(np||complex))data.push({B,w,orbits:A.O.map(S=>({C:S.C,mates:S.mates,ports:S.ports,internal:S.internal})),inter:A.X,stats:Q})}
 let tri=solveSmall(3,[[0,1],[0,2],[1,2]]).B,C=alternationCycle(2).B;add(C);add(tri);add(glueBase(C,C,0,0,1));add(glueBase(C,tri,0,0,1));
 for(let i=0;i<(mode==='small'?20:130);i++){let r=2+rnd(3),s=2+rnd(3),X=cyclicManhattan(r,s,rnd(2),rnd(2),Math.min(i%3?6:8,2*r+2*s-4));if(!X)continue;add(X.B);if(i%2===0){let B=glueBase(X.B,tri,rnd(X.B.old.length),0,1);if(B)add(B)}if(i%4===0){let B=glueBase(X.B,C,rnd(X.B.old.length),0,1);if(B)add(B)}}
 for(let n=2;n<=(mode==='small'?3:4);n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let m=1;m<1<<E.length;m++){let H=E.filter((_,i)=>m>>i&1);if(!jordanOK(n,H))continue;let q=solveSmall(n,H);if(q.price!==null)add(q.B)}}
 return{stats,data};
}


function supportAfterDelete(B,bank=-1,edge=-1){let drop=new Set(bank<0?[]:B.match[bank]),M=B.match.filter((_,i)=>i!==bank),C=B.comp.filter((e,i)=>i!==edge&&!e.some(v=>drop.has(v))),D=literalData({old:B.old,comp:C,match:M});return B.H.map(([a,b])=>D.reach.get(B.old[a]).has(D.mt.get(B.old[b])))}
function essentialBankHall(B){let R=B.match.map((_,i)=>supportAfterDelete(B,i).map((x,j)=>x?-1:j).filter(j=>j>=0)),adj=R,mate=Array(B.H.length).fill(-1),m=0;for(let i=0;i<R.length;i++){let seen=new Set;function dfs(u){for(let a of adj[u])if(!seen.has(a)){seen.add(a);if(mate[a]<0||dfs(mate[a])){mate[a]=u;return true}}return false}m+=+dfs(i)}return{m,R,mate}}
function actualDeleteComp(B,i){let e=B.comp[i],G={old:B.old,match:B.match,comp:B.comp.filter((_,j)=>i!==j),rot:Object.fromEntries(Object.entries(B.rot).map(([v,L])=>[v,e[0]===v?L.filter(u=>u!==e[1]):e[1]===v?L.filter(u=>u!==e[0]):L])),H:B.H};return productiveLocal(G)}
function edgeMinStock(B){B=productiveLocal(B);for(let a=0;a<B.comp.length;){if(supportAfterDelete(B,-1,a).every(Boolean)){B=actualDeleteComp(B,a);a=0}else a++}let q=auditBase(B);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(B.H));return B}
function thinCount(B){let count=0;for(let [a,b]of B.match)for(let[u,v]of[[a,b],[b,a]]){let U=B.rot[u].filter(x=>x!==v),V=B.rot[v].filter(x=>x!==u);if(U.length===1&&!(B.old.includes(U[0])&&V.some(x=>B.old.includes(x))))count++}return count}
function thinContractOnce(B){
 for(let k=0;k<B.match.length;k++)for(let[u,v]of[B.match[k],B.match[k].slice().reverse()]){let U=B.rot[u].filter(x=>x!==v),V=B.rot[v].filter(x=>x!==u);if(U.length!==1||!V.length)continue;let a=U[0];if(B.old.includes(a)&&V.some(b=>B.old.includes(b)))continue;if(V.includes(a)||V.some(b=>b===u||b===v))throw Error('self thin productive');let existing=new Set(B.rot[a]),j=B.rot[v].indexOf(u);V=B.rot[v].slice(j+1).concat(B.rot[v].slice(0,j));let G={old:B.old,match:B.match.filter((_,i)=>i!==k),comp:B.comp.filter(e=>!e.includes(u)&&!e.includes(v)),rot:Object.fromEntries(Object.entries(B.rot).filter(([x])=>x!==u&&x!==v).map(([x,L])=>[x,L.slice()])),H:B.H};G.rot[a]=G.rot[a].flatMap(x=>x===u?V.filter(b=>!existing.has(b)): [x]);for(let b of V){if(!existing.has(b)){G.comp.push([a,b]);G.rot[b]=G.rot[b].map(x=>x===v?a:x)}else G.rot[b]=G.rot[b].filter(x=>x!==v)}
 let q;try{q=auditBase(G)}catch(e){ // reversed splicing if rotation convention
  G.rot[a]=B.rot[a].flatMap(x=>x===u?V.filter(b=>!existing.has(b)).reverse():[x]);q=auditBase(G)}
 ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(B.H),'actual thin contraction support');return G
 }return null
}
function reducedMinStock(B){B=edgeMinStock(B);while(true){let C=thinContractOnce(B);if(!C)return B;B=edgeMinStock(C)}}
function essentialHallSearch(mode='small'){
 let stats={stocks:0,rawHallFail:0,minHallFail:0,reducedHallFail:0,thinBefore:0,thinAfter:0,nonpure:0,exactSmall:0,exactHallFail:0,maxDeficit:0,rankFail:0},bad=[],seen=new Set;
 function add(raw,exact=false){if(!raw||raw.old.length>10||!raw.H?.length||raw.match.length>30)return;let key=JSON.stringify([raw.old.length,raw.match,raw.comp,raw.rot]);if(seen.has(key))return;seen.add(key);stats.stocks++;let B=productiveLocal(raw),R0=essentialBankHall(B),C=edgeMinStock(B),R=essentialBankHall(C),D=reducedMinStock(C),Q=essentialBankHall(D),thin=thinCount(D);stats.rawHallFail+=+(R0.m<B.match.length);stats.minHallFail+=+(R.m<C.match.length);stats.reducedHallFail+=+(Q.m<D.match.length);stats.thinBefore+=thinCount(C);stats.thinAfter+=thin;stats.nonpure+=+!bipColor(D.old.length,D.H);if(exact){stats.exactSmall++;stats.exactHallFail+=+(R0.m<B.match.length)}let gap=D.match.length-Q.m;stats.maxDeficit=Math.max(stats.maxDeficit,gap);if(gap&&bad.length<8)bad.push({B:D,t:D.match.length,rank:Q.m,H:D.H,R:Q.R,thin})}
 for(let n=2;n<=(mode==='small'?4:5);n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let m=1;m<1<<E.length;m++){if(n===5&&m%4!==0)continue;let H=E.filter((_,i)=>m>>i&1);if(!jordanOK(n,H))continue;let q=solveSmall(n,H);if(q.price!==null)add(q.B,true)}}
 let tri=solveSmall(3,[[0,1],[0,2],[1,2]]).B,C=alternationCycle(2).B;for(let r=2;r<=4;r++)add(alternationCycle(r).B);add(glueBase(C,C,0,0,1));add(glueBase(C,tri,0,0,1));
 for(let i=0;i<(mode==='small'?40:1000);i++){let r=2+rnd(3),s=2+rnd(3),X=cyclicManhattan(r,s,rnd(2),rnd(2),Math.min(i%3?6:8,2*r+2*s-4));if(!X)continue;add(X.B);if(i%2===0)add(glueBase(X.B,tri,rnd(X.B.old.length),0,1));if(i%4===0)add(glueBase(X.B,C,rnd(X.B.old.length),0,1))}
 return{stats,bad};
}

function bankScaleRank(B,p=1009){let D=literalData(B),V=[...D.mt.keys()],idx=new Map(V.map((u,i)=>[u,i])),iv=modInvArray(p),w=B.comp.map(e=>1+rnd(p-1)),M=V.map((u,i)=>V.map((v,j)=>+(i===j)));for(let[e,[a,b]]of B.comp.entries())for(let[u,v]of[[a,D.mt.get(b)],[b,D.mt.get(a)]])M[idx.get(u)][idx.get(v)]=(M[idx.get(u)][idx.get(v)]+p-w[e])%p;let I=invertMod(M,p,iv);if(!I)return null;let F=B.old.map(x=>I[idx.get(x)]),J=B.H.map(([i,j])=>B.comp.map(([a,b],e)=>((F[i][idx.get(a)]*F[j][idx.get(b)]+F[i][idx.get(b)]*F[j][idx.get(a)])%p)*w[e]%p)),K=B.match.map(([a,b])=>B.comp.map((e,i)=>e.includes(a)||e.includes(b)?i:-1).filter(i=>i>=0)),A=J.map(L=>K.map(E=>E.reduce((s,e)=>(s+L[e])%p,0)));return{bank:rankMod(A,p,iv),edge:rankMod(J,p,iv),t:B.match.length,c:B.comp.length,m:B.H.length}}
function optionalHall(B){let D=literalData(B),adj=B.match.map(([a,b])=>B.H.map(([i,j],k)=>(D.reach.get(B.old[i]).has(a)&&D.reach.get(B.old[j]).has(b)||D.reach.get(B.old[i]).has(b)&&D.reach.get(B.old[j]).has(a))?k:-1).filter(k=>k>=0)),mate=new Map,m=0;for(let i=0;i<adj.length;i++){let S=new Set;function dfs(i){for(let j of adj[i])if(!S.has(j)){S.add(j);if(!mate.has(j)||dfs(mate.get(j))){mate.set(j,i);return true}}return false}m+=+dfs(i)}return{m,adj,mate:[...mate]}}
function rankEssentialPacket(mode='small'){
 let stats={stocks:0,nonpure:0,exact:0,failedBank:0,failedEdge:0,failedOptionalHall:0,t:0,c:0,m:0,bankRank:0,edgeRank:0,minDefBank:999,maxDefBank:0,maxDefEdge:0},bad=[],seen=new Set;
 function add(raw,exact=false){if(!raw||raw.old.length>10||!raw.H?.length||raw.match.length>30)return;let B=reducedMinStock(raw),key=JSON.stringify([B.old.length,B.match,B.comp,B.rot]);if(seen.has(key))return;seen.add(key);if(exact)stats.exact++;stats.nonpure+=+!bipColor(B.old.length,B.H);let ranks=[];for(let z=0;z<3;z++){let q=bankScaleRank(B);if(q)ranks.push(q)}if(!ranks.length)return;let Q={...ranks[0],bank:Math.max(...ranks.map(x=>x.bank)),edge:Math.max(...ranks.map(x=>x.edge))},O=optionalHall(B);stats.stocks++;let db=Q.t-Q.bank,de=Q.c-Q.t-Q.edge;stats.failedBank+=+(db>0);stats.failedEdge+=+(de>0);stats.failedOptionalHall+=+(O.m<Q.t);stats.t+=Q.t;stats.c+=Q.c;stats.m+=Q.m;stats.bankRank+=Q.bank;stats.edgeRank+=Q.edge;stats.minDefBank=Math.min(stats.minDefBank,db);stats.maxDefBank=Math.max(stats.maxDefBank,db);stats.maxDefEdge=Math.max(stats.maxDefEdge,de);if((db||de||O.m<Q.t)&&bad.length<8)bad.push({B,Q,O,exact})}
 for(let n=2;n<=(mode==='small'?4:5);n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let m=1;m<1<<E.length;m++){if(n===5&&m%4!==0)continue;let H=E.filter((_,i)=>m>>i&1);if(!jordanOK(n,H))continue;let q=solveSmall(n,H);if(q.price!==null)add(q.B,true)}}
 let tri=solveSmall(3,[[0,1],[0,2],[1,2]]).B,C=alternationCycle(2).B;for(let r=2;r<=4;r++)add(alternationCycle(r).B,true);add(glueBase(C,C,0,0,1));add(glueBase(C,tri,0,0,1));
 for(let i=0;i<(mode==='small'?40:500);i++){let r=2+rnd(3),s=2+rnd(3),X=cyclicManhattan(r,s,rnd(2),rnd(2),Math.min(i%3?6:8,2*r+2*s-4));if(!X)continue;add(X.B);if(i%2===0)add(glueBase(X.B,tri,rnd(X.B.old.length),0,1));if(i%4===0)add(glueBase(X.B,C,rnd(X.B.old.length),0,1))}
 return{stats,bad}
}
function canonicalizeOrbitStock(raw){
 let B=productiveLocal(raw),A=orbitPortData(B),portToPole=new Map,rot={},match=[],comp=[],P=[];
 for(let [i,S]of A.O.entries()){
  let p=S.ports,start=p.findIndex((q,j)=>q.side===1&&p[(j+p.length-1)%p.length].side===0);ck(start>=0);p=p.slice(start).concat(p.slice(0,start));let G=[];
  for(let x of p){if(x.side===1&&(!G.length||G.at(-1).at(-1).side===0))G.push([]);G.at(-1).push(x)}let r=G.length,N=G.map((_,j)=>"z"+i+":"+j);for(let j=0;j<r;j++){let u=N[j];match.push([u+"+",u+"-"]);let D=G[j];for(let x of D)portToPole.set(x.p,u+(x.side===1?"-":"+"));P.push({u,D,L:r>1?N[(j+r-1)%r]+"+":null,R:r>1?N[(j+1)%r]+"-":null});if(r>1)comp.push([u+"+",N[(j+1)%r]+"-"])}
 }
 for(let x of A.X){let ends=x.ends.map(e=>e.old!==undefined?B.old[e.old]:portToPole.get(e.p));comp.push(ends)}
 const ph=q=>q.old!==undefined?B.old[q.old]:portToPole.get(q.p);let eMap=new Map(A.X.map(e=>[e.e,e]));
 for(let x of B.old)rot[x]=B.rot[x].map(v=>{let e=B.comp.findIndex(a=>a.includes(x)&&a.includes(v)),q=eMap.get(e);ck(q);return ph(q.ends.find(z=>z.old===undefined))});
 for(let {u,D,L,R}of P){let q=x=>ph(A.X[x.k].ends.find(e=>e.p!==x.p));rot[u+"-"]=(L?[L]:[]).concat(D.filter(x=>x.side===1).map(q),u+"+");rot[u+"+"]=D.filter(x=>x.side===0).map(q).concat(R?[R]:[],u+"-")}
 let C={old:B.old,match,comp,rot};let Q=auditBase(C);ck(!Q.self.length&&JSON.stringify(Q.H)===JSON.stringify(B.H),'SCC canonical replacement actual retains H');C.H=Q.H;return C
}
function canonicalRankSearch(mode='small'){
 let st={stocks:0,nonpure:0,cores:0,oldPaid:0,paid:0,removed:0,rankDef:0,tDef:0,hallDef:0,origDef:0,maxRankDef:0},bad=[],seen=new Set;
 function add(raw){if(!raw||!raw.H?.length||raw.old.length>14)return;let B=reducedMinStock(raw),C=canonicalizeOrbitStock(B);C=reducedMinStock(C);let key=JSON.stringify([C.old,C.match,C.comp,C.rot]);if(seen.has(key))return;seen.add(key);let q=bankScaleRank(C),old=bankScaleRank(B);if(!q||!old)return;st.stocks++;st.nonpure+=+!bipColor(C.old.length,C.H);st.cores+=orbitPortData(C).O.length;st.oldPaid+=B.match.length;st.paid+=C.match.length;st.removed+=B.match.length-C.match.length;st.origDef+=+(old.edge<old.c-old.t);let vals=[q];for(let i=0;i<2;i++){let x=bankScaleRank(C);if(x)vals.push(x)}q.edge=Math.max(...vals.map(x=>x.edge));let O=optionalHall(C),d=q.c-q.t-q.edge;st.rankDef+=+(d>0);st.tDef+=+(q.edge<q.t);st.hallDef+=+(O.m<q.t);st.maxRankDef=Math.max(st.maxRankDef,d);if((d||q.edge<q.t||O.m<q.t)&&bad.length<10)bad.push({B,C,q,O})}
 let tri=solveSmall(3,[[0,1],[0,2],[1,2]]).B,C=alternationCycle(2).B;
 for(let i=0;i<(mode==='small'?40:600);i++){let X=cyclicManhattan(2+rnd(3),2+rnd(3),rnd(2),rnd(2),8);if(!X)continue;add(X.B);if(i%2===0)add(glueBase(X.B,tri,rnd(X.B.old.length),0,1));if(i%4===0)add(glueBase(X.B,C,rnd(X.B.old.length),0,1))}
 return{st,bad}
}

function carrierPlane(B){
 let owner=new Map,sgn=new Map,vid=new Map,old=B.old,rot=new Map,edges=[],key=(a,b)=>a<b?a+"|"+b:b+"|"+a,idx=new Map;
 for(let x of old){owner.set(x,x);sgn.set(x,1)}
 for(let [i,[a,b]]of B.match.entries()){let v='s'+i;owner.set(a,v);owner.set(b,v);sgn.set(a,1);sgn.set(b,-1)}
 for(let[e,[a,b]]of B.comp.entries()){edges.push({u:owner.get(a),v:owner.get(b),su:sgn.get(a),sv:sgn.get(b),a,b});idx.set(key(a,b),e);ck(edges[e].u!==edges[e].v)}
 let after=(L,w)=>{let i=L.indexOf(w);ck(i>=0);return L.slice(i+1).concat(L.slice(0,i))};
 for(let x of old)rot.set(x,B.rot[x].map(y=>idx.get(key(x,y))));
 for(let[a,b]of B.match)rot.set(owner.get(a),after(B.rot[a],b).map(y=>idx.get(key(a,y))).concat(after(B.rot[b],a).map(y=>idx.get(key(b,y)))));
 let C=edges.length,ring=[],rim=[];
 for(let i=0;i<old.length;i++){let a=old[i],b=old[(i+1)%old.length],v='bd:'+i,e=edges.length;edges.push({u:a,v,ring:true},{u:v,v:b,ring:true});rot.set(v,[e,e+1]);ring.push(a,v);rim.push([e,e+1])}
 for(let i=0;i<old.length;i++){let x=old[i];rot.set(x,[rim[(i+old.length-1)%old.length][1],rim[i][0],...rot.get(x)])}
 let next=(v,e)=>edges[e].u===v?edges[e].v:edges[e].u,seen=new Set,faces=[],dual=edges.map(()=>[]);
 for(let[v,L]of rot)for(let e of L){let k=v+"@"+e;if(seen.has(k))continue;let f=[],a=v,b=e;do{let z=a+"@"+b;ck(!seen.has(z));seen.add(z);f.push([a,b]);dual[b].push(faces.length);let u=next(a,b),O=rot.get(u);b=O[(O.indexOf(b)+1)%O.length];a=u;}while(a!==v||b!==e);faces.push(f)}
 ck(faces.length===edges.length-rot.size+2,'actual contracted rotation Euler');
 ck(dual.every(z=>z.length===2));let outer=faces.findIndex(f=>f.length===ring.length&&f.every(([v,e])=>e>=C)&&new Set(f.map(([v,e])=>v)).size===ring.length);ck(outer>=0);
 return{owner,sgn,rot,edges,faces,dual,C,outer,old,next}
}
function actualDemandCarriers(B,G,D){
 let C=B.comp.length,R=[],stats={carrierEdges:0,carrierFaces:0,carrierCycles:0,faceTests:0,facesFilled:0,nonpureFilled:0};let marked=new Map;
 for(let[a,b]of B.H){let x=B.old[a],y=B.old[b],E=new Map;
  for(let[e,[u,v]]of B.comp.entries()){let f=D.reach.get(x).has(u)&&D.reach.get(D.mt.get(v)).has(D.mt.get(y)),g=D.reach.get(x).has(v)&&D.reach.get(D.mt.get(u)).has(D.mt.get(y));ck(!(f&&g),'unique orientation in demand carrier');if(f||g)E.set(e,G.owner.get(f?u:v))}
  // Check exact carrier connectivity and cycle dimension from comparison incidence.
  let V=new Set,adj=new Map;for(let[e,u]of E){let{u:p,v:q}=G.edges[e];V.add(p);V.add(q);for(let[a,b]of[[p,q],[q,p]]){let L=adj.get(a)||[];L.push(b);adj.set(a,L)}}let T=[x],vis=new Set(T);for(let p of T)for(let q of adj.get(p)||[])if(!vis.has(q)){vis.add(q);T.push(q)}ck(vis.has(y)&&vis.size===V.size,'carrier connected');let beta=E.size-V.size+1,found=0;
  for(let[f,W]of G.faces.entries()){if(f===G.outer)continue;stats.faceTests++;if(!W.every(([v,e])=>E.has(e)))continue;found++;if(!marked.has(f)){let z=Array(C).fill(0);for(let[v,e]of W)z[e]+=v===E.get(e)?1:-1;ck(z.every(k=>Math.abs(k)<=1));marked.set(f,{z,ab:[a,b]})}}
  ck(beta===found,'all ambient carrier face count equals actual carrier cycle rank');stats.carrierEdges+=E.size;stats.carrierFaces+=found;stats.carrierCycles+=beta;R.push(E)
 }
 stats.facesFilled=marked.size;return{R,marked,stats}
}
function facePrimitivePivot(B,G,A){let C=G.C,adj=G.faces.map(()=>[]),T=G.faces.map((_,i)=>i).filter(i=>!A.marked.has(i)),dist=new Map(T.map(i=>[i,0]));for(let[e,[f,g]]of G.dual.entries())if(f!==g){adj[f].push([g,e]);adj[g].push([f,e])}let parent=new Map;for(let f of T)for(let[g,e]of adj[f])if(!dist.has(g)){dist.set(g,dist.get(f)+1);parent.set(g,[f,e]);T.push(g)}ck(dist.size===G.faces.length);
 let F=T.filter(f=>A.marked.has(f)).map(f=>({f,e:parent.get(f)[1],...A.marked.get(f)}));ck(F.length===A.marked.size&&new Set(F.map(z=>z.e)).size===F.length);let tests=0;
 for(let [i,z]of F.entries()){ck(z.e<C&&Math.abs(z.z[z.e])===1);for(let j=0;j<i;j++){ck(z.z[F[j].e]===0,'unit triangular face pivot');tests++}}
 let reduce=v=>{let w=v.slice();for(let q of F){let k=w[q.e]*q.z[q.e];for(let j=0;j<C;j++)w[j]-=k*q.z[j]}ck(F.every(q=>w[q.e]===0));return w};
 // Verify every face vector satisfies all hidden and old incidence equalities.
 for(let q of F){let sum=new Map;for(let e=0;e<C;e++)if(q.z[e]){let {u,v,su,sv}=G.edges[e];sum.set(u,(sum.get(u)||0)+su*q.z[e]);sum.set(v,(sum.get(v)||0)+sv*q.z[e])}ck([...sum.values()].every(x=>x===0),'twisted face chain has zero incidence everywhere')}
 let coords=v=>{let w=v.slice(),out=[];for(let q of F){let k=w[q.e]*q.z[q.e];out.push(k);for(let j=0;j<C;j++)w[j]-=k*q.z[j]}return{w,out}};return{F,reduce,coords,tests}
}
function reprDemand(B,a,b,G,D,random=false){
 let V=B.old[a],T=D.mt.get(B.old[b]),adj=new Map;for(let[e,[u,v]]of B.comp.entries())for(let[x,y]of[[u,D.mt.get(v)],[v,D.mt.get(u)]]){let L=adj.get(x)||[];L.push([y,e]);adj.set(x,L)}
 let Q=[V],par=new Map([[V,null]]);for(let x of Q){if(x===T)break;let L=(adj.get(x)||[]).slice();if(random)for(let i=L.length-1;i>0;i--){let j=rnd(i+1);[L[i],L[j]]=[L[j],L[i]]}for(let[y,e]of L)if(!par.has(y)){par.set(y,[x,e]);Q.push(y)}}ck(par.has(T));let w=Array(B.comp.length).fill(0);for(let y=T;y!==V;){let[x,e]=par.get(y);w[e]++;y=x}return w
}
function physicalQuadRows(B,D){let n=B.old.length,H=B.H,m=H.length,idx=new Map(H.map(([a,b],i)=>[a+','+b,i])),ei=(a,b)=>idx.get(Math.min(a,b)+','+Math.max(a,b)),R=[],seen=new Set,bankChecks=0;
 for(let[p,q]of B.match){let A=B.old.map((x,i)=>D.reach.get(x).has(p)?i:-1).filter(i=>i>=0),C=B.old.map((x,i)=>D.reach.get(x).has(q)?i:-1).filter(i=>i>=0);ck(A.length&&C.length&&A.every(a=>!C.includes(a)));for(let a of A)for(let c of C){ck(ei(a,c)!==undefined);bankChecks++}for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=0;k<C.length;k++)for(let l=k+1;l<C.length;l++){let a=A[i],b=A[j],c=C[k],d=C[l],z=Array(m).fill(0);for(let u of[ei(a,c),ei(b,d)])z[u]++;for(let u of[ei(a,d),ei(b,c)])z[u]--;if(z.find(x=>x)<0)z=z.map(x=>-x);let key=z.join(',');if(!seen.has(key)){seen.add(key);R.push(z)}}}
 return{R,bankChecks}
}
function exactCarrierLatticeAudit(raw,trials=2){
 let B=productiveLocal(raw),D=literalData(B),G=carrierPlane(B),A=actualDemandCarriers(B,G,D),P=facePrimitivePivot(B,G,A),Q=physicalQuadRows(B,D),m=B.H.length,C=B.comp.length,t=B.match.length,F=P.F.length,actual=B.H.map(([a,b])=>reprDemand(B,a,b,G,D)),rep=actual.map(P.reduce);
 for(let z of Q.R){let v=Array(C).fill(0);for(let i=0;i<m;i++)if(z[i])for(let j=0;j<C;j++)v[j]+=z[i]*rep[i][j];ck(v.every(x=>x===0),'physical bank quad maps exactly zero after primitive integral face reduction')}
 let altChecks=0;for(let [i,[a,b]]of B.H.entries())for(let k=0;k<trials;k++){let w=P.reduce(reprDemand(B,a,b,G,D,true));ck(w.every((x,j)=>x===rep[i][j]),'independent path representatives exact integral coincidence');altChecks++}
 let Fsets=P.F.map(q=>A.R.map((E,i)=>G.faces[q.f].every(([v,e])=>E.has(e))?i:-1).filter(i=>i>=0)),hallDef=0,hallDef0=0,hallTests=0,Hmemo=new Map,p0=1009,iv0=modInvArray(p0),allCols=Fsets.map(L=>L.reduce((z,i)=>z|(1n<<BigInt(i)),0n));
 let offsets=Q.R.map(z=>{let v=Array(C).fill(0);for(let i=0;i<m;i++)if(z[i])for(let j=0;j<C;j++)v[j]+=z[i]*actual[i][j];let q=P.coords(v);ck(q.w.every(x=>x===0),'actual quad relation lies in exact face lattice');return q.out}),shiftOutside=0;
 for(let f=0;f<F;f++){let I=Fsets[f],rank0=rankMod(Q.R.map(z=>I.map(i=>(z[i]+p0)%p0)),p0,iv0),rank1=rankMod(Q.R.map((z,k)=>I.map(i=>(z[i]+p0)%p0).concat((offsets[k][f]%p0+p0)%p0)),p0,iv0);shiftOutside+=+(rank1>rank0)}
 ck(F<=16,'native face-Hall finite subset cap');
 for(let f=1;f<1<<F;f++){let U=0n,k=0,J=[];for(let i=0;i<F;i++)if(f>>i&1){U|=allCols[i];k++;J.push(i)}let I=B.H.map((_,i)=>((U>>BigInt(i))&1n)?i:-1).filter(i=>i>=0),r0=Hmemo.get(U);if(r0===undefined){r0=rankMod(Q.R.map(z=>I.map(i=>(z[i]+p0)%p0)),p0,iv0);Hmemo.set(U,r0)}let r=rankMod(Q.R.map((z,k)=>I.map(i=>(z[i]+p0)%p0).concat(J.map(j=>(offsets[k][j]%p0+p0)%p0))),p0,iv0);hallDef=Math.max(hallDef,k-r);hallDef0=Math.max(hallDef0,k-r0);hallTests++}
 let goal=C-t-hallDef,affRank=0;for(let tr=0;tr<4;tr++){let M=actual.map((z,i)=>{let w=z.map(x=>(x%p0+p0)%p0);for(let f=0;f<F;f++)if(Fsets[f].includes(i)){let h=rnd(p0);for(let j=0;j<C;j++)w[j]=(w[j]+h*P.F[f].z[j]+p0)%p0}return w});affRank=Math.max(affRank,rankMod(M,p0,iv0))}ck(affRank===goal,'actual affine path-choice rank matches shifted exact face Hall deficiency');
 let ranks=[];for(let p of[2,3,5,101,1009]){let iv=modInvArray(p),r=rankMod(Q.R.map(A=>A.map(x=>(x+p)%p)),p,iv),s=rankMod(rep.map(A=>A.map(x=>(x%p+p)%p)),p,iv);ck(r+s===m&&s===C-t-F,'exact rank and saturation identity over multiple fields');ranks.push(r)}
 ck(ranks.every(x=>x===ranks[0]));let C0=G.faces.length-1,component=0;let noRing=G.faces.filter((f,i)=>i!==G.outer&&f.every(([v,e])=>e<C)).length;ck(F<=noRing);
 return{B,C,t,m,F,rankQ:ranks[0],free:C-t-F,facePivots:P.F.map(q=>({f:q.f,e:q.e,ab:q.ab})),carrier:A.stats,bankChecks:Q.bankChecks,quadChecks:Q.R.length,pivotChecks:P.tests,altChecks,noRing,hallDef,hallDef0,shiftOutside,hallTests,affRank}
}
function carrierLatticePacket(mode='small'){
 let stats={stocks:0,nonpure:0,complex:0,old:0,paid:0,comp:0,demands:0,filled:0,filledNonpure:0,rankQ:0,free:0,carrierEdges:0,carrierFaces:0,faceTests:0,bankChecks:0,quadChecks:0,pivotChecks:0,altChecks:0,fieldChecks:0,maxFilled:0,hallDef:0,hallDef0:0,shiftOutside:0,shiftStocks:0,shiftImproves:0,hallFails:0,hallTests:0,affRank:0,maxHallDef:0},data=[],seen=new Set;
 function add(raw){if(!raw||!raw.H?.length||raw.old.length>16)return;let B=productiveLocal(raw),key=JSON.stringify([B.old,B.match,B.comp,B.rot]);if(seen.has(key))return;seen.add(key);let q=exactCarrierLatticeAudit(B,mode==='small'?2:3),np=!bipColor(B.old.length,B.H);stats.stocks++;stats.nonpure+=+np;stats.complex+=+orbitPortData(B).O.some(S=>S.C.length>1&&S.internal.length>S.C.length);stats.old+=B.old.length;stats.paid+=q.t;stats.comp+=q.C;stats.demands+=q.m;stats.filled+=q.F;stats.filledNonpure+=np?q.F:0;stats.rankQ+=q.rankQ;stats.free+=q.free;for(let j of['carrierEdges','carrierFaces','faceTests'])stats[j]+=q.carrier[j];for(let j of['bankChecks','quadChecks','pivotChecks','altChecks'])stats[j]+=q[j];stats.fieldChecks+=5;stats.hallDef+=q.hallDef;stats.hallDef0+=q.hallDef0;stats.shiftOutside+=q.shiftOutside;stats.shiftStocks+=+(q.shiftOutside>0);stats.shiftImproves+=+(q.hallDef0>q.hallDef);stats.hallFails+=+(q.hallDef>0);stats.hallTests+=q.hallTests;stats.affRank+=q.affRank;stats.maxHallDef=Math.max(stats.maxHallDef,q.hallDef);stats.maxFilled=Math.max(stats.maxFilled,q.F);if(data.length<6&&q.F)data.push(q);if(q.shiftOutside&&data.filter(x=>x.shiftOutside).length<3)data.push(q)}
 let tri=solveSmall(3,[[0,1],[0,2],[1,2]]).B,C=alternationCycle(2).B;add(tri);add(C);for(let r=2;r<=5;r++)add(alternationCycle(r).B);add(glueBase(C,tri,0,0,1));
 for(let i=0;i<(mode==='small'?30:330);i++){let X=cyclicManhattan(2+rnd(3),2+rnd(3),rnd(2),rnd(2),8);if(!X)continue;add(X.B);if(i%2===0)add(glueBase(X.B,tri,rnd(X.B.old.length),0,1));if(i%4===0)add(glueBase(X.B,C,rnd(X.B.old.length),0,1))}
 for(let n=3;n<=(mode==='small'?4:5);n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let m=1;m<1<<E.length;m++){if(n===5&&m%3!==0)continue;let H=E.filter((_,i)=>m>>i&1);if(!jordanOK(n,H))continue;let q=solveSmall(n,H);if(q.price!==null)add(q.B)}}
 return{stats,data}
}

function sharedDemandParallel(r){
 ck(r>=2);let old=['a','c','d','b','f','e'],pos={a:[-1,0],c:[-.5,.866],d:[.5,.866],b:[1,0],f:[.5,-.866],e:[-.5,-.866]},match=[],comp=[],rot=Object.fromEntries(old.map(v=>[v,[]]));function add(a,b,L){L.push([a,b]);rot[a].push(b);rot[b].push(a)}
 for(let i=0;i<r;i++){let p='u'+i+'-',q='u'+i+'+',y=.48-.96*i/(r-1);pos[p]=[-.25,y];pos[q]=[.25,y];rot[p]=[];rot[q]=[];add(p,q,match);add('a',p,comp);add('b',q,comp);if(i===0){add('c',p,comp);add('d',q,comp)}if(i===r-1){add('e',p,comp);add('f',q,comp)}}
 let angle=(v,w)=>Math.atan2(pos[w][1]-pos[v][1],pos[w][0]-pos[v][0]);let base;
 for(let sg of[1,-1]){let R={};for(let[v,L]of Object.entries(rot)){if(old.includes(v)){let i=old.indexOf(v),n=old[(i+1)%old.length],origin=angle(v,n),delta=w=>((sg*(angle(v,w)-origin))%(2*Math.PI)+2*Math.PI)%(2*Math.PI);R[v]=L.slice().sort((a,b)=>delta(a)-delta(b))}else R[v]=L.slice().sort((a,b)=>sg*(angle(v,a)-angle(v,b)))}let B={old,comp,match,rot:R};try{let z=auditBase(B);ck(!z.self.length);B.H=z.H;base=B;break}catch(e){}}
 ck(base,'actual straight parallel branch rotation');let H=base.H.map(([a,b])=>old[a]+old[b]);ck(H.length===7);return base
}
function shiftCounterPacket(){let data=[];for(let r=2;r<=8;r++){let q=exactCarrierLatticeAudit(sharedDemandParallel(r),6);ck(q.F===r-1&&q.rankQ===2&&q.shiftOutside===r-1&&q.hallDef0===Math.max(0,r-2)&&q.hallDef===Math.max(0,r-3),'exact shifted face Hall counter family');data.push(q)}return data}

function cactusBlocks(B,G=carrierPlane(B)){
 let A=new Map([...G.owner.values()].map(v=>[v,[]]));for(let e=0;e<G.C;e++){let{u,v}=G.edges[e];A.get(u).push([v,e]);A.get(v).push([u,e])}
 let time=0,d=new Map,low=new Map,S=[],blocks=[];
 function dfs(u,pe=-1){d.set(u,++time);low.set(u,time);for(let[v,e]of A.get(u)){if(e===pe)continue;if(!d.has(v)){S.push(e);dfs(v,e);low.set(u,Math.min(low.get(u),low.get(v)));if(low.get(v)>=d.get(u)){let z=[];for(;;){let f=S.pop();z.push(f);if(f===e)break}blocks.push(z)}}else if(d.get(v)<d.get(u)){S.push(e);low.set(u,Math.min(low.get(u),d.get(v)))}}}
 for(let v of A.keys())if(!d.has(v))dfs(v);
 let old=new Set(B.old),objects=[],emap=new Map;
 for(let[Eidx,E]of blocks.entries()){let V=[...new Set(E.flatMap(e=>[G.edges[e].u,G.edges[e].v]))],degree=new Map(V.map(v=>[v,E.filter(e=>G.edges[e].u===v||G.edges[e].v===v)]));if(E.length>1&&(V.length!==E.length||V.some(v=>degree.get(v).length!==2)))return null;for(let e of E)emap.set(e,Eidx);if(E.length===1){objects.push({E,V,bridge:true});continue}
  let sign=(v,e)=>G.edges[e].u===v?G.edges[e].su:G.edges[e].sv,cusps=V.filter(v=>old.has(v)||sign(v,degree.get(v)[0])===sign(v,degree.get(v)[1])),smooth=!cusps.length,arcs=null,cycle=Array(G.C).fill(0);
  if(smooth){for(let e of E)cycle[e]=1}else if(cusps.length===2){let[x,y]=cusps,paths=degree.get(x).map(e=>{let P=[],u=x;for(;;){P.push(e);let v=G.next(u,e);if(v===y)break;let f=degree.get(v).find(f=>f!==e);u=v;e=f}return P});if(Math.min(...paths[0])>Math.min(...paths[1]))paths.reverse();arcs=paths;for(let e of arcs[0])cycle[e]=-1;for(let e of arcs[1])cycle[e]=1}
  objects.push({E,V,bridge:false,smooth,cusps,arcs,cycle})
 }
 return{objects,emap}
}
function literalMatrix(B,D,w,p,exclude=new Set){let V=[...D.mt.keys()],idx=new Map(V.map((v,i)=>[v,i])),M=V.map((v,i)=>V.map((u,j)=>+(i===j)));for(let[e,[a,b]]of B.comp.entries())if(!exclude.has(e))for(let[u,v]of[[a,D.mt.get(b)],[b,D.mt.get(a)]]){let i=idx.get(u),j=idx.get(v);M[i][j]=(M[i][j]+p-w[e])%p}let I=invertMod(M,p,modInvArray(p));return I?{I,idx,V}:null}
function simplePathsForDemand(B,D,a,b,cap=50000){let A=new Map,src=B.old[a],target=D.mt.get(B.old[b]),tr=0,capHit=false,paths=[],S=new Set([src]),P=[];
 for(let[e,[u,v]]of B.comp.entries())for(let[x,y]of[[u,D.mt.get(v)],[v,D.mt.get(u)]]){let L=A.get(x)||[];L.push([y,e]);A.set(x,L)}
 function dfs(u){if(++tr>cap){capHit=true;return}if(u===target){paths.push(P.slice());return}for(let[v,e]of A.get(u)||[])if(!S.has(v)&&D.reach.get(v).has(target)){S.add(v);P.push([u,v,e]);dfs(v);S.delete(v);P.pop();if(capHit)return}}
 dfs(src);ck(paths.length||capHit);return{paths,tr,capHit}
}
function cactusWalkAudit(raw){
 let B=productiveLocal(raw),D=literalData(B),G=carrierPlane(B),K=cactusBlocks(B,G);if(!K)return null;let A=actualDemandCarriers(B,G,D),P=K.objects,F=[],m=B.H.length,C=B.comp.length,t=B.match.length;
 let stats={stocks:1,nonpure:+!bipColor(B.old.length,B.H),cyclicBlocks:0,smooth:0,flex:0,unfilled:0,carried:0,pairs:m,monomials:0,walkChecks:0,loopChecks:0,rankTrials:0,rank:0,maxIndependent:0,def:0,indDef:0,gap:0,essential:0,pseudoforest:0,essentialPseudo:0,essentialPseudoRank:0};
 for(let z of P){if(z.bridge)continue;stats.cyclicBlocks++;stats.smooth+=+z.smooth;z.H=A.R.map((e,i)=>z.E.every(j=>e.has(j))?i:-1).filter(i=>i>=0);if(z.H.length){ck(z.smooth||z.cusps.length===2,'only smooth/two-cusp can carry cactus cycle');F.push(z);stats.flex+=+!z.smooth}else stats.unfilled++}
 ck(F.length===A.marked.size,'cactus block cycle basis counts ambient carried faces');stats.carried=F.length;
 let pathRows=B.H.map(([a,b])=>simplePathsForDemand(B,D,a,b));if(pathRows.some(x=>x.capHit))return null;
 let vec=path=>{let z=Array(C).fill(0);for(let[u,v,e]of path)z[e]++;return z};
 let reps=[];
 for(let [i,h]of pathRows.entries()){let L=h.paths.map(vec),flex=F.filter(z=>!z.smooth&&z.H.includes(i));ck(L.length===2**flex.length,'exact independent simple alternative block arms');let def=L.find(v=>flex.every(z=>z.arcs[0].every(e=>v[e]===1)));ck(def);reps.push(def);for(let v of L){let diff=v.map((x,j)=>x-def[j]);for(let z of flex){let k=diff[z.arcs[1][0]];ck(k===0||k===1);for(let e of z.E)diff[e]-=k*z.cycle[e]}ck(diff.every(x=>x===0),'all simple paths exact independent block alternative product')}stats.monomials+=L.length;stats.walkChecks+=h.tr}
 let p=1009,iv=modInvArray(p),w,M=null;for(let tr=0;tr<6;tr++){w=B.comp.map(e=>1+rnd(p-1));M=literalMatrix(B,D,w,p);if(M)break}if(!M)return null;let g=new Map(M.V.map((v,i)=>[v,M.I[i][i]]));if([...g.values()].some(x=>!x))return null;ck([...D.mt.keys()].every(v=>g.get(v)===g.get(D.mt.get(v))),'mate diagonal exact');let factors=B.comp.map(()=>1);
 for(let z of P)if(z.smooth){let N=literalMatrix(B,D,w,p,new Set(z.E));if(!N)return null;let L=z.V.map(v=>{let x=B.match.find(([a,b])=>G.owner.get(a)===v)[0],i=N.idx.get(x);return N.I[i][i]}),rho=z.E.reduce((s,e)=>s*w[e]%p,1);for(let u of L)rho=rho*u%p;let f=(1+p-rho)%p;if(!f)return null;for(let e of z.E)factors[e]=f;
  for(let[v,i]of z.V.map((v,i)=>[v,i])){let x=B.match.find(([a,b])=>G.owner.get(a)===v)[0];ck(g.get(x)*f%p===L[i],'exact decorated smooth block renewal diagonal');stats.loopChecks++}}
 for(let [i,[a,b]]of B.H.entries()){let sum=0;for(let path of pathRows[i].paths){let z=1;for(let[u,v,e]of path)z=z*w[e]%p*g.get(u)%p*factors[e]%p;sum=(sum+z)%p}let x=M.idx.get(B.old[a]),y=M.idx.get(D.mt.get(B.old[b]));ck(sum===M.I[x][y],'same graph exact simple-path effective reweight of unsigned Green');stats.walkChecks++}
 let Q=physicalQuadRows(B,D).R,ell=Q.map(q=>{let z=Array(C).fill(0);for(let i=0;i<m;i++)if(q[i])for(let j=0;j<C;j++)z[j]+=q[i]*reps[i][j];let values=[];for(let f of F){let e=f.E[0],k=z[e]*f.cycle[e];values.push(k);for(let e of f.E)z[e]-=k*f.cycle[e]}ck(z.every(x=>x===0),'base simple reps quad sum exactly carried block coordinates');return values}),mu=Q.map(q=>F.map(f=>f.smooth?0:f.H.reduce((s,h)=>s+q[h],0)));
 let deficit=0,indDef=0;
 for(let s=1;s<1<<F.length;s++){let J=F.map((_,i)=>i).filter(i=>s>>i&1),R=Q.map((q,k)=>J.flatMap(j=>[(ell[k][j]%p+p)%p,(mu[k][j]%p+p)%p])),r=rankMod(R,p,iv),H=[...new Set(J.flatMap(j=>F[j].H))],T=Q.map((q,k)=>H.map(h=>(q[h]+p)%p).concat(J.map(j=>(ell[k][j]%p+p)%p))),rr=rankMod(T,p,iv);deficit=Math.max(deficit,J.length-r);indDef=Math.max(indDef,J.length-rr)}
 let goal=C-t-deficit,ar=0;for(let z=0;z<5;z++){let q=bankScaleRank(B);if(q){ar=Math.max(ar,q.edge);stats.rankTrials++}}if(!stats.rankTrials)return null;ck(ar===goal,'generic common response Jacobian rank equals cactus exact block Hall rank');stats.rank=ar;stats.def=deficit;stats.indDef=indDef;stats.maxIndependent=C-t-indDef;stats.gap=deficit-indDef;
 let ess=B.comp.every((e,i)=>supportAfterDelete(B,-1,i).some(x=>!x));stats.essential=+ess;
 let adj=new Map([...G.owner.values()].map(v=>[v,[]]));for(let e=0;e<C;e++){let{u,v}=G.edges[e];adj.get(u).push(v);adj.get(v).push(u)}let seen=new Set,pc=true;for(let u of adj.keys())if(!seen.has(u)){let L=[u],edges=0;seen.add(u);for(let v of L){edges+=adj.get(v).length;for(let w of adj.get(v))if(!seen.has(w)){seen.add(w);L.push(w)}}if(edges/2>L.length)pc=false}stats.pseudoforest=+pc;stats.essentialPseudo=+(pc&&ess);stats.essentialPseudoRank=+(pc&&ess&&ar===C-t);ck(!pc||!ess||ar===C-t,'essential pseudoforest full common response rank');
 return{stats,B,goal,deficit,indDef,blocks:P.map(z=>({E:z.E,V:z.V,smooth:z.smooth,cusps:z.cusps,H:z.H})),ell,mu}
}
function cactusRankPacket(mode='small'){let stats={},data=[],bad=[],seen=new Set;
 function add(raw){if(!raw||!raw.H?.length||raw.old.length>16||raw.match.length>28)return;let B=productiveLocal(raw),key=JSON.stringify([B.old,B.match,B.comp,B.rot]);if(seen.has(key))return;seen.add(key);let q=cactusWalkAudit(B);if(!q)return;for(let[k,v]of Object.entries(q.stats))stats[k]=(stats[k]||0)+v;if(data.length<5&&q.stats.carried)data.push(q);if(q.stats.gap>0&&bad.length<7)bad.push(q)}
 let tri=solveSmall(3,[[0,1],[0,2],[1,2]]).B,bank=solveSmall(2,[[0,1]]).B,base=[tri,bank,sharedDemandParallel(2),alternationCycle(2).B,alternationCycle(3).B,alternationCycle(4).B];for(let B of base)add(B);
 for(let i=0;i<(mode==='small'?30:300);i++){let B=base[rnd(base.length)];for(let j=0;j<1+rnd(3);j++){let C=base[rnd(base.length)];if(B.old.length+C.old.length>18)continue;let X=glueBase(B,C,rnd(B.old.length),rnd(C.old.length),1);if(X){B=X;add(B);add(reducedMinStock(B))}}let X=cyclicManhattan(2+rnd(2),2+rnd(2),rnd(2),rnd(2),6);if(X){add(X.B);add(reducedMinStock(X.B))}}
 for(let n=2;n<=(mode==='small'?4:5);n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let m=1;m<1<<E.length;m++){if(n===5&&m%3!==0)continue;let H=E.filter((_,i)=>m>>i&1);if(!jordanOK(n,H))continue;let q=solveSmall(n,H);if(q.price!==null)add(q.B)}}
 return{stats,data,bad}
}

function bouquetRankStock(mass){
 let pos={"v-":[0,-.2],"v+":[0,.2],"u-":[-.5,.15],"u+":[-.5,-.15],"w-":[.5,.15],"w+":[.5,-.15]},match=[["v-","v+"],["u-","u+"],["w-","w+"]],comp=[["v+","u-"],["u+","v-"],["v+","w-"],["w+","v-"]],old=[],rot=Object.fromEntries(Object.keys(pos).map(v=>[v,[]]));
 let specs=[["u-",115,160],["u+",200,245],["w+",295,340],["w-",380,425]];
 for(let i=0;i<4;i++){let[v,s,t]=specs[i];for(let j=0;j<mass[i];j++){let x="o"+old.length,a=(s+(t-s)*(j+.5)/mass[i])*Math.PI/180;old.push(x);pos[x]=[Math.cos(a),Math.sin(a)];rot[x]=[];comp.push([x,v])}}
 for(let[a,b]of match.concat(comp)){rot[a].push(b);rot[b].push(a)}
 let angle=(v,w)=>Math.atan2(pos[w][1]-pos[v][1],pos[w][0]-pos[v][0]);let base;
 for(let sg of[1,-1]){let R={};for(let[v,L]of Object.entries(rot)){if(old.includes(v)){let i=old.indexOf(v),n=old[(i+1)%old.length],origin=angle(v,n),delta=w=>((sg*(angle(v,w)-origin))%(2*Math.PI)+2*Math.PI)%(2*Math.PI);R[v]=L.slice().sort((a,b)=>delta(a)-delta(b))}else R[v]=L.slice().sort((a,b)=>sg*(angle(v,a)-angle(v,b)))}let B={old,comp,match,rot:R};try{let z=auditBase(B);ck(!z.self.length);B.H=z.H;base=B;break}catch(e){}}
 ck(base,'actual straight bidirected bouquet rotation');ck(base.H.length===(mass[0]+mass[3])*(mass[1]+mass[2]));return base
}
function bouquetRankPacket(){let L=[];for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let c=1;c<=3;c++)for(let d=1;d<=3;d++){let mass=[a,b,c,d],B=bouquetRankStock(mass),q=cactusWalkAudit(B),n=a+b+c+d,ind=Math.min(n+1,(a+d)*(b+c));ck(q&&q.stats.smooth===2&&q.stats.carried===2&&q.stats.essential&&q.stats.rank===n&&q.stats.maxIndependent===ind&&q.stats.gap===ind-n,'exact two-cycle bouquet common rank deficit');L.push({mass,n,actual:q.stats,B: L.length<3?B:null,ell:q.ell,mu:q.mu})}return L}

function dominoBlowupStock(mass){
 let [C,D,E,F]=mass,pos={a:[-1,0],b:[1,0],"u-":[-.2,.2],"u+":[.2,.2],"p-":[.2,.6],"p+":[-.2,.6],"v-":[-.2,-.2],"v+":[.2,-.2],"q-":[.2,-.6],"q+":[-.2,-.6]},old=['a'],match=[["u-","u+"],["p-","p+"],["v-","v+"],["q-","q+"]],comp=[["a","u-"],["u+","b"],["a","v-"],["v+","b"],["u+","p-"],["p+","u-"],["v+","q-"],["q+","v-"]];
 function group(label,n,angle,v){for(let i=0;i<n;i++){let x=label+i,z=(angle+9-18*(i+.5)/n)*Math.PI/180;old.push(x);pos[x]=[Math.cos(z),Math.sin(z)];comp.push([x,v])}}
 group('d',D,120,'p+');group('c',C,60,'p-');old.push('b');group('e',E,-60,'q-');group('f',F,-120,'q+');
 let rot=Object.fromEntries(Object.keys(pos).map(v=>[v,[]]));for(let[a,b]of match.concat(comp)){rot[a].push(b);rot[b].push(a)}let angle=(v,w)=>Math.atan2(pos[w][1]-pos[v][1],pos[w][0]-pos[v][0]);
 for(let sg of[1,-1]){let R={};for(let[v,L]of Object.entries(rot)){if(old.includes(v)){let i=old.indexOf(v),n=old[(i+1)%old.length],origin=angle(v,n),delta=w=>((sg*(angle(v,w)-origin))%(2*Math.PI)+2*Math.PI)%(2*Math.PI);R[v]=L.slice().sort((a,b)=>delta(a)-delta(b))}else R[v]=L.slice().sort((a,b)=>sg*(angle(v,a)-angle(v,b)))}let B={old,comp,match,rot:R};try{let z=auditBase(B);ck(!z.self.length);B.H=z.H;ck(B.H.length===(1+C)*(D+1)+(E+1)*(F+1)-1);return B}catch(e){}}
 throw Error('no actual cloned domino rotation')
}
function exactMinDominoRankStock(){let mass=[2,1,1,2],B=dominoBlowupStock(mass),q=cactusWalkAudit(B),D=literalData(B),A=orbitPortData(B),z=runMultiplicityAudit(B);ck(q.stats.essential&&q.stats.rank===9&&q.stats.maxIndependent===10&&q.stats.gap===1&&q.stats.def===1&&thinCount(B)===0&&z.rows.every(s=>s.runs===s.h));return{mass,B,q:q.stats,ell:q.ell,mu:q.mu,run:z,carried:q.blocks}}

function pureRunBlock(old,sourceSet,prefix){
 let st=old.findIndex((x,i)=>sourceSet.has(x)&&!sourceSet.has(old[(i+old.length-1)%old.length]));ck(st>=0);let W=old.slice(st).concat(old.slice(0,st)),G=[];
 for(let x of W){if(sourceSet.has(x)&&(!G.length||!sourceSet.has(G.at(-1).at(-1))))G.push([]);G.at(-1).push(x)}let r=G.length,comp=[],match=[],rot=Object.fromEntries(old.map(x=>[x,[]]));
 for(let i=0;i<r;i++){let u=prefix+i,p=u+'-',q=u+'+',NR=[],PR=[];match.push([p,q]);if(r>1){NR.push(prefix+((i+r-1)%r)+'+');PR.push(prefix+((i+1)%r)+'-');comp.push([q,prefix+((i+1)%r)+'-'])}for(let x of G[i]){if(sourceSet.has(x)){NR.push(x);rot[x]=[p];comp.push([x,p])}else{rot[x]=[q];comp.push([q,x])}}PR=G[i].filter(x=>!sourceSet.has(x)).concat(PR);rot[p]=NR.concat(q);rot[q]=PR.concat(p)}
 let B={old,match,comp,rot},z=auditBase(B);ck(!z.self.length);B.H=z.H;ck(B.H.length===sourceSet.size*(old.length-sourceSet.size));return{B,r}
}
function wingInstance(top,bottom){let TL=['a'],BL=['b'],AS=new Set(['a']),topA=[],topB=[],botA=[],botB=[];for(let[i,z]of [...top].entries()){let x=(z==='A'?'c':'d')+i;TL.push(x);if(z==='A'){AS.add(x);topA.push(x)}else topB.push(x)}TL.push('b');for(let[i,z]of [...bottom].entries()){let x=(z==='A'?'e':'f')+i;BL.push(x);if(z==='A'){AS.add(x);botA.push(x)}else botB.push(x)}BL.push('a');return{TL,BL,old:TL.slice(0,-1).concat(BL.slice(0,-1)),AS,topA,topB,botA,botB}}
function separateWingStock(top,bottom){let D=wingInstance(top,bottom),T=pureRunBlock(D.TL,new Set(D.TL.filter(x=>D.AS.has(x))),'T'),B=pureRunBlock(D.BL,new Set(D.BL.filter(x=>D.AS.has(x))),'B'),rot={...T.B.rot,...B.B.rot},base={old:D.old,comp:T.B.comp.concat(B.B.comp),match:T.B.match.concat(B.B.match),rot};let found=null;
 outer:for(let i of[0,1])for(let j of[0,1]){rot.a=i?T.B.rot.a.concat(B.B.rot.a):B.B.rot.a.concat(T.B.rot.a);rot.b=j?T.B.rot.b.concat(B.B.rot.b):B.B.rot.b.concat(T.B.rot.b);try{let q=auditBase(base);ck(!q.self.length);base.H=q.H;found=true;break outer}catch(e){}}ck(found,'actual separate subdisk gluing');ck(base.H.length===(D.topA.length+1)*(D.topB.length+1)+(D.botA.length+1)*(D.botB.length+1)-1);return{B:base,r:[T.r,B.r],D}
}
function sharedStarStock(sourceCount1,sourceCount2,dual=false){
 let top=dual?'B'.repeat(sourceCount1)+'A':'B'+'A'.repeat(sourceCount1),bottom=dual?'A'+'B'.repeat(sourceCount2):'A'.repeat(sourceCount2)+'B',D=wingInstance(top,bottom),old=D.old,pos={},match=[["X-","X+"],["Y-","Y+"],["Z-","Z+"]],comp=[],rot={};
 // Build the corresponding a-star in generic labels, reflect x for the b-star.
 let center=dual?'b':'a',other=dual?'a':'b',Group1=dual?D.topB:D.topA,Group2=dual?D.botB:D.botA,sink1=dual?D.topA[0]:D.topB[0],sink2=dual?D.botA[0]:D.botB[0];
 let P0={center:[-1,0],other:[1,0],sink1:[-.5,.866],sink2:[-.5,-.866],"X-":[-.8,0],"X+":[-.55,0],"Y-":[.55,.65],"Y+":[.32,.42],"Z-":[.55,-.65],"Z+":[.32,-.42]};pos[center]=P0.center;pos[other]=P0.other;pos[sink1]=P0.sink1;pos[sink2]=P0.sink2;for(let v of["X-","X+","Y-","Y+","Z-","Z+"])pos[v]=P0[v];
 for(let i=0;i<Group1.length;i++){let a=(60+(dual?-1:1)*(9-18*(i+.5)/Group1.length))*Math.PI/180;pos[Group1[i]]=[Math.cos(a),Math.sin(a)]}
 for(let i=0;i<Group2.length;i++){let a=(-60+(dual?-1:1)*(9-18*(i+.5)/Group2.length))*Math.PI/180;pos[Group2[i]]=[Math.cos(a),Math.sin(a)]}
 if(dual)for(let x of Object.keys(pos))pos[x]=[-pos[x][0],pos[x][1]];
 comp.push([center,'X-'],['X+',other],['X+',sink1],['X+',sink2],['Y+',other],['Y+',sink1],['Z+',other],['Z+',sink2]);for(let x of Group1)comp.push([x,'Y-']);for(let x of Group2)comp.push([x,'Z-']);for(let x of Object.keys(pos))rot[x]=[];for(let[x,y]of match.concat(comp)){rot[x].push(y);rot[y].push(x)}let angle=(v,w)=>Math.atan2(pos[w][1]-pos[v][1],pos[w][0]-pos[v][0]);for(let sg of[1,-1]){let R={};for(let[v,L]of Object.entries(rot)){if(old.includes(v)){let i=old.indexOf(v),n=old[(i+1)%old.length],origin=angle(v,n),delta=w=>((sg*(angle(v,w)-origin))%(2*Math.PI)+2*Math.PI)%(2*Math.PI);R[v]=L.slice().sort((a,b)=>delta(a)-delta(b))}else R[v]=L.slice().sort((a,b)=>sg*(angle(v,a)-angle(v,b)))}let B={old,comp,match,rot:R};try{let z=auditBase(B);ck(!z.self.length);B.H=z.H;ck(B.H.length===2*(sourceCount1+1)+2*(sourceCount2+1)-1);return B}catch(e){}}
 throw Error('shared old-star group geometry')
}
function wingPriceRule(top,bottom){let D=wingInstance(top,bottom),r=W=>W.reduce((s,x,i)=>s+(D.AS.has(x)!==D.AS.has(W[(i+W.length-1)%W.length])?1:0),0)/2,r1=r(D.TL),r2=r(D.BL),canA=top[0]==='B'&&bottom.at(-1)==='B'&&D.topB.length===1&&D.botB.length===1,canB=top.at(-1)==='A'&&bottom[0]==='A'&&D.topA.length===1&&D.botA.length===1;return{r:[r1,r2],price:r1+r2-(r1===2&&r2===2&&(canA||canB)?1:0),canA,canB,D}}
function exactWingUpper(top,bottom){let P=wingPriceRule(top,bottom),B;if(P.price===3&&P.r[0]===2&&P.r[1]===2){if(P.canA)B=sharedStarStock(P.D.topA.length,P.D.botA.length,false);else B=sharedStarStock(P.D.topB.length,P.D.botB.length,true); // rename group labels by circular order to requested exact word
  let old=P.D.old,rename=new Map(B.old.map((v,i)=>[v,old[i]])),f=v=>rename.get(v)||v;B={old,match:B.match.map(e=>e.map(f)),comp:B.comp.map(e=>e.map(f)),rot:Object.fromEntries(Object.entries(B.rot).map(([v,L])=>[f(v),L.map(f)]))};let q=auditBase(B);ck(!q.self.length);B.H=q.H;
 }else B=separateWingStock(top,bottom).B;
 let D=P.D,expected=[];for(let i=0;i<D.old.length;i++)for(let j=i+1;j<D.old.length;j++){let x=D.old[i],y=D.old[j];if(D.AS.has(x)===D.AS.has(y))continue;if(D.TL.includes(x)&&D.TL.includes(y)||D.BL.includes(x)&&D.BL.includes(y))expected.push([i,j])}let audit=auditBase(B);ck(!audit.self.length&&JSON.stringify(audit.H)===JSON.stringify(expected)&&JSON.stringify(expected)===JSON.stringify(B.H)&&B.match.length===P.price);return{B,P}}
function wingPricePacket(mode='small'){let stats={stocks:0,paid:0,highRuns:0,sharedA:0,sharedB:0,sharedNone:0,smallExact:0,ruleMismatch:0,minRankCounter:0,blowup:0},data=[];
 let words=[];for(let n=2;n<=(mode==='small'?4:6);n++)for(let m=1;m<(1<<n)-1;m++)words.push(Array.from({length:n},(_,i)=>m>>i&1?'A':'B').join(''));
 for(let a of words)for(let b of words){if(a.length+b.length> (mode==='small'?6:9))continue;let{B,P}=exactWingUpper(a,b);stats.stocks++;stats.paid+=P.price;stats.highRuns+=+(Math.max(...P.r)>=3);stats.sharedA+=+(P.price===3&&P.r[0]===2&&P.r[1]===2&&P.canA);stats.sharedB+=+(P.price===3&&P.r[0]===2&&P.r[1]===2&&!P.canA&&P.canB);stats.sharedNone+=+(P.r[0]===2&&P.r[1]===2&&P.price===4);if(B.old.length<=6){let X=solveSmall(B.old.length,B.H);ck(X.price===P.price,'exact all-small lower matches wing price rule');stats.smallExact++}if(data.length<4&&(Math.max(...P.r)>=3||P.price===3&&P.r[0]===2&&P.r[1]===2))data.push({a,b,price:P.price,r:P.r,B})}
 for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let c=1;c<=3;c++)for(let d=1;d<=3;d++){let mass=[a,b,c,d],top='B'.repeat(b)+'A'.repeat(a),bottom='A'.repeat(c)+'B'.repeat(d),P=wingPriceRule(top,bottom),B=dominoBlowupStock(mass),q=cactusWalkAudit(B),n=a+b+c+d+2;ck(q.stats.rank===n+1&&P.price===(a===1&&c===1||b===1&&d===1?3:4));if(P.price===4){ck(q.stats.maxIndependent===n+2&&q.stats.gap===1);stats.minRankCounter++}stats.blowup++}
 return{stats,data}
}

function massFullRankMinimum(mass){
 let [C,D,E,F]=mass,pos={a:[-1,0],b:[1,0],"u-":[-.2,.2],"u+":[.2,.2],"p-":[.2,.6],"p+":[-.2,.6],"X-":[.45,-.55],"X+":[.35,-.25],"Y-":[-.35,-.25],"Y+":[-.45,-.55]},old=['a'],match=[["u-","u+"],["p-","p+"],["X-","X+"],["Y-","Y+"]],comp=[["a","u-"],["u+","b"],["u+","p-"],["p+","u-"],["a","Y-"],["X+","b"],["X+","Y-"]];
 function group(label,n,angle,v){for(let i=0;i<n;i++){let x=label+i,z=(angle+9-18*(i+.5)/n)*Math.PI/180;old.push(x);pos[x]=[Math.cos(z),Math.sin(z)];comp.push([x,v])}}
 group('d',D,120,'p+');group('c',C,60,'p-');old.push('b');group('e',E,-60,'X-');group('f',F,-120,'Y+');
 let rot=Object.fromEntries(Object.keys(pos).map(v=>[v,[]]));for(let[a,b]of match.concat(comp)){rot[a].push(b);rot[b].push(a)}let angle=(v,w)=>Math.atan2(pos[w][1]-pos[v][1],pos[w][0]-pos[v][0]);for(let sg of[1,-1]){let R={};for(let[v,L]of Object.entries(rot)){if(old.includes(v)){let i=old.indexOf(v),n=old.length,nx=old[(i+1)%n],origin=angle(v,nx),delta=w=>((sg*(angle(v,w)-origin))%(2*Math.PI)+2*Math.PI)%(2*Math.PI);R[v]=L.slice().sort((a,b)=>delta(a)-delta(b))}else R[v]=L.slice().sort((a,b)=>sg*(angle(v,a)-angle(v,b)))}let B={old,comp,match,rot:R};try{let z=auditBase(B);ck(!z.self.length);B.H=z.H;ck(JSON.stringify(B.H)===JSON.stringify(dominoBlowupStock(mass).H));return B}catch(e){}}
 throw Error('no actual full-rank min mass family')
}
function fullMinMassPacket(){let stats={stocks:0,fullRank:0,counterRank:0,comparisonReduction:0,independentCounter:0,essential:0,rankTrials:0},data=[];for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let c=1;c<=3;c++)for(let d=1;d<=3;d++){if(a===1&&c===1||b===1&&d===1)continue;let mass=[a,b,c,d],X=dominoBlowupStock(mass),Y=massFullRankMinimum(mass),q=bankScaleRank(Y),n=a+b+c+d+2;ck(q&&q.edge===n+1&&q.c-q.t===n+1&&q.t===4);let minimal=Y.comp.every((_,i)=>supportAfterDelete(Y,-1,i).some(z=>!z));ck(minimal);stats.stocks++;stats.fullRank++;stats.comparisonReduction+=X.comp.length-Y.comp.length;stats.essential+=+minimal;stats.rankTrials++;if(data.length<3)data.push({mass,Y,q})}return{stats,data}}

function responseRowsMod(B,p=1009){let D=literalData(B),V=[...D.mt.keys()],idx=new Map(V.map((u,i)=>[u,i])),w=B.comp.map(e=>1+rnd(p-1)),M=V.map((v,i)=>V.map((u,j)=>+(i===j)));for(let[e,[a,b]]of B.comp.entries())for(let[u,v]of[[a,D.mt.get(b)],[b,D.mt.get(a)]])M[idx.get(u)][idx.get(v)]=(M[idx.get(u)][idx.get(v)]+p-w[e])%p;let I=invertMod(M,p,modInvArray(p));if(!I)return null;let F=B.old.map(x=>I[idx.get(x)]);return B.H.map(([i,j])=>B.comp.map(([a,b],e)=>((F[i][idx.get(a)]*F[j][idx.get(b)]+F[i][idx.get(b)]*F[j][idx.get(a)])%p)*w[e]%p))}
function rankDeleteAB(B){let [a,b]=[B.old.indexOf('a'),B.old.indexOf('b')].sort((a,b)=>a-b),j=B.H.findIndex(([u,v])=>u===a&&v===b);ck(j>=0);let rank=0,del=0;for(let i=0;i<3;i++){let J=responseRowsMod(B);if(J){rank=Math.max(rank,rankMod(J,1009,modInvArray(1009)));del=Math.max(del,rankMod(J.filter((_,k)=>j!==k),1009,modInvArray(1009)))}}return{rank,del,drop:rank-del}}
function fullWingExistencePacket(mode='small'){let stats={stocks:0,allFull:0,localDropChecks:0,localDropOne:0,separateDef:0,separatePredRankChecks:0,alternateFull:0,sharedFull:0,otherFull:0},memo=new Map,data=[];
 let words=[];for(let n=2;n<=(mode==='small'?4:6);n++)for(let m=1;m<(1<<n)-1;m++)words.push(Array.from({length:n},(_,i)=>m>>i&1?'A':'B').join(''));
 function wingRank(D,which,word){let key=which+':'+word,z=memo.get(key);if(z)return z;let O=which==='top'?D.TL:D.BL,X=pureRunBlock(O,new Set(O.filter(x=>D.AS.has(x))),'K'),r=X.r,drop=r===2&&(which==='top'?word[0]==='B'&&word.at(-1)==='A':word[0]==='A'&&word.at(-1)==='B')?1:0,actual=rankDeleteAB(X.B);ck(actual.rank===X.B.comp.length-X.B.match.length&&actual.drop===drop,'isolated canonical run cycle exact ab row deletion criterion');z={drop,rank:actual.rank};memo.set(key,z);stats.localDropChecks++;stats.localDropOne+=drop;return z}
 for(let a of words)for(let b of words){if(a.length+b.length>(mode==='small'?6:9))continue;let {B,P}=exactWingUpper(a,b),X=wingRank(P.D,'top',a),Y=wingRank(P.D,'bottom',b),sep=separateWingStock(a,b).B,q=bankScaleRank(sep);if(!q||q.edge!==X.rank+Y.rank-Math.min(X.drop,Y.drop)){let best=q?.edge||0;for(let k=0;k<4;k++){let r=bankScaleRank(sep);if(r)best=Math.max(best,r.edge)}ck(best===X.rank+Y.rank-Math.min(X.drop,Y.drop),'separated response rank equals sum except simultaneous indispensable ab')}
 stats.separatePredRankChecks++;stats.separateDef+=X.drop&&Y.drop?1:0;stats.stocks++;
 if(P.price===3&&P.r[0]===2&&P.r[1]===2)stats.sharedFull++;
 else if(X.drop&&Y.drop){let mass=[P.D.topA.length,P.D.topB.length,P.D.botA.length,P.D.botB.length];B=massFullRankMinimum(mass);stats.alternateFull++;if(data.length<3)data.push({a,b,mass,B})}
 else stats.otherFull++;
 let rank=0;for(let i=0;i<3;i++){let r=bankScaleRank(B);if(r)rank=Math.max(rank,r.edge)}ck(B.match.length===P.price&&rank===B.comp.length-B.match.length,'existential exact price witness full common rank');stats.allFull++
 }
 return{stats,data}
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(fullWingExistencePacket(process.argv[2]||'small'),null,2));
