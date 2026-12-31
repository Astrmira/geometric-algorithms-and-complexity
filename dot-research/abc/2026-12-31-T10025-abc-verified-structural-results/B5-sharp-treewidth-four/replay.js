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


function arrangementT(t){let r=t.length/2,E=Array.from({length:r},(_,i)=>[i,i+r]),C=[],L=E.map(()=>[]),seen=new Set;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){let a=i,b=i+r,c=j,d=j+r,x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key))return null;seen.add(key);let k=C.length;C.push([i,j]);L[i].push({k,x});L[j].push({k,x})}return {E,C,L:L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(z=>z.k))}}

function rectSigns(masses){let [a,b,c,d=0]=masses,r=a+b+c+d,s=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)s.push(+(i<a+b&&j>=a+b&&!(i>=a&&j<a+b+c)));return s}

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


function adjacentChordBase(n,E){
 let C=[],L=E.map(()=>[]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)ck(!cross(...E[i],...E[j]),'outerplanar base');
 let w=directedCounterRotation(n,{E,C,L,sign:[]},true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}
}


function treeBase(n,k){
 let match=[],comp=[],rot={},oldNames=[];function edge(a,b,M){M.push([a,b]);(rot[a]??=[]).push(b);(rot[b]??=[]).push(a)}
 for(let i=0;i<k;i++){edge('b:'+i+':0','b:'+i+':1',match);if(i)edge('b:'+(i-1)+':'+rnd(31)%2,'b:'+i+':'+rnd(31)%2,comp)}
 for(let i=0;i<n;i++){let o='old'+i;oldNames.push(o);edge(o,'b:'+rnd(k)+':'+rnd(31)%2,comp)}
 for(let A of Object.values(rot))for(let i=A.length-1;i>0;i--){let j=rnd(i+1);[A[i],A[j]]=[A[j],A[i]]}
 // Face of a tree visits the old leaves in cyclic order. Fix orientation by the actual boundary-ring replay.
 let start=oldNames[0],a=start,b=rot[a][0],leaf=[],count=0;do{if(oldNames.includes(a))leaf.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c;count++;}while(a!==start||b!==rot[start][0]);ck(leaf.length===n&&count===2*(comp.length+match.length));
 function finish(old){let RR=Object.fromEntries(Object.entries(rot).map(([v,A])=>[v,A.slice()])),ring=[];for(let i=0;i<n;i++){let x=old[i],y=old[(i+1)%n],v='tb:'+i,p='tb:'+((i+n-1)%n);RR[x]=[p,v,...RR[x]];RR[v]=[x,y];ring.push(x,v)}return physicalAudit(comp,match,RR,old,ring)}
 let H;try{H=finish(leaf)}catch(e){leaf.reverse();H=finish(leaf)}ck(!H.self.length);return {old:leaf,match,comp,rot,H:H.H}
}



function chordBase(n,m,kind=0){
 let M=prepare(n),E=[],S=new Set,colors=Array.from({length:n},(_,i)=>kind?i%2:+(i>=Math.floor(n/2)));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(colors[a]!==colors[b])E.push([a,b]);for(let i=E.length-1;i>0;i--){let j=rnd(i+1);[E[i],E[j]]=[E[j],E[i]]}E=E.slice(0,m);
 E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let C=[],L=E.map(()=>[]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);L[i].push({k,p});L[j].push({k,p})}
 L=L.map(A=>A.sort((a,b)=>cmp(a.p.x,b.p.x)).map(x=>x.k));let sign=C.map(([i,j])=>colors[E[i][0]]^colors[E[j][0]]),w=directedCounterRotation(n,{E,C,L,sign},true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}
}


function convertBase(n,G){let w=directedCounterRotation(n,G,true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}}


function nonbipBase(r,mass){let t=[],C=100*r*r;for(let z of[0,1])for(let i=1;i<=r;i++){let x=(i+(z?1:-1)*Math.sqrt(4*C-3*i*i))/2;t.push(BigInt(Math.round(x*1e9)))}let g=arrangementT(t);ck(g);return convertBase(2*r,{...g,sign:rectSigns(mass)})}





const bit=x=>x&-x,pc=x=>{let n=0;for(;x;x&=x-1)n++;return n},idx=x=>31-Math.clz32(x);
function treewidth(n,E){let adj=Array(n).fill(0);for(let[a,b]of E){adj[a]|=1<<b;adj[b]|=1<<a}let M=(1<<n)-1,dp=new Int8Array(1<<n).fill(127);dp[0]=0;
 for(let S=0;S<M;S++){let R=M^S,comp=[],Q=S;while(Q){let T=bit(Q),V=T,N=0;while(T){let a=idx(bit(T));T^=1<<a;let B=adj[a]&S&~V;V|=B;T|=B;N|=adj[a]&R;}comp.push([V,N]);Q&=~V}
 for(let Q=R;Q;Q&=Q-1){let v=idx(bit(Q)),P=adj[v]&R;for(let [V,N]of comp)if(N>>v&1)P|=N;P&=~(1<<v);let d=Math.max(dp[S],pc(P));let Y=S|1<<v;if(d<dp[Y])dp[Y]=d}
 }return dp[M];
}

