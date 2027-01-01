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
function minCoverGeneral(n,H){let A=Array(n).fill(0),memo=new Map;for(let[a,b]of H){A[a]|=1<<b;A[b]|=1<<a}function opt(S){let Z=S,max=0,v=-1;for(let i=0;i<n;i++)if(S>>i&1){let q=A[i]&S,d=0;for(;q;q&=q-1)d++;if(!d)Z^=1<<i;else if(d>max){max=d;v=i}}if(v<0)return 0;if(memo.has(Z))return memo.get(Z);let W=A[v]&Z,x=(1<<v)|opt(Z^(1<<v)),y=W|opt(Z&~W);let len=q=>{let d=0;for(;q;q&=q-1)d++;return d};let R=len(x)<=len(y)?x:y;memo.set(Z,R);return R}let k=opt((1<<n)-1);return Array.from({length:n},(_,i)=>i).filter(i=>k>>i&1)}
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
function independentMask(X,N){for(let i=0;i<N.length;i++)if((X>>i&1)&&(N[i]&X))return false;return true}
function maxGeneral(n,H,F){let N=Array(n).fill(0),all=(1<<n)-1,V=[];for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}
 for(let z of F.values()){let{X,Y}=z;if(X>=Y)continue;let xx=all,yy=all;for(let i=0;i<n;i++){if(X>>i&1)yy&=N[i];if(Y>>i&1)xx&=N[i]}if(X!==xx||Y!==yy)continue;V.push({X,Y,r:z.h,thick:!!(X&(X-1))&&!!(Y&(Y-1))})}
 for(let[a,b]of H){let Y=N[a]&N[b];if(!Y)continue;let count=x=>{let d=0;for(;x;x&=x-1)d++;return d};if(count(Y)!==2)continue;let X=(1<<a)|(1<<b),W=all;for(let i=0;i<n;i++)if(Y>>i&1)W&=N[i];ck(W===X,'nonindependent thick completion exactly opposite pairs');let z=norm(X,Y);ck(runsOf(z,n).length===4,'bad diamond alternates');if(!V.some(v=>v.X===z.X&&v.Y===z.Y))V.push({...z,r:2,thick:true})}V.sort((a,b)=>a.X-b.X||a.Y-b.Y);let thick=V.filter(z=>z.thick),good=thick.filter(z=>independentMask(z.X,N)&&independentMask(z.Y,N)),bad=thick.filter(z=>!good.includes(z));for(let z of bad){let count=b=>{let d=0;for(;b;b&=b-1)d++;return d};ck(count(z.X)===2&&count(z.Y)===2&&z.r===2,'only alternating diamond maximal bad')}return{V,thick:good,bad}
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


function convertBase(n,G){let w=directedCounterRotation(n,G,true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}}

function orientedChords(n,E){let C=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j]))C.push([i,j]);let H=new Set(E.map(e=>ek(...e)));let sign=C.map(([i,j])=>{let[a,b]=E[i],[c,d]=E[j],s0=H.has(ek(a,d))&&H.has(ek(b,c)),s1=H.has(ek(a,c))&&H.has(ek(b,d));ck(s0!==s1,'unique switch');return +s1});
 for(let z=0;z<30;z++){let t=[BigInt(1+rnd(100))];for(let i=1;i<n;i++)t.push(t.at(-1)+BigInt(1+rnd(100000)));let L=E.map(()=>[]),seen=new Set,ok=true;for(let k=0;k<C.length;k++){let[i,j]=C[k],[a,b]=E[i],[c,f]=E[j],den=t[a]+t[b]-t[c]-t[f];if(!den){ok=false;break}let x=frac(t[a]*t[b]-t[c]*t[f],den),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key)){ok=false;break}seen.add(key);L[i].push({k,x});L[j].push({k,x})}
  if(!ok)continue;L=L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(v=>v.k));return {E,C,L,sign,t:t.map(String),B:convertBase(n,{E,C,L,sign})};
 }throw Error('generic layout failed');
}function pureRunBlock(old,sourceSet,prefix){
 let st=old.findIndex((x,i)=>sourceSet.has(x)&&!sourceSet.has(old[(i+old.length-1)%old.length]));ck(st>=0);let W=old.slice(st).concat(old.slice(0,st)),G=[];
 for(let x of W){if(sourceSet.has(x)&&(!G.length||!sourceSet.has(G.at(-1).at(-1))))G.push([]);G.at(-1).push(x)}let r=G.length,comp=[],match=[],rot=Object.fromEntries(old.map(x=>[x,[]]));
 for(let i=0;i<r;i++){let u=prefix+i,p=u+'-',q=u+'+',NR=[],PR=[];match.push([p,q]);if(r>1){NR.push(prefix+((i+r-1)%r)+'+');PR.push(prefix+((i+1)%r)+'-');comp.push([q,prefix+((i+1)%r)+'-'])}for(let x of G[i]){if(sourceSet.has(x)){NR.push(x);rot[x]=[p];comp.push([x,p])}else{rot[x]=[q];comp.push([q,x])}}PR=G[i].filter(x=>!sourceSet.has(x)).concat(PR);rot[p]=NR.concat(q);rot[q]=PR.concat(p)}
 let B={old,match,comp,rot},z=auditBase(B);ck(!z.self.length);B.H=z.H;ck(B.H.length===sourceSet.size*(old.length-sourceSet.size));return{B,r}
}

