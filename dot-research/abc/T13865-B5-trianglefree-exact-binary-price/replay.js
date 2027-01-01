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

function trianglefree(n,H){let N=Array(n).fill(0);for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}return H.every(([a,b])=>!(N[a]&N[b]))}
function localSwitch(H){let E=new Set(H.map(e=>ek(...e)));for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){let[a,b]=H[i],[c,d]=H[j];if(!crossing(a,b,c,d))continue;if(!(E.has(ek(a,c))&&E.has(ek(b,d)))&&!(E.has(ek(a,d))&&E.has(ek(b,c))))return false}return true}
function minCoverGeneral(n,H){let best=Array.from({length:n},(_,i)=>i);for(let m=0;m<1<<n;m++){let L=[];for(let i=0;i<n;i++)if(m>>i&1)L.push(i);if(L.length>=best.length)continue;if(H.every(([a,b])=>(m>>a&1)||(m>>b&1)))best=L}return best}
function unsignedTrace(B){let D=literalData(B);return B.match.map(([p,q])=>({p,q,X:D.desc.get(q),Y:D.desc.get(p)}))}
function signedStarCore(B){
 B=JSON.parse(JSON.stringify(B));let old=new Set(B.old),idx=new Map(B.old.map((x,i)=>[x,i])),H=B.H,n=B.old.length,T=unsignedTrace(B),star=T.filter(z=>z.X.length===1||z.Y.length===1),drop=0;
 for(let z of star)if(z.X.length===1)drop+=thinGeneral(B,z.X[0],z.q,z.p);
 for(let z of star)if(z.X.length>1)drop+=thinGeneral(B,z.Y[0],z.p,z.q);
 let q=auditBase(B);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(H),'general signed virtual core support');
 let coverEdges=new Set;for(let z of unsignedTrace(B))for(let a of z.X)for(let b of z.Y)coverEdges.add(ek(idx.get(a),idx.get(b)));let res=H.filter(e=>!coverEdges.has(ek(...e))),virt=[];
 B.comp=B.comp.filter(([a,b])=>{if(!old.has(a)||!old.has(b))return true;let x=idx.get(a),y=idx.get(b);if(coverEdges.has(ek(x,y))){B.rot[a]=B.rot[a].filter(v=>v!==b);B.rot[b]=B.rot[b].filter(v=>v!==a);return false}virt.push([x,y].sort((a,b)=>a-b));return true});virt.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(JSON.stringify(virt)===JSON.stringify(res));for(let e of res)for(let f of H)ck(!crossing(...e,...f),'signed residual no crossing');let q2=auditBase(B);ck(JSON.stringify(q2.H)===JSON.stringify(H)&&!q2.self.length);
 let core=JSON.parse(JSON.stringify(B)),cover=minCoverGeneral(n,res);for(let i of cover)expandOld(B,B.old[i],i);
 let q3=auditBase(B);ck(!q3.self.length&&JSON.stringify(q3.H)===JSON.stringify(H)&&B.comp.every(([a,b])=>!old.has(a)||!old.has(b)));return{B,core,res,cover,stars:star.length,drop}
}
function maxGeneral(n,H,F){let N=Array(n).fill(0),all=(1<<n)-1,V=[];for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}
 for(let z of F.values()){let{X,Y}=z;if(X>=Y)continue;let xx=all,yy=all;for(let i=0;i<n;i++){if(X>>i&1)yy&=N[i];if(Y>>i&1)xx&=N[i]}if(X!==xx||Y!==yy)continue;V.push({X,Y,r:z.h,thick:!!(X&(X-1))&&!!(Y&(Y-1))})}
 V.sort((a,b)=>a.X-b.X||a.Y-b.Y);return{V,thick:V.filter(z=>z.thick)}
}
function bruteMax(n,H){let N=Array(n).fill(0),all=(1<<n)-1,V=[];for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}for(let X=1;X<=all;X++){let Y=all;for(let i=0;i<n;i++)if(X>>i&1)Y&=N[i];if(Y<=X)continue;let xx=all;for(let j=0;j<n;j++)if(Y>>j&1)xx&=N[j];if(xx!==X)continue;let W=Array.from({length:n},(_,i)=>i).filter(i=>(X|Y)>>i&1),r=W.reduce((s,v,i)=>s+ +((X>>v&1)!==(X>>W[(i+W.length-1)%W.length]&1)),0)/2;V.push({X,Y,r,thick:!!(X&(X-1))&&!!(Y&(Y-1))})}V.sort((a,b)=>a.X-b.X||a.Y-b.Y);return V}
function contains(R,T){let i=(a,b)=>(a&b)===a;return i(R.X,T.X)&&i(R.Y,T.Y)||i(R.X,T.Y)&&i(R.Y,T.X)}
function norm(X,Y){return X<Y?{X,Y}:{X:Y,Y:X}}
function runsOf(M,n){let V=Array.from({length:n},(_,i)=>i).filter(i=>(M.X|M.Y)>>i&1),p=V.findIndex((x,i)=>(M.X>>x&1)!==(M.X>>V[(i+V.length-1)%V.length]&1));V=V.slice(p).concat(V.slice(0,p));let W=[];for(let v of V)if(!W.length||(M.X>>v&1)!==(M.X>>W.at(-1)[0]&1))W.push([v]);else W.at(-1).push(v);return W}
function assignment(n,H,M,F,flag,override=null){
 let L=[],k=0,N=Array(n).fill(0);for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}
 for(let R of M.thick){if(R.r!==2||flag>>k++&1){L.push(norm(R.X,R.Y));continue}for(let W of runsOf(R,n))if(W.length>=2){let Z=W.reduce((s,i)=>s|1<<i,0);L.push((R.X>>W[0]&1)?norm(Z,R.Y):norm(R.X,Z))}}
 let U=[...new Map(L.map(z=>[z.X+','+z.Y,z])).values()],S=U.filter(R=>!U.some(T=>T!==R&&contains(R,T))),res=H.filter(([a,b])=>!S.some(R=>(R.X>>a&1)&&(R.Y>>b&1)||(R.X>>b&1)&&(R.Y>>a&1)));
 for(let e of res)for(let f of H)ck(!crossing(...e,...f),'triangle-free residual noncrossing');
 let cover0=minCoverGeneral(n,res),cover=override||cover0,W=S.concat(cover.map(i=>norm(1<<i,N[i]))),C=W.map(z=>{let P=Array.from({length:n},(_,i)=>i).filter(i=>(z.X|z.Y)>>i&1),r=P.reduce((s,v,i)=>s+ +((z.X>>v&1)!==(z.X>>P[(i+P.length-1)%P.length]&1)),0)/2;return{A:z.X,B:z.Y,r}}),price=C.reduce((s,z)=>s+z.r,0);ck(cover.length===cover0.length&&res.every(([a,b])=>cover.includes(a)||cover.includes(b)));
 if(!C.every(z=>F.has(z.A+','+z.B)||F.has(z.B+','+z.A)))return{reject:'local',price,res,cover};
 if(!C.every((z,i)=>C.slice(0,i).every(t=>compatibleOrbit(z,t))))return{reject:'compat',price,res,cover};
 let G=signedOrbitGraph(n,H,C),rot=canonicalOrbitRotation(G);if(!rot)return{reject:'rotation',price,res,cover};
 let B=expandOrbit(G,rot);ck(JSON.stringify(B.H)===JSON.stringify(H)&&B.match.length===price);return{B,price,res,cover}
}
function binary(n,H){
 if(!localSwitch(H))return{best:null,early:true};let F=localCandidateMaps(n,H,false).V,M=maxGeneral(n,H,F);ck(JSON.stringify(M.V)===JSON.stringify(bruteMax(n,H)),'complete maximal enumeration trianglefree');let k=M.thick.filter(R=>R.r===2).length,stats={choices:0,pass:0,local:0,compat:0,rotation:0,coverChecks:0},best=Infinity,found=null,all=[];
 for(let f=0;f<1<<k;f++){let q=assignment(n,H,M,F,f);stats.choices++;if(q.reject)stats[q.reject]++;else{stats.pass++;if(q.price<best){best=q.price;found=q}}all.push({f,cost:q.price,reject:q.reject||null});for(let z=0;z<1<<n;z++){let C=Array.from({length:n},(_,i)=>i).filter(i=>z>>i&1);if(C.length!==q.cover.length||!q.res.every(([a,b])=>C.includes(a)||C.includes(b)))continue;let w=assignment(n,H,M,F,f,C);ck(!!w.B===!!q.B&&w.price===q.price,'any min general cover');stats.coverChecks++}}
 return{best:found?best:null,found,k,stats,all,M}
}
function bipartite(n,H){let N=Array.from({length:n},()=>[]);for(let[a,b]of H){N[a].push(b);N[b].push(a)}let C=Array(n).fill(-1);for(let v=0;v<n;v++)if(C[v]<0){C[v]=0;let Q=[v];for(let x of Q)for(let y of N[x])if(C[y]<0){C[y]=1-C[x];Q.push(y)}else if(C[y]===C[x])return false}return true}
function packet(mode='small'){
 let stats={all:0,trianglefree:0,nonbip:0,nonbipFeasible:0,early:0,lateNO:0,feasible:0,nonbipPrice:0,assignments:0,rejectLocal:0,rejectCompat:0,rejectRotation:0,coverChecks:0,oracleNodes:0,starCoreGeneral:0,nonTriStar:0,maxK:0},examples={};
 function add(n,H,triangle){stats.all++;if(!triangle){if(n<=5){let z=solveSmall(n,H,Math.ceil(3.5*H.length));if(z.price!==null){let Q=signedStarCore(z.B);ck(Q.B.match.length===z.price);stats.starCoreGeneral++;stats.nonTriStar++}}return}
  stats.trianglefree++;let nb=!bipartite(n,H);stats.nonbip+=+nb;let Q=binary(n,H);if(Q.early){stats.early++;return}let cap=Q.best??Math.ceil(3.5*H.length),Z=solveSmall(n,H,cap);ck(Z.price===Q.best,'triangle-free binary vs exact arbitrary oracle');stats.oracleNodes+=Z.stat.nodes;stats.maxK=Math.max(stats.maxK,Q.k);let S=Q.stats;stats.assignments+=S.choices;stats.rejectLocal+=S.local;stats.rejectCompat+=S.compat;stats.rejectRotation+=S.rotation;stats.coverChecks+=S.coverChecks;
  if(Q.best!==null){stats.feasible++;stats.nonbipFeasible+=+nb;stats.nonbipPrice+=nb?Q.best:0;let K=signedStarCore(Z.B);ck(K.B.match.length===Z.price);stats.starCoreGeneral++;if(nb&&!examples['odd'+Q.k])examples['odd'+Q.k]={n,H,price:Q.best,assignments:Q.all,B:Q.found.B,core:K.core}}else{stats.lateNO++;if(!examples.lateNO)examples.lateNO={n,H,assignments:Q.all}}
 }
 for(let n=2;n<=(mode==='small'?4:6);n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let mask=0;mask<1<<E.length;mask++){let H=E.filter((_,i)=>mask>>i&1),tf=trianglefree(n,H);if(!tf&&n>5)continue;add(n,H,tf)}}
 return{stats,examples}
}