function minFill(n,E){let A=Array(n).fill(0);for(let[a,b]of E){A[a]|=1<<b;A[b]|=1<<a}let U=(1<<n)-1,max=0;while(U){let c=-1,best=1e9;for(let Z=U;Z;Z&=Z-1){let x=idx(bit(Z)),N=A[x]&U,fill=0;for(let T=N;T;T&=T-1){let y=idx(bit(T));fill+=pc(N&~(A[y]|1<<y));}let k=fill*100+pc(N);if(k<best){best=k;c=x}}let N=A[c]&U;max=Math.max(max,pc(N));for(let T=N;T;T&=T-1){let y=idx(bit(T));A[y]|=N&~(1<<y);}U^=1<<c;}return max}
function allGround(n,H,limit=Infinity){let adj=Array(n).fill(0);for(let[a,b]of H){adj[a]|=1<<b;adj[b]|=1<<a}
let st={total:0,skip:0,exact:0,max:0,best:null};for(let M=0;M<1<<n;M++){let m=pc(M);if(m<5)continue;for(let closed of [false,true]){st.total++;
let E=[],seen=new Set,ids=new Map,base=[],k=0;for(let T=M;T;T&=T-1){let v=idx(bit(T));ids.set(v,k++);base.push(v)}
for(let v=0;v<n;v++){let T=(adj[v]|(closed?1<<v:0))&M;if(pc(T)!==2||seen.has(T))continue;seen.add(T);E.push([ids.get(idx(bit(T))),ids.get(idx(T^bit(T)))]);}
if(minFill(m,E)<=st.max){st.skip++;continue;}st.exact++;let tw=treewidth(m,E);if(tw>st.max){st.max=tw;st.best={m,base,closed,E,tw};if(tw>=limit)return st;}
}}return st;}

function init(d,bits){
 const e=(a,b)=>{if(a===b)return false;if((a+1)%d===b)return !!(bits>>a&1);if((b+1)%d===a)return !!(bits>>b&1);return false};
 let P=[],G=[];for(let a=0;a<d;a++)for(let b=a+1;b<d;b++){P.push({p:(1<<a)|(1<<b),a,b});if(e(a,b))G.push([a,b])}
 const rel=(a,p)=>p>>a&1;
 for(let W of P){W.gs=[];for(let g=0;g<d;g++){let z=g+.5,ok=true;for(let [a,b]of G)for(let u of [W.a,W.b])if(cross(a,b,u,z)){if(!(e(a,u)&&rel(b,W.p))&&!(e(b,u)&&rel(a,W.p)))ok=false;}if(ok)W.gs.push(g);}}
 function compat(W,g,Q,h,before){let z=g+.5,y=h+.5;if(g===h){z=g+(before?.3:.7);y=g+(before?.7:.3)}for(let a of [W.a,W.b])for(let b of [Q.a,Q.b])if(cross(a,z,b,y)&&!e(a,b))return false;return true;}
 return{d,bits,e,P,G,compat};
}
function candidate(I){
 let {d,P,compat}=I,S=Array.from({length:d},()=>[]),order=P.slice();
 for(let i=order.length-1;i>0;i--){let j=rnd(i+1);[order[i],order[j]]=[order[j],order[i]]}
 for(let W of order){let opts=W.gs.flatMap(g=>Array.from({length:S[g].length+1},(_,j)=>[g,j]));for(let i=opts.length-1;i>0;i--){let j=rnd(i+1);[opts[i],opts[j]]=[opts[j],opts[i]]}
 for(let [g,k]of opts){let ok=true;outer:for(let h=0;h<d;h++)for(let i=0;i<S[h].length;i++)if(!compat(W,g,S[h][i],h,k<=i)){ok=false;break outer}
 if(ok){S[g].splice(k,0,W);break;}}
 }
 let seq=[],D=[],set=new Set,add=(a,b)=>{let k=a+','+b;if(!set.has(k)){set.add(k);D.push([a,b])}}
 for(let i=0;i<d;i++){seq.push(i);let Q=Array.from({length:d},(_,j)=>j).filter(j=>I.e(i,j));if(Q.length===2)add(...Q);for(let W of S[i]){seq.push(d+W.p);add(W.a,W.b)}}
 return{seq,D};
}
function physicalTw(I,seq,tries=5){
 const d=I.d,n=seq.length,rel=(a,b)=>{if(a===b)return 0;if(a<d&&b<d)return +I.e(a,b);if(a>=d&&b>=d)return -1;if(a>=d)[a,b]=[b,a];return ((b-d)>>a)&1;};
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rel(seq[i],seq[j])===1)E.push([i,j]);let C=[],sign=[];
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){
 let[a,b]=E[i].map(i=>seq[i]),[c,f]=E[j].map(i=>seq[i]),yes=[0,1].filter(s=>s?rel(a,c)!==0&&rel(b,f)!==0:rel(a,f)!==0&&rel(b,c)!==0);
 if(!yes.length)return null;ck(yes.length===1);C.push([i,j]);sign.push(yes[0]);
 }
 for(let tr=0;tr<tries;tr++){
 let t=[BigInt(1+rnd(100))];for(let i=1;i<n;i++)t.push(t.at(-1)+BigInt(1+rnd(10000)));
 let L=E.map(()=>[]),seen=new Set,ok=true;for(let k=0;k<C.length;k++){let[i,j]=C[k],[a,b]=E[i],[c,f]=E[j],den=t[a]+t[b]-t[c]-t[f];if(!den){ok=false;break}let x=frac(t[a]*t[b]-t[c]*t[f],den),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key)){ok=false;break}seen.add(key);L[i].push({k,x});L[j].push({k,x});}
 if(!ok)continue;L=L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(q=>q.k));let w;try{w=directedCounterRotation(n,{E,C,L,sign},true,true)}catch(e){continue}
 if(w.self.length||w.learned.some(([a,b])=>rel(seq[a],seq[b])===0))continue;return{d,bits:I.bits,seq,t:t.map(String),E,C,L,sign,w};
 }return null;
}