function faces(B){let {rot,ring}=portCoreGraph(B),seen=new Set,F=[];for(let v of Object.keys(rot))for(let w of rot[v]){let key=v+'>'+w;if(seen.has(key))continue;let a=v,b=w,Z=[];do{let k=a+'>'+b;ck(!seen.has(k));seen.add(k);Z.push(a);let L=rot[b],p=L[(L.indexOf(a)+1)%L.length];a=b;b=p}while(a+'>'+b!==key);if(!Z.some(v=>v.startsWith('bd:')))F.push(Z)}return F}

function traceMaps(B){
 let D=literalData(B),idx=new Map(B.old.map((v,i)=>[v,i])),bits=L=>L.reduce((s,v)=>s|1<<idx.get(v),0),orig=new Map,desc=new Map;
 for(let v of D.mt.keys()){desc.set(v,bits(D.desc.get(v)));orig.set(v,bits(D.desc.get(D.mt.get(v))))}
 let V=B.match.map(([p,q])=>norm(orig.get(p),orig.get(q)));return {V,orig,desc,D}
}
function signedCells(n,H,G,M){
 let E=G.E,eid=new Map(E.map((e,i)=>[ek(...e),i])),cid=new Map(G.C.map((e,i)=>[ek(...e),i])),T=traceMaps(G.B),F=faces(G.B),used=new Set,cell=[];
 for(let R of M.thick.filter(x=>x.r===2)){
  ck(!T.V.some(z=>z.X===R.X&&z.Y===R.Y),'signed baseline must split every r2 maximal M');let W=runsOf(R,n),side=W.map((g,i)=>eid.get(ek(g[0],W[(i+1)%4].at(-1)))),corner=[],phys=[];
  ck(side.every(i=>i!==undefined),'actual 4 side chords');
  for(let i=0;i<4;i++){let g=W[i];if(g.length===1){corner.push(g[0]);phys.push('o'+g[0]);continue}let j=cid.get(ek(side[(i+3)%4],side[i]));ck(j!==undefined,'actual extreme crossing');let v=n+j;corner.push(v);let p='h'+v+':0',q='h'+v+':1',fromX=!!(R.X>>g[0]&1),mask=fromX?R.X:R.Y,opp=fromX?R.Y:R.X,run=g.reduce((s,a)=>s|1<<a,0),x=T.orig.get(p),y=T.orig.get(q);if(!(x&mask)){[p,q]=[q,p];[x,y]=[y,x]}ck(x===run,'signed corner exact own run globally');ck((y&opp)===opp,'signed corner full opposite restricted');phys.push(p)}
  for(let i=0;i<4;i++){let e=side[i],Z=[E[e][0],...G.L[e].map(x=>n+x),E[e][1]],a=Z.indexOf(corner[i]),b=Z.indexOf(corner[(i+1)%4]);ck(a>=0&&b>=0&&Math.abs(a-b)===1,'no crossing in central side segment')}
  let ff=F.map((f,i)=>phys.every(v=>f.includes(v))?i:-1).filter(i=>i>=0);ck(ff.length===1,'distinct actual quadrilateral face');let f=F[ff[0]],P=f.filter(x=>phys.includes(x));ck(P.length===4&&(Array.from({length:4},(_,i)=>phys.slice(i).concat(phys.slice(0,i)).join()).includes(P.join())||Array.from({length:4},(_,i)=>phys.slice().reverse().slice(i).concat(phys.slice().reverse().slice(0,i)).join()).includes(P.join())), 'corner face order');ck(!used.has(ff[0]),'disjoint actual Q cells');used.add(ff[0]);
  let wedges=phys.map(v=>{let i=f.indexOf(v);return{v,prev:f[(i+f.length-1)%f.length],next:f[(i+1)%f.length]}});for(let z of wedges){let L=G.B.rot[z.v],i=L.indexOf(z.prev);ck(i>=0&&L[(i+1)%L.length]===z.next,'actual face wedge')};
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i%2!==j%2)ck(T.D.reach.get(phys[i]).has(T.D.mt.get(phys[j])),'original exact local excursion');
  cell.push({R,W,side,corner,phys,face:f,wedges})
 }
 return cell
}
function signedFill(B,cell,flag){
 let {R,W,phys,wedges}=cell,P=pureRunBlock(phys,new Set(phys.filter((_,i)=>R.X>>W[i][0]&1)),'fill'+flag).B;
 for(let i=0;i<4;i++){let {v,prev,next}=wedges[i],L=B.rot[v],j=L.indexOf(prev);ck(j>=0&&L[(j+1)%L.length]===next,'face wedge remains');let x=P.rot[v][0];L.splice(j+1,0,x)}
 for(let[v,L]of Object.entries(P.rot))if(!phys.includes(v))B.rot[v]=L.slice();B.comp.push(...P.comp.map(e=>e.slice()));B.match.push(...P.match.map(e=>e.slice()));return B
}
function fragGraph(M,n){
 let F=new Map,inc=(a,b)=>(a&b)===a,le=(a,b)=>contains(a,b),thick=M.thick,rr=thick.map((z,i)=>z.r===2?i:-1).filter(i=>i>=0),flags=new Map(rr.map((i,j)=>[i,j]));
 for(let i of rr){let R=thick[i];for(let W of runsOf(R,n))if(W.length>=2){let Z=W.reduce((s,i)=>s|1<<i,0),f=R.X>>W[0]&1?{...norm(Z,R.Y),role:'A'}:{...norm(R.X,Z),role:'B'},k=f.X+','+f.Y;if(!F.has(k))F.set(k,{...f,generators:[]});F.get(k).generators.push({i,role:f.role})}}
 let V=[...F.values()],p=Array(thick.length).fill(0),edges=new Map,strict=0,shared=0,forcedDominated=0,alwaysDominated=0,privateCount=0;
 for(let f of V){let comps=thick.map((R,i)=>le(f,R)?i:-1).filter(i=>i>=0);ck(comps.length<=2&&comps.length>=1&&f.generators.every(g=>comps.includes(g.i)),'at most two maximal completions');
  let dom=V.filter(g=>g!==f&&le(f,g));ck(dom.length<=1,'unique strict primitive dominator');for(let g of dom)ck(!V.some(h=>h!==g&&le(g,h)),'no strict two-step chain');
  f.comps=comps;f.dom=dom.map(g=>g.X+','+g.Y);strict+=dom.length;shared+=+(f.generators.length===2);
  if(comps.length===1){ck(dom.length===0);p[comps[0]]++;privateCount++;continue}
  if(comps.some(i=>!flags.has(i))){forcedDominated++;continue}
  // other completion is two-run; its opposite-color run containing original opposite side exists.
  ck(dom.length||f.generators.length===2,'all reciprocal or strict domination');
  if(dom.length){alwaysDominated++;continue}
  let key=comps.join(',');edges.set(key,(edges.get(key)||0)+1);ck(edges.get(key)===1,'simple reciprocal closure graph');
 }
 for(let f of V)if(f.dom.length)ck(F.get(f.dom[0]).comps.length===1,'strict top only its original maximal completion');
 let E=[...edges.keys()].map(k=>k.split(',').map(Number)),A=Array.from({length:thick.length},()=>[]),color=Array(thick.length).fill(-1),bip=true,comp=0;for(let[i,j]of E){A[i].push(j);A[j].push(i)}
 for(let i of rr)if(color[i]<0){comp++;color[i]=0;let Q=[i];for(let v of Q)for(let u of A[v])if(color[u]<0){color[u]=1-color[v];Q.push(u)}else if(color[u]===color[v])bip=false}
 let cyc=E.length-rr.length+comp;ck(cyc>=0);return {F,V,p,E,rr,flags,privateCount,strict,shared,forcedDominated,alwaysDominated,bip,cyc,maxDeg:Math.max(0,...A.map(z=>z.length))}
}
function quadratic(M,G,assignment){let t=0;for(let i=0;i<M.thick.length;i++)if(M.thick[i].r!==2)t+=M.thick[i].r;else{let full=assignment>>G.flags.get(i)&1;t+=full?2:G.p[i]}for(let[i,j]of G.E)if(!(assignment>>G.flags.get(i)&1)&&!(assignment>>G.flags.get(j)&1))t++;return t}

