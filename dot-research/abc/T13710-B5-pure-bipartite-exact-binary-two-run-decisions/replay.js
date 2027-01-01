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



function roots(n,mask){return Array.from({length:n},(_,i)=>!!(mask>>i&1))}
function crossing(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;if(a>b)[a,b]=[b,a];return (a<c&&c<b)!==(a<d&&d<b)}
function Jverify(H,C){let E=new Set(H.map(([a,b])=>ek(a,b)));for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){let[a,b]=H[i],[c,d]=H[j];if(!crossing(a,b,c,d))continue;if(!C[a])[a,b]=[b,a];if(!C[c])[c,d]=[d,c];if(!E.has(ek(a,d))||!E.has(ek(c,b)))return false}return true}
function maxRectangles(n,H,C){
 let A=Array.from({length:n},(_,i)=>i).filter(i=>C[i]),B=Array.from({length:n},(_,i)=>i).filter(i=>!C[i]),N=Array(n).fill(0),allA=A.reduce((s,i)=>s|1<<i,0),allB=B.reduce((s,i)=>s|1<<i,0);for(let[i,j]of H){N[i]|=1<<j;N[j]|=1<<i}let V=[],R=new Set;
 for(let X=allA;X;X=(X-1)&allA){let Y=allB;for(let i of A)if(X>>i&1)Y&=N[i];if(!Y)continue;let XX=allA;for(let j of B)if(Y>>j&1)XX&=N[j];if(XX!==X)continue;let W=Array.from({length:n},(_,i)=>i).filter(i=>(X|Y)>>i&1),r=W.reduce((s,i,k)=>s+ +(C[i]!==C[W[(k+W.length-1)%W.length]]),0)/2,thick=!!(X&(X-1))&&!!(Y&(Y-1));V.push({X,Y,r,thick});if(thick)for(let i of A)if(X>>i&1)for(let j of B)if(Y>>j&1)R.add(ek(i,j))}
 return{V,thick:V.filter(x=>x.thick),res:H.filter(([i,j])=>!R.has(ek(i,j)))}
}
function coverOf(n,H,C){
 let A=Array.from({length:n},(_,i)=>i).filter(i=>C[i]),B=Array.from({length:n},(_,i)=>i).filter(i=>!C[i]),G=Array.from({length:n},()=>[]);for(let[i,j]of H){if(!C[i])[i,j]=[j,i];G[i].push(j)}
 let M=Array(n).fill(-1),L=Array(n).fill(-1);function add(i,S){for(let j of G[i])if(!S.has(j)){S.add(j);if(M[j]<0||add(M[j],S)){M[j]=i;L[i]=j;return true}}return false}
 let m=0;for(let i of A)if(add(i,new Set))m++;let ZA=new Set(A.filter(i=>L[i]<0)),ZB=new Set,Q=[...ZA];for(let i of Q)for(let j of G[i])if(L[i]!==j&&!ZB.has(j)){ZB.add(j);if(M[j]>=0&&!ZA.has(M[j])){ZA.add(M[j]);Q.push(M[j])}}
 let out=A.filter(i=>!ZA.has(i)).concat([...ZB]);ck(out.length===m&&H.every(([i,j])=>out.includes(i)||out.includes(j)));return out
}
function thinGeneral(B,x,near,far){let A=B.rot[near].filter(v=>v!==far);ck(A.length===1&&A[0]===x&&B.rot[x].includes(near),'true thin star pole');let i=B.rot[far].indexOf(near),R=B.rot[far].slice(i+1).concat(B.rot[far].slice(0,i)),drop=new Set(R.filter(v=>B.rot[x].includes(v))),keep=R.filter(v=>!drop.has(v));
 B.comp=B.comp.filter(e=>!e.includes(near)&&!(e.includes(far)&&e.some(v=>drop.has(v)))).map(e=>e.map(v=>v===far?x:v));B.match=B.match.filter(e=>!e.includes(near));for(let v of R)B.rot[v]=drop.has(v)?B.rot[v].filter(w=>w!==far):B.rot[v].map(w=>w===far?x:w);B.rot[x]=B.rot[x].flatMap(v=>v===near?keep:[v]);delete B.rot[near];delete B.rot[far];return drop.size
}
function expandOld(B,x,tag){let p='new'+tag+'i',q='new'+tag+'o',L=B.rot[x];ck(!B.rot[p]&&L.length);B.comp=B.comp.map(e=>e.map(v=>v===x?p:v));for(let v of L)B.rot[v]=B.rot[v].map(w=>w===x?p:w);B.rot[p]=[q,...L];B.rot[q]=[p,x];B.rot[x]=[q];B.comp.push([x,q]);B.match.push([p,q])}
function traceSets(B,C){let D=literalData(B),idx=new Map(B.old.map((v,i)=>[v,i]));return B.match.map(([p,q])=>{let A=D.desc.get(p),Z=D.desc.get(q);if(A.some(v=>C[idx.get(v)])){[p,q]=[q,p];[A,Z]=[Z,A]}ck(A.length&&Z.length&&A.every(v=>!C[idx.get(v)])&&Z.every(v=>C[idx.get(v)]));return{out:p,inn:q,A:Z,B:A,X:Z.reduce((s,v)=>s|1<<idx.get(v),0),Y:A.reduce((s,v)=>s|1<<idx.get(v),0)}})}
function starCore(B,C){
 B=JSON.parse(JSON.stringify(B));let n=B.old.length,H=B.H,idx=new Map(B.old.map((x,i)=>[x,i])),old=new Set(B.old),T=traceSets(B,C),stars=T.filter(z=>z.A.length===1||z.B.length===1),thick=T.filter(z=>z.A.length>1&&z.B.length>1),drop=0;
 for(let z of stars)if(z.A.length===1)drop+=thinGeneral(B,z.A[0],z.inn,z.out);
 for(let z of stars)if(z.A.length>1)drop+=thinGeneral(B,z.B[0],z.out,z.inn);
 let q=auditBase(B);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(H),'virtual core support');
 let covered=new Set;for(let z of traceSets(B,C))for(let a of z.A)for(let b of z.B)covered.add(ek(idx.get(a),idx.get(b)));
 let res=H.filter(([a,b])=>!covered.has(ek(a,b))),virtual=[];
 B.comp=B.comp.filter(([a,b])=>{if(!old.has(a)||!old.has(b))return true;if(covered.has(ek(idx.get(a),idx.get(b)))){B.rot[a]=B.rot[a].filter(v=>v!==b);B.rot[b]=B.rot[b].filter(v=>v!==a);return false}virtual.push([idx.get(a),idx.get(b)].sort((x,y)=>x-y));return true});virtual.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(JSON.stringify(virtual)===JSON.stringify(res),'virtual residual exact');
 let z=auditBase(B);ck(!z.self.length&&JSON.stringify(z.H)===JSON.stringify(H));
 let core=JSON.parse(JSON.stringify(B)),cover=coverOf(n,res,C);
 for(let i of cover)expandOld(B,B.old[i],i);
 q=auditBase(B);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(H)&&B.comp.every(([a,b])=>!old.has(a)||!old.has(b)),'actual expanded cover');
 ck(B.match.length===thick.length+cover.length);
 return{B,core,cover,res,stars:stars.length,thick:thick.length,drop}
}

