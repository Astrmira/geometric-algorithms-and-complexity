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

function canonicalize(Q,H,closed){
 let d=Q.length,n=H.length,W=traces(H,Q,closed),D=[...W.keys()].map(k=>k.split(',').map(Number)),P=cycPos(Q),bits=0,S=[],Qset=new Set(Q);
 for(let i=0;i<d;i++)if(H[Q[i]].has(Q[(i+1)%d])){bits|=1<<i;S.push(1)}else S.push(0);
 let full=S.every(Boolean),bl=[],bid=new Map,ind=new Map;
 if(!full){let j=S.indexOf(0),V=Q.slice(j+1).concat(Q.slice(0,j+1)),T=[];for(let v of V){if(T.length&&!H[T.at(-1)].has(v)){bl.push(T);T=[];}T.push(v)}if(T.length)bl.push(T);bl.forEach((U,k)=>U.forEach((v,i)=>{bid.set(v,k);ind.set(v,i)}));}
 let gaps=Array.from({length:d},()=>({T:null,W:null,main:[]})),counts={short:0,long:0,cross:0,Qtests:0,monotone:0};
 function short(a,b,k){let i=P.get(a),j=P.get(b);ck((i+k)%d===j);let key=k===1?'T':'W';ck(gaps[i][key]===null&&S[i]);if(k===2)ck(S[(i+1)%d]);gaps[i][key]=(1<<i)|(1<<j);counts.short++;}
 let main=[];
 for(let[a,b]of D){
 if(full){let i=P.get(a),j=P.get(b),k=(j-i+d)%d;if(k<=2)short(a,b,k);else{ck(d-k<=2);short(b,a,d-k)}continue;}
 if(bid.get(a)===bid.get(b)&&Math.abs(ind.get(a)-ind.get(b))<=2){if(ind.get(a)>ind.get(b))[a,b]=[b,a];short(a,b,ind.get(b)-ind.get(a));continue;}
 let x=W.get(ek(a,b));ck(!Qset.has(x));let g=-1,dist=n+1;for(let i=0;i<d;i++){let z=(x-Q[i]+n)%n;if(z>0&&z<dist){dist=z;g=i}}
 ck(g>=0&&!S[g]);let mask=(1<<P.get(a))|(1<<P.get(b));gaps[g].main.push({mask,x,dist,a,b});main.push({a,b,x,g});counts[bid.get(a)===bid.get(b)?'long':'cross']++;
 }
 if(main.length){
 let reps=new Map(bl.map((C,i)=>[C[0],i])),chosen=new Set(main.map(x=>x.x)),order=[];ck(chosen.size===main.length);
 for(let i=0;i<n;i++){if(reps.has(i))order.push("c"+reps.get(i));if(chosen.has(i))order.push("b"+i)}
 let PP=cycPos(order),sp=[],f=Array.from({length:bl.length},()=>[]);
 for(let{a,b,x}of main){let i=bid.get(a),j=bid.get(b);sp.push(["c"+i,"b"+x]);f[i].push({x,root:[ind.get(a),...(i===j?[ind.get(b)]:[])]});
 if(i!==j){sp.push(["c"+j,"b"+x]);f[j].push({x,root:[ind.get(b)]})}}
 for(let i=0;i<sp.length;i++)for(let j=i+1;j<sp.length;j++){counts.Qtests++;ck(!alt(PP,...sp[i],...sp[j]));}
 for(let i=0;i<f.length;i++){let U=bl[i],ord=x=>(x-U.at(-1)+n)%n,F=f[i].sort((a,b)=>ord(a.x)-ord(b.x));for(let j=0;j<F.length;j++)for(let k=j+1;k<F.length;k++)for(let a of F[j].root)for(let b of F[k].root){counts.monotone++;ck(b<=a+1);}}
 }
 let seq=[];for(let i=0;i<d;i++){seq.push(i);let G=gaps[i];if(G.T!==null)seq.push(d+G.T);if(G.W!==null)seq.push(d+G.W);G.main.sort((a,b)=>a.dist-b.dist);for(let v of G.main)seq.push(d+v.mask)}
 ck(seq.length===d+D.length);
 return {I:init(d,bits),seq,D:D.map(e=>e.map(v=>P.get(v))),counts}
}
function realizeAndCheck(I,seq,D){
 let r=augmented(I,seq),A=r.A,n=r.old.length,H=Array.from({length:n},()=>new Set);for(let[a,b]of r.learned){H[a].add(b);H[b].add(a)}
 let K=new Set;for(let i of r.retained)if(r.old[i].a===undefined){let T=A.filter(v=>H[i].has(v)).map(v=>r.old[v].a);ck(T.length===2);K.add(ek(...T))}
 ck(K.size===D.length&&D.every(e=>K.has(ek(...e))),'same exact external-pair graph');
 return r
}
function special(m,full){
 let bits=full?(1<<m)-1:(1<<(m-1))-1,I=init(m,bits),D=[],seq=[];
 for(let i=0;i<m;i++){seq.push(i);if(full||i+1<m){let j=(i+1)%m;D.push([i,j]);seq.push(m+((1<<i)|(1<<j)))}
 if(full||i+2<m){let j=(i+2)%m;D.push([i,j]);seq.push(m+((1<<i)|(1<<j)))}}
 if(!full){let L=[];for(let a=0;a+3<m;a+=2){let b=a+3;D.push([a,b]);L.push(m+((1<<a)|(1<<b)))}seq.push(...L.reverse());ck(D.length===2*m-3+Math.floor((m-2)/2));}
 else ck(D.length===2*m);
 return {I,seq,D}
}