function potentialEdges(n,H,M,G){
 let out=[];for(let [a,b]of H){let I=[],yes=true;for(let i=0;i<M.thick.length;i++){let R=M.thick[i];if(!((R.X>>a&1)&&(R.Y>>b&1)||(R.X>>b&1)&&(R.Y>>a&1)))continue;if(R.r!==2){yes=false;break}let W=runsOf(R,n);if(!W.some(w=>w.length===1&&w[0]===a)||!W.some(w=>w.length===1&&w[0]===b)){yes=false;break}I.push(i)}
  if(yes){ck(I.length<=2,'at most two incident maximal cells');for(let e of H)ck(!crossing(a,b,...e));out.push({a,b,I})}}return out;
}
function planeCheck(rot,ring){
 let adj=Object.entries(rot),seen=new Set,darts=0,F=[],isolated=0;
 for(let [v,L]of adj){ck(new Set(L).size===L.length,'no parallel in checked graph');if(!L.length)isolated++;for(let w of L){ck(rot[w]?.includes(v),'twin');darts++;let key=v+'>'+w;if(seen.has(key))continue;let a=v,b=w,S=[];do{let k=a+'>'+b;ck(!seen.has(k));seen.add(k);S.push(a);let Q=rot[b],i=Q.indexOf(a);ck(i>=0);let c=Q[(i+1)%Q.length];a=b;b=c}while(a+'>'+b!==key);F.push(S)}}
 let visited=new Set,components=0;for(let [v,L]of adj)if(!visited.has(v)){components++;let Q=[v];visited.add(v);for(let x of Q)for(let y of rot[x])if(!visited.has(y)){visited.add(y);Q.push(y)}}
 ck(adj.length-darts/2+F.length+isolated===2*components,'actual plane Euler');
 ck(F.some(Q=>Q.length===ring.length&&Q.every(v=>ring.includes(v))),'fixed rim');
 return{faces:F.length,vertices:adj.length,darts,components}
}
function cutForest(A,vertices){let seen=new Set,comp=0,m=0;for(let v of vertices){m+=A[v].length;if(!seen.has(v)){comp++;let Q=[v];seen.add(v);for(let w of Q)for(let u of A[w])if(!seen.has(u)){seen.add(u);Q.push(u)}}}ck(m/2===vertices.length-comp,'old deletion forest');return{v:vertices.length,e:m/2,comp}}
function incidence(n,H,B,K,M,G,E){
 let rot=JSON.parse(JSON.stringify(B.rot)),T=traceMaps(B),cellMap=new Map(K.map(c=>[c.R.X+','+c.R.Y,c])),label=new Map,matchMap=new Map;
 for(let i=0;i<T.V.length;i++){let z=T.V[i],key=z.X+','+z.Y;let [p,q]=B.match[i];label.set(p,key);label.set(q,key);matchMap.set(p,q);matchMap.set(q,p)}
 let cellsBy=new Map(G.rr.map(i=>[i,cellMap.get(M.thick[i].X+','+M.thick[i].Y)])),contacts=new Map(G.rr.map(i=>[i,[]])),paths=[],used=new Set,Ledge=new Map;
 for(let f of G.V)if(f.comps.length===2&&!f.dom.length&&f.comps.every(i=>G.flags.has(i))){let k=f.comps.join(',');ck(!Ledge.has(k));Ledge.set(k,f.X+','+f.Y)}
 for(let [i,j]of G.E){let lab=Ledge.get([i,j].join(',')),P=cellsBy.get(i).phys.filter(v=>label.get(v)===lab),Q=cellsBy.get(j).phys.filter(v=>label.get(v)===lab);ck(P.length===1&&Q.length===1,'exact same-label opposite corners');let a=P[0],b=Q[0],prev=new Map([[a,null]]),queue=[a];for(let v of queue){if(v===b)break;for(let w of B.rot[v])if(label.get(w)===lab&&!prev.has(w)){prev.set(w,v);queue.push(w)}}ck(prev.has(b),'same label connected baseline path');let path=[b];while(path.at(-1)!==a)path.push(prev.get(path.at(-1)));path.reverse();for(let v of path){ck(!used.has(v),'reciprocal label paths disjoint');used.add(v)}paths.push({i,j,path});contacts.get(i).push(a);contacts.get(j).push(b)}
 let fac=[];for(let e=0;e<E.length;e++){let {a,b,I}=E[e],lab=norm(1<<a,1<<b),V=T.V.map((z,i)=>z.X===lab.X&&z.Y===lab.Y?i:-1).filter(i=>i>=0);ck(V.length===1,'unique no-crossing residual thin bank');let [p,q]=B.match[V[0]],aa=B.old[a],bb=B.old[b];if(!B.rot[p].includes(aa))[p,q]=[q,p];ck(B.rot[p].length===2&&B.rot[q].length===2&&B.rot[p].includes(aa)&&B.rot[q].includes(bb)&&matchMap.get(p)===q);ck(!used.has(p)&&!used.has(q),'factor vs reciprocal disjoint');fac.push({e,p,q,aa,bb,I:I.slice()});for(let i of I){let c=cellsBy.get(i);ck(c.face.includes(p)&&c.face.includes(q),'factor on shared Q side');contacts.get(i).push(p)}}
 let fan=[],cn=i=>'vR'+i,fn=e=>'fE'+e,edgeSet=new Set,edgeKey=(a,b)=>[a,b].sort().join('|');function keep(a,b){edgeSet.add(edgeKey(a,b))}
 for(let i of G.rr){let c=cellsBy.get(i),D=contacts.get(i),v=cn(i);ck(new Set(D).size===D.length);let order=c.face.filter(x=>D.includes(x));ck(order.length===D.length);rot[v]=order.slice().reverse();
  for(let x of D){let j=c.face.indexOf(x),prev=c.face[(j+c.face.length-1)%c.face.length],next=c.face[(j+1)%c.face.length],L=rot[x],p=L.indexOf(prev);ck(p>=0&&L[(p+1)%L.length]===next,'face spoke slot');L.splice(p+1,0,v);keep(v,x)}
 }
 let {rot:extended,ring}=portCoreGraph({old:B.old,rot});let first=planeCheck(extended,ring);
 for(let p of paths)for(let j=1;j<p.path.length;j++)keep(p.path[j-1],p.path[j]);for(let f of fac){keep(f.aa,f.p);keep(f.p,f.q);keep(f.q,f.bb)}for(let i=0;i<ring.length;i++)keep(ring[i],ring[(i+1)%ring.length]);
 let V=new Set(ring.concat(G.rr.map(cn),fac.flatMap(f=>[f.p,f.q]),paths.flatMap(p=>p.path))),Q={};for(let v of V)Q[v]=extended[v].filter(w=>V.has(w)&&edgeSet.has(edgeKey(v,w)));planeCheck(Q,ring);
 // Suppress the disjoint, degree-two physical same-label carry paths.
 for(let p of paths)for(let v of p.path){let L=Q[v];ck(L.length===2);let[a,b]=L;ck(a!==b&&!Q[a].includes(b));Q[a]=Q[a].map(w=>w===v?b:w);Q[b]=Q[b].map(w=>w===v?a:w);delete Q[v]}
 // Contract each residual chord's actual thin matching pair to its factor node.
 for(let f of fac){let{p,q}=f,v=fn(f.e),L=Q[p],R=Q[q],i=L.indexOf(q),j=R.indexOf(p);ck(i>=0&&j>=0);let U=L.slice(i+1).concat(L.slice(0,i),R.slice(j+1),R.slice(0,j));ck(new Set(U).size===U.length);for(let w of U)Q[w]=Q[w].map(x=>x===p||x===q?v:x);Q[v]=U;delete Q[p];delete Q[q]}
 let last=planeCheck(Q,ring),abstract={},expected=new Set;for(let v of Object.keys(Q))if(!v.startsWith('bd:'))abstract[v]=Q[v].filter(w=>!w.startsWith('bd:'));
 for(let[i,j]of G.E)expected.add(edgeKey(cn(i),cn(j)));for(let f of fac){let v=fn(f.e);expected.add(edgeKey(v,f.aa));expected.add(edgeKey(v,f.bb));for(let i of f.I)expected.add(edgeKey(v,cn(i)))}
 let actual=new Set;for(let[v,L]of Object.entries(abstract))for(let w of L)actual.add(edgeKey(v,w));ck(actual.size===expected.size&&[...actual].every(v=>expected.has(v)),'exact actual factor incidence edges');
 let interior=Object.keys(abstract).filter(v=>!B.old.includes(v)),A=Object.fromEntries(interior.map(v=>[v,abstract[v].filter(w=>interior.includes(w))])),forest=cutForest(A,interior);
 return{abstract,first,last,forest,pathVertices:used.size}
}
function decompose(adj){
 let G=new Map(Object.entries(adj).map(([v,L])=>[v,new Set(L)])),bags=[],order=[],w=0;while(G.size){let best=null,score=Infinity,deg=Infinity;for(let[v,L]of G){let A=[...L],f=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(!G.get(A[i]).has(A[j]))f++;if(f<score||f===score&&A.length<deg){best=v;score=f;deg=A.length}}let L=[...G.get(best)];w=Math.max(w,L.length);bags.push([best,...L]);order.push(best);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){G.get(L[i]).add(L[j]);G.get(L[j]).add(L[i])}for(let a of L)G.get(a).delete(best);G.delete(best)}
 let idx=new Map(order.map((v,i)=>[v,i])),parents=bags.map((L,i)=>L.length===1?bags.length:Math.min(...L.slice(1).map(v=>idx.get(v))));bags.push([]);return{bags,parents,width:w};
}
function checkBags(B,P,adj=null,scopes=[]){let T=B.map(()=>[]);for(let i=0;i<P.length;i++){let j=P[i];ck(j>i&&j<B.length);T[i].push(j);T[j].push(i)}let V=new Set(B.flat());for(let v of V){let I=B.map((L,i)=>L.includes(v)?i:-1).filter(i=>i>=0),S=new Set(I),Q=[I[0]],seen=new Set(Q);for(let j of Q)for(let k of T[j])if(S.has(k)&&!seen.has(k)){seen.add(k);Q.push(k)}ck(seen.size===I.length,'running intersection')}
 if(adj)for(let[v,L]of Object.entries(adj)){ck(V.has(v));for(let u of L)ck(B.some(b=>b.includes(v)&&b.includes(u)),'edge bag')}
 for(let z of scopes)ck(B.some(b=>z.every(v=>b.includes(v))),'scope bag');return Math.max(0,...B.map(L=>L.length-1))
}
function optimize(n,H,M,G,E,I){
 let D=decompose(I.abstract);ck(checkBags(D.bags,D.parents,I.abstract)===D.width);let old=Array.from({length:n},(_,i)=>'o'+i),flag=i=>'vR'+i,fn=e=>'fE'+e,B=D.bags.map(L=>[...new Set(L.flatMap(v=>v.startsWith('fE')?I.abstract[v]:[v]))]),factors=[];
 for(let x of old)factors.push({V:[x],fn:a=>a[0]});for(let i of G.rr)factors.push({V:[flag(i)],fn:a=>a[0]?G.p[i]:2});for(let[i,j]of G.E)factors.push({V:[flag(i),flag(j)],fn:a=>a[0]*a[1]});for(let {a,b,I}of E)factors.push({V:[old[a],old[b],...I.map(flag)],fn:v=>v[0]||v[1]||v.slice(2).some(x=>!x)?0:1e9});
 let w=checkBags(B,D.parents,null,factors.map(f=>f.V)),local=B.map(()=>[]),children=B.map(()=>[]);ck(w<24,'native practical width');for(let f of factors){let i=B.findIndex(L=>f.V.every(v=>L.includes(v)));local[i].push({pos:f.V.map(v=>B[i].indexOf(v)),fn:f.fn})}for(let i=0;i<D.parents.length;i++)children[D.parents[i]].push(i);
 let DP=[],entries=0;for(let i=0;i<B.length;i++){let L=B[i],F=local[i],A=new Float64Array(1<<L.length),proj=[];for(let j of children[i]){let Q=B[j].filter(v=>L.includes(v)),pj=Q.map(v=>B[j].indexOf(v)),pi=Q.map(v=>L.indexOf(v)),best=new Float64Array(1<<Q.length);best.fill(1e9);let key=(m,P)=>P.reduce((s,v,i)=>s|((m>>v&1)<<i),0);for(let m=0;m<DP[j].length;m++){let k=key(m,pj);best[k]=Math.min(best[k],DP[j][m])}proj.push({pi,best,key})}for(let m=0;m<A.length;m++){let z=0;for(let f of F)z+=f.fn(f.pos.map(v=>m>>v&1));for(let c of proj)z+=c.best[c.key(m,c.pi)];A[m]=z}DP.push(A);entries+=A.length}
 let constant=M.thick.filter(z=>z.r!==2).reduce((s,z)=>s+z.r,0),cost=DP.at(-1)[0]+constant;return{cost,incWidth:D.width,primalWidth:w,entries}
}
function structured(){let C=[],groups=[],H=[],leaves=[];for(let k=0;k<4;k++){let g=[];for(let j=0;j<4;j++){if(j===2){leaves.push({v:C.length,run:k});C.push(k%2===1)}g.push(C.length);C.push(k%2===0)}groups.push(g)}for(let a of groups[0].concat(groups[2]))for(let b of groups[1].concat(groups[3]))H.push([a,b].sort((a,b)=>a-b));for(let z of leaves)for(let v of groups[z.run])H.push([z.v,v].sort((a,b)=>a-b));H.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(Jverify(H,C));return{H,C}}
function hierarchy(){let old=[],Cmap={},groups=[],edges=[],twins=[];for(let k=0;k<4;k++){let g=[];for(let j=0;j<4;j++){let v='q'+k+'_'+j;old.push(v);Cmap[v]=k%2===0;g.push(v)}groups.push(g)}for(let a of groups[0].concat(groups[2]))for(let b of groups[1].concat(groups[3]))edges.push([a,b]);for(let k=0;k<4;k++){let g=groups[k],v='newR'+k;old.splice(old.indexOf(g[2]),0,v);Cmap[v]=k%2===1;for(let a of g)edges.push([v,a]);let w='child'+k;old.splice(old.indexOf(g[1]),0,w);Cmap[w]=k%2===1;for(let a of g.slice(0,2))edges.push([w,a])}let C=old.map(v=>Cmap[v]),H=edges.map(e=>e.map(v=>old.indexOf(v)).sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);ck(Jverify(H,C));return{C,H}}
function squareFan(r){let n=2*r+2,C=Array.from({length:n},(_,i)=>i%2===0),E=new Map;for(let i=0;i<n;i++)E.set(ek(i,(i+1)%n),[i,(i+1)%n].sort((a,b)=>a-b));for(let j=1;j<n;j+=2)E.set(ek(0,j),[0,j]);let H=[...E.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return{C,H}}

function signedSaturate(B,M,mask){
 let T=traceMaps(B),mt=T.D.mt,R=new Map([...mt.keys()].map(v=>[v,new Set])),hidden=B.match.flat(),n=B.old.length,idx=new Map(B.old.map((v,i)=>[v,i])),r2=M.thick.filter(z=>z.r===2),H=B.H,stats={rounds:0,steps:0,arcs:0,neutralChecks:0,flagChecks:0};
 for(let[a,b]of B.comp){R.get(a).add(mt.get(b));R.get(b).add(mt.get(a))}
 function reach(){let G=new Map([...mt.keys()].map(v=>[v,0]));for(let i=0;i<n;i++){let root=B.old[i],Q=[root],S=new Set(Q);for(let v of Q){G.set(v,G.get(v)|1<<i);for(let w of R.get(v))if(!S.has(w)){S.add(w);Q.push(w)}}ck(!S.has(mt.get(root)),'logical signed no self')}
 let O=new Map([...mt.keys()].map(v=>[v,G.get(mt.get(v))])),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(O.get(B.old[i])>>j&1)E.push([i,j]);ck(JSON.stringify(E)===JSON.stringify(H),'signed logical old support');return{X:G,Y:O}}
 function flags(Q){for(let i=0;i<r2.length;i++){let z=r2[i],full=false;for(let p of hidden)if(Q.X.get(p)===z.X&&Q.Y.get(p)===z.Y)full=true;ck(full===!!(mask>>i&1),'signed logical saturation flags');stats.flagChecks++}}
 let Q=reach();flags(Q);for(let p of mt.keys())ck(Q.X.get(p)===T.orig.get(p)&&Q.Y.get(p)===T.desc.get(p),'initial physical traces');let changed=true;
 while(changed){changed=false;stats.rounds++;for(let x=0;x<n;x++){
  let P=hidden.filter(p=>Q.X.get(p)>>x&1),pos=new Set(P),add=[];
  for(let p of P)for(let q of P)if(p!==q&&!R.get(p).has(q)&&(Q.Y.get(q)&Q.Y.get(p))===Q.Y.get(q)){add.push([p,q],[mt.get(q),mt.get(p)])}
  if(!add.length)continue;changed=true;stats.steps++;for(let[p,q]of add)if(!R.get(p).has(q)){R.get(p).add(q);stats.arcs++}
  let U=reach();for(let p of hidden){if(pos.has(p))ck(Q.Y.get(p)===U.Y.get(p),'positive D fixed');else if(!pos.has(mt.get(p))){ck(Q.X.get(p)===U.X.get(p)&&Q.Y.get(p)===U.Y.get(p),'neutral signature fixed');stats.neutralChecks++}}
  Q=U;flags(Q);
 }}
 let V=new Map;for(let p of hidden){let X=Q.X.get(p),Y=Q.Y.get(p);if((X&(X-1))&&(Y&(Y-1))){let z=norm(X,Y);V.set(z.X+','+z.Y,z)}}return{V,stats}
}
function orderedLinkPath(n,H){let A=Array(n).fill(0);for(let[a,b]of H){A[a]|=1<<b;A[b]|=1<<a}for(let x=0;x<n;x++){let T=[];for(let i=1;i<n;i++){let y=(x+i)%n;if(A[x]>>y&1)T.push(y)}for(let i=0;i<T.length;i++)for(let j=i+2;j<T.length;j++)if(A[T[i]]>>T[j]&1)return false}return true}
function diamondFree(n,H){let A=Array(n).fill(0);for(let[a,b]of H){A[a]|=1<<b;A[b]|=1<<a}for(let[a,b]of H){let M=A[a]&A[b];if(M&(M-1))return false}return true}
function oneStock(n,H,stats,examples){
 if(!localSwitch(H))return;ck(orderedLinkPath(n,H));let shared=!diamondFree(n,H),tri=!trianglefree(n,H),nb=!bipartite(n,H),F=localCandidateMaps(n,H,false).V,M=maxGeneral(n,H,F),G=fragGraph(M,n),E=potentialEdges(n,H,M,G),k=G.rr.length;ck(G.cyc===0&&G.bip&&G.maxDeg<=4);let P=orientedChords(n,H),N=Array(n).fill(0);for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}for(let z of traceMaps(P.B).V)if((z.X&(z.X-1))&&(z.Y&(z.Y-1)))ck(independentMask(z.X,N)&&independentMask(z.Y,N),'actual no full diamond signature');let K=signedCells(n,H,P,M),I=incidence(n,H,P.B,K,M,G,E),opt=optimize(n,H,M,G,E,I),best=Infinity,checks=0;
 let masks=k<=12?Array.from({length:1<<k},(_,i)=>i):[];
 for(let x of masks){let res=E.filter(e=>e.I.every(i=>!(x>>G.flags.get(i)&1))).map(e=>[e.a,e.b].sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),q=assignment(n,H,M,F,x);ck(q.B&&JSON.stringify(q.res)===JSON.stringify(res),'exact potential residual edges');let t=quadratic(M,G,x)+minCoverGeneral(n,res).length;ck(t===q.price);best=Math.min(best,t);checks++;if(tri&&k>0&&k<=5&&n<=14){let W=JSON.parse(JSON.stringify(P.B));for(let i=0;i<k;i++)if(x>>i&1)signedFill(W,K[i],i);let a=auditBase(W);ck(!a.self.length&&JSON.stringify(a.H)===JSON.stringify(H),'diamondfree actual all flags');let T=traceMaps(P.B),U=traceMaps(W);for(let p of P.B.match.flat())ck(T.orig.get(p)===U.orig.get(p)&&T.desc.get(p)===U.desc.get(p),'diamondfree original traces fixed');let L=signedSaturate(W,M,x),V=traceMaps(q.B).V.filter(v=>(v.X&(v.X-1))&&(v.Y&(v.Y-1))),S=new Set(V.map(z=>z.X+','+z.Y));ck(S.size===L.V.size&&[...S].every(k=>L.V.has(k)),'diamondfree exact primitive signature fixed point');stats.actualFlags++;stats.logicalSteps+=L.stats.steps}}
 if(masks.length)ck(opt.cost===best,'actual signed factor tree DP vs exhaustive flags and general cover');stats.stocks++;stats.shared+=+shared;stats.badMax+=M.bad.length;stats.sharedFlags+=shared?k:0;stats.sharedReciprocal+=shared?G.E.length:0;stats.nontri+=+tri;stats.nontriFlags+=tri?k:0;stats.nontriReciprocal+=tri?G.E.length:0;stats.oddStocks+=+nb;stats.flags+=k;stats.reciprocal+=G.E.length;stats.oddReciprocal+=nb?G.E.length:0;stats.nonstarFrag+=G.V.length;stats.strict+=G.strict;stats.potential+=E.length;stats.pathVertices+=I.pathVertices;stats.interiorE+=I.forest.e;stats.interiorV+=I.forest.v;stats.interiorComp+=I.forest.comp;stats.cases+=checks;stats.oddCases+=nb?checks:0;stats.maxK=Math.max(stats.maxK,k);stats.maxDeg=Math.max(stats.maxDeg,G.maxDeg);stats.maxIncWidth=Math.max(stats.maxIncWidth,opt.incWidth);stats.maxPrimalWidth=Math.max(stats.maxPrimalWidth,opt.primalWidth);stats.dpEntries+=opt.entries;stats.totalCost+=opt.cost;
 let tag=(shared?'shared':tri?'triangle':nb?'odd':'pure')+':'+(G.E.length?'recip':'none')+':'+(E.some(e=>e.I.length===2)?'double':'single')+':'+(G.maxDeg>=3?'branch':'path');if(!examples[tag])examples[tag]={n,H,flags:G.rr.length,reciprocal:G.E,potential:E,graph:I.abstract,forest:I.forest,opt};
}

