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

function DSU(n){let p=Array.from({length:n},(_,i)=>i);const find=x=>p[x]===x?x:p[x]=find(p[x]);const join=(a,b)=>{a=find(a);b=find(b);if(a===b)return false;p[b]=a;return true};return{find,join}}
function pairKey(a,b){return a<b?a+','+b:b+','+a}
function compress(I,R,keepDetail=false){
 let n=R.old.length,c=R.C.length,h=R.w.hidden,old=R.old,A=R.A;
 const name=(a,s)=>a<n?"o"+a:"h"+a+":"+s,mate=new Map;
 for(let i=0;i<n;i++){mate.set("o"+i,"z:o"+i);mate.set("z:o"+i,"o"+i)}
 for(let i=n;i<n+h;i++){let a=name(i,0),b=name(i,1);mate.set(a,b);mate.set(b,a)}
 let comp=R.w.D.map(([a,p,b,q])=>[name(a,p),name(b,q)]),root=e=>old[e[0]].a!==undefined?e[0]:e[1],flip=e=>+(root(e)===e[1]);
 let sides=[],plus=[],types=[],labels=new Map,G=new Map;
 const rel=(i,j)=>{if(i===j)return 0;let a=old[i],b=old[j];if(a.a!==undefined&&b.a!==undefined)return +I.e(a.a,b.a);if(a.a===undefined&&b.a===undefined)return 1;if(a.a===undefined)[a,b]=[b,a];return (b.mask>>a.a)&1};
 let exc=new Set;for(let i=0;i<n;i++)if(old[i].a===undefined){let T=Array.from({length:I.d},(_,a)=>a).filter(a=>old[i].mask>>a&1);if(T.length===2&&I.e(...T))exc.add(i)}
 let O=new Map;const arc=(a,b)=>{let z=O.get(a)||[];z.push(b);O.set(a,z)};
 for(let[a,b]of comp){arc(a,mate.get(b));arc(b,mate.get(a))}
 let reach=new Map;for(let i=n;i<n+h;i++)for(let p=0;p<2;p++)reach.set(name(i,p),new Set);
 for(let i=0;i<n;i++){
 let Q=["o"+i],S=new Set(Q);for(let x of Q)for(let y of O.get(x)||[])if(!S.has(y)){S.add(y);Q.push(y)}
 ck(!S.has("z:o"+i));for(let v of Q)if(reach.has(v))reach.get(v).add(i);
 }
 const isGround=i=>old[i].a!==undefined,subset=(A,B)=>[...A].every(x=>B.has(x));
 let labelTests=0,crossLabelChecks=0,arcLabelChecks=0;
 for(let k=0;k<c;k++){
 let[e,f]=R.C[k],a=old[root(R.E[e])].a,b=old[root(R.E[f])].a,side=pairKey(a,b);sides.push(side);
 let p=a<b?flip(R.E[e]):R.sign[k]^flip(R.E[f]);plus.push(p);
 let u=name(n+k,p),v=mate.get(u);
 let GU=[...reach.get(u)].filter(isGround).sort((a,b)=>a-b),GV=[...reach.get(v)].filter(isGround).sort((a,b)=>a-b),EU=[...reach.get(u)].filter(x=>exc.has(x)).sort((a,b)=>a-b),EV=[...reach.get(v)].filter(x=>exc.has(x)).sort((a,b)=>a-b);
 ck(GU.includes(A[Math.min(a,b)])&&GV.includes(A[Math.max(a,b)])&&GU.length<=2&&GV.length<=2&&EU.length<=2&&EV.length<=2);
 let LU=new Set([...GU,...EU]),LV=new Set([...GV,...EV]);for(let t=0;t<n;t++)if(!isGround(t)&&!exc.has(t)){
 if(GV.every(a=>rel(t,a)===1))LU.add(t);if(GU.every(a=>rel(t,a)===1))LV.add(t);}
 ck(subset(reach.get(u),LU)&&subset(reach.get(v),LV));for(let a of LU)for(let b of LV){crossLabelChecks++;ck(rel(a,b)===1,'label pair safe')}
 labels.set(u,LU);labels.set(v,LV);types.push(JSON.stringify([side,GU,GV,EU,EV]));labelTests++;
 }
 for(let k=c;k<h;k++)for(let p=0;p<2;p++)labels.set(name(n+k,p),reach.get(name(n+k,p)));
 for(let [u,V]of O)for(let v of V){arcLabelChecks++;
 if(u.startsWith("h")&&v.startsWith("h"))ck(subset(labels.get(u),labels.get(v)),'label monotone');
 else if(u.startsWith("o")&&v.startsWith("h"))ck(labels.get(v).has(+u.slice(1)),'source in label');
 else if(u.startsWith("h")&&v.startsWith("z:o"))for(let a of labels.get(u))ck(rel(a,+v.slice(3))===1,'output label safe');
 }
 let changes=0,blocks=0,maxChanges=0;
 for(let L of R.L){if(!L.length)continue;let j=0,bc=0;while(j<L.length){let side=sides[L[j]],k=j;while(k<L.length&&sides[L[k]]===side)k++;let count=0;for(let z=j+1;z<k;z++)count+=+(types[L[z]]!==types[L[z-1]]);ck(count<=8);maxChanges=Math.max(maxChanges,count);changes+=count;blocks++;bc++;j=k;}ck(bc<=2,'two side crossing blocks')}
 const crossId=v=>{if(!v.startsWith("h"))return -1;let k=+v.slice(1,v.indexOf(":"))-n;return k<c?k:-1};
 let uf=DSU(c);for(let[a,b]of comp){let i=crossId(a),j=crossId(b);if(i>=0&&j>=0&&types[i]===types[j])uf.join(i,j)}
 let groups=new Map;for(let k=0;k<c;k++){let i=uf.find(k),L=groups.get(i)||[];L.push(k);groups.set(i,L)}
 ck(groups.size<=blocks+changes);
 const grp=v=>{let k=crossId(v);return k<0?-1:uf.find(k)},edge=(a,b)=>a<b?a+"|"+b:b+"|"+a;
 let external=comp.filter(([a,b])=>grp(a)<0||grp(a)!==grp(b));
 ck(external.length<=19*R.E.length);
 let rep=new Map,bank=[],match=[],rotation={},outerPort=new Map,arms=0,dummies=0,maxArms=0;
 for(let [g,L]of groups){
 let nodes=L.flatMap(k=>[name(n+k,0),name(n+k,1)]),nodeSet=new Set(nodes),pmap=new Map(nodes.map((v,i)=>[v,i])),tree=new Set,du=DSU(nodes.length);
 for(let k of L){let a=name(n+k,0),b=name(n+k,1);ck(du.join(pmap.get(a),pmap.get(b)));tree.add(edge(a,b))}
 for(let[a,b]of comp)if(grp(a)===g&&grp(b)===g&&du.join(pmap.get(a),pmap.get(b)))tree.add(edge(a,b));
 ck(tree.size===nodes.length-1);
 let RR={},leaves=new Map,lc=0;
 for(let v of nodes){RR[v]=[];for(let q of R.w.rot[v]){
 if(tree.has(edge(v,q)))RR[v].push(q);
 else if(grp(q)!==g){let a="leaf:"+g+":"+lc++;RR[v].push(a);RR[a]=[v];leaves.set(a,[v,q]);}
 }}
 let leafOrder=[];if(leaves.size){let start=nodes[0],a=start,b=RR[start][0],guard=0;
 do{if(leaves.has(a))leafOrder.push(leaves.get(a));let L=RR[b],x=L[(L.indexOf(a)+1)%L.length];a=b;b=x;guard++;ck(guard<=2*(tree.size+leaves.size));}while(a!==start||b!==RR[start][0]);ck(leafOrder.length===leaves.size&&guard===2*(tree.size+leaves.size));}
 ck(leafOrder.length>0,'productive bank boundary arms');
 // Determine physical cyclic outer poles, alternating their label signs.
 let slots=[],signOf=v=>+(+v.slice(v.indexOf(":")+1)===plus[crossId(v)]),add=(sign,arm=null)=>{
 let i=slots.length,o="bank:"+g+":"+i+":o",m="bank:"+g+":"+i+":m";slots.push({o,m,sign,arm});match.push([o,m]);
 if(arm){outerPort.set(arm[0]+">"+arm[1],o);rep.set(o,arm);arms++;}else dummies++;
 };
 for(let a of leafOrder){let s=signOf(a[0]);if(slots.length&&slots.at(-1).sign===s)add(1-s);add(s,a)}
 ck(slots.length<=2*leafOrder.length);maxArms=Math.max(maxArms,leafOrder.length);bank.push({g,slots,original:L,armOrder:leafOrder});
 }
 const endpoint=(a,b)=>grp(a)<0?a:outerPort.get(a+">"+b);
 let newComp=external.map(([a,b])=>[endpoint(a,b),endpoint(b,a)]);
 ck(newComp.every(e=>e.every(Boolean)));
 // Keep all rotations not inside a contracted crossing (old, uncrossed poles, boundary ring).
 for(let v of Object.keys(R.w.rot))if(grp(v)<0)rotation[v]=R.w.rot[v].map(q=>endpoint(q,v));
 for(let k=c;k<h;k++)match.push([name(n+k,0),name(n+k,1)]);
 for(let B of bank){let S=B.slots;for(let i=0;i<S.length;i++){let z=S[i],pre=S[i-1],nxt=S[i+1],out=z.arm?endpoint(z.arm[1],z.arm[0]):null;
 rotation[z.o]=[out,nxt?.o,z.m,pre?.o].filter(Boolean);rotation[z.m]=[z.o,nxt?.m,pre?.m].filter(Boolean);
 if(nxt){newComp.push([z.o,nxt.o],[z.m,nxt.m]);}
 }}
 let oldNames=Array.from({length:n},(_,i)=>"o"+i),ring=[];for(let i=0;i<n;i++)ring.push("o"+i,"o"+(n+h+i));
 let w=physicalAudit(newComp,match,rotation,oldNames,ring);ck(!w.self.length,'new bank no self');
 let Hn=new Set(w.H.map(e=>e.join(',')));for(let e of R.w.learned)ck(Hn.has(e.join(',')),'original demand preserved');for(let e of w.H)ck(rel(...e)===1,'final allowed partial incidence');
 // Delete aux old incidences, and verify final original ground/center relation via actual BFS again.
 let M=new Map;for(let[a,b]of match){M.set(a,b);M.set(b,a)}for(let i=0;i<n;i++)M.set("o"+i,"z:o"+i);
 let Ar=new Map,ad=(a,b)=>{let L=Ar.get(a)||[];L.push(b);Ar.set(a,L)},deleted=v=>v.startsWith("o")&&old[+v.slice(1)]?.temp;
 for(let[a,b]of newComp)if(!deleted(a)&&!deleted(b)){ad(a,M.get(b));ad(b,M.get(a))}
 let after=[];for(let i of R.retained){let Q=["o"+i],S=new Set(Q);for(let u of Q)for(let v of Ar.get(u)||[])if(!S.has(v)){S.add(v);Q.push(v)}ck(!S.has("z:o"+i));for(let j of R.retained)if(i<j){ck(S.has("z:o"+j)===Hn.has(i+','+j));if(S.has("z:o"+j))after.push([i,j]);}}
 ck(w.paid<=77*R.E.length);
 return{originalPaid:h,newPaid:w.paid,old:n,spokes:R.E.length,crossings:c,blocks,changes,groups:groups.size,arms,dummies,maxArms,maxChanges,labelTests,crossLabelChecks,arcLabelChecks,retained:after.length,addedBB:w.H.length-R.w.learned.length,detail:keepDetail?{original:R,bank,match,comp:newComp,rotation,w,after}:null}
}