function extremalBlocks(lengths){
 let m=lengths.reduce((s,x)=>s+x,0),q=lengths.length,bits=0,blocks=[],off=0;
 for(let L of lengths){let C=Array.from({length:L},(_,j)=>off+j);blocks.push(C);for(let j=0;j<L-1;j++)bits|=1<<(off+j);off+=L;}
 let I=init(m,bits),gaps=Array.from({length:m},()=>[]),D=[];
 function edge(a,b,g){D.push(a<b?[a,b]:[b,a]);gaps[g].push(m+((1<<a)|(1<<b)))}
 if(lengths.every(x=>x===1)){
 // Triangle windmill, subdivided on the outer boundary, plus a final bridge if needed.
 for(let u=1;u<m;u+=2){edge(0,u,u-1);if(u+1<m){edge(u,u+1,u);edge(0,u+1,u+1)}}
 ck(D.length===Math.floor(3*(m-1)/2));
 }else{
 let hub=lengths.findIndex(x=>x>=2);ck(hub>=0);
 // Root order can be rotated by caller; here every block uses its own first two roots.
 // Long internal centers are put immediately after each block, ahead of any post-block cross center.
 for(let C of blocks){for(let i=0;i<C.length-1;i++){edge(C[i],C[i+1],C[i]);if(i+2<C.length)edge(C[i],C[i+2],C[i]);}
 let L=[];for(let j=0;j+3<C.length;j+=2)L.push([C[j],C[j+3]]);for(let [a,b]of L.reverse())edge(a,b,C.at(-1));}
 // Each nonhub D has one cross-center immediately before it, and one after its long leaf list.
 for(let j=0;j<q;j++)if(j!==hub){let C=blocks[hub],T=blocks[j];
  let a=C[0],b=T[0],ap=T.length>=2?C[0]:C[1],bp=T.length>=2?T[1]:T[0];
  edge(ap,bp,T.at(-1));edge(a,b,(T[0]+m-1)%m);
 }
 // If a gap contains both the preceding block's post-center and the next block's pre-center, post comes first.
 // Edges for leaf blocks were inserted by increasing block number. At the wrap boundary this order
 // can be inverted, so derive the exact endpoint class order rather than rely on loop order.
 let owner=new Map;blocks.forEach((C,i)=>C.forEach(v=>owner.set(v,i)));
 for(let g=0;g<m;g++)if(!(bits>>g&1)){
 let before=owner.get(g),after=owner.get((g+1)%m);
 gaps[g].sort((x,y)=>{let rank=z=>{let p=z-m,U=Array.from({length:m},(_,i)=>i).filter(i=>p>>i&1),a=owner.get(U[0]),b=owner.get(U[1]);return a===b?0:(a===before||b===before)&&before!==hub?1:2};return rank(x)-rank(y);});
 }
 let want=lengths.reduce((s,L)=>s+(L>=2?2*L-3+Math.floor((L-2)/2):0),0)+2*(q-1);ck(D.length===want);
 }
 let seq=[];for(let i=0;i<m;i++){seq.push(i,...gaps[i]);}
 return{I,seq,D};
}
function extremalControls(){
 let rows=[],k=0;
 for(let m=5;m<=8;m++)for(let mask=0;mask<1<<(m-1);mask++){let L=[],a=1;for(let j=0;j<m-1;j++){if(mask>>j&1){L.push(a);a=1}else a++}L.push(a);let t=extremalBlocks(L),r=realizeAndCheck(t.I,t.seq,t.D);k++;if(k%101===0)rows.push({m,L,pairs:t.D.length,paid:r.w.hidden})}
 for(let m of [9,12,16,20])for(let q=0;q<40;q++){let L=[],a=1;for(let j=0;j<m-1;j++){if(rnd(3)===0){L.push(a);a=1}else a++}L.push(a);let t=extremalBlocks(L),r=realizeAndCheck(t.I,t.seq,t.D);k++;if(q===0)rows.push({m,L,pairs:t.D.length,paid:r.w.hidden})}
 return {stocks:k,rows}
}