function graftTriangle(n,H,edges){let W=new Map(H.map(e=>[ek(...e),e])),insert=new Map;for(let i=0;i<n-1;i++)if(W.has(ek(i,i+1))&&edges.has(i))insert.set(i,true);let idx=[],newH=[],count=0;for(let i=0;i<n;i++){idx[i]=count++;if(insert.has(i))count++}for(let[a,b]of H)newH.push([idx[a],idx[b]]);for(let i of insert.keys())newH.push([idx[i],idx[i]+1],[idx[i]+1,idx[i+1]]);newH.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return{n:count,H:newH}}
function packet(mode='small'){let stats={stocks:0,shared:0,badMax:0,sharedFlags:0,sharedReciprocal:0,nontri:0,nontriFlags:0,nontriReciprocal:0,oddStocks:0,flags:0,reciprocal:0,oddReciprocal:0,nonstarFrag:0,strict:0,potential:0,pathVertices:0,interiorE:0,interiorV:0,interiorComp:0,cases:0,oddCases:0,maxK:0,maxDeg:0,maxIncWidth:0,maxPrimalWidth:0,dpEntries:0,totalCost:0,actualFlags:0,logicalSteps:0,exactOracle:0,oracleNodes:0,random:0},examples={},seed=79283;
 function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
 function both(n,H){oneStock(n,H,stats,examples);
 let E=H.map(e=>e.map(v=>v===0?0:v+3)).concat([[0,1],[0,2],[0,3],[1,2],[2,3]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(n+3<30){ck(orderedLinkPath(n+3,E)&&localSwitch(E)&&!diamondFree(n+3,E),'actual diamond graft');oneStock(n+3,E,stats,examples)}
 let I=new Set;for(let i=0;i<n-1;i++)if(r(3)===0)I.add(i);let A=graftTriangle(n,H,I);if(A.n>n&&A.n<30&&orderedLinkPath(A.n,A.H))oneStock(A.n,A.H,stats,examples);
 let e=H.find(([a,b])=>b===a+1);if(e){let B=graftTriangle(n,H,new Set([e[0]]));if(B.n<30&&orderedLinkPath(B.n,B.H))oneStock(B.n,B.H,stats,examples)}}
 for(let n=3;n<=(mode==='small'?5:6);n++){let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let m=0;m<1<<E.length;m++){let H=E.filter((_,i)=>m>>i&1);if(!orderedLinkPath(n,H)||diamondFree(n,H)||!localSwitch(H))continue;let Q=binary(n,H),Z=solveSmall(n,H,Q.best);ck(Q.best===Z.price,'actual exact ordered-link binary oracle');stats.exactOracle++;stats.oracleNodes+=Z.stat.nodes;oneStock(n,H,stats,examples)}}
 let fixed=[{C:[true,false,true,false,true,false],H:[[0,1],[0,3],[0,5],[1,2],[2,3],[3,4],[4,5]]},{C:[false,false,true,false,true,true,false,true],H:[[0,2],[0,4],[0,5],[0,7],[1,2],[1,4],[1,5],[1,7],[2,3],[3,4],[3,5],[3,7],[4,6],[5,6],[6,7]]},structured(),hierarchy(),squareFan(mode==='small'?4:8)];for(let z of fixed)both(z.C.length,z.H);
 for(let n=4;n<=(mode==='small'?10:20);n++){let E=new Map;for(let i=0;i<n;i++)E.set(ek(i,(i+1)%n),[i,(i+1)%n].sort((a,b)=>a-b));for(let j=2;j<n-1;j++)E.set(ek(0,j),[0,j]);oneStock(n,[...E.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),stats,examples)}
 for(let k=0;k<(mode==='small'?32:150);k++){let n=6+r(mode==='small'?6:10),C=roots(n,1+r((1<<n)-2)),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(C[i]!==C[j])E.push([i,j]);let density=1+r(8),H=new Map(E.filter(e=>r(10)<density).map(e=>[ek(...e),e]));for(let go=true;go;){let pre=H.size,W=[...H.values()];for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){let[a,b]=W[i],[c,d]=W[j];if(crossing(a,b,c,d)){if(!C[a])[a,b]=[b,a];if(!C[c])[c,d]=[d,c];for(let[u,v]of[[a,d],[c,b]])H.set(ek(u,v),[u,v].sort((x,y)=>x-y))}}go=H.size>pre}both(n,[...H.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]))}
 for(let k=0;k<(mode==='small'?300:1500);k++){let n=7+r(9),H=new Map,ok=true;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(r(8)===0){let F=[...H.values(),[a,b]];if(orderedLinkPath(n,F))H.set(ek(a,b),[a,b])}
 for(let go=true;go&&ok;){let pre=H.size,W=[...H.values()];for(let i=0;i<W.length&&ok;i++)for(let j=i+1;j<W.length&&ok;j++)if(crossing(...W[i],...W[j])){let[a,b]=W[i],[c,d]=W[j],opts=[[[a,c],[b,d]],[[a,d],[b,c]]];if(opts.some(L=>L.every(e=>H.has(ek(...e)))))continue;if(r(2))opts.reverse();let F=opts.find(L=>orderedLinkPath(n,[...new Map([...H,...L.map(e=>[ek(...e),e.sort((a,b)=>a-b)])]).values()]));if(!F){ok=false;break}for(let e of F)H.set(ek(...e),e.sort((a,b)=>a-b))}go=H.size>pre}
 if(ok){let A=[...H.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(!diamondFree(n,A)){stats.random++;oneStock(n,A,stats,examples)}}}
 return{stats,examples}
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(packet(process.argv[2]||'small'),null,2));
