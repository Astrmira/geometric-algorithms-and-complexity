'use strict';
function ck(x,m='assert'){if(!x)throw Error(m)}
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


function ek(a,b){return a<b?a+','+b:b+','+a}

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

function baseNormalized(W){let {comp,match,rot,old,ring}=W.physical,bd=new Set(ring.filter(x=>!old.includes(x))),R=Object.fromEntries(Object.entries(rot).filter(([v])=>!bd.has(v)).map(([v,A])=>{if(old.includes(v)){let next='bd:'+old.indexOf(v),j=A.indexOf(next);ck(j>=0);A=A.slice(j+1).concat(A.slice(0,j))}return[v,A.filter(w=>!bd.has(w))]})),B={comp,match,rot:R,old},q=auditBase(B);ck(!q.self.length);B.H=q.H;return B}

function literalData(B){let mt=new Map,O=new Map;for(let [a,b]of B.match){mt.set(a,b);mt.set(b,a)}for(let a of B.old){mt.set(a,'z:'+a);mt.set('z:'+a,a)}for(let[a,b]of B.comp)for(let[u,v]of [[a,mt.get(b)],[b,mt.get(a)]]){if(!O.has(u))O.set(u,[]);O.get(u).push(v)}
 function bfs(a){let Q=[a],S=new Set(Q);for(let v of Q)for(let w of O.get(v)||[])if(!S.has(w)){S.add(w);Q.push(w)}return S}
 let reach=new Map([...mt.keys()].map(v=>[v,bfs(v)])),desc=new Map([...mt.keys()].map(v=>[v,B.old.filter(a=>reach.get(v).has(mt.get(a)))])),size=[...reach.values()].reduce((s,v)=>s+v.size,0);return{mt,reach,desc,size}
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

function solveSmall(n,H,cap=null,method='canonical'){
 if(!H.length)return{price:0,candidates:0,stat:{families:0,rotations:0,nodes:0,covered:0},B:{old:Array.from({length:n},(_,i)=>'o'+i),match:[],comp:[],rot:Object.fromEntries(Array.from({length:n},(_,i)=>['o'+i,[]])),H}};
 let C=makeOrbitChoices(n,H),full=(1<<H.length)-1,limit=cap??Math.floor(2.5*H.length),stat={families:0,rotations:0,nodes:0,covered:0,canonicalTests:0,sameRot:0},S=[],found=null,cache=new Map,tail=Array(C.length+1).fill(0);for(let i=C.length-1;i>=0;i--)tail[i]=tail[i+1]|C[i].mask;
 const cp=(i,j)=>{let k=i+','+j;if(!cache.has(k))cache.set(k,compatibleOrbit(C[i],C[j]));return cache.get(k)};
 function run(start,left,mask){stat.nodes++;if(!left){if(mask!==full)return false;stat.covered++;let F=S.map(i=>C[i]);let G=signedOrbitGraph(n,H,F);stat.families++;let rot=method==='exhaust'?planeOrbitRotation(G,stat):canonicalOrbitRotation(G,stat);if(method==='both'){let V=planeOrbitRotation(G,stat);ck(!!V===!!rot,'exhaustive vs deterministic family feasibility');if(V){for(let[v,L]of V){let Q=rot.get(v);ck(L.length===Q.length&&(!L.length||L.some((_,i)=>L.slice(i).concat(L.slice(0,i)).join()===Q.join())),'actual exhaustive rotation equals deterministic');}stat.sameRot++}}if(rot){let B=expandOrbit(G,rot);ck(JSON.stringify(B.H)===JSON.stringify(H));found={F,B};return true}return false}
  if(start>=C.length||(mask|tail[start])!==full)return false;for(let i=start;i<C.length;i++){let z=C[i];if(z.r>left)break;if(S.every(j=>cp(j,i))){S.push(i);if(run(i+1,left-z.r,mask|z.mask))return true;S.pop()}}return false
 }
 let price=null;for(let t=1;t<=limit;t++)if(run(0,t,0)){price=t;break}return{price,candidates:C.length,stat,...(found||{})}
}


function makeConcepts(a,b,L,U){
 let mu=[...new Set(U)],la=[...new Set(L)],I=mu.map(x=>U.indexOf(x)),K=la.map(x=>L.lastIndexOf(x)),key=(p,q)=>'g'+p+'_'+q,V=new Map,valid=(p,q)=>p>=0&&q>=0&&p<mu.length&&q<la.length&&I[p]<=K[q]&&la[q]<=mu[p];
 for(let p=0;p<mu.length;p++)for(let q=0;q<la.length;q++)if(valid(p,q))V.set(key(p,q),{p,q,i:I[p],k:K[q],j:la[q],l:mu[p],thick:I[p]<K[q]&&la[q]<mu[p]});
 let AC=L.map((x,i)=>key(mu.indexOf(U[i]),la.indexOf(x))),BC=Array.from({length:b},(_,j)=>key(mu.findIndex(x=>x>=j),la.findLastIndex(x=>x<=j))),as=x=>'a'+x,bs=x=>'b'+x,old=Array.from({length:a},(_,i)=>as(i)).concat(Array.from({length:b},(_,j)=>bs(b-1-j)));
 for(let z of AC.concat(BC))ck(V.has(z),'row/column exists');
 let H=[],R=[];for(let i=0;i<a;i++)for(let j=L[i];j<=U[i];j++){H.push([i,a+b-1-j]);if(![...V.values()].some(z=>z.thick&&z.i<=i&&i<=z.k&&z.j<=j&&j<=z.l))R.push([i,j])}
 H.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);return{a,b,L,U,mu,la,I,K,V,key,valid,AC,BC,as,bs,old,H,R}
}
function residualCover(D){
 let out=Array.from({length:D.a},()=>[]);for(let[i,j]of D.R)out[i].push(j);let mt=Array(D.b).fill(-1),left=Array(D.a).fill(-1);
 function visit(i,S){for(let j of out[i])if(!S.has(j)){S.add(j);if(mt[j]<0||visit(mt[j],S)){mt[j]=i;left[i]=j;return true}}return false}
 let m=0;for(let i=0;i<D.a;i++)if(visit(i,new Set))m++;
 let ZA=new Set(left.map((j,i)=>j<0?i:-1).filter(i=>i>=0)),ZB=new Set,Q=[...ZA];for(let i of Q)for(let j of out[i])if(left[i]!==j&&!ZB.has(j)){ZB.add(j);if(mt[j]>=0&&!ZA.has(mt[j])){ZA.add(mt[j]);Q.push(mt[j])}}
 let A=Array.from({length:D.a},(_,i)=>i).filter(i=>!ZA.has(i)),B=[...ZB];ck(A.length+B.length===m&&D.R.every(([i,j])=>A.includes(i)||B.includes(j)));
 let keep=new Set([...D.V].filter(([_,z])=>z.thick).map(([v,z])=>v)),thick=keep.size;for(let i of A)keep.add(D.AC[i]);for(let j of B)keep.add(D.BC[j]);ck(keep.size===thick+m,'star selection injective at min');return{keep,m,thick,A,B}
}
function fullGrid(D){
 let comp=[],match=[],rot={},E=new Set;for(let a of D.old)rot[a]=[];
 let v=(p,q,s)=>D.valid(p,q)?D.key(p,q)+s:null;
 function add(a,b){ck(a&&b);let k=[a,b].sort().join('|');ck(!E.has(k),'unique grid edge');E.add(k);comp.push([a,b])}
 for(let [g,z]of D.V){let {p,q}=z,n=g+'-',o=g+'+';match.push([n,o]);let L=[],R=[],d=v(p,q-1,'+'),e=v(p+1,q,'+'),up=v(p,q+1,'-'),w=v(p-1,q,'-');
  if(d)L.push(d);for(let i=0;i<D.a;i++)if(D.AC[i]===g){L.push(D.as(i));add(D.as(i),n);rot[D.as(i)]=[n]}if(e)L.push(e);
  if(up){R.push(up);add(o,up)}for(let j=D.b-1;j>=0;j--)if(D.BC[j]===g){R.push(D.bs(j));add(o,D.bs(j));rot[D.bs(j)]=[o]}if(w){R.push(w);add(o,w)}
  rot[n]=L.concat(o);rot[o]=R.concat(n)
 }
 let B={old:D.old,comp,match,rot},q=auditBase(B);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(D.H),'full grid support and rotation');B.H=q.H;return B
}
function thinRemove(B,from,near,far){
 let N=B.rot[near].filter(v=>v!==far);ck(N.length===1&&N[0]===from&&B.rot[from].length===1&&B.rot[from][0]===near,'thin actual pole');
 let A=B.rot[far],i=A.indexOf(near);ck(i>=0);let R=A.slice(i+1).concat(A.slice(0,i));B.comp=B.comp.filter(e=>!e.includes(near)).map(e=>e.map(v=>v===far?from:v));B.match=B.match.filter(e=>!e.includes(near));for(let v of R)B.rot[v]=B.rot[v].map(x=>x===far?from:x);B.rot[from]=R;delete B.rot[near];delete B.rot[far];
}
function gridPrice(D){
 let C=residualCover(D),B=fullGrid(D),removedA=0,removedB=0,V0=B.match.length;
 for(let[g,z]of D.V)if(!C.keep.has(g)&&z.i===z.k){ck(z.j<z.l);thinRemove(B,D.as(z.i),g+'-',g+'+');removedA++}
 for(let[g,z]of D.V)if(!C.keep.has(g)&&z.i!==z.k){ck(z.j===z.l);thinRemove(B,D.bs(z.j),g+'+',g+'-');removedB++}
 let q=auditBase(B),olds=new Set(B.old);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(D.H)&&B.comp.every(([a,b])=>!olds.has(a)||!olds.has(b)),'thin final exact actual graph');ck(B.match.length===C.thick+C.m&&B.match.length===V0-removedA-removedB);B.H=q.H;return{B,C,removedA,removedB,V0}
}
function smallExact(D,K){let z=solveSmall(D.a+D.b,D.H,K.B.match.length);ck(z.price===K.B.match.length,'independent exact orbit oracle');return z.stat}
function bankPacket(mode='small'){
 let stats={stocks:0,old:0,thick:0,residual:0,paid:0,oldFull:0,removedA:0,removedB:0,comp:0,exact:0,exactNodes:0,isolated:0,random:0,maxPaid:0,maxThick:0},examples={};let seed=9917;
 function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 function add(a,b,L,U,exact=false,random=false){let D=makeConcepts(a,b,L,U),K=gridPrice(D),B=K.B;stats.stocks++;stats.old+=a+b;stats.thick+=K.C.thick;stats.residual+=D.R.length;stats.paid+=B.match.length;stats.oldFull+=K.V0;stats.removedA+=K.removedA;stats.removedB+=K.removedB;stats.comp+=B.comp.length;stats.random+=+random;stats.maxPaid=Math.max(stats.maxPaid,B.match.length);stats.maxThick=Math.max(stats.maxThick,K.C.thick);if(exact){let z=smallExact(D,K);stats.exact++;stats.exactNodes+=z.nodes}
  let tag=(K.C.thick?'thick':'none')+':'+(K.C.m?'residual':'nores')+':'+(K.removedA?'removeA':'')+(K.removedB?'removeB':'');if(!examples[tag])examples[tag]={a,b,L:L.slice(),U:U.slice(),thick:K.C.thick,cover:K.C.m,removedA:K.removedA,removedB:K.removedB,B};
  // Insert isolated old endpoints at arbitrary positions on both color arcs.
  if(stats.stocks%97===0){let old=B.old.slice(),i=r(a+1),j=a+1+r(b+1);old.splice(i,0,'isoA');old.splice(j,0,'isoB');let Y={old,comp:B.comp,match:B.match,rot:{...B.rot,isoA:[],isoB:[]}},A=auditBase(Y),h=B.H.map(e=>e.map(v=>old.indexOf(B.old[v]))).sort((x,y)=>x[0]-y[0]||x[1]-y[1]);ck(!A.self.length&&JSON.stringify(A.H)===JSON.stringify(h));stats.isolated++}
 }
 for(let a=1;a<=(mode==='small'?3:5);a++)for(let b=1;b<=(mode==='small'?3:5);b++){
  let L=[],U=[];function rec(i,l,u){if(i===a){if([...Array(b).keys()].some(j=>!L.some((v,i)=>v<=j&&j<=U[i])))return;let e=U.reduce((s,v,i)=>s+v-L[i]+1,0);add(a,b,L,U,a+b<=8&&e<=26);return}for(let j=l;j<b;j++)for(let k=Math.max(j,u);k<b;k++){L.push(j);U.push(k);rec(i+1,j,k);L.pop();U.pop()}}rec(0,0,0)
 }
 for(let z=0;z<(mode==='small'?250:3000);z++){
  let a=2+r(mode==='small'?9:29),b=2+r(mode==='small'?9:29),L=Array.from({length:a},()=>r(b)).sort((x,y)=>x-y),U=Array.from({length:a},()=>r(b)).sort((x,y)=>x-y);for(let i=0;i<a;i++)if(L[i]>U[i])[L[i],U[i]]=[U[i],L[i]];
  // min/max of two nondecreasing sequences remains nondecreasing. Delete isolated columns and reindex.
  let C=Array.from({length:b},(_,j)=>j).filter(j=>L.some((l,i)=>l<=j&&j<=U[i])),m=new Map(C.map((x,i)=>[x,i]));L=L.map(x=>m.get(x));U=U.map(x=>m.get(x));add(a,C.length,L,U,false,true)
 }
 return{stats,examples}
}


