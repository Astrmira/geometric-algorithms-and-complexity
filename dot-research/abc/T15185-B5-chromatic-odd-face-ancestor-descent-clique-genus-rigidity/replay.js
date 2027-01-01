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
  let Li=[left.root,...Lkeys.map(a=>left.suf.get(a))],Rj=[right.root,...Rkeys.map(b=>right.pref.get(b))],ss=Li.length-1,tt=Rj.length-1;
  ck(ss>=1&&tt>=1);let IL=Li.map(v=>left.right.indexOf(v)),IR=Rj.map(v=>right.left.indexOf(v));ck(IL.every((z,i)=>z>=0&&(!i||IL[i-1]<z))&&IR.every((z,i)=>z>=0&&(!i||IR[i-1]<z)),'ordered boundary exposed gates');
  let U=Array.from({length:ss+1},(_,i)=>Array.from({length:tt+1},(_,j)=>h(expectedDesc.get(Li[i])[0],expectedDesc.get(Rj[j])[1])));
  counts.grid+=(ss+1)*(tt+1);counts.maxGrid=Math.max(counts.maxGrid,(ss+1)*(tt+1));
  for(let i=0;i<=ss;i++)for(let j=0;j<=tt;j++){pos(U[i][j],i<ss?U[i+1][j]:Rj[j]);pos(U[i][j],j<tt?U[i][j+1]:Li[i]);}
  hinge(Li[ss],Rj[tt],!!C);
  for(let i=0;i<ss;i++)for(let j=0;j<tt;j++)F.push([U[i][j],U[i+1][j],U[i+1][j+1],U[i][j+1]]);
  for(let i=0;i<ss;i++)F.push([U[i][tt],U[i+1][tt],...left.right.slice(IL[i],IL[i+1]+1).reverse()]);
  for(let j=0;j<tt;j++)F.push([U[ss][j],...right.left.slice(IR[j],IR[j+1]+1),U[ss][j+1]]);
  F.push([U[ss][tt],Rj[tt],Li[ss]]);
  let root=U[0][0],gp=U[0].concat(left.root),gs=U.map(A=>A[0]).concat(right.root),leftPath=gp.concat(left.left.slice(1)),rightPath=gs.concat(right.right.slice(1)),iL=left.bound.indexOf(Li[ss]),iR=right.bound.indexOf(Rj[tt]);ck(iL>0&&iR>0);
  let bound=gp.concat(left.bound.slice(1,iL+1),right.bound.slice(iR),right.root,gs.slice(1,-1).reverse());ck(new Set(bound).size===bound.length,'simple parent boundary');ck(bound.slice(0,leftPath.length).join()===leftPath.join()&&[bound[0],...bound.slice(-(rightPath.length-1)).reverse()].join()===rightPath.join(),'actual exposed boundary paths');ck(leftPath.slice(1).every(v=>!rightPath.includes(v)),'parent positive outer paths disjoint away from root');let olds=bound.filter(v=>old.includes(v));ck(olds.join()===old.slice(l,r+1).join(),'old boundary order');
  let pref=new Map,suf=new Map;for(let b of P){if(b<=k)pref.set(b,left.pref.get(b));else{let j=Rj.indexOf(right.pref.get(b));ck(j>=1);pref.set(b,U[0][j]);}}
  for(let a of S){if(a>=k+1)suf.set(a,right.suf.get(a));else{let i=Li.indexOf(left.suf.get(a));ck(i>=1);suf.set(a,U[i][0]);}}
  ck(pref.get(r)===U[0][1]&&suf.get(l)===U[1][0]);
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
 counts.descChecks=checkCount;counts.paid=q.paid;counts.darts=q.darts;counts.edges=q.H.length;counts.ground=d;counts.contractedDarts=darts.size;ck(q.paid<=d*d+4*d-2,'quadratic construction bound');return{q,counts,...(detail?{G,cover,prefs,sufs,physical:{old:O,comp,match,rot:R,ring},contracted:{E:[...E.values()],faces:F,expectedDesc:[...expectedDesc],outer:Q.bound}}:{})};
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

function quadraticFamily(m){ck(m>=2);let s=2*m,d=5*m,R=[],Gm=new Map,forcedL=[],forcedR=[];for(let i=1;i<=s;i++){let b=2*s-i+1;R.push({l:i-1,k:i-1,r:b-1});forcedL.push({a:i-1,b:b-1,D:[i,b-1]})}
 for(let j=1;j<=s;j++){let a=s+m-j+1,r=s+m+j;R.push({l:a-1,k:r-2,r:r-1});forcedR.push({a:a-1,b:r-1,D:[a-1,r-2]})}
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)ck(purePair(R[i],R[j]),'family compatible');
 for(let z of R)for(let a=z.l;a<=z.k;a++)for(let b=z.k+1;b<=z.r;b++)Gm.set(ek(a,b),[a,b]);let G=[...Gm.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 return{m,s,d,R,G,forcedL,forcedR}
}
function verifyIntersectionFamily(m,detail=false){let I=quadraticFamily(m),w=constructPureCover(I.d,I.G,I.R,[],[],true),B=w.physical,n=I.d,old=B.old,x=old[n],mate=new Map,O=new Map;for(let[a,b]of B.match){mate.set(a,b);mate.set(b,a)}for(let a of old){mate.set(a,'z:'+a);mate.set('z:'+a,a)}for(let[a,b]of B.comp)for(let[u,v]of [[a,mate.get(b)],[b,mate.get(a)]]){if(!O.has(u))O.set(u,[]);O.get(u).push(v)}
 const bfs=a=>{let Q=[a],pre=new Map([[a,null]]);for(let u of Q)for(let v of O.get(u)||[])if(!pre.has(v)){pre.set(v,u);Q.push(v)}return pre},path=(p,v)=>{ck(p.has(v));let L=[];for(let t=v;t!==null;t=p.get(t))L.push(t);return L.reverse()},P=new Set(bfs(x).keys()),M=new Set([...P].map(v=>mate.get(v))),memo=new Map,desc=v=>{if(!memo.has(v)){let Q=bfs(v),D=Array.from({length:n},(_,i)=>i).filter(i=>Q.has(mate.get(old[i])));memo.set(v,{Q,D})}return memo.get(v)};
 let forced=(a,b)=>{let L=path(bfs(old[a]),mate.get(old[b])),i=L.findLastIndex(v=>M.has(v)),j=L.findIndex(v=>P.has(v));ck(i>=0&&j>i);return{v:mate.get(L[i]),w:L[j]}};
 let L=I.forcedL.map(e=>{let h=forced(e.a,e.b),q=desc(h.w).D;ck(q[0]===e.D[0]&&q.at(-1)===e.D[1]&&q.length===e.D[1]-e.D[0]+1,'forced actual right interval');return{state:h.w,D:q}}),R=I.forcedR.map(e=>{let h=forced(e.a,e.b),q=desc(h.v).D;ck(q[0]===e.D[0]&&q.at(-1)===e.D[1]&&q.length===e.D[1]-e.D[0]+1,'forced actual left interval');return{state:h.v,D:q}});
 function branches(v,l,r){let Q=desc(v).Q,A=path(Q,mate.get(old[l])),B=path(Q,mate.get(old[r])),i=0;while(i<Math.min(A.length,B.length)&&A[i]===B[i])i++;ck(i>=1);return{left:A.slice(i-1),right:B.slice(i-1)}}
 let hids=new Set,intervals=new Set,meetings=0,examples=[],required=new Set;
 for(let z of [...L,...R])if(z.D.length>=2)required.add(z.state);ck(required.size===4*m-2);
 for(let p of L)for(let q of R){let l=p.D[0],b=p.D.at(-1),a=q.D[0],r=q.D.at(-1);if(!(l<a&&a<b&&b<r))continue;
  let U=branches(p.state,l,b),V=branches(q.state,a,r),A=U.left.concat(U.right.slice(1)),Bpath=V.left.concat(V.right.slice(1)),hits=A.filter(v=>Bpath.includes(v));ck(hits.length>0,'actual overlapping interval separating arcs meet');for(let h of hits){ck(!U.left.includes(h)&&!V.right.includes(h),'wrong branch excluded');let D=desc(h).D;ck(D[0]===a&&D.at(-1)===b&&D.length===b-a+1&&B.match.some(e=>e.includes(h)),'exact realized intersection hidden bank');meetings++}let h=hits[0];ck(!hids.has(h)&&!required.has(h));hids.add(h);intervals.add(a+','+b);if(examples.length<3)examples.push({a,b,l,r,h,parents:[p.state,q.state]});
 }
 let count=(5*m*m-7*m)/2;ck(hids.size===count&&intervals.size===count&&w.q.paid>=count+required.size,'exact quadratically many distinct paid interval banks');return{m,d:n,paid:w.q.paid,darts:w.q.darts,forced:L.length+R.length,forcedHidden:required.size,intersections:hids.size,meetings,lower:count+required.size,examples,...(detail?{I,w}:{} )}}