function splitRuns(M,n,C){let W=Array.from({length:n},(_,i)=>i).filter(i=>(M.X|M.Y)>>i&1),p=W.findIndex((v,i)=>C[v]!==C[W[(i+W.length-1)%W.length]]);ck(p>=0);W=W.slice(p).concat(W.slice(0,p));let runs=[];for(let x of W){if(!runs.length||C[x]!==C[runs.at(-1).at(-1)])runs.push([]);runs.at(-1).push(x)}ck(runs.length===2*M.r);return runs}
function labelMask(R,H){let m=0;for(let i=0;i<H.length;i++){let[a,b]=H[i];if((R.X>>a&1)&&(R.Y>>b&1)||(R.X>>b&1)&&(R.Y>>a&1))m|=1<<i}return m}
function candidateFamily(n,H,C,M,F,assignment,override=null){
 let L=[],r2=0;for(let R of M.thick){if(R.r!==2||assignment>>r2&1){L.push({...R});if(R.r===2)r2++;continue}r2++;
  for(let W of splitRuns(R,n,C))if(W.length>=2){let Z=W.reduce((s,i)=>s|1<<i,0);L.push(C[W[0]]?{X:Z,Y:R.Y,r:1,thick:true}:{X:R.X,Y:Z,r:1,thick:true})}}
 let U=new Map(L.map(R=>[R.X+','+R.Y,R])),inc=(a,b)=>(a&b)===a,S=[...U.values()].filter(R=>![...U.values()].some(T=>T!==R&&inc(R.X,T.X)&&inc(R.Y,T.Y)));
 let Rres=H.filter(([a,b])=>!S.some(R=>((R.X>>a&1)&&(R.Y>>b&1))||((R.X>>b&1)&&(R.Y>>a&1)))),cover0=coverOf(n,Rres,C),cover=override||cover0,N=Array(n).fill(0);ck(cover.length===cover0.length&&Rres.every(([a,b])=>cover.includes(a)||cover.includes(b)));for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}
 for(let e of Rres)for(let f of H)ck(!crossing(...e,...f),'residual edge cannot cross any demand');let W=S.concat(cover.map(i=>C[i]?{X:1<<i,Y:N[i],r:1,thick:false}:{X:N[i],Y:1<<i,r:1,thick:false}));
 let costs=W.reduce((s,R)=>{let A=Array.from({length:n},(_,j)=>j).filter(j=>(R.X|R.Y)>>j&1),r=A.reduce((s,x,i)=>s+ +(C[x]!==C[A[(i+A.length-1)%A.length]]),0)/2;R.r=r;return s+r},0);
 let family=W.map(R=>({A:R.X,B:R.Y,r:R.r,mask:H.length<31?labelMask(R,H):0})),loc=family.every(R=>F.has(R.A+','+R.B)||F.has(R.B+','+R.A));
 if(!loc)return {reject:'local',S,Rres,cover,cost:costs};
 let cmp=family.every((R,i)=>family.slice(0,i).every(T=>compatibleOrbit(R,T)));if(!cmp)return{reject:'compat',S,Rres,cover,cost:costs};
 let G=signedOrbitGraph(n,H,family),rot=canonicalOrbitRotation(G);if(!rot)return {reject:'rotation',S,Rres,cover,cost:costs};
 let B=expandOrbit(G,rot);ck(JSON.stringify(B.H)===JSON.stringify(H)&&B.match.length===costs,'actual assignment expansion');
 return{B,S,Rres,cover,cost:costs};
}
function binarySolve(n,H,C){
 let F=localCandidateMaps(n,H,false).V,M=maxFromCandidates(n,H,C,F),brute=maxRectangles(n,H,C),k=M.thick.filter(R=>R.r===2).length,stat={choices:0,pass:0,local:0,compat:0,rotation:0,coverChoices:0},best=Infinity,found=null,all=[];ck(JSON.stringify(M.V)===JSON.stringify(brute.V),'polynomial maximal enumeration vs brute');
 for(let R of M.V)ck(F.has(R.X+','+R.Y)||F.has(R.Y+','+R.X),'maximal rectangle interval closure');
 ck(k<24);
 for(let assignment=0;assignment<1<<k;assignment++){let q=candidateFamily(n,H,C,M,F,assignment);stat.choices++;if(q.reject)stat[q.reject]++;else{stat.pass++;if(q.cost<best){best=q.cost;found={assignment,...q}}}all.push({assignment,cost:q.cost,reject:q.reject||null});for(let mask=0;mask<1<<n;mask++){let cover=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1);if(cover.length!==q.cover.length||!q.Rres.every(([a,b])=>cover.includes(a)||cover.includes(b)))continue;let z=candidateFamily(n,H,C,M,F,assignment,cover);ck(!!z.B===!!q.B&&z.cost===q.cost,'every minimum cover same geometry feasibility');stat.coverChoices++}}

 return{best,found,k,stat,all,M}
}
function addStock(n,H,C,stats,examples){if(!Jverify(H,C))return;stats.feasible++;let O=solveSmall(n,H,H.length),Q=binarySolve(n,H,C);ck(O.price===Q.best,'binary exact vs unrestricted orbit oracle');ck(Q.found);stats.maxK=Math.max(stats.maxK,Q.k);stats.maxPrice=Math.max(stats.maxPrice,Q.best);stats.optNodes+=O.stat.nodes;stats.choices+=Q.stat.choices;stats.coverChoices+=Q.stat.coverChoices;stats.pass+=Q.stat.pass;stats.local+=Q.stat.local;stats.compat+=Q.stat.compat;stats.rotation+=Q.stat.rotation;stats.zeroK+=+(Q.k===0);stats.multiK+=+(Q.k>=2);stats.failedAllFull+=+(Q.all.at(-1).reject!==null);
 let key=Q.k+':'+Q.all.at(-1).reject+':'+(Q.stat.pass===1?'unique':'multi');if(!examples[key]&&(Q.k||!examples['0:null:unique']))examples[key]={n,H,C,k:Q.k,best:Q.best,assignments:Q.all,rectangles:Q.M.thick,B:Q.found.B};
}
function packet(mode='small'){
 let stats={inputs:0,feasible:0,maxK:0,maxPrice:0,optNodes:0,choices:0,pass:0,local:0,compat:0,rotation:0,zeroK:0,multiK:0,failedAllFull:0,coverChoices:0,random:0},examples={};
 for(let n=2;n<=(mode==='small'?5:6);n++){let seen=new Set;for(let mask=1;mask<(1<<n)-1;mask++){let C=roots(n,mask),w=C.map(Number).join(''),orbit=[];for(let v of[w,w.split('').reverse().join(''),[...w].map(x=>x==='1'?'0':'1').join(''),[...w].reverse().map(x=>x==='1'?'0':'1').join('')])for(let k=0;k<n;k++)orbit.push(v.slice(k)+v.slice(0,k));let key=orbit.sort()[0];if(seen.has(key))continue;seen.add(key);
  let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(C[i]!==C[j])E.push([i,j]);for(let q=0;q<1<<E.length;q++){let H=E.filter((_,i)=>q>>i&1);stats.inputs++;addStock(n,H,C,stats,examples)}}}
 let seed=8311;function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>7)%n}
 for(let k=0;k<(mode==='small'?150:600);k++){let n=mode==='small'?6:7+r(2),C=roots(n,1+r((1<<n)-2)),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(C[i]!==C[j])E.push([i,j]);let H=new Map(E.filter(e=>r(4)<2).map(e=>[ek(...e),e]));
  for(let go=true;go;){let pre=H.size,V=[...H.values()];for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let[a,b]=V[i],[c,d]=V[j];if(crossing(a,b,c,d)){if(!C[a])[a,b]=[b,a];if(!C[c])[c,d]=[d,c];for(let [u,v]of [[a,d],[c,b]])H.set(ek(u,v),[u,v].sort((x,y)=>x-y))}}go=H.size>pre}
  let W=[...H.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);stats.inputs++;stats.random++;addStock(n,W,C,stats,examples)
 }
 return{stats,examples}
}