function untemp(R,prefix,mapGround){
 let n=R.old.length,h=R.w.hidden,keep=new Set(R.retained),oldMap=new Map;
 for(let i of R.retained)oldMap.set("o"+i,R.old[i].a===undefined?prefix+"b"+i:mapGround(R.old[i].a));
 const map=v=>oldMap.get(v)||prefix+v,dead=new Set([...Array(n).keys()].filter(i=>!keep.has(i)).map(i=>"o"+i).concat(Array.from({length:n},(_,i)=>"o"+(n+h+i))));
 let old=R.retained.map(i=>map("o"+i)),comp=R.w.D.map(([a,p,b,q])=>[a<n?"o"+a:"h"+a+":"+p,b<n?"o"+b:"h"+b+":"+q]).filter(e=>e.every(v=>!dead.has(v))).map(e=>e.map(map));
 let match=Array.from({length:h},(_,i)=>["h"+(n+i)+":0","h"+(n+i)+":1"].map(map)),rot={};for(let[v,Q]of Object.entries(R.w.rot))if(!dead.has(v))rot[map(v)]=Q.filter(q=>!dead.has(q)).map(map);
 let q=auditBase({old,comp,match,rot});ck(!q.self.length&&JSON.stringify(q.H.map(e=>e.map(i=>R.retained[i])))===JSON.stringify(R.learned));
 return{old,comp,match,rot,ground:R.A.map(i=>map("o"+i))};
}
function hub(k){
 let d=2*k+2,I=init(d,(1<<(d-1))-1),seq=[],D=[],M=[];
 const mask=(a,b)=>(1<<a)|(1<<b),short=(a,b)=>{D.push([a,b]);seq.push(d+mask(a,b))};
 for(let i=0;i<d;i++){seq.push(i);if(i===d-1)break;if(i%2===1){if(i>0)short(i-1,i+1);short(i,i+1);if(i+2<d)short(i,i+2)}}
 for(let i=0;i<d-1;i+=2){M.push([i,i+1]);if(i+3<d)M.push([i,i+3]);}
 M.sort((x,y)=>y[0]-x[0]||y[1]-x[1]);for(let[a,b]of M){D.push([a,b]);seq.push(d+mask(a,b))}
 ck(D.length===5*k+1);let r=augmented(I,seq);
 return {B:untemp(r,"hub:",i=>"g"+i),D:D.map(([a,b])=>["g"+a,"g"+b]),m:d}
}
function petal(u,v,prefix){
 let I=init(5,31),seq=[],D=[],m=5,mask=(a,b)=>1<<a|1<<b,add=(a,b)=>{D.push([a,b]);seq.push(m+mask(a,b))};
 seq.push(0,1);add(0,2);add(1,2);add(1,3);
 for(let i=2;i<5;i++){seq.push(i);add(i,(i+1)%5);add(i,(i+2)%5)}
 ck(D.length===9);let r=augmented(I,seq),map=i=>i===0?v:i===1?u:prefix+"g"+i,B=untemp(r,prefix,map);
 ck(B.old[0]===v&&B.old[1]===u);
 return{B,D:D.map(e=>e.map(map))}
}
function glue(B,C,u,v){
 let i=B.old.indexOf(u);ck(i>=0&&B.old[(i+1)%B.old.length]===v&&C.old[0]===v&&C.old[1]===u,'shared gap empty and opposite old direction');
 // Physical disk gluing: at u the petal lies before old hub fan, at v after.
 B.rot[u]=C.rot[u].concat(B.rot[u]);B.rot[v]=B.rot[v].concat(C.rot[v]);
 for(let [w,Q]of Object.entries(C.rot))if(w!==u&&w!==v){ck(!B.rot[w]);B.rot[w]=Q.slice();}
 B.comp.push(...C.comp);B.match.push(...C.match);B.old.splice(i+1,0,...C.old.slice(2));B.ground.push(...C.ground.filter(w=>w!==u&&w!==v));
 return B
}
function gluedStock(k,detail=false){
 let p=hub(k),B=p.B,D=p.D.slice();for(let i=0;i<p.m-1;i+=2){let r=petal("g"+i,"g"+(i+1),"pet:"+i+":");D.push(...r.D);glue(B,r.B,"g"+i,"g"+(i+1));}
 let q=auditBase(B);ck(!q.self.length);let N=B.old.length,H=Array.from({length:N},()=>new Set);for(let[a,b]of q.H){H[a].add(b);H[b].add(a)}
 let A=B.ground.map(v=>B.old.indexOf(v)),BS=B.old.map((_,i)=>i).filter(i=>!A.includes(i)),T=new Set;
 for(let x of BS){let Q=A.filter(v=>H[x].has(v));ck(Q.length===2);T.add(ek(...Q.map(v=>B.old[v])));}
 let want=D.map(e=>ek(...e)); // ek uses lexicographic < on string inputs.
 ck(new Set(want).size===D.length&&T.size===want.length&&want.every(k=>T.has(k)));
 ck(A.length===5*k+5&&T.size===14*k+10&&T.size*5===14*A.length-20);
 let groundEdges=0;for(let a of A)for(let b of H[a])if(a<b&&A.includes(b))groundEdges++;
 ck(groundEdges===p.m-1+4*(k+1));
 return {k,ground:A.length,center:BS.length,paid:q.paid,edges:T.size,groundDemands:groundEdges,darts:q.darts,detail:detail?{B,H:q.H,A,BS,D}:null};
}
function controlGlue(){let rows=[];for(let k=2;k<=10;k++)rows.push(gluedStock(k,k===2));return rows;}