function augmented(I,seq){
 const d=I.d,ground=Array.from({length:d},(_,i)=>i),S=ground.map(()=>[]);
 for(let i=0,g=-1;i<seq.length;i++){let a=seq[i];if(a<d){g=a;}else S[g].push({mask:a-d,temp:false,id:"b:"+a});}
 let old=[],temps=0;
 for(let i=0;i<d;i++){
 old.push({a:i,id:"a:"+i});let Q=S[i],j=(i+1)%d;
 if(I.e(i,j)){
 // q with neighbor j and its other neighbor i-1 is L; q with neighbor i and other j+1 is R.
 let Li=Q.findIndex(q=>q.mask===((1<<j)|(1<<((i+d-1)%d))));
 let Ri=Q.findIndex(q=>q.mask===((1<<i)|(1<<((j+1)%d))));
 ck(Li<0||Ri<0||Li<Ri,'L before R');
 let at=Li>=0?Li+1:Ri>=0?Ri:0;
 Q.splice(at,0,{mask:1<<j,temp:true,id:"t:"+temps++},{mask:1<<i,temp:true,id:"t:"+temps++});
 }
 old.push(...Q);
 }
 let n=old.length,A=old.map((a,i)=>a.a!==undefined?i:-1).filter(i=>i>=0),E=[],G=[];
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)if(I.e(i,j))G.push([A[i],A[j]]);
 for(let i=0;i<n;i++)if(old[i].a===undefined)for(let j=0;j<d;j++)if(old[i].mask>>j&1)E.push(A[j]<i?[A[j],i]:[i,A[j]]);
 const rel=(i,j)=>{let a=old[i],b=old[j];if(i===j)return 0;if(a.a!==undefined&&b.a!==undefined)return +I.e(a.a,b.a);if(a.a===undefined&&b.a===undefined)return -1;if(a.a===undefined)[a,b]=[b,a];return (b.mask>>a.a)&1;};
 const root=e=>old[e[0]].a!==undefined?e[0]:e[1],flip=e=>+(root(e)===e[1]);
 let C=[],sign=[],groundCross=0;
 for(let [a,b]of G)for(let [c,f]of E)if(cross(a,b,c,f)){
 groundCross++;ck((rel(a,c)!==0&&rel(b,f)!==0)||(rel(a,f)!==0&&rel(b,c)!==0),'augmented side-spoke switch');}
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){
 ck(I.e(old[root(E[i])].a,old[root(E[j])].a),'augmented spoke ground connector');
 C.push([i,j]);sign.push(1^flip(E[i])^flip(E[j]));}
 let data=null;
 for(let tr=0;tr<10;tr++){
 let t=[BigInt(1+rnd(100))];for(let i=1;i<n;i++)t.push(t.at(-1)+BigInt(1+rnd(10000)));
 let L=E.map(()=>[]),seen=new Set,ok=true;for(let k=0;k<C.length;k++){let[i,j]=C[k],[a,b]=E[i],[c,f]=E[j],den=t[a]+t[b]-t[c]-t[f];if(!den){ok=false;break}let x=frac(t[a]*t[b]-t[c]*t[f],den),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key)){ok=false;break}seen.add(key);L[i].push({k,x});L[j].push({k,x});}
 if(!ok)continue;L=L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(q=>q.k));let w=directedCounterRotation(n,{E,C,L,sign},true,true);ck(w.ok&&!w.self.length,'actual augmented no-self');
 let H=new Set(w.learned.map(e=>e.join(',')));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=rel(i,j);if(v!==-1)ck(H.has(i+','+j)===(v===1),'actual prescribed full restriction');}
 // Independently delete temporary leaf incidences and run the physical comparisons again.
 let O=new Map(),key=(a,s)=>a<n?"o"+a:"h"+a+":"+s,neg=x=>x.startsWith('o')?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0');
 function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let [a,p,b,q]of w.D){if(a<n&&old[a].temp||b<n&&old[b].temp)continue;let u=key(a,p),v=key(b,q);arc(u,neg(v));arc(v,neg(u));}
 let learned=[],retain=old.map((v,i)=>!v.temp?i:-1).filter(i=>i>=0);
 for(let i of retain){let Q=['o'+i],R=new Set(Q);for(let x of Q)for(let y of O.get(x)||[])if(!R.has(y)){R.add(y);Q.push(y)}ck(!R.has('z'+i));for(let j of retain)if(i<j){ck(R.has('z'+j)===H.has(i+','+j));if(R.has('z'+j))learned.push([i,j]);}}
 data={d,bits:I.bits,seq,old,A,E,C,L,sign,t:t.map(String),w,temps,groundCross,retained:retain,learned};break
 }
 ck(data,'nondegenerate exact layout found');return data;
}