function quadraticPacket(){return [2,3,4,6,10,16,24].map(m=>verifyIntersectionFamily(m,m===2))}
function meetAudit(B){let mate=new Map,O=new Map;for(let[a,b]of B.match){mate.set(a,b);mate.set(b,a)}for(let a of B.old){mate.set(a,'z:'+a);mate.set('z:'+a,a)}for(let[a,b]of B.comp)for(let[u,v]of [[a,mate.get(b)],[b,mate.get(a)]]){if(!O.has(u))O.set(u,[]);O.get(u).push(v)}
 const bfs=a=>{let Q=[a],A=new Set(Q);for(let u of Q)for(let v of O.get(u)||[])if(!A.has(v)){A.add(v);Q.push(v)}return A},reach=new Map([...mate.keys()].map(a=>[a,bfs(a)]));let st={rooted:0,prod:0,pairs:0,overlap:0,equal:0,nested:0,crossing:0,singletons:0,classes:0,duplicateClasses:0,representatives:0,maxClass:0};
 for(let x of B.old){let P=reach.get(x),T=B.old.filter(a=>P.has(mate.get(a))),D=new Map,prod=[];if(!T.length)continue;st.rooted++;for(let v of P){let I=T.filter(a=>reach.get(v).has(mate.get(a)));if(I.length){D.set(v,I);prod.push(v)}}st.prod+=prod.length;
  let group=new Map;for(let v of prod){let k=D.get(v).join();if(!group.has(k))group.set(k,[]);group.get(k).push(v)}
  for(let A of group.values()){st.classes++;st.duplicateClasses+=+(A.length>1);st.maxClass=Math.max(st.maxClass,A.length);let w=A.find(v=>A.every(a=>reach.get(a).has(v)));ck(w!==undefined,'actual same interval common descendant representative');st.representatives++}
  for(let i=0;i<prod.length;i++)for(let j=i+1;j<prod.length;j++){let u=prod[i],v=prod[j],A=D.get(u),C=D.get(v),I=A.filter(a=>C.includes(a));st.pairs++;if(!I.length)continue;st.overlap++;if(I.length===1)st.singletons++;if(A.length===C.length&&I.length===A.length)st.equal++;else if(I.length===Math.min(A.length,C.length))st.nested++;else st.crossing++;let W=group.get(I.join());ck(W&&W.some(w=>reach.get(u).has(w)&&reach.get(v).has(w)),'exact common descendant meet in actual graph');}
 }return st}
function meetSample(N=1000){let st={stocks:0,old:0,paid:0,darts:0},seen=new Set,attempt=0;while(st.stocks<N&&attempt<1000000){attempt++;let n=5+rnd(6),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=convertBase(n,Q),r=auditBase(B),w=meetAudit(B);st.stocks++;st.old+=n;st.paid+=r.paid;st.darts+=r.darts;for(let[k,v]of Object.entries(w))st[k]=k==='maxClass'?Math.max(st[k]||0,v):(st[k]||0)+v;}
 return{st,attempt}}