function chargeStock(H,A,closed,B,st,detail=false){
 const n=H.length;A=A.slice().sort((a,b)=>a-b);const W=new Map;for(let x of B){let T=A.filter(v=>H[x].has(v)||(closed&&x===v));if(T.length===2&&!W.has(ek(...T)))W.set(ek(...T),x)}
 const D=[...W.keys()].map(k=>k.split(',').map(Number));
 const {cells,chosen}=chordCells(H,A),data=cells.map(Q=>{
  let full=Q.every((v,i)=>H[v].has(Q[(i+1)%Q.length])),S=Q.map((v,i)=>H[v].has(Q[(i+1)%Q.length])),E=D.filter(e=>e.every(v=>Q.includes(v))),blocks=[],id=new Map,idx=new Map;
  if(!full){let cut=S.indexOf(false),V=Q.slice(cut+1).concat(Q.slice(0,cut+1)),J=[];
   for(let v of V){if(J.length&&!H[v].has(J.at(-1))){blocks.push(J);J=[]}J.push(v)}blocks.push(J);
   blocks.forEach((R,k)=>R.forEach((v,i)=>{id.set(v,k);idx.set(v,i)}));
  }
  let longs=full?[]:E.filter(([a,b])=>id.get(a)===id.get(b)&&Math.abs(idx.get(a)-idx.get(b))>=3);
  let ground=Q.filter((v,i)=>S[i]).map(v=>ek(v,Q[(Q.indexOf(v)+1)%Q.length]));
  let ed=new Set([...E.map(e=>ek(...e)),...ground]);return{Q,full,S,E,blocks,id,idx,longs,ground,ed,charge:[]};
 });
 let arc=(a,b,x)=>0<(x-a+n)%n&&(x-a+n)%n<(b-a+n)%n;
 let gap=(C,x)=>{ck(!C.Q.includes(x),'gap x nonvertex');let q=C.Q;for(let i=0;i<q.length;i++)if(arc(q[i],q[(i+1)%q.length],x))return i;ck(false,'gap found');};
 let around=new Map(chosen.map(e=>[ek(...e),data.filter(C=>e.every(v=>C.Q.includes(v)))]));
 let s=0;for(let [a,b]of chosen){let key=ek(a,b),adj=around.get(key);ck(adj.length===2);if(!W.has(key)){s++;continue;}let x=W.get(key),C;
  if(x===a||x===b){ck(closed&&A.filter(v=>H[x].has(v)).length===1);C=adj[0];ck(adj.every(Y=>!Y.full));st.endpoint++}
  else {C=adj.find(Y=>arc(a,b,Y.Q.find(v=>v!==a&&v!==b))===arc(a,b,x));ck(C);ck(!C.full||C.Q.length===3,'no full quadrilateral+ host');
    if(!C.full){ck(!C.Q.includes(x));let g=gap(C,x);ck(!C.S[g]);st.missingGap++}
    else {st.fullTriangle++;if(C.Q.includes(x))st.insideTriangle++;}
  }
  ck(C.ground.includes(key));C.charge.push({e:key,x,mark:key,kind:'direct'})
 }
 for(let C of data)if(C.full&&C.charge.length===3){
  ck(C.Q.length===3);let a=C.charge.filter(z=>C.Q.includes(z.x)),z,mark,Y;
  if(a.length>=2){ck(!closed);z=a.find(z=>a.some(p=>p!==z&&z.e.split(',').map(Number).includes(p.x)));ck(z);mark=z.e;Y=around.get(mark).find(V=>V!==C);ck(!Y.full);st.moveInside++}
  else{
   z=C.charge.find(z=>!C.Q.includes(z.x));let at=gap(C,z.x),u=C.Q[at],w=C.Q[(at+1)%3];mark=ek(u,w);ck(mark!==z.e&&W.has(mark));Y=around.get(mark).find(V=>V!==C);
   let v=C.Q.find(t=>t!==u&&t!==w);ck(z.e.split(',').map(Number).includes(v));ck(H[v].has(u)&&H[v].has(w)&&H[v].has(z.x));
   ck(!Y.Q.includes(z.x)&&!Y.full);let g=gap(Y,z.x);ck(!Y.S[g]);st.moveOutside++;
  }
  C.charge=C.charge.filter(p=>p!==z);ck(!Y.charge.some(p=>p.mark===mark));Y.charge.push({...z,mark,kind:'moved'});
 }
 let cost=0,globaled=new Set,rs=0,es=0;
 for(let C of data){let m=C.Q.length,r=C.charge.length,g=C.ed.size-1;st.cells++;rs+=r;es+=C.ed.size;for(let e of C.ed)globaled.add(e);
  ck(new Set(C.charge.map(z=>z.mark)).size===r);
  for(let z of C.charge){ck(C.ground.includes(z.mark));if(!C.full){let [a,b]=z.mark.split(',').map(Number);let i=Math.min(C.idx.get(a),C.idx.get(b));for(let [c,d]of C.longs){if(C.id.get(a)!==C.id.get(c))continue;let j=Math.min(C.idx.get(c),C.idx.get(d)),k=Math.max(C.idx.get(c),C.idx.get(d));ck(!(j<i&&i<k-1),'marked side interior to long pair');st.eligibility++}}}
  if(C.full){ck(m===3?r<=2:r===0);st.fullCells++;if(m===4)st.quads++;if(m===5)st.pentagons++}
  else {let q1=C.blocks.filter(R=>R.length===1).length,q2=C.blocks.length-q1,z=C.longs.length;
   ck(r<=m-q1-q2-z);ck(z<=Math.floor((m-q1-2*q2)/2));ck(g<=2*m-2*q1-3*q2+z+2*(q1+q2-1)-1);
  }
  ck(5*g+3*r<=14*(m-2)+3,'local weighted density');cost+=5*g+3*r;
 }
 ck(rs===chosen.length-s&&new Set(data.flatMap(C=>C.charge.map(z=>z.e))).size===rs);
 ck(es-chosen.length===globaled.size&&D.every(e=>globaled.has(ek(...e))));
 ck(D.length<=es-chosen.length-s);
 ck(5*D.length<=14*A.length-20-2*s,'global sharp weighted density');
 st.cases++;st.ground+=A.length;st.dedges+=D.length;st.diagonals+=chosen.length;st.absent+=s;
 if(5*D.length===14*A.length-20)st.equal++; 
 if(detail)return{A,closed,B,D,chosen,W:[...W],cells:data.map(C=>({Q:C.Q,full:C.full,ground:C.ground,longs:C.longs,charge:C.charge,E:C.E}))}
}
function hOf(base){let q=auditBase(base);ck(!q.self.length);let H=Array.from({length:base.old.length},()=>new Set);for(let[a,b]of q.H){H[a].add(b);H[b].add(a)}return H}
function addIsolate(B,root,name){let i=B.old.indexOf(root);ck(i>=0&&!B.rot[name]);B.old.splice(i+1,0,name);B.rot[name]=[];}
function statsC(){return {stocks:0,cases:0,ground:0,dedges:0,cells:0,diagonals:0,absent:0,endpoint:0,missingGap:0,fullTriangle:0,insideTriangle:0,moveInside:0,moveOutside:0,eligibility:0,fullCells:0,quads:0,pentagons:0,equal:0}}
function chargeControls(){
 let st=statsC(),examples=[],all=n=>Array.from({length:n},(_,i)=>i),doBase=(B,cases)=>{let H=hOf(B),N=H.length,V=all(N);st.stocks++;
  for(let q=0;q<cases;q++){let m=q===0?N:3+rnd(N-2),A=V.slice();for(let i=N-1;i>0;i--){let j=rnd(i+1);[A[i],A[j]]=[A[j],A[i]]}A=A.slice(0,m);
   let W=q%3===0?V:q%3===1?V.filter(v=>!A.includes(v)):V.filter(()=>rnd(5)>1);
   for(let closed of [false,true])chargeStock(H,A,closed,W,st);
  }
 };
 // Independent physical rotation/BFS families, all ground & arbitrary subsampled centers.
 for(let t=0;t<35;t++){let n=5+rnd(13),E=[];for(let a=0;a<n;a++){let b=(a+1)%n;if(rnd(3))E.push(a<b?[a,b]:[b,a]);}for(let j=2;j<n-1;j++)if(rnd(2))E.push([0,j]);doBase(adjacentChordBase(n,E),13);}
 for(let t=0;t<35;t++){let n=5+rnd(10);doBase(treeBase(n,2+rnd(7)),13);}
 for(let t=0;t<35;t++){let n=5+rnd(8);doBase(chordBase(n,3+rnd(Math.floor(n*n/4)-2),t%2),13);}
 for(let r=4;r<=12;r++)for(let k=1;k<r-1;k++){let L=[k,1,r-k-1,0];doBase(nonbipBase(r,L),9);}
 for(let m of [5,6,7,8,10,12,16])for(let full of [false,true]){let t=special(m,full),R=augmented(t.I,t.seq),B=untemp(R,'s:',i=>'g'+i);doBase(B,12)}
 // Targeted full-triangle reassignments. Internal witnesses: a triangle with each gap cut by an isolated old terminal.
 let I=adjacentChordBase(3,[[0,1],[0,2],[1,2]]);for(let i=0;i<3;i++)addIsolate(I,'o'+i,'iso'+i);let A=all(I.old.length);
 st.stocks++;examples.push({case:'internal triangle',base:I,replay:chargeStock(hOf(I),A,false,A,st,true)});
 // Actual external pair witnesses, all off-own-gap, then insert one isolated ground vertex in each triangle gap.
 let O=convertBase(6,{"E":[[0,1],[0,2],[0,3],[0,4],[1,3],[1,4],[1,5],[2,3],[3,5]],"C":[[1,4],[1,5],[1,6],[2,5],[2,6],[3,6],[3,8],[5,8]],"L":[[],[2,1,0],[4,3],[5,6],[0],[1,3,7],[2,4,5],[],[7,6]],"sign":[1,1,1,0,1,1,1,1]});
 for(let i of [0,1,3])addIsolate(O,'o'+i,'iso'+i);A=O.old.map((v,i)=>v.startsWith('iso')||['o0','o1','o3'].includes(v)?i:-1).filter(i=>i>=0);
 st.stocks++;examples.push({case:'outside triangle',base:O,replay:chargeStock(hOf(O),A,true,all(O.old.length),st,true)});
 ck(st.moveInside>0&&st.moveOutside>0&&st.endpoint>0&&st.quads>0);
 let glueStats=statsC(),glueRows=controlGlue();for(let k=2;k<=10;k++){let z=gluedStock(k,true),H=Array.from({length:z.detail.B.old.length},()=>new Set);for(let[a,b]of z.detail.H){H[a].add(b);H[b].add(a)};
  let C=chargeStock(H,z.detail.A,false,z.detail.BS,glueStats,k===2);if(k===2)examples.push({case:'glued extremal k2',charge:C});
 }
 ck(glueStats.equal===9);
 return{st,glueStats,glueRows,examples};
} 