function permute(S,L,cb){if(!L.length){cb(S);return;}for(let i=0;i<L.length;i++)permute(S.concat(L[i]),L.slice(0,i).concat(L.slice(i+1)),cb);}
function geometryChecks(){
 let two={orders:0,chains:0,shared:0,arcForced:0},three={orders:0,chains:0,bad:0},fan={orders:0,crossTests:0,orderedTests:0};
 function context(seq){let pos=new Map(seq.map((x,i)=>[x,i])),n=seq.length,t=seq.map((_,i)=>BigInt((i+2)*(i+3)+3*i));
 const C=(E,F)=>cross(pos.get(E[0]),pos.get(E[1]),pos.get(F[0]),pos.get(F[1]));
 function x(E,F){let[a,b]=E.map(v=>t[pos.get(v)]),[c,d]=F.map(v=>t[pos.get(v)]);return frac(a*b-c*d,a+b-c-d);}
 function before(E,F,G){let v=cmp(x(E,F),x(E,G));return pos.get(E[0])<pos.get(E[1])?v<0:v>0;}
 let arc=(a,b,v)=>{let o=(pos.get(v)-pos.get(a)+n)%n,d=(pos.get(b)-pos.get(a)+n)%n;return o>0&&o<d};
 return {pos,C,before,arc};}
 for(let map of [[3,4,5],[3,4,3]])permute([0],[1,2,...new Set(map)],seq=>{let X=context(seq);if(X.pos.get(1)>X.pos.get(2))return;two.orders++;let P=map.map((b,a)=>[a,b]);if(!X.C(P[0],P[1])||!X.C(P[1],P[2])||X.C(P[0],P[2])||!X.before(P[1],P[2],P[0]))return;
 two.chains++;if(map[0]===map[2])two.shared++;else{ck(X.arc(0,1,map[2]));two.arcForced++;}});
 for(let map of [[4,5,6,7],[4,5,4,7],[4,5,6,5],[4,5,4,5],[4,5,6,4]])permute([0],[1,2,3,...new Set(map)],seq=>{let X=context(seq);if(!(X.pos.get(1)<X.pos.get(2)&&X.pos.get(2)<X.pos.get(3)))return;three.orders++;let P=map.map((b,a)=>[a,b]);
 if(!X.C(P[0],P[1])||!X.C(P[1],P[2])||!X.C(P[2],P[3])||X.C(P[0],P[2])||X.C(P[1],P[3]))return;
 if(!X.before(P[1],P[2],P[0])||!X.before(P[2],P[1],P[3]))return;three.chains++;ck(X.C(P[0],P[3]));});
 // Root x=0, y=1. On either common boundary arc choose the order from y toward x.
 permute([0],[1,2,3,4],seq=>{let X=context(seq);fan.orders++;let side=v=>X.arc(1,0,v),ord=(a,b)=>side(a)?X.pos.get(a)<X.pos.get(b):X.pos.get(a)>X.pos.get(b);if(![3,4].every(v=>side(v)===side(2)))return;
 for(let a of [2,3,4])for(let b of [2,3,4])if(a!==b){ck(X.C([0,a],[1,b])===ord(a,b));fan.crossTests++}
 // two x-spokes crossing a fixed y-spoke q=4, and two y-spokes crossing fixed x-spoke p=4.
 if(X.C([0,2],[1,4])&&X.C([0,3],[1,4])){ck(X.before([1,4],[0,2],[0,3])===ord(2,3));fan.orderedTests++;}
 if(X.C([0,4],[1,2])&&X.C([0,4],[1,3])){ck(X.before([4,0],[1,2],[1,3])===ord(2,3));fan.orderedTests++;}
 });
 return {two,three,fan};
}