function completeIntersectionPacket(){let family=quadraticPacket();rng=0x849f135e;let random=meetSample(1000),fixed={"old":["o0","o1","o2","o3"],"comp":[["o3","v-"],["v+","p-"],["p+","q-"],["q+","v-"],["p+","o0"],["q+","o2"],["v-","n-"],["v+","h-"],["o1","m-"],["m+","q-"]],"match":[["v+","v-"],["p+","p-"],["q+","q-"],["n+","n-"],["h+","h-"],["m+","m-"]],"rot":{"o3":["v-"],"v+":["h-","p-","v-"],"v-":["n-","q+","o3","v+"],"p+":["o0","q-","p-"],"p-":["v+","p+"],"q+":["o2","v-","q-"],"q-":["p+","m+","q+"],"o0":["p+"],"o2":["q+"],"n+":["n-"],"n-":["v-","n+"],"h+":["h-"],"h-":["v+","h+"],"o1":["m-"],"m+":["q-","m-"],"m-":["o1","m+"]},"H":[[0,1],[0,3],[1,2],[2,3]]},q=auditBase(fixed);ck(!q.self.length);return{family,random,fixedMeet:meetAudit(fixed)}}
function rawLabels(B){let mate=new Map,O=new Map;for(let[a,b]of B.match){mate.set(a,b);mate.set(b,a)}for(let a of B.old){mate.set(a,'z:'+a);mate.set('z:'+a,a)}for(let[a,b]of B.comp)for(let[u,v]of [[a,mate.get(b)],[b,mate.get(a)]]){let L=O.get(u)||[];L.push(v);O.set(u,L)}let reach=new Map;for(let v of mate.keys()){let Q=[v],S=new Set(Q);for(let w of Q)for(let u of O.get(w)||[])if(!S.has(u)){S.add(u);Q.push(u)}reach.set(v,S)}let P=B.match.flat().map(v=>{let A=0,D=0;for(let i=0;i<B.old.length;i++){let a=B.old[i];if(reach.get(a).has(v))A|=1<<i;if(reach.get(v).has(mate.get(a)))D|=1<<i}return{v,A,D}});return{P,reach,mate}}
function bits(m){let L=[];for(let i=0;m;i++,m>>>=1)if(m&1)L.push(i);return L}
function jblocks(mask,A,order=null){let W=order||bits(mask),L=[],z=0;for(let i=0;i<W.length;i++){z|=1<<W[i];let cut=true;for(let a=0;a<=i&&cut;a++)for(let b=i+1;b<W.length;b++)if(!(A[W[a]]>>W[b]&1)){cut=false;break}if(cut){L.push(z);z=0}}return L}
function joinAudit(B,st,example){let n=B.old.length,H=B.H,A=Array(n).fill(0),{P}=rawLabels(B),all=(1<<n)-1;for(let[a,b]of H){A[a]|=1<<b;A[b]|=1<<a}let N=X=>bits(X).reduce((m,i)=>m&A[i],all),ind=X=>bits(X).every(i=>!(A[i]&X)),kk=(m,k)=>k===0||bits(m).some(i=>kk((m&~((1<<(i+1))-1))&A[i],k-1)),has=(X,Y)=>P.some(p=>(p.A&X)===X&&(p.D&Y)===Y),k4=kk(all,4),k5=kk(all,5);st.K4+=+k4;st.K5+=+k5;
 for(let X=1;X<=all;X++){if(!(X&(X-1)))continue;let V=N(X);for(let Y=V;Y;Y=(Y-1)&V){if(Y<=X||!(Y&(Y-1)))continue;let W=bits(X|Y),runs=W.reduce((s,x,i)=>s+ +((X>>x&1)!==(X>>W[(i+W.length-1)%W.length]&1)),0)/2;if(runs!==1)continue;let start=W.findIndex((x,i)=>(X>>x&1)!==(X>>W[(i+W.length-1)%W.length]&1)),V=W.slice(start).concat(W.slice(0,start));let L=jblocks(X,A,V.filter(x=>X>>x&1)),R=jblocks(Y,A,V.filter(x=>Y>>x&1));st.rect++;st.bothInternal+=+(!ind(X)&&!ind(Y));let max=N(Y)===X&&N(X)===Y;st.max+=+max;for(let G of L)if(G&(G-1)){st.forced++;ck(has(G,Y),'actual join-block origins forced')}for(let G of R)if(G&(G-1)){st.forced++;ck(has(G,X),'actual join-block sinks forced')}if(L.length===1||R.length===1){st.fullForced++;ck(has(X,Y),'actual side join indecomp full forced');if(max&&!ind(X)&&!ind(Y)&&!example.fullBoth)example.fullBoth={n,H,X,Y,L,R,B}}else if(max){st.ambiguousMax++;if(!k5){st.K5freeAmbig++;ck(L.length===2&&R.length===2&&L.concat(R).every(ind),'K5-free ambiguous four independent blocks');if(!example.ambig)example.ambig={n,H,X,Y,L,R,B}}if(!has(X,Y))st.actuallyAbsent++}
 }}
}
function signAudit(B,st,example){let n=B.old.length,H=B.H,A=Array(n).fill(0),{P}=rawLabels(B),S=new Map,Eidx=new Map(H.map((e,i)=>[ek(...e),i]));for(let[a,b]of H){A[a]|=1<<b;A[b]|=1<<a}for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){let[a,b]=H[i],[c,d]=H[j];if(!cross(a,b,c,d))continue;let same=P.filter(p=>(p.A>>a&1)&&(p.D>>b&1)&&(p.A>>c&1)&&(p.D>>d&1)),opp=P.filter(p=>(p.A>>a&1)&&(p.D>>b&1)&&(p.A>>d&1)&&(p.D>>c&1));ck(!!same.length!==!!opp.length,'actual all-carrier crossing sign rigid');let sign=+!!opp.length;S.set(i+','+j,sign);st.cross++;st.meetings+=same.length+opp.length;let both=(A[a]>>d&1)&&(A[b]>>c&1)&&(A[a]>>c&1)&&(A[b]>>d&1);st.ambiguous+=+both;if(both&&!example.ambiguous)example.ambiguous={H,n,e:H[i],f:H[j],sign,states:(sign?opp:same).map(p=>p.v),B}}
 for(let x=0;x<n;x++)for(let f=0;f<H.length;f++){let[u,v]=H[f];if(x===u||x===v)continue;let du=(u-x+n)%n,dv=(v-x+n)%n;if(du>dv)[u,v]=[v,u];let prev=0,L=[];for(let r=(u+1)%n;r!==v;r=(r+1)%n)if(A[x]>>r&1){let e=Eidx.get(ek(x,r)),sg=S.get(Math.min(e,f)+','+Math.max(e,f));ck(sg!==undefined);let t=1^sg^(x>r)^(u>v);ck(prev<=t,'actual global fan switch monotone');prev=t;L.push(t)}if(L.length>=2){st.fans++;st.fanContacts+=L.length}}
}
function generalPacket(mode='small'){let st={stocks:0,K4:0,K5:0,old:0,paid:0,darts:0,rect:0,bothInternal:0,max:0,forced:0,fullForced:0,ambiguousMax:0,K5freeAmbig:0,actuallyAbsent:0,cross:0,meetings:0,ambiguous:0,fans:0,fanContacts:0},seen=new Set,attempt=0,example={},N=mode==='small'?200:1000;rng=0x849f135e;while(st.stocks<N&&attempt<1000000){attempt++;let n=5+rnd(6),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);let B=convertBase(n,Q),r=auditBase(B);st.stocks++;st.old+=n;st.paid+=r.paid;st.darts+=r.darts;joinAudit(B,st,example);signAudit(B,st,example)}ck(st.stocks===N);return{st,attempt,example}}
function oddTripleOrderTable(){let E=[[0,3],[1,4],[2,5]],C=[[0,1],[0,2],[1,2]],Lout={};for(let m of [1,2,4,7]){let W=[];for(let z=0;z<8;z++){let L=[0,1,2].map(i=>{let A=[0,1,2].filter(k=>C[k].includes(i));return z>>i&1?A.reverse():A}),sign=[0,1,2].map(i=>m>>i&1),r=directedCounterRotation(6,{E,C,L,sign},false,true);if(!r.self.length)W.push({z,H:r.learned})}Lout[m]=W}ck(JSON.stringify(Object.values(Lout).map(W=>W.map(w=>w.z)))===JSON.stringify([[1,6],[0,7],[3,4],[2,5]]));return Lout}
function tripleAudit(B,st,examples){
 let n=B.old.length,H=B.H,edgeSet=new Set(H.map(e=>ek(...e))),{P,reach,mate}=rawLabels(B),bank=new Map,O=new Map;for(let i=0;i<B.match.length;i++)for(let p of B.match[i])bank.set(p,i);for(let[a,b]of B.comp)for(let[u,v]of [[a,mate.get(b)],[b,mate.get(a)]]){let L=O.get(u)||[];L.push(v);O.set(u,L)}
 let paths=H.map(([a,b])=>{let u=B.old[a],v=mate.get(B.old[b]),Q=[u],pre=new Map([[u,null]]);for(let z of Q)for(let w of O.get(z)||[])if(!pre.has(w)){pre.set(w,z);Q.push(w)}ck(pre.has(v));let W=[v];while(W.at(-1)!==u)W.push(pre.get(W.at(-1)));W.reverse();let M=new Map;for(let p of W)if(bank.has(p)){ck(!M.has(bank.get(p)),'simple physical old demand carrier');M.set(bank.get(p),{p,pos:W.indexOf(p)})}return M}),inter=new Map;
 for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++)if(cross(...H[i],...H[j])){let A=paths[i],D=paths[j],M=[...A.keys()].filter(k=>D.has(k)).map(k=>({k,i:A.get(k).pos,j:D.get(k).pos,s:+(A.get(k).p!==D.get(k).p)}));ck(M.length&&M.every(z=>z.s===M[0].s),'actual carrier rigid');inter.set(i+','+j,M)}
 for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++)for(let k=j+1;k<H.length;k++){let A=inter.get(i+','+j),D=inter.get(i+','+k),E=inter.get(j+','+k);if(!A||!D||!E)continue;st.triples++;let m=A[0].s+2*D[0].s+4*E[0].s;if(m!==1&&m!==2&&m!==4&&m!==7)continue;st.odd++;ck(m===2,'actual odd triple sign mask2');let V=[...A,...D,...E].map(z=>z.k);ck(new Set(V).size===V.length,'odd triple no shared bank all3');let before=(A,ka,D,kd)=>Math.max(...A.map(z=>z[ka]))<Math.min(...D.map(z=>z[kd])),after=(A,ka,D,kd)=>Math.min(...A.map(z=>z[ka]))>Math.max(...D.map(z=>z[kd]));let z0=before(A,'i',D,'i'),z1=before(A,'j',E,'i'),z2=before(D,'j',E,'j');ck((z0||after(A,'i',D,'i'))&&(z1||after(A,'j',E,'i'))&&(z2||after(D,'j',E,'j'))&&z0===z1&&z1===z2,'actual odd triple uniform planar order');let W=[...H[i],...H[j],...H[k]].sort((a,b)=>a-b),M=z0?[[0,1],[2,3],[4,5]]:[[0,5],[1,2],[3,4]],req=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if(!M.some(e=>e[0]===a&&e[1]===b)){req.push([W[a],W[b]]);ck(edgeSet.has(ek(W[a],W[b])),'required K222 support')}let extra=M.filter(([a,b])=>edgeSet.has(ek(W[a],W[b]))).length;st.extra+=extra;st.multiContacts+=+(V.length>3);st.maxContacts=Math.max(st.maxContacts,V.length);if(!examples.base)examples.base={n,H,trip:[H[i],H[j],H[k]],z0,M,req,B};if(extra&&!examples.extra)examples.extra={n,H,trip:[H[i],H[j],H[k]],z0,M,req,B};if(V.length>3&&!examples.multi)examples.multi={n,H,trip:[H[i],H[j],H[k]],A,D,E,B}
 }}
