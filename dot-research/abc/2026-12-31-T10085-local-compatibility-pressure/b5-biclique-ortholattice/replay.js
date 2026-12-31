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

const union=(a,b)=>a|b,incl=(a,b)=>(a&~b)===0n;
function oldMaskList(x,n){let out=[];for(let i=0;i<n;i++)if(x>>BigInt(i)&1n)out.push(i);return out}
function algebraNetwork(base){
 let {old,comp,match}=base,idx=new Map(old.map((x,i)=>[x,i])),n=old.length,top=(1n<<BigInt(n))-1n,mate=new Map;
 old.forEach(v=>{mate.set(v,'bar:'+v);mate.set('bar:'+v,v)});for(let[a,b]of match){mate.set(a,b);mate.set(b,a)}
 const all=[...match.flat()],hs=new Set(all),O=new Map,put=(a,b)=>{let L=O.get(a)||[];L.push(b);O.set(a,L)};
 for(let[a,b]of comp){put(a,mate.get(b));put(b,mate.get(a))}
 const reachFrom=(s,internal=false)=>{let Q=[s],R=new Set(Q);for(let u of Q)for(let v of O.get(u)||[])if((!internal||hs.has(v))&&!R.has(v)){R.add(v);Q.push(v)}return R;};
 let H=Array(n).fill(0n),R=new Map(all.map(v=>[v,0n])),self=0;
 for(let i=0;i<n;i++){let S=reachFrom(old[i]);if(S.has(mate.get(old[i])))self++;for(let j=0;j<n;j++)if(S.has(mate.get(old[j])))H[i]|=1n<<BigInt(j);for(let v of S)if(hs.has(v))R.set(v,R.get(v)|(1n<<BigInt(i)));}
 ck(!self);for(let[a,b]of match){ck(!(R.get(a)&R.get(b)))}
 let adjReach=new Map(all.map(v=>[v,reachFrom(v,true)])),fixed=0;
 for(let[a,b]of match)if(adjReach.get(a).has(b)&&adjReach.get(b).has(a)){fixed++;ck(!R.get(a)&&!R.get(b))}
 return{n,top,H,R,all,hs,O,mate,adjReach,fixed,idx}
}
function completeConcepts(base){
 let orig=algebraNetwork(base),keep=new Set;
 for(let[a,b]of base.match)if(orig.R.get(a)&&orig.R.get(b)){keep.add(a);keep.add(b)}
 let comp=base.comp.filter(e=>e.every(v=>!orig.hs.has(v)||keep.has(v))),match=base.match.filter(e=>e.every(v=>keep.has(v))),B={old:base.old,comp,match},S=algebraNetwork(B);
 ck(orig.H.every((x,i)=>x===S.H[i])&&!S.fixed);
 const {n,top,H,R,all,hs,mate,O,adjReach,idx}=S;
 const gamma=x=>{let y=top;for(let i=0;i<n;i++)if(x>>BigInt(i)&1n)y&=H[i];return y;},cl=x=>gamma(gamma(x)),join=(a,b)=>cl(a|b);
 let C=new Map(all.map(v=>[v,cl(R.get(v))]));let init=new Map(C),updates=0,propagations=0,orthChecks=0,monoChecks=0,sameSCC=0,cover=0,changed=0;
 for(let v of all)for(let u of adjReach.get(v))if(u!==v&&adjReach.get(u).has(v))sameSCC++;
 function check(){
 for(let v of all){let x=C.get(v),y=C.get(mate.get(v));ck(cl(x)===x&&incl(R.get(v),x)&&incl(x,gamma(y))&&!(x&y),'closed orthogonal labels');orthChecks++;
 for(let u of O.get(v)||[])if(hs.has(u)){ck(incl(x,C.get(u)),'isotone');monoChecks++;}}
 }
 check();
 for(let[a,b]of match){if(C.get(b)===gamma(C.get(a)))continue;let p=a,q=b;if(adjReach.get(q).has(p))[p,q]=[q,p];ck(!adjReach.get(q).has(p));
 let val=gamma(C.get(p)),affected=adjReach.get(q),before=new Map(C);ck(!affected.has(p));
 for(let u of affected){ck(!affected.has(mate.get(u))&&adjReach.get(mate.get(u)).has(p));let x=join(C.get(u),val);if(x!==C.get(u))propagations++;C.set(u,x)}
 for(let[u,v]of match)if(before.get(v)===gamma(before.get(u)))ck(C.get(u)===before.get(u)&&C.get(v)===before.get(v),'already exact pair stays exact');
 ck(C.get(q)===gamma(C.get(p)));check();updates++;
 }
 for(let[a,b]of match){let x=C.get(a),y=C.get(b);ck(x&&y&&gamma(x)===y&&gamma(y)===x);if(x!==init.get(a)||y!==init.get(b))changed++;}
 const label=v=>hs.has(v)?C.get(v):cl(1n<<BigInt(idx.get(v)));
 for(let[a,b]of comp)ck(incl(label(a),gamma(label(b))),'local comparison concepts compatible');
 let HH=Array(n).fill(0n),rect=[];
 for(let[a,b]of match){let x=C.get(a),y=C.get(b);rect.push([x,y]);for(let i=0;i<n;i++){let v=1n<<BigInt(i);if(x&v)HH[i]|=y;if(y&v)HH[i]|=x;}}
 ck(HH.every((x,i)=>x===H[i]),'maximal biclique union exact H');
 let demands=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(H[i]>>BigInt(j)&1n)demands.push([i,j]);
 function inRect(E,x,y){let[a,b]=E.map(i=>1n<<BigInt(i));return !!((a&x&&b&y)||(a&y&&b&x))}
 for(let i=0;i<demands.length;i++)for(let j=i+1;j<demands.length;j++)if(cross(...demands[i],...demands[j])){ck(rect.some(([x,y])=>inRect(demands[i],x,y)&&inRect(demands[j],x,y)),'alternating pair jointly covered');cover++}
 return {n,paidBefore:base.match.length,paid:match.length,fixed:orig.fixed,pruned:base.match.length-match.length,updates,propagations,orthChecks,monoChecks,sameSCC,cover,changed,types:new Set(match.map(([a,b])=>[C.get(a).toString(),C.get(b).toString()].sort().join(','))).size,example:{old:base.old,comp,match,H:demands,initial:match.map(([a,b])=>[oldMaskList(init.get(a),n),oldMaskList(init.get(b),n)]),completed:match.map(([a,b])=>[oldMaskList(C.get(a),n),oldMaskList(C.get(b),n)])}};
}
function detach(B){
 let A={old:B.old.slice(),comp:B.comp.map(e=>e.slice()),match:B.match.map(e=>e.slice()),rot:Object.fromEntries(Object.entries(B.rot).map(([v,Q])=>[v,Q.slice()]))};
 let[a,b,c,d]=["dead:a","dead:b","dead:c","dead:d"];A.match.push([a,b],[c,d]);A.comp.push([a,c],[a,d],[b,c],[b,d]);A.rot[a]=[b,d,c];A.rot[b]=[c,d,a];A.rot[c]=[a,d,b];A.rot[d]=[a,b,c];let w=auditBase(A);ck(!w.self.length);return{...A,H:w.H}
}
function controlsConcept(){
 let st={stocks:0,paidBefore:0,paid:0,fixed:0,pruned:0,updates:0,propagations:0,orthChecks:0,monoChecks:0,sameSCC:0,cover:0,changed:0,types:0,maxTypes:0,example:null,dead:null};
 function one(B,dead=false){let w=auditBase(B);ck(!w.self.length);let r=completeConcepts(B);st.stocks++;for(let k of ['paidBefore','paid','fixed','pruned','updates','propagations','orthChecks','monoChecks','sameSCC','cover','changed','types'])st[k]+=r[k];st.maxTypes=Math.max(st.maxTypes,r.types);if(!st.example&&r.updates>=2)st.example=r;if(dead&&!st.dead)st.dead={fixed:r.fixed,pruned:r.pruned,H:r.example.H.length,paidBefore:r.paidBefore,paid:r.paid};}
 for(let n=4;n<=22;n++)for(let q=0;q<4;q++){let B=treeBase(n,1+rnd(n));if(q===0)one(detach(B),true);else one(B);if(n<=18)one(chordBase(n,Math.min(22,Math.floor(n*n/4)),q%2))}
 for(let r=3;r<=12;r++)one(nonbipBase(r,[1,r-2,1]));
 for(let n=5;n<=20;n+=5){let E=Array.from({length:n-1},(_,i)=>[i,i+1]);one(adjacentChordBase(n,E));one(adjacentChordBase(n,E.concat([[0,n-1]])));}
 ck(st.fixed>0&&st.updates>0&&st.cover>0);return st
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(controlsConcept(),null,2));