function variableHub(L){
 let I=init(L,(1<<(L-1))-1),seq=[],D=[],M=[],even=[];
 const mask=(a,b)=>(1<<a)|(1<<b),short=(a,b)=>{D.push([a,b]);seq.push(L+mask(a,b))};
 for(let i=0;i<L;i++){seq.push(i);if(i===L-1)break;
  if(i%2===1&&i!==L-2){short(i-1,i+1);short(i,i+1);if(i+2<L)short(i,i+2);}
 }
 for(let i=0;i<L-1;i+=2){M.push([i,i+1]);even.push([i,i+1]);if(i+3<L)M.push([i,i+3]);}
 if(L%2){M.push([L-2,L-1],[L-3,L-1]);even.push([L-2,L-1]);}
 M.sort((x,y)=>y[0]-x[0]||y[1]-x[1]);for(let[a,b]of M){D.push([a,b]);seq.push(L+mask(a,b))}
 ck(D.length===2*L-3+Math.floor((L-2)/2));
 if(L===2){let R=adjacentChordBase(3,[[0,1],[0,2],[1,2]]),map=x=>x==='o0'?'g0':x==='o1'?'g1':"hub:"+x;let B={old:R.old.map(map),comp:R.comp.map(e=>e.map(map)),match:R.match.map(e=>e.map(map)),rot:Object.fromEntries(Object.entries(R.rot).map(([x,Q])=>[map(x),Q.map(map)])),ground:['g0','g1']};return {B,D:D.map(e=>e.map(i=>'g'+i)),seams:even};}
 let r=augmented(I,seq);return {B:untemp(r,"hub:",i=>"g"+i),D:D.map(e=>e.map(i=>"g"+i)),seams:even};
}
function variablePetal(u,v,prefix,extra=false){
 let I=init(5,31),m=5,D=[],gaps=Array.from({length:5},()=>[]),skip=new Set(extra?[0,2]:[0]),mask=(a,b)=>1<<a|1<<b,add=(a,b,g,k)=>{D.push([a,b]);gaps[g].push({x:m+mask(a,b),k})};
 for(let i=0;i<m;i++){let j=(i+1)%m,h=(i+2)%m;if(!skip.has(i))add(i,j,i,1);
  if(!skip.has(i))add(i,h,i,2);else{ck(!skip.has(j));add(i,h,j,0);}
 }
 let seq=[];for(let i=0;i<m;i++){gaps[i].sort((x,y)=>x.k-y.k);seq.push(i,...gaps[i].map(p=>p.x))}
 ck(D.length===(extra?8:9));let r=augmented(I,seq),map=i=>i===0?v:i===1?u:prefix+"g"+i,B=untemp(r,prefix,map);
 return{B,D:D.map(e=>e.map(map)),seam:[map(2),map(3)]};
}
function exactDStock(m,detail=false){
 let residue=m%5,L,omit=0,extra=false;
 if(residue===0){L=2*(m/5-1)+2;}
 if(residue===1){L=2*((m-6)/5)+3;omit=1;}
 if(residue===2){L=2*((m-2)/5)+2;omit=1;}
 if(residue===3){L=2*((m-8)/5)+2;extra=true;}
 if(residue===4){L=2*((m-9)/5)+3;}
 ck(L>=2);let p=variableHub(L),B=p.B,D=p.D.slice(),seamList=p.seams.slice(0,p.seams.length-omit),next=null;
 for(let i=0;i<seamList.length;i++){let[a,b]=seamList[i],r=variablePetal("g"+a,"g"+b,"pet:"+i+":",extra&&i===0);D.push(...r.D);glue(B,r.B,"g"+a,"g"+b);if(extra&&i===0)next=r.seam;}
 if(next){let [a,b]=next,r=variablePetal(a,b,"extra:",false);D.push(...r.D);glue(B,r.B,a,b);}
 let q=auditBase(B);ck(!q.self.length);let A=B.ground.map(v=>B.old.indexOf(v)),H=Array.from({length:B.old.length},()=>new Set);for(let[a,b]of q.H){H[a].add(b);H[b].add(a)}
 let W=B.old.map((_,i)=>i).filter(i=>!A.includes(i)),T=new Set;for(let x of W){let Q=A.filter(v=>H[x].has(v));ck(Q.length===2);T.add(ek(...Q.map(v=>B.old[v])));}
 let want=new Set(D.map(e=>ek(...e)));ck(want.size===D.length&&T.size===want.size&&[...want].every(k=>T.has(k)));ck(A.length===m&&T.size===Math.floor((14*m-20)/5));let st=statsC();chargeStock(H,A,false,W,st);
 return{m,L,seams:seamList.length,extra,edges:T.size,paid:q.paid,st,detail:detail?{B,H:q.H,A,W,D}:null};
}
function exactAll(){let r=[];for(let m=5;m<=55;m++)r.push(exactDStock(m,m<=10));return r}
function exactAllPacket(){let rows=exactAll(),small=[];for(let L of [2,3,4]){let p=variableHub(L),q=auditBase(p.B);ck(!q.self.length);small.push({L,...p,learned:q.H});}let extra=variablePetal("u","v","extraProto:",true),q=auditBase(extra.B);ck(!q.self.length);return{rows,small,extra:{...extra,learned:q.H}}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(exactAllPacket()));