function serialExpand(B){let C=JSON.parse(JSON.stringify(B)),orig=C.match.slice();for(let i=0;i<orig.length;i++){let[p,q]=orig[i],u='serial'+i+'+',v='serial'+i+'-',N=C.rot[p].filter(w=>w!==q);C.comp=C.comp.map(e=>e.map(x=>x===p?u:x));for(let w of N)C.rot[w]=C.rot[w].map(x=>x===p?u:x);C.rot[u]=C.rot[p].map(w=>w===q?v:w);C.rot[p]=[v,q];C.rot[v]=[p,u];C.match.push([u,v]);C.comp.push([p,v])}let a=auditBase(C);ck(JSON.stringify(a.H)===JSON.stringify(B.H)&&!a.self.length,'serial paid expansion exact physical');return C}
function oddPacket(mode='small'){let table=oddTripleOrderTable(),st={stocks:0,triples:0,odd:0,extra:0,multiContacts:0,maxContacts:0,paid:0,darts:0},examples={},seen=new Set,attempt=0,wanted=mode==='small'?200:1200;rng=0x849f135e;function add(B){let a=auditBase(B);ck(!a.self.length);st.stocks++;st.paid+=a.paid;st.darts+=a.darts;tripleAudit(B,st,examples)}
 // Six-root mask2 physical base and adjoining optional boundary demands. Two valid triangle orders both represented by random layouts.
 for(let z=0;z<8;z++){let n=6,E=[[0,3],[1,4],[2,5]],M=[[0,1],[2,3],[4,5]];for(let i=0;i<3;i++)if(z>>i&1)E.push(M[i]);E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let X=layoutGeneric(n,E),sign=X.C.map(([i,j])=>+((ek(...E[i])==='0,3'&&ek(...E[j])==='2,5')||(ek(...E[j])==='0,3'&&ek(...E[i])==='2,5'))),Q={...X,sign},B=convertBase(n,Q);add(B);add(serialExpand(B))}
 while(st.stocks<wanted+16&&attempt<1000000){attempt++;let n=5+rnd(6),E=[],p=12+rnd(65);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)continue;let X=layoutGeneric(n,E),sign=X.C.map(()=>+(rnd(101)<50)),Q={...X,sign},f=directedCounterRotation(n,Q,false,true);if(f.self.length)continue;let U=JSON.stringify([n,f.learned]);if(seen.has(U))continue;seen.add(U);add(convertBase(n,Q))}return{st,attempt,table,examples}}