function cloneAudit(detail,repeatCount=5){
 let n=detail.original.old.length,h=detail.original.w.hidden,old=Array.from({length:n},(_,i)=>"o"+i),fake=new Set(Array.from({length:n},(_,i)=>"o"+(n+h+i)));
 let rot=Object.fromEntries(Object.entries(detail.rotation).filter(([v,A])=>!fake.has(v)).map(([v,A])=>[v,A.filter(q=>!fake.has(q))]));
 let comp=detail.comp.map(e=>e.slice()),match=detail.match.map(e=>e.slice()),groups=new Map(old.map((v,i)=>[v,i]));
 let targets=detail.original.old.map((o,i)=>o.a===undefined&&!o.temp?i:-1).filter(i=>i>=0).slice(0,3),before=detail.w.H;
 for(let idx of targets){let v="o"+idx,fan=rot[v].slice(),m="clone-m:"+idx,h="clone-h:"+idx,C=Array.from({length:repeatCount},(_,j)=>"clone:"+idx+":"+j);
 for(let p of fan){rot[p]=rot[p].map(q=>q===v?m:q);}
 comp=comp.map(e=>e.map(q=>q===v?m:q));match.push([m,h]);rot[m]=[h,...fan];rot[h]=[...C,m];delete rot[v];let oldPos=old.indexOf(v);old.splice(oldPos,1,...C);groups.delete(v);for(let x of C){rot[x]=[h];comp.push([x,h]);groups.set(x,idx)}
 }
 let q=auditBase({old,comp,match,rot}),K=new Set(before.map(e=>pairKey(...e))),want=[];
 for(let i=0;i<old.length;i++)for(let j=i+1;j<old.length;j++){let a=groups.get(old[i]),b=groups.get(old[j]);if(a!==b&&K.has(pairKey(a,b)))want.push([i,j]);}
 ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(want),'exact full clone fan relation');
 ck(q.paid===detail.w.paid+targets.length);return {targets:targets.length,oldBefore:n,oldAfter:old.length,paidBefore:detail.w.paid,paidAfter:q.paid,H:q.H.length,darts:q.darts}
}