function ek(a,b){return a<b?a+','+b:b+','+a}
function cycPos(order){return new Map(order.map((v,i)=>[v,i]))}
function alt(P,a,b,c,d){return cross(P.get(a),P.get(b),P.get(c),P.get(d))}
function bfsEdges(n,E,start,end,skip=-1){let adj=Array.from({length:n},()=>[]);for(let k=0;k<E.length;k++)if(k!==skip){let[a,b]=E[k];adj[a].push([b,k]);adj[b].push([a,k])}
 let prev=new Map([[start,null]]),Q=[start];for(let v of Q){if(v===end)break;for(let[x,k]of adj[v])if(!prev.has(x)){prev.set(x,[v,k]);Q.push(x)}}
 if(!prev.has(end))return null;let vertices=[end],edges=[];while(vertices.at(-1)!==start){let[v,k]=prev.get(vertices.at(-1));vertices.push(v);edges.push(k)}return{vertices:vertices.reverse(),edges:edges.reverse()}
}
function cactusBlocks(n,E){
 let unused=new Set(E.map((_,i)=>i)),out=[];
 while(unused.size){let k=unused.values().next().value,[a,b]=E[k],path=bfsEdges(n,E,b,a,k);
 if(!path){out.push({cycle:false,vertices:[a,b],edges:[k]});unused.delete(k);continue;}
 let es=[k,...path.edges],vs=[a,...path.vertices.slice(0,-1)];ck(vs.length===es.length&&new Set(vs).size===vs.length&&es.every(x=>unused.has(x)),'quotient cactus block');
 es.forEach(x=>unused.delete(x));out.push({cycle:true,vertices:vs,edges:es})
 }
 // bipartite blocks-components incidence forest, including isolated component labels.
 let N=n+out.length,T=Array.from({length:N},()=>[]);for(let i=0;i<out.length;i++)for(let v of out[i].vertices){T[v].push(n+i);T[n+i].push(v)}
 let seen=new Set;for(let i=0;i<N;i++)if(!seen.has(i)){let Q=[i],z=0;seen.add(i);for(let j of Q){z+=T[j].length;for(let k of T[j])if(!seen.has(k)){seen.add(k);Q.push(k)}}ck(z===2*(Q.length-1),'cactus incidence forest')}
 return out;
}
function makeDecomp(){
 let B=[],T=[];const bag=V=>{let j=B.length;B.push([...new Set(V)]);T[j]=[];return j};
 const link=(u,v)=>{ck(u!==v&&!T[u].includes(v));T[u].push(v);T[v].push(u)};
 const find=(I,V)=>{let j=I.find(i=>V.every(v=>B[i].includes(v)));ck(j!==undefined,'attachment bag exists');return j};
 return{B,T,bag,link,find};
}
function verifyDecomp(V,E,D){
 let {B,T}=D;ck(B.length&&T.reduce((s,R)=>s+R.length,0)===2*(B.length-1),'tree edge count');
 let Q=[0],seen=new Set(Q);for(let j of Q)for(let k of T[j])if(!seen.has(k)){seen.add(k);Q.push(k)}ck(seen.size===B.length,'decomp connected');
 for(let e of E)ck(B.some(A=>e.every(v=>A.includes(v))),'all D edges covered');
 for(let v of V){let S=new Set(B.map((A,i)=>A.includes(v)?i:-1).filter(i=>i>=0));ck(S.size);let a=S.values().next().value,Q=[a],seen=new Set(Q);for(let j of Q)for(let k of T[j])if(S.has(k)&&!seen.has(k)){seen.add(k);Q.push(k)}ck(seen.size===S.size,'running occurrence connected')}
 ck(Math.max(...B.map(A=>A.length))<=5);
 return Math.max(...B.map(A=>A.length))-1
}
function traces(H,Q,closed){
 let W=new Map;for(let x=0;x<H.length;x++){let T=Q.filter(v=>H[x].has(v)||(closed&&x===v));if(T.length===2){let k=ek(...T);if(!W.has(k))W.set(k,x)}}
 return W
}
function chordCells(H,A){
 let G=[];for(let a of A)for(let b of A)if(a<b&&H[a].has(b))G.push([a,b]);let cells=[A.slice()],chosen=[];
 for(let[a,b]of G){let i=cells.findIndex(Q=>Q.includes(a)&&Q.includes(b)&&Math.abs(Q.indexOf(a)-Q.indexOf(b))>1&&Math.abs(Q.indexOf(a)-Q.indexOf(b))<Q.length-1);
 if(i<0)continue;let Q=cells[i],p=Q.indexOf(a),q=Q.indexOf(b);if(p>q)[p,q]=[q,p];cells.splice(i,1,Q.slice(p,q+1),Q.slice(q).concat(Q.slice(0,p+1)));chosen.push([a,b])}
 return{cells,chosen}
}
function localDecomp(H,Q,closed,D,st){
 let n=H.length,m=Q.length,W=traces(H,Q,closed),E=[...W.keys()].map(k=>k.split(',').map(Number)),S=Q.map((v,i)=>H[v].has(Q[(i+1)%m])),P=cycPos(Q),qS=new Set(Q),start=D.B.length;st.localCells++;st.localPairs+=E.length;
 if(m<=2){let j=D.bag(Q);return {I:[j],E}}
 for(let a of Q)for(let b of Q)if(a<b&&H[a].has(b)){let d=Math.abs(P.get(a)-P.get(b));ck(d===1||d===m-1,'cell H sides only')}
 if(S.every(Boolean)){
 st.fullCycle++;
 for(let [a,b]of E){let d=Math.abs(P.get(a)-P.get(b));ck(Math.min(d,m-d)<=2,'full cycle square')}
 let I=[];if(m<=5)I.push(D.bag(Q));else for(let i=2;i<m;i++){let j=D.bag(Q.slice(0,2).concat(Q.slice(i,i+3)));if(I.length)D.link(I.at(-1),j);I.push(j)}
 return {I,E}
 }
 let gap=S.indexOf(false),V=Q.slice(gap+1).concat(Q.slice(0,gap+1)),blocks=[],T=[];
 for(let v of V){if(T.length&&!H[T.at(-1)].has(v)){blocks.push(T);T=[];}T.push(v)}if(T.length)blocks.push(T);
 let bId=new Map,iId=new Map;for(let i=0;i<blocks.length;i++)blocks[i].forEach((v,j)=>{bId.set(v,i);iId.set(v,j)});
 let nb=blocks.length,CE=[],edata=[],long=Array.from({length:nb},()=>[]),centerRoot=new Map,used=new Set,per=Array.from({length:nb},()=>[]);
 function addCenter(x,C,roots){ck(!qS.has(x));ck(roots.every(v=>bId.get(v)===C));let info=centerRoot.get(x)||[];info.push({C,roots});centerRoot.set(x,info);per[C].push(x);}
 for(let [a,b]of E){let i=bId.get(a),j=bId.get(b),x=W.get(ek(a,b));
 if(i!==j){ck(!used.has(x));used.add(x);CE.push([i,j]);edata.push({a,b,x,i,j});addCenter(x,i,[a]);addCenter(x,j,[b]);st.crossEdges++;}
 else if(Math.abs(iId.get(a)-iId.get(b))>=3){ck(!used.has(x));used.add(x);long[i].push({a,b,x});addCenter(x,i,[a,b]);st.internalLong++;}
 }
 // Every selected center can be placed between collapsed blocks, never in a present side gap.
 let qOrder=Q.slice(),allList=[],mapRep=new Map;for(let i=0;i<nb;i++)mapRep.set(blocks[i][0],i);
 for(let x of used){let best=-1,dist=n+1;for(let v of Q){let d=(x-v+n)%n;if(d>0&&d<dist){dist=d;best=v}}ck(best>=0);let next=Q[(P.get(best)+1)%m];ck(!H[best].has(next),'outside center lies only in absent-side gap');st.absentGap++;}
 for(let x=0;x<n;x++){if(mapRep.has(x))allList.push("c"+mapRep.get(x));if(used.has(x))allList.push("w"+x)}
 let PP=cycPos(allList),sp=[];for(let [x,L]of centerRoot)for(let o of L)sp.push(["c"+o.C,"w"+x]);
 for(let i=0;i<sp.length;i++)for(let j=i+1;j<sp.length;j++){st.quotientTests++;ck(!alt(PP,...sp[i],...sp[j]),'outerplane subdivided component quotient with long leaves');}
 let B=cactusBlocks(nb,CE);st.blocks+=nb;st.cactusBlocks+=B.length;st.cycles+=B.filter(x=>x.cycle).length;st.doubleCycles+=B.filter(x=>x.cycle&&x.edges.length===2).length;
 let items=long.map(L=>L.map(e=>({roots:[e.a,e.b],centers:[e.x]}))),Battach=new Map;
 const rootsAt=(k,C)=>{let e=edata[k];return e.i===C?e.a:e.b};
 for(let j=0;j<B.length;j++){let K=B[j];if(!K.cycle)continue;for(let C of K.vertices){let k=K.edges.filter(k=>CE[k].includes(C));ck(k.length===2);let roots=k.map(q=>rootsAt(q,C)),centers=k.map(q=>edata[q].x);items[C].push({roots,centers});Battach.set(j+','+C,roots);if(Math.abs(iId.get(roots[0])-iId.get(roots[1]))>=3)st.virtualLong++;}}
 let CI=[];
 for(let i=0;i<nb;i++){
 let U=blocks[i],o=x=>(x-U.at(-1)+n)%n,all=per[i].slice().sort((x,y)=>o(x)-o(y));ck(new Set(all).size===all.length);
 let idx=new Map(all.map((v,k)=>[v,k])),Iitems=items[i];
 for(let R of Iitems)if(R.centers.length===2){ck(Math.abs(idx.get(R.centers[0])-idx.get(R.centers[1]))===1,'cycle attachment centers consecutive');st.consecutive++}
 for(let j=0;j<all.length;j++)for(let k=j+1;k<all.length;k++){let A=centerRoot.get(all[j]).find(v=>v.C===i).roots,B=centerRoot.get(all[k]).find(v=>v.C===i).roots;
 for(let a of A)for(let b of B){st.monotone++;ck(iId.get(b)<=iId.get(a)+1,'component root anti-monotone except neighbor');}}
 let intervals=Iitems.map(R=>R.roots.map(v=>iId.get(v)).sort((a,b)=>a-b)).filter(([a,b])=>b-a>=3);
 for(let j=0;j<intervals.length;j++)for(let k=j+1;k<intervals.length;k++){let[a,b]=intervals[j],[c,d]=intervals[k];st.intervalChecks++;ck(Math.min(b,d)-Math.max(a,c)<=1,'long augmented interval overlap at most one');}
 let J=[];for(let t=0;t<U.length;t++){let bag=U.slice(t,t+3);for(let[a,b]of intervals)if(a<t&&t<=b-2)bag.push(U[a]);ck(new Set(bag).size<=4);let j=D.bag(bag);if(J.length)D.link(J.at(-1),j);J.push(j)}
 for(let R of Iitems)D.find(J,R.roots);CI.push(J);
 }
 // Actual quotient blocks form a tree of small cycle/edge skeletons attached at local bags.
 let incidenceAdj=Array.from({length:nb},()=>[]);
 for(let j=0;j<B.length;j++){let K=B[j],I=[];if(!K.cycle){let e=edata[K.edges[0]],v=D.bag([e.a,e.b]);I=[v];D.link(v,D.find(CI[e.i],[e.a]));D.link(v,D.find(CI[e.j],[e.b]));}
 else{
 let Wv=new Set,WE=new Set;for(let k of K.edges){let e=edata[k];Wv.add(e.a);Wv.add(e.b);WE.add(ek(e.a,e.b))}
 for(let C of K.vertices){let[a,b]=Battach.get(j+','+C);Wv.add(a);Wv.add(b);if(a!==b)WE.add(ek(a,b));}
 let F=[...WE].map(k=>k.split(',').map(Number)),Adj=new Map([...Wv].map(v=>[v,[]]));for(let[a,b]of F){Adj.get(a).push(b);Adj.get(b).push(a)}
 ck([...Adj.values()].every(L=>L.length<=2));let first=[...Wv].find(v=>Adj.get(v).length===1)??Wv.values().next().value,Q=[first];
 for(;;){let a=Q.at(-1),b=Adj.get(a).find(v=>!Q.includes(v));if(b===undefined)break;Q.push(b)}ck(Q.length===Wv.size);
 if(Q.length<=2)I.push(D.bag(Q));else for(let k=1;k<Q.length-1;k++){let a=D.bag([Q[0],Q[k],Q[k+1]]);if(I.length)D.link(I.at(-1),a);I.push(a)}
 for(let e of F)D.find(I,e);
 for(let C of K.vertices){let e=Battach.get(j+','+C);D.link(D.find(I,e),D.find(CI[C],e))}
 }for(let C of K.vertices)for(let v of K.vertices)if(v!==C)incidenceAdj[C].push(v)
 }
 // Connect trees of disconnected quotient components arbitrarily.
 let seen=new Set,first=null;for(let i=0;i<nb;i++)if(!seen.has(i)){if(first!==null)D.link(first,CI[i][0]);else first=CI[i][0];let Q=[i];seen.add(i);for(let j of Q)for(let k of incidenceAdj[j])if(!seen.has(k)){seen.add(k);Q.push(k)}}
 let I=Array.from({length:D.B.length-start},(_,k)=>start+k);for(let e of E)D.find(I,e);
 // All actual ground sides (including shared subdivision sides) are in the local path-square bags.
 for(let i=0;i<m;i++)if(S[i])D.find(I,[Q[i],Q[(i+1)%m]]);
 ck(I.every(j=>D.B[j].length<=4));return{I,E}
}
function decomposeActual(H,A,closed,st){
 let W=traces(H,A,closed),E=[...W.keys()].map(k=>k.split(',').map(Number)),{cells,chosen}=chordCells(H,A),D=makeDecomp(),J=cells.map(Q=>localDecomp(H,Q,closed,D,st));
 for(let e of chosen){let a=J.map((X,i)=>e.every(v=>cells[i].includes(v))?i:-1).filter(i=>i>=0);ck(a.length===2);D.link(D.find(J[a[0]].I,e),D.find(J[a[1]].I,e));st.glued++;}
 let tw=verifyDecomp(A,E,D);st.decompositions++;st.globalPairs+=E.length;st.maxWidth=Math.max(st.maxWidth,tw);st.maxBags=Math.max(st.maxBags,D.B.length);
 return{width:tw,bags:D.B.length}
}
function controlsSharpTW(){
 let st={stocks:0,grounds:0,decompositions:0,localCells:0,globalPairs:0,localPairs:0,fullCycle:0,blocks:0,cactusBlocks:0,cycles:0,doubleCycles:0,internalLong:0,virtualLong:0,crossEdges:0,absentGap:0,quotientTests:0,consecutive:0,monotone:0,intervalChecks:0,glued:0,maxWidth:0,maxBags:0,example:null,K5:null};
 function one(n,E,kind,ground=null){let H=Array.from({length:n},()=>new Set);for(let[a,b]of E){H[a].add(b);H[b].add(a)}st.stocks++;
 let all=Array.from({length:n},(_,i)=>i);for(let g=0;g<8;g++){let A=g===0?(ground||all):all.filter(v=>rnd(41)<(g%3===0?11:g%3===1?24:32));if(!A.length)continue;st.grounds++;
 for(let closed of [false,true]){let r=decomposeActual(H,A,closed,st);if(kind==='K5'&&g===0)st.K5={...r,closed};if(!st.example&&r.width===4)st.example={kind,n,E,A,closed,r};}}
 }
 for(let n=4;n<=30;n+=2)for(let j=0;j<3;j++){let B=treeBase(n,1+rnd(n)),w=auditBase(B);ck(!w.self.length);one(n,w.H,'tree');if(n<=20){let C=chordBase(n,Math.min(25,Math.floor(n*n/4)),j%2),q=auditBase(C);ck(!q.self.length);one(n,q.H,'chord')}}
 for(let r=3;r<=12;r++){let B=nonbipBase(r,[1,r-2,1]),w=auditBase(B);ck(!w.self.length);one(2*r,w.H,'nonbip')}
 for(let d of [5,6,8,10,13,17,21])for(let z=0;z<8;z++){
 let bits=z%3===0?(1<<d)-1:z%3===1?((1<<d)-1)^(1<<rnd(d)):rnd(1<<d),I=init(d,bits),{seq}=candidate(I),w=augmented(I,seq),keep=w.retained,idx=new Map(keep.map((v,i)=>[v,i]));
 one(keep.length,w.learned.map(e=>e.map(v=>idx.get(v))),'rank2-actual',w.A.map(v=>idx.get(v)));
 }
 let S={"DATA":{"seq":[0,23,8,10,1,11,15,2,17,25,3,29,14,4,22],"m":665,"d":5,"t":["18","143","244","357","486","671","788","905","1018","1163","1284","1349","1398","1475","1580"]},"E":[[0,2],[0,3],[0,4],[0,12],[0,13],[0,14],[1,4],[1,13],[2,4],[3,7],[4,5],[4,6],[4,7],[5,7],[6,10],[7,8],[7,9],[7,10],[8,10],[9,13],[10,11],[10,12],[10,13],[11,13],[13,14]],"C":[[0,6],[0,7],[1,6],[1,7],[1,8],[2,7],[2,9],[3,7],[3,19],[3,22],[3,23],[6,9],[8,9],[9,14],[11,13],[12,14],[13,14],[14,19],[16,18],[17,19],[18,19],[21,23]],"L":[[1,0],[3,2,4],[5,6],[7,8,9,10],[],[],[0,2,11],[1,3,5,7],[4,12],[12,11,6,13],[],[14],[15],[14,16],[16,15,13,17],[],[18],[19],[18,20],[20,19,17,8],[],[21],[9],[21,10],[]],"sign":[0,0,0,0,0,0,1,0,0,0,0,1,1,1,0,1,1,1,0,1,1,0],"A":[0,4,7,10,13]},ww=directedCounterRotation(S.DATA.seq.length,{E:S.E,C:S.C,L:S.L,sign:S.sign},true,true);ck(!ww.self.length&&ww.hidden===28);one(S.DATA.seq.length,ww.learned,'K5',S.A);
 ck(st.K5.width===4&&st.maxWidth===4&&st.cycles>0&&st.internalLong>0);
 return st
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(controlsSharpTW(),null,2));