function cutFerrersControl(){let W=[];for(let k=3;k<=6;k++){let C=[],I=new Map;for(let a=0;a<k;a++)for(let b=a+1;b<k;b++){I.set(ek(a,b),C.length);C.push([a,b])}let st={k,valid:0,cut:0,ferrers:0,both:0,odd:0};for(let m=0;m<1<<C.length;m++){let s=(a,b)=>m>>I.get(ek(a,b))&1,ok=true,odd=false;for(let a=0;a<k&&ok;a++)for(let b=a+1;b<k&&ok;b++)for(let c=b+1;c<k;c++){let z=s(a,b)+2*s(a,c)+4*s(b,c);if(![0,2,3,5,6].includes(z)){ok=false;break}if(z===2)odd=true}if(!ok)continue;st.valid++;st.odd+=+odd;let color=Array.from({length:k},(_,i)=>i===0?0:s(0,i)),cut=C.every(([a,b])=>s(a,b)===(color[a]^color[b])),ferr=true;for(let[a,b]of C)if(s(a,b)){for(let i=0;i<=a;i++)for(let j=b;j<k;j++)if(!s(i,j))ferr=false;for(let i=0;i<a;i++)if(s(i,a))ferr=false;for(let j=b+1;j<k;j++)if(s(b,j))ferr=false}ck(cut||ferr,'cut or Ferrers exact');st.cut+=+cut;st.ferrers+=+ferr;st.both+=+(cut&&ferr)}ck(st.valid===2**k-k&&st.cut===2**(k-1)&&st.ferrers===2**(k-1)&&st.both===k);W.push(st)}return W}
function reducedWiringNoGo(){let k=5,E=Array.from({length:k},(_,i)=>[i,i+k]),C=[],I=new Map;for(let a=0;a<k;a++)for(let b=a+1;b<k;b++){I.set(ek(a,b),C.length);C.push([a,b])}let sign=C.map(([a,b])=>+((a===0&&b>=3)||(a===1&&b===4))),W=Array.from({length:k},(_,i)=>i),S=[],count=0,noself=0,selfHist={};function rec(){if(S.length===C.length){ck(W.every((x,i)=>x===k-1-i));let L=E.map((_,i)=>S.filter(e=>C[e].includes(i))),r=directedCounterRotation(2*k,{E,C,L,sign},false,true);count++;if(!r.self.length)noself++;let z=r.self.length;selfHist[z]=(selfHist[z]||0)+1;return}for(let i=0;i<k-1;i++)if(W[i]<W[i+1]){let a=W[i],b=W[i+1];S.push(I.get(ek(a,b)));W[i]=b;W[i+1]=a;rec();W[i]=a;W[i+1]=b;S.pop()}}rec();ck(count===768&&noself===0);return{k,sign,C,count,noself,selfHist}}
function fullOddPacket(mode='small'){return{...oddPacket(mode),necessaryCutFerrers:cutFerrersControl(),scopedWiringNoGo:reducedWiringNoGo()}}
function baseAny(n,G){let w=directedCounterRotation(n,G,true,true),comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned,self:w.self}}
function arcData(B){let mate=new Map,O=new Map;for(let[a,b]of B.match){mate.set(a,b);mate.set(b,a)}for(let a of B.old){mate.set(a,'z:'+a);mate.set('z:'+a,a)}for(let[a,b]of B.comp)for(let[u,v]of [[a,mate.get(b)],[b,mate.get(a)]]){let A=O.get(u)||[];A.push(v);O.set(u,A)}let reach=new Map;for(let v of mate.keys()){let Q=[v],S=new Set(Q);for(let u of Q)for(let w of O.get(u)||[])if(!S.has(w)){S.add(w);Q.push(w)}reach.set(v,S)}
 let H=[],self=[];for(let i=0;i<B.old.length;i++){let a=B.old[i];if(reach.get(a).has(mate.get(a)))self.push(i);for(let j=i+1;j<B.old.length;j++)if(reach.get(a).has(mate.get(B.old[j])))H.push([i,j])}
 return{mate,O,reach,H,self}
}
function cutProductive(B,F){let old=new Set(B.old),live=v=>B.old.some(x=>F.reach.get(x).has(v))&&B.old.some(x=>F.reach.get(v).has(F.mate.get(x))),keep=new Set(B.old);for(let[a,b]of B.match){ck(live(a)===live(b),'mate productive');if(live(a)){keep.add(a);keep.add(b)}}let comp=B.comp.filter(([a,b])=>live(a)&&live(F.mate.get(b))),match=B.match.filter(([a,b])=>keep.has(a)&&keep.has(b)),G=new Set(comp.concat(match).flatMap(([a,b])=>[a+'>'+b,b+'>'+a])),rot={};for(let a of keep)rot[a]=B.rot[a].filter(b=>G.has(a+'>'+b));let C={old:B.old,match,comp,rot},D=arcData(C);ck(D.H.join()===F.H.join()&&D.self.join()===F.self.join(),'productive prune exact reach');return{C,D}}
function coverAudit(rots,edges,labels,oldSet,st,example,B){let E=edges.filter(f=>f.alive&&f.t!=='ring'),P=new Map;for(let[v,A]of rots){let L=A.filter(d=>edges[d>>1].t!=='ring');if(L.length)P.set(v,L)}
 const endpoint=d=>d&1?edges[d>>1].b:edges[d>>1].a;
 let comp=new Map,groups=[];for(let v of P.keys())if(!comp.has(v)){let Q=[v],k=groups.length;comp.set(v,k);for(let a of Q)for(let d of P.get(a)){let b=endpoint(d^1);if(!comp.has(b)){comp.set(b,k);Q.push(b)}}groups.push(Q)}
 let faces=groups.map(()=>[]),idF=new Map,seen=new Set;for(let[v,A]of P)for(let d of A){if(seen.has(d))continue;let Q=[],a=d,outer=false,def=0;do{ck(!seen.has(a));seen.add(a);Q.push(a);let t=a^1,b=endpoint(t),R=P.get(b),j=R.indexOf(t),next=R[(j+1)%R.length],all=rots.get(b),i=all.indexOf(t);if(all[(i+1)%all.length]!==next)outer=true;if(labels.get(t)===labels.get(next))def++;a=next}while(a!==d);let c=comp.get(v),i=faces[c].length;for(let d of Q)idF.set(d,[c,i]);faces[c].push({Q,outer,def})}
 let vs=d=>1^labels.get(d)^labels.get(d^1);
 for(let c=0;c<groups.length;c++){let V=groups[c],F=faces[c],edgesCount=V.reduce((n,v)=>n+P.get(v).length,0)/2,n=V.filter(v=>oldSet.has(v)).length,e=V.filter(v=>!oldSet.has(v)).reduce((z,v)=>{let A=P.get(v).map(d=>labels.get(d)),r=A.reduce((r,b,i)=>r+ +(b!==A[(i+A.length-1)%A.length]),0)/2;return z+r-1},0);ck(V.length-edgesCount+F.length===2&&n>=2);ck(F.filter(f=>f.outer).length===1);let out=F.find(f=>f.outer),b=F.filter(f=>f.def%2).length,bi=F.filter(f=>!f.outer&&f.def%2).length;ck(F.every(f=>f.def>=2),'all faces no-self DAG');ck(out.def>=n,'old defect outer');ck(F.reduce((a,f)=>a+f.def-2,0)===2*n-4-2*e,'Euler excess');ck(bi+2*e<=2*n-2-out.def&&2*n-2-out.def<=n-2);ck(e<=Math.floor(n/2)-1&&b%2===0);
  // Explicit two-sheet lifted rotation, lifted face walks and connectivity.
  let lseen=new Set,LF=0,lens=Array(F.length).fill(0),lparts=0,lv=new Set;
  for(let v of V)for(let s=0;s<2;s++){let key=v+';'+s;if(lv.has(key))continue;lparts++;let Q=[{v,s}];lv.add(key);for(let {v,s} of Q)for(let d of P.get(v)){let a=endpoint(d^1),t=s^vs(d),k=a+';'+t;if(!lv.has(k)){lv.add(k);Q.push({v:a,s:t})}}}
  for(let v of V)for(let d of P.get(v))for(let st0=0;st0<2;st0++){let key=2*d+st0;if(lseen.has(key))continue;let a=d,t=st0,len=0,fid=idF.get(d)[1];do{let k=2*a+t;ck(!lseen.has(k)&&idF.get(a)[1]===fid);lseen.add(k);len++;let rev=a^1,nb=endpoint(rev),A=P.get(nb);t^=vs(a);a=A[(A.indexOf(rev)+1)%A.length]}while(a!==d||t!==st0);ck(len===F[fid].Q.length*(F[fid].def%2?2:1),'lift face monodromy exact');lens[fid]++;LF++}
  ck(lens.every((x,i)=>x===(F[i].def%2?1:2))&&lseen.size===4*edgesCount);ck(2*V.length-2*edgesCount+LF===4-b);ck(lparts===(b?1:2));let g=b?b/2-1:0;ck(!b||g+e<=Math.ceil(n/2)-2,'genus plus run excess');
  st.coverComponents++;st.branch+=b;st.branchInterior+=bi;st.genus+=g;st.maxGenus=Math.max(st.maxGenus,g);st.maxBranch=Math.max(st.maxBranch,b);st.coverExcess+=e;st.coverOld+=n;st.coverFaces+=F.length;st.liftFaces+=LF;st.monodromy+=+(b>0);st.tightBudget+=+(bi+2*e===n-2);st.tightRun+=+(e===Math.floor(n/2)-1);if(b&&!example.branch)example.branch={B,n,e,b,bi,g,out:out.def,F:F.map(f=>({def:f.def,length:f.Q.length,outer:f.outer}))};if((!example.maxGenus||g>example.maxGenus.g)&&b)example.maxGenus={B,n,e,b,bi,g,out:out.def,F:F.map(f=>({def:f.def,length:f.Q.length,outer:f.outer}))}
 }
}
function macroAudit(B,st,example){let U=arcData(B),{C,D}=cutProductive(B,U),{mate,reach}=D,V=[...mate.keys()],idx=new Map(V.map((v,i)=>[v,i])),id=Array(V.length).fill(-1),S=[];st.removedPairs+=B.match.length-C.match.length;st.removedComp+=B.comp.length-C.comp.length;st.actualSelf+=+!!U.self.length;
 for(let i=0;i<V.length;i++)if(id[i]<0){let A=V.filter(v=>reach.get(V[i]).has(v)&&reach.get(v).has(V[i])),j=S.length;S.push(A);for(let v of A){ck(id[idx.get(v)]===-1);id[idx.get(v)]=j}}
 let cid=v=>id[idx.get(v)],M=S.map(A=>cid(mate.get(A[0]))),orb=i=>Math.min(i,M[i]);for(let i=0;i<S.length;i++)ck(M[M[i]]===i&&S[i].every(v=>cid(mate.get(v))===M[i]));
 if(M.some((j,i)=>i===j)){ck(U.self.length,'self-mate SCC implies self');st.mateSCC++;if(!example.mateSCC)example.mateSCC={B,self:U.self,S:S.filter((A,i)=>M[i]===i)};return}
 let mateLoop=C.comp.some(([a,b])=>orb(cid(a))===orb(cid(b))&&cid(a)!==cid(mate.get(b)));if(mateLoop){ck(U.self.length,'intermate SCC loop self');st.mateLoop++;if(!example.mateLoop)example.mateLoop={B,self:U.self};return}
 // Build actual physical rotation with oriented darts (parallel-safe after contraction).
 let edges=[],rots=new Map,look=new Map,oldSet=new Set(C.old);for(let v of Object.keys(C.rot))rots.set(v,[]);
 function edge(a,b,t){let e=edges.length;edges.push({a,b,t,alive:true,x:cid(a),y:cid(b)});if(t!=='ring'){ck(!look.has(a+'>'+b));look.set(a+'>'+b,2*e);look.set(b+'>'+a,2*e+1)}return e}
 for(let[a,b]of C.match)edge(a,b,'match');for(let[a,b]of C.comp)edge(a,b,'comp');for(let a of Object.keys(C.rot))rots.set(a,C.rot[a].map(b=>look.get(a+'>'+b)));
 let n=C.old.length,R=[];for(let i=0;i<n;i++){let a=C.old[i],b='ring:'+i,c=C.old[(i+1)%n],e=edge(a,b,'ring'),f=edge(b,c,'ring');rots.set(b,[2*e+1,2*f]);R.push([e,f])}for(let i=0;i<n;i++){let a=C.old[i],A=rots.get(a);rots.set(a,[2*R[(i+n-1)%n][1]+1,2*R[i][0],...A])}
 const endpoint=d=>{let e=edges[d>>1];return d&1?e.b:e.a},remove=d=>{let A=rots.get(endpoint(d)),j=A.indexOf(d);ck(j>=0);A.splice(j,1)};
 function contract(e){let f=edges[e],a=f.a,b=f.b;ck(a!==b&&!oldSet.has(a)&&!oldSet.has(b),'contract physical hidden');let A=rots.get(a),B=rots.get(b),i=A.indexOf(2*e),j=B.indexOf(2*e+1);ck(i>=0&&j>=0);let Z=A.slice(i+1).concat(A.slice(0,i),B.slice(j+1),B.slice(0,j));for(let d of B)if(d!==2*e+1){let w=edges[d>>1];if(d&1)w.b=a;else w.a=a}f.alive=false;rots.set(a,Z);rots.delete(b)}
 let contractions=0;for(let e=0;e<edges.length;e++){let f=edges[e];if(f.t==='ring'||!f.alive||orb(f.x)!==orb(f.y))continue;ck(f.t==='match'||f.x===M[f.y],'internal literal SCC edge');if(f.a!==f.b){contract(e);contractions++}}
 for(let e=0;e<edges.length;e++){let f=edges[e];if(!f.alive||f.t==='ring')continue;if(orb(f.x)===orb(f.y)){ck(f.a===f.b);remove(2*e);remove(2*e+1);f.alive=false;}else ck(f.a!==f.b)}
 let labels=new Map,orbitVertex=new Map,groupOrbits=new Set;
 for(let[v,A]of rots){if(v.startsWith('ring:'))continue;let bits=[];for(let d of A){let f=edges[d>>1];if(f.t==='ring')continue;ck(f.t==='comp'&&f.alive&&endpoint(d)===v);let z=d&1?f.y:f.x,o=orb(z);if(orbitVertex.has(o))ck(orbitVertex.get(o)===v,'one SCC orbit vertex');else orbitVertex.set(o,v);let bit=+(z!==o);labels.set(d,bit);bits.push(bit)}if(!oldSet.has(v)){ck(bits.length>=2&&bits.includes(0)&&bits.includes(1),'both productive directions');let r=bits.reduce((t,b,i)=>t+(b!==bits[(i+bits.length-1)%bits.length]),0)/2;st.maxRuns=Math.max(st.maxRuns,r);st.macroHidden++;st.excess+=r-1;groupOrbits.add(v)}}
 st.contractions+=contractions;st.macro++;
 // independent faces in the fully contracted rotation system; ring faces excluded.
 let seen=new Set,faces=[],darts=0,def=0,hasBad=false,oldBad=false;
 for(let[v,A]of rots)for(let d of A){if(seen.has(d))continue;let P=[],a=d;do{ck(!seen.has(a));seen.add(a);P.push(a);let t=a^1,nb=endpoint(t),T=rots.get(nb),i=T.indexOf(t);ck(i>=0);a=T[(i+1)%T.length]}while(a!==d);faces.push(P)}
 let alive=edges.filter(e=>e.alive).length;ck(seen.size===2*alive&&rots.size-alive+faces.length===2,'contracted native Euler');st.macroDarts+=seen.size;
 for(let P of faces){if(P.some(d=>edges[d>>1].t==='ring'))continue;let d=0,oldDef=false;for(let j=0;j<P.length;j++){let a=P[j]^1,b=P[(j+1)%P.length];ck(labels.has(a)&&labels.has(b)&&endpoint(a)===endpoint(b));if(labels.get(a)===labels.get(b)){d++;if(oldSet.has(endpoint(a)))oldDef=true}}ck(d!==0,'DAG elementary face cannot be zero-defect');st.boundedFaces++;st.defects+=d;if(d===1){hasBad=true;oldBad||=oldDef;st.oneDefectFaces++;st.oldOneDefect+=+oldDef;}}
 ck(hasBad===!!U.self.length,'universal SCC macro face criterion');if(!hasBad){coverAudit(rots,edges,labels,oldSet,st,example,B);colorMacroHook(rots,edges,labels,oldSet,B)}st.faceSelf+=+hasBad;st.faceNoSelf+=+!hasBad;
 if(oldBad&&!example.oldClosure)example.oldClosure={B,self:U.self,faces:faces.filter(P=>!P.some(d=>edges[d>>1].t==='ring')).map(P=>({ports:P.map(d=>[endpoint(d),labels.get(d)]),def:P.filter((d,i)=>labels.get(d^1)===labels.get(P[(i+1)%P.length])).length}))};if(hasBad&&!oldBad&&!example.hiddenClosure)example.hiddenClosure={B,self:U.self,rot:[...rots],faces:faces.filter(P=>!P.some(d=>edges[d>>1].t==='ring')).map(P=>({ports:P.map(d=>[endpoint(d),labels.get(d)]),def:P.filter((d,i)=>labels.get(d^1)===labels.get(P[(i+1)%P.length])).length}))};if(!hasBad&&contractions&&!example.contractedNoSelf)example.contractedNoSelf={B,rot:[...rots],H:U.H};
}
function expandCycleAny(B,count=2){let C=JSON.parse(JSON.stringify(B)),orig=C.match.slice();for(let i=0;i<orig.length;i++){let[p,q]=orig[i];if(i%2!==0)continue;let last=p,first=null;for(let j=0;j<count;j++){let a='cyc'+i+':'+j+'+',b='cyc'+i+':'+j+'-';C.match.push([a,b]);C.comp.push([last,b]);C.rot[b]=[last,a];C.rot[a]=[b];if(last!==p)C.rot[last].push(b);else first=b;last=a}C.comp.push([last,q]);C.rot[last].push(q);C.rot[p].splice(C.rot[p].indexOf(q)+1,0,first);C.rot[q].splice(C.rot[q].indexOf(p),0,last)}
 let a=arcData(B),b=arcData(C);ck(a.H.join()===b.H.join()&&a.self.join()===b.self.join(),'cycle expansion preserves old rel');return C}