function pathStats(C){let s=0,d=0,area2=0,word=[];for(let i=1;i<C.length;i++){let dx=C[i][0]-C[i-1][0],dy=C[i][1]-C[i-1][1];ck(dx>=0&&dx<=1&&dy>=0&&dy<=1);s+=(dx||dy)?1:0;if(dx||dy)word.push(dx&&dy?1:dx?0:2);d+=dx*dy;area2+=dx*(C[i][1]+C[i-1][1]);}return{s,d,area2,word}}
function areaAudit(D,K=null){
 let R=D.L.map((l,i)=>[D.mu.indexOf(D.U[i]),D.la.indexOf(l)]),C=Array.from({length:D.b},(_,j)=>[D.mu.findIndex(v=>v>=j),D.la.findLastIndex(v=>v<=j)]);
 let a=pathStats(R),b=pathStats(C),S=a.s+b.s,X=D.mu.length-1,Y=D.la.length-1,area2=b.area2-a.area2,N=D.V.size,n=D.a+D.b,d=a.d+b.d;ck(a.s===X+Y-a.d&&b.s===X+Y-b.d&&S<=n-2&&area2>=0);
 ck(a.area2>=a.d**2&&2*X*Y-b.area2>=b.d**2);
 ck(2*N===area2+S+2,'exact lattice area identity');
 let lossR2=a.area2-a.d**2,lossC2=2*X*Y-b.area2-b.d**2,inv=(W,r)=>W.reduce((s,x,i)=>s+W.slice(i+1).filter(y=>r?x<y:x>y).length,0);ck(lossR2===2*inv(a.word,false)&&lossC2===2*inv(b.word,true),'exact staircase inversions');ck(4*S*S-24*area2===12*(X-Y)**2+12*(a.d-b.d)**2+(3*d-S)**2+24*(lossR2+lossC2),'exact area deficit');ck(6*area2<=S*S,'sharp continuous isoperimetry');
 let upper=Math.floor(((n-2)**2+6*(n-2)+12)/12);ck(N<=upper);
 if(K)ck(K.B.match.length<=N);
 return{n,X,Y,S,d,area2,N,upper,lossR2,lossC2}
}
function clippedPaths(d){
 let P=[[0,0]],Q=[[0,0]];for(let [x,y]of [[1,0],[1,1],[0,1]])for(let k=0;k<d;k++)P.push([P.at(-1)[0]+x,P.at(-1)[1]+y]);for(let [x,y]of [[0,1],[1,1],[1,0]])for(let k=0;k<d;k++)Q.push([Q.at(-1)[0]+x,Q.at(-1)[1]+y]);let la=Array.from({length:2*d+1},(_,q)=>Q.findIndex(z=>z[1]===q)),mu=Array.from({length:2*d+1},(_,p)=>Q.findLastIndex(z=>z[0]===p)),L=P.map(([p,q])=>la[q]),U=P.map(([p,q])=>mu[p]);return{P,Q,L,U}
}
function areaPacket(mode='small'){
 let stats={count:0,actual:0,totalN:0,totalArea2:0,totalS:0,zeroArea:0,repeated:0,boundEquality:0,maxPaid:0,maxArea2:0,clipped:0},clipped=[],seed=7712;
 function add(a,b,L,U,actual=false){let D=makeConcepts(a,b,L,U),K=actual?gridPrice(D):null,Q=areaAudit(D,K);stats.count++;stats.actual+=+actual;stats.totalN+=Q.N;stats.totalArea2+=Q.area2;stats.totalS+=Q.S;stats.zeroArea+=+(Q.area2===0);stats.repeated+=+(Q.S<a+b-2);stats.boundEquality+=+(6*Q.area2===Q.S**2);stats.maxPaid=Math.max(stats.maxPaid,K?K.B.match.length:0);stats.maxArea2=Math.max(stats.maxArea2,Q.area2);return{D,K,Q}}
 for(let a=1;a<=(mode==='small'?4:5);a++)for(let b=1;b<=(mode==='small'?4:5);b++){let L=[],U=[];function rec(i,l,u){if(i===a){if([...Array(b).keys()].some(j=>!L.some((v,i)=>v<=j&&j<=U[i])))return;add(a,b,L,U,true);return}for(let j=l;j<b;j++)for(let k=Math.max(j,u);k<b;k++){L.push(j);U.push(k);rec(i+1,j,k);L.pop();U.pop()}}rec(0,0,0)}
 function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>7)%n}
 for(let z=0;z<(mode==='small'?300:3000);z++){let a=3+r(26),b=3+r(26),L=Array.from({length:a},()=>r(b)).sort((x,y)=>x-y),U=Array.from({length:a},()=>r(b)).sort((x,y)=>x-y);for(let i=0;i<a;i++)if(L[i]>U[i])[L[i],U[i]]=[U[i],L[i]];let C=Array.from({length:b},(_,j)=>j).filter(j=>L.some((l,i)=>l<=j&&j<=U[i])),m=new Map(C.map((x,i)=>[x,i]));L=L.map(x=>m.get(x));U=U.map(x=>m.get(x));add(a,C.length,L,U,z%3===0)}
 for(let d=1;d<=(mode==='small'?6:24);d++){let X=clippedPaths(d),{D,K,Q}=add(X.P.length,X.Q.length,X.L,X.U,true);ck(Q.n===6*d+2&&Q.area2===6*d*d&&Q.N===3*d*d+3*d+1&&Q.S===6*d&&K.C.thick===3*d*d+d-1&&K.C.m===0&&D.R.length===0&&K.B.match.length===3*d*d+d-1&&K.removedA===d+1&&K.removedB===d+1);stats.clipped++;clipped.push({cut:d,...Q,paid:K.B.match.length,thick:K.C.thick,removedA:K.removedA,removedB:K.removedB,comp:K.B.comp.length})}
 return{stats,clipped}
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(areaPacket(process.argv[2]||'small'),null,2));