function controlsCompression(){
 let st={stocks:0,random:0,dense:0,originalPaid:0,newPaid:0,spokes:0,crossings:0,blocks:0,changes:0,groups:0,arms:0,dummies:0,maxArms:0,maxChanges:0,labelTests:0,crossLabelChecks:0,arcLabelChecks:0,retained:0,addedBB:0,reduced:0,increased:0,denseRows:[],sample:null,clones:[]};
 function take(I,R,dense=false,detail=false){let Q=compress(I,R,detail);st.stocks++;st[dense?'dense':'random']++;for(let k of ['originalPaid','newPaid','spokes','crossings','blocks','changes','groups','arms','dummies','labelTests','crossLabelChecks','arcLabelChecks','retained','addedBB'])st[k]+=Q[k];
 st.maxArms=Math.max(st.maxArms,Q.maxArms);st.maxChanges=Math.max(st.maxChanges,Q.maxChanges);st.reduced+=+(Q.newPaid<Q.originalPaid);st.increased+=+(Q.newPaid>Q.originalPaid);if(dense)st.denseRows.push({...Q,detail:null});if(detail){st.sample=Q;st.clones.push(cloneAudit(Q.detail,7));}}
 for(let d=5;d<=13;d++)for(let q=0;q<8;q++){let bits=q%3===0?(1<<d)-1:q%3===1?((1<<d)-1)^(1<<rnd(d)):rnd(1<<d),I=init(d,bits),{seq}=candidate(I),R=augmented(I,seq);take(I,R);}
 for(let k of [4,8,16,24,40]){let d=5,I=init(d,1),seq=[0,1,2,3,4,...Array(k).fill(d+1),...Array(k).fill(d+2)];let R=augmented(I,seq);take(I,R,true,k===4);}
 return st
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(controlsCompression(),null,2));