function maxFromCandidates(n,H,C,F){let N=Array(n).fill(0),A=Array.from({length:n},(_,i)=>i).filter(i=>C[i]),B=Array.from({length:n},(_,i)=>i).filter(i=>!C[i]),allA=A.reduce((s,i)=>s|1<<i,0),allB=B.reduce((s,i)=>s|1<<i,0),V=[],R=new Set;
 for(let[i,j]of H){N[i]|=1<<j;N[j]|=1<<i}for(let z of F.values()){let X=z.X,Y=z.Y;if((X&allA)!==X||(Y&allB)!==Y)continue;let xx=allA,yy=allB;for(let i of A)if(X>>i&1)yy&=N[i];for(let j of B)if(Y>>j&1)xx&=N[j];if(xx!==X||yy!==Y)continue;let thick=!!(X&(X-1))&&!!(Y&(Y-1));V.push({X,Y,r:z.h,thick});if(thick)for(let i of A)if(X>>i&1)for(let j of B)if(Y>>j&1)R.add(ek(i,j))}
 V.sort((a,b)=>b.X-a.X||a.Y-b.Y);return{V,thick:V.filter(x=>x.thick),res:H.filter(([i,j])=>!R.has(ek(i,j)))}
}
function bigCensus(mode='default'){let seed=883521,stats={stocks:0,choices:0,pass:0,local:0,compat:0,rotation:0,maxK:0,fail:0,allFullFail:0,zero:0,skip:0},bad=[];
 function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
 function add(n,H,C){let F=localCandidateMaps(n,H,false).V,M=maxFromCandidates(n,H,C,F),k=M.thick.filter(z=>z.r===2).length;stats.maxK=Math.max(stats.maxK,k);if(k>12){stats.skip++;return}stats.stocks++;stats.zero+=+(k===0);let fail=0;
  for(let a=0;a<1<<k;a++){let q=candidateFamily(n,H,C,M,F,a);stats.choices++;if(!q.reject)stats.pass++;else{stats[q.reject]++;fail++;stats.allFullFail+=+(a===(1<<k)-1);if(bad.length<10)bad.push({n,H,C,k,a,result:q,M:M.thick})}}
  stats.fail+=+(fail>0)
 }
 for(let z=0;z<(mode==='small'?40:500);z++){let n=9+r(14),C=roots(n,1+r((1<<n)-2)),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(C[i]!==C[j])E.push([i,j]);let density=1+r(8),H=new Map(E.filter(e=>r(10)<density).map(e=>[ek(...e),e]));
  for(let go=true;go;){let pre=H.size,V=[...H.values()];for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let[a,b]=V[i],[c,d]=V[j];if(crossing(a,b,c,d)){if(!C[a])[a,b]=[b,a];if(!C[c])[c,d]=[d,c];for(let [u,v]of [[a,d],[c,b]])H.set(ek(u,v),[u,v].sort((x,y)=>x-y))}}go=H.size>pre}
  add(n,[...H.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),C)
 }
 return{stats,bad}
}

function combined(mode="small"){return{exact:packet(mode),large:bigCensus(mode)}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(combined(process.argv[2]||"small"),null,2));