function extra(mode='small'){
 let stats={cycleBlowups:0,grafts:0,randomTrials:0,localClosed:0,nonbip:0,feasible:0,lateNO:0,assignments:0,rejected:0,exact:0,starCoreGeneral:0,maxK:0},examples={},seed=8871;
 function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>7)%n}
 function add(n,H,reason,expect=null,exact=false){ck(trianglefree(n,H)&&localSwitch(H));let Q=binary(n,H);stats.localClosed++;stats.nonbip+=+!bipartite(n,H);stats.maxK=Math.max(stats.maxK,Q.k);stats.assignments+=Q.stats.choices;stats.rejected+=Q.stats.local+Q.stats.compat+Q.stats.rotation;if(Q.best!==null){stats.feasible++;if(expect!==null)ck(Q.best===expect,'known exact '+JSON.stringify({n,expect,actual:Q.best}));if(reason==='blowup')stats.cycleBlowups++;if(reason==='graft')stats.grafts++}else stats.lateNO++;
  if(exact){let Z=solveSmall(n,H,Q.best??Math.ceil(3.5*H.length));ck(Z.price===Q.best,'odd larger oracle');stats.exact++;if(Q.best!==null){let K=signedStarCore(Z.B);ck(K.B.match.length===Q.best);stats.starCoreGeneral++}}
  let tag=reason+':'+(Q.best===null?'NO':'YES')+':'+(!bipartite(n,H)?'odd':'bip');if(!examples[tag])examples[tag]={n,H,assignments:Q.all,price:Q.best,B:Q.best!==null?Q.found.B:null}
 }
 let max=mode==='small'?2:3;for(let a=1;a<=max;a++)for(let b=1;b<=max;b++)for(let c=1;c<=max;c++)for(let d=1;d<=max;d++)for(let e=1;e<=max;e++){let M=[a,b,c,d,e],G=[],n=0;for(let m of M){let Q=[];for(let j=0;j<m;j++)Q.push(n++);G.push(Q)}let H=[];for(let i=0;i<5;i++)for(let x of G[i])for(let y of G[(i+1)%5])H.push([x,y].sort((x,y)=>x-y));H.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let E=[];for(let i=0;i<5;i++)if(M[i]===1&&M[(i+1)%5]===1)E.push([i,(i+1)%5].sort((a,b)=>a-b));add(n,H,'blowup',M.filter(x=>x>1).length+minCoverGeneral(5,E).length,n<=7)}
 let D=[[0,1],[0,3],[0,5],[1,2],[2,3],[3,4],[4,5]],H=D.map(e=>e.map(v=>v===0?0:v+4)).concat([[0,1],[1,2],[2,3],[3,4],[0,4]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);add(10,H,'graft',null,false);
 for(let z=0;z<(mode==='small'?150:1000);z++){stats.randomTrials++;let n=7+r(mode==='small'?3:6),E=[],M=new Map,ok=true;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(r(5)===0){let H=[...M.values(),[i,j]];if(trianglefree(n,H))M.set(ek(i,j),[i,j])}
  for(let changed=true;changed&&ok;){changed=false;let V=[...M.values()];for(let i=0;i<V.length&&ok;i++)for(let j=i+1;j<V.length&&ok;j++)if(crossing(...V[i],...V[j])){let[a,b]=V[i],[c,d]=V[j],opts=[[[a,c],[b,d]],[[a,d],[b,c]]];if(opts.some(L=>L.every(e=>M.has(ek(...e)))))continue;if(r(2))opts.reverse();let x=opts.find(L=>trianglefree(n,[...new Map([...M,...L.map(e=>[ek(...e),e.sort((a,b)=>a-b)])]).values()]));if(!x){ok=false;break}for(let e of x){let k=ek(...e);if(!M.has(k)){changed=true;M.set(k,e.sort((a,b)=>a-b))}}}}
  if(ok){let H=[...M.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(!bipartite(n,H))add(n,H,'random',null,n<=8)}
 }
 return{stats,examples}
}
function combined(mode='small'){return {exact:packet(mode),extra:extra(mode)}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(combined(process.argv[2]||'small'),null,2));