function deleteSome(B){let C=JSON.parse(JSON.stringify(B)),A=[];for(let[a,b]of C.comp){if(rnd(4)===0){C.rot[a]=C.rot[a].filter(v=>v!==b);C.rot[b]=C.rot[b].filter(v=>v!==a)}else A.push([a,b])}C.comp=A;return C}
function outerStock(r,kind){let n=kind==='fan'?r:2*r+1,E=[];if(kind==='fan'){for(let i=1;i<n;i++)E.push([0,i]);for(let i=1;i<n-1;i++)E.push([i,i+1])}else for(let i=0;i<r;i++){let a=2*i+1,b=a+1;E.push([0,a],[0,b],[a,b])}E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let X=layoutGeneric(n,E);ck(X.C.length===0,'outerplanar demand edges');return baseAny(n,{...X,sign:[]})}
function starWindmill(r){let n=2*r+1,old=Array.from({length:n},(_,i)=>'o'+i),comp=[['o0','q']],match=[['p','q']],rot={o0:['q'],q:['o0','p'],p:['q']};for(let i=0;i<r;i++){let a='o'+(2*i+1),b='o'+(2*i+2),u='u'+i,v='v'+i;comp.push(['p',a],['p',b],[a,u],[v,b]);match.push([u,v]);rot.p.push(a,b);rot[a]=[u,'p'];rot[b]=['p',v];rot[u]=[a,v];rot[v]=[u,b]}let B={old,comp,match,rot},F=arcData(B);ck(!F.self.length&&F.H.length===3*r);return B}
function alternatingSCC(r){let old=[],rot={},match=[],comp=[],V=[];for(let i=0;i<r;i++)V.push('p'+i,'q'+((i+1)%r));let n=V.length;for(let j=0;j<n;j++){let v=V[j],a='o'+j;old.push(a);rot[a]=[v];rot[v]=[V[(j+n-1)%n],a,V[(j+1)%n]];comp.push([a,v])}for(let i=0;i<r;i++){match.push(['p'+i,'q'+i]);comp.push(['p'+i,'q'+((i+1)%r)])} // all cycle edges alternating comparison/matching
 let B={old,rot,match,comp},a=arcData(B);ck(!a.self.length&&a.H.length===r*r); // actual rotation orientation may choose inverse order, see macro Euler check
 return B}
function macroPacket(mode='small'){rng=0x229117d8;let N=mode==='small'?200:1000,st={stocks:0,paid:0,removedPairs:0,removedComp:0,actualSelf:0,mateSCC:0,mateLoop:0,macro:0,contractions:0,macroHidden:0,maxRuns:0,excess:0,faceSelf:0,faceNoSelf:0,oneDefectFaces:0,oldOneDefect:0,boundedFaces:0,defects:0,macroDarts:0,coverComponents:0,branch:0,branchInterior:0,genus:0,maxGenus:0,maxBranch:0,coverExcess:0,coverOld:0,coverFaces:0,liftFaces:0,monodromy:0,tightBudget:0,tightRun:0},example={};
 function add(B){st.stocks++;st.paid+=B.match.length;macroAudit(B,st,example)}
 let families=[];for(let n of [4,6,9,12,20]){let prev={...st};add(outerStock(n,'fan'));let z=st.branch-prev.branch,g=st.genus-prev.genus,bi=st.branchInterior-prev.branchInterior;ck(bi===n-2&&g===Math.ceil(n/2)-2&&z===2*Math.ceil(n/2)-2,'sharp fan branch genus');families.push({kind:'fan',n,bi,g,b:z})}for(let r of [1,2,3,5,9,15]){let prev={...st};add(outerStock(r,'windmill'));let z=st.branch-prev.branch,g=st.genus-prev.genus,bi=st.branchInterior-prev.branchInterior;ck(bi===r&&g===Math.ceil(r/2)-1,'windmill exact min genus witness');families.push({kind:'windmill',r,bi,g,b:z});prev={...st};add(starWindmill(r));z=st.branch-prev.branch;g=st.genus-prev.genus;bi=st.branchInterior-prev.branchInterior;ck(bi===r&&g===Math.ceil(r/2)-1,'star windmill exact min genus witness');families.push({kind:'starWindmill',r,bi,g,b:z})}for(let r of [2,3,5,8]){let prev={...st};add(alternatingSCC(r));let e=st.coverExcess-prev.coverExcess,z=st.branch-prev.branch;ck(e===r-1&&z===0,'sharp excess branch tradeoff');families.push({kind:'alternatingSCC',r,e,b:z})}
 for(let z=0;z<N;z++){let n=4+rnd(9),E=[],p=12+rnd(80);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rnd(101)<p)E.push([a,b]);if(!E.length)E.push([0,1]);let X=layoutGeneric(n,E),sign=X.C.map(()=>rnd(2)),B=baseAny(n,{...X,sign});add(B);if(z%7===0)add(expandCycleAny(B,2+rnd(3)));if(z%3===0)add(deleteSome(B));}
 return{st,example,families}
}

function newColorStats(){return{stocks:0,old:0,origEdges:0,origOdd:0,maxOdd:0,maxUsedColors:0,maxChiGap:0,faces:0,defects:0,cornerAncestors:0,nonindependentCorners:0,properCornerReductions:0,threeDefectPolygons:0,interiorFaces:0,peels:0,removedRoots:0,removedOdd:0,carrierAvoid:0,finalBalancedComponents:0,clique:0,sharpClique:0,examples:{}}}
function cs(v,b){return v+'|'+b}
function cv(s){return s.slice(0,-2)}
function cb(s){return +s.at(-1)}
function cm(s){return cs(cv(s),1-cb(s))}
function cInit(rots,edges,labels,oldSet){let R=new Map;for(let[v,A]of rots){if(!v.startsWith('ring:'))R.set(v,A.filter(d=>edges[d>>1].alive&&edges[d>>1].t!=='ring'))}let old=[...oldSet],bits=new Map(old.map(v=>[v,R.get(v).length?labels.get(R.get(v)[0]):0]));return{R,E:edges,L:labels,old,bits}}
function cBuild(G){let{R,E,L,old,bits}=G,oldS=new Set(old),end=d=>d&1?E[d>>1].b:E[d>>1].a,adj=new Map;for(let[v,A]of R)for(let d of A){ck(end(d)===v);let u=cs(v,L.get(d)),w=cs(end(d^1),1-L.get(d^1)),O=adj.get(u)||[];O.push({w,d});adj.set(u,O)}
 let reach=new Map,prevMap=new Map;function get(s){if(!reach.has(s)){let Q=[s],P=new Map([[s,null]]);for(let v of Q)for(let {w,d} of adj.get(v)||[])if(!P.has(w)){P.set(w,{v,d});Q.push(w)}reach.set(s,new Set(Q));prevMap.set(s,P)}return reach.get(s)}
 function path(s,t){let W=get(s);ck(W.has(t),'want existing macro path');let X=[t],D=[],P=prevMap.get(s);while(X.at(-1)!==s){let z=P.get(X.at(-1));ck(z);D.push(z.d);X.push(z.v)}return{X:X.reverse(),D:D.reverse()}}
 let roots=old.map(v=>cs(v,bits.get(v))),H=[];for(let i=0;i<roots.length;i++){let S=get(roots[i]);ck(!S.has(cm(roots[i])));for(let j=i+1;j<roots.length;j++)if(S.has(cm(roots[j])))H.push([i,j])}
 let face=[],fd=new Map,seen=new Set,outer=[];for(let [v,A]of R)for(let d of A){if(seen.has(d))continue;let Q=[],Z=[],d0=d,a=d,isOuter=false;do{ck(!seen.has(a));seen.add(a);Q.push(a);fd.set(a,face.length);let v=end(a^1),S=R.get(v),j=S.indexOf(a^1);ck(j>=0);let b=S[(j+1)%S.length];if(oldS.has(v)&&j===S.length-1)isOuter=true;if(L.get(a^1)===L.get(b))Z.push(cs(v,L.get(b)));a=b}while(a!==d0);let f={Q,Z,outer:isOuter};ck(Z.length>=2,'macro face defect≥2');if(isOuter)outer.push(face.length);face.push(f)}
 let odd=face.map((f,i)=>!f.outer&&f.Z.length%2?i:-1).filter(i=>i>=0),A=s=>roots.map((t,i)=>get(t).has(s)?i:-1).filter(i=>i>=0);
 return{end,adj,get,path,roots,H,face,fd,outer,odd,A}}
function cPolygon(U,p,aSet,S){let h=U.H.find(([i,j])=>aSet.includes(i)&&aSet.includes(j));if(!h)return null;let[i,j]=h,a=U.path(U.roots[i],p),b=U.path(U.roots[j],p),aPhys=new Map(a.X.map((x,k)=>[cv(x),k]));let bj=b.X.findIndex(x=>aPhys.has(cv(x))),ai=aPhys.get(cv(b.X[bj]));ck(b.X[bj]===a.X[ai]);let u=a.X[ai],T=new Map;for(let z of a.X)T.set(cv(z),z);for(let z of b.X.slice(0,bj))T.set(cv(z),z);
 let P=U.path(U.roots[i],cm(U.roots[j])),contact=P.X.map((v,k)=>T.has(cv(v))?{v,k,s:+(v!==T.get(cv(v)))}:null).filter(Boolean);ck(contact[0].s===0&&contact.at(-1).s===1);let k=contact.findIndex((z,k)=>k&&contact[k-1].s===0&&z.s===1);ck(k>0);let x=contact[k-1],y=contact[k],s=x.v,t=cm(y.v);let ax=a.X.indexOf(s),ay=a.X.indexOf(t),bx=b.X.slice(0,bj).indexOf(s),by=b.X.slice(0,bj).indexOf(t);ck(ax>=0&&ax<ai&&by>=0||ay>=0&&ay<ai&&bx>=0,'opposite contacts on distinct branches');let q1=ax>=0?a.D.slice(ax,ai):b.D.slice(bx,bj),q2=ay>=0?a.D.slice(ay,ai):b.D.slice(by,bj),D=P.D.slice(x.k,y.k).concat(q2,q1.slice().reverse().map(d=>d^1)),V=D.map(d=>U.end(d));ck(new Set(V).size===V.length&&D.every((d,k)=>U.end(d^1)===V[(k+1)%D.length]),'simple actual three-defect polygon');
 let blocked=new Set(D.map(d=>d>>1)),F=new Set(U.outer),Q=[...F];for(let z of Q)for(let d of U.face[z].Q)if(!blocked.has(d>>1)){let w=U.fd.get(d^1);if(!F.has(w)){F.add(w);Q.push(w)}}let inner=U.face.map((_,i)=>i).filter(i=>!F.has(i));let odd=inner.filter(k=>U.face[k].Z.length%2);ck(odd.length===1&&U.face[odd[0]].Z.length===3&&inner.every(k=>U.face[k].Z.length<=3),'one actual odd triangular face in polygon');let C=U.face[odd[0]].Z,outer=[s,t,cm(u)],map=outer.map(z=>C.map((w,i)=>U.get(z).has(w)?i:-1).filter(i=>i>=0));ck(map.every(V=>V.length===1)&&new Set(map.flat()).size===3,'three exact boundary sources biject central corner sources');let q=C[map[0][0]],r=C[map[1][0]],w=C[map[2][0]];ck(U.get(q).has(cm(w))&&U.get(cm(w)).has(u)&&U.get(q).has(p));let A=U.A(q),B=U.A(r);ck(A.length<aSet.length&&A.every(i=>aSet.includes(i))&&B.some(i=>aSet.includes(i)&&!A.includes(i)),'strict smaller old ancestor corner');S.properCornerReductions++;S.threeDefectPolygons++;S.interiorFaces+=inner.length;return{p,aSet,h,s,t,u,D,inner:inner.map(k=>U.face[k]),outer,map,A,q,r,w}}
function cPeel(G,S,orig){let U=cBuild(G),b=U.odd.length,all=G.old.slice(),C=new Map,origH=U.H.map(([i,j])=>[all[i],all[j]]),step=0;S.stocks++;S.old+=all.length;S.origEdges+=origH.length;S.origOdd+=b;S.maxOdd=Math.max(S.maxOdd,b);let records=[],clique=origH.length===all.length*(all.length-1)/2&&all.length>=2;if(clique){S.clique++;ck(b===all.length-2);S.sharpClique++}
 while(U.odd.length){let V=[];S.faces+=U.face.length;for(let k of U.odd)for(let p of U.face[k].Z){let A=U.A(p);ck(A.length);V.push({k,p,A});S.defects++;S.cornerAncestors+=A.length;let r=cPolygon(U,p,A,S);if(r){S.nonindependentCorners++;if(!S.examples.reduction)S.examples.reduction={orig,polygon:r}}}V.sort((a,b)=>a.A.length-b.A.length||a.k-b.k||a.p.localeCompare(b.p));let{k,p,A}=V[0];ck(!U.H.some(([i,j])=>A.includes(i)&&A.includes(j)),'minimum ancestor set independent');for(let i of A)C.set(G.old[i],step);let P=U.path(U.roots[A[0]],p),pathV=new Set(P.X.map(cv)),keep=new Set,Vkeep=new Set(G.old.filter((v,i)=>!A.includes(i))),oldH=[];for(let[i,j]of U.H)if(!A.includes(i)&&!A.includes(j)){let W=U.path(U.roots[i],cm(U.roots[j]));ck(W.X.every(v=>!pathV.has(cv(v))),'remaining actual carrier avoids ancestor prefix');S.carrierAvoid++;for(let d of W.D)keep.add(d>>1);for(let v of W.X)Vkeep.add(cv(v));oldH.push([G.old[i],G.old[j]])}let R=new Map;for(let[v,L]of G.R)if(Vkeep.has(v))R.set(v,L.filter(d=>keep.has(d>>1)));let old=G.old.filter((_,i)=>!A.includes(i)),next={...G,R,old},U2=cBuild(next);ck(JSON.stringify(U2.H.map(([i,j])=>[old[i],old[j]]))===JSON.stringify(oldH),'induced exact remnant');ck(U2.odd.length<U.odd.length,'forced odd face opens after removing independent ancestors');S.peels++;S.removedRoots+=A.length;S.removedOdd+=U.odd.length-U2.odd.length;records.push({oddBefore:U.odd.length,oddAfter:U2.odd.length,p,A:A.map(i=>G.old[i]),face:U.face[k]});G=next;U=U2;step++}
 let gauge=new Map;for(let v of G.R.keys())if(!gauge.has(v)){let Q=[v];gauge.set(v,0);S.finalBalancedComponents++;for(let u of Q)for(let d of G.R.get(u)){let w=U.end(d^1),z=gauge.get(u)^1^G.L.get(d)^G.L.get(d^1);if(!gauge.has(w)){gauge.set(w,z);Q.push(w)}else ck(gauge.get(w)===z,'all remaining face voltages zero ⇒ gauge')} }for(let v of G.old)C.set(v,step+(G.bits.get(v)^gauge.get(v)));ck(origH.every(([u,v])=>C.get(u)!==C.get(v)),'actual root colors proper');let used=new Set(C.values()).size;ck(used<=b+2);S.maxUsedColors=Math.max(S.maxUsedColors,used);S.maxChiGap=Math.max(S.maxChiGap,used-b);if(step>=2&&(!S.examples.multi||step>S.examples.multi.records.length))S.examples.multi={orig,records,colors:[...C],initialOdd:b};if(clique&&(!S.examples.clique||all.length>S.examples.clique.n))S.examples.clique={orig,n:all.length,records,colors:[...C],initialOdd:b};}
function colorMacroHook(rots,edges,labels,oldSet,B){if(B5_COLOR_ACTIVE)cPeel(cInit(rots,edges,labels,oldSet),B5_COLOR_ACTIVE,B)}
let B5_COLOR_ACTIVE=null;

function cliqueChain(n,masses=null){let old=Array.from({length:n},(_,i)=>'o'+i),match=[],comp=[],rot={};for(let i=0;i<n-1;i++){let p='p'+i,q='q'+i;match.push([p,q]);comp.push([old[i],q],[p,old[i+1]]);if(i<n-2)comp.push([p,'q'+(i+1)]);rot[p]=[q,old[i+1],...(i<n-2?['q'+(i+1)]:[])];rot[q]=[p,...(i>0?['p'+(i-1)]:[]),old[i]]}for(let i=0;i<n;i++)rot[old[i]]=[...(i<n-1?['q'+i]:[]),...(i>0?['p'+(i-1)]:[])];let B={old,match,comp,rot};if(masses){let out=[];for(let i=0;i<n;i++){let v=old[i],r=masses[i];if(r===1){out.push(v);continue}let p='g'+i+'+',q='g'+i+'-',cl=Array.from({length:r},(_,j)=>'o'+i+'c'+j),A=rot[v];B.comp=B.comp.map(e=>e.map(x=>x===v?p:x));for(let w of A)rot[w]=rot[w].map(x=>x===v?p:x);rot[p]=[q,...A];rot[q]=[p,...cl];B.match.push([p,q]);for(let t of cl){B.comp.push([t,q]);rot[t]=[q];out.push(t)}delete rot[v]}B.old=out}let F=arcData(B),N=B.old.length,m=masses||Array(n).fill(1);ck(!F.self.length&&F.H.length===(N*N-m.reduce((a,b)=>a+b*b,0))/2,'actual clique/multipartite chain');return B}
function colorPacket(mode='small'){let S=newColorStats();B5_COLOR_ACTIVE=S;let R=macroPacket(mode),families=[];for(let n of (mode==='small'?[2,3,4,6,10]:[2,3,4,5,6,9,12,20]))for(let variant of [0,1]){let M=variant?Array.from({length:n},(_,i)=>1+(i*7+3)%4):null,B=cliqueChain(n,M),p={...R.st},prev=S.origOdd;macroAudit(B,R.st,{});ck(R.st.branchInterior-p.branchInterior===n-2&&S.origOdd-prev===n-2);families.push({k:n,masses:M,old:B.old.length,paid:B.match.length,b:n-2,genus:R.st.genus-p.genus})}B5_COLOR_ACTIVE=null;return{stats:S,macro:R.st,families:R.families.concat(families)}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(colorPacket(process.argv[2]||'small'),null,2));
