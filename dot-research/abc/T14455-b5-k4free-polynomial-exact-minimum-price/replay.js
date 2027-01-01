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
function maxGeneral(n,H,F){let N=Array(n).fill(0),all=(1<<n)-1,V=new Map;for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}
 function common(S){let z=all;for(let i=0;i<n;i++)if(S>>i&1)z&=N[i];return z}
 for(let x=0;x<n;x++){let L=[];for(let i=1;i<n;i++){let y=(x+i)%n;if(N[x]>>y&1)L.push(y)}for(let a=0;a<L.length;a++){let Y=0;for(let b=a;b<L.length;b++){Y|=1<<L[b];let X=common(Y);if(!X||common(X)!==Y)continue;let z=norm(X,Y),W=Array.from({length:n},(_,i)=>i).filter(i=>(z.X|z.Y)>>i&1),r=W.reduce((s,v,i)=>s+ +((z.X>>v&1)!==(z.X>>W[(i+W.length-1)%W.length]&1)),0)/2;V.set(z.X+','+z.Y,{...z,r,thick:!!(z.X&(z.X-1))&&!!(z.Y&(z.Y-1))})}}}
 let Z=[...V.values()].sort((a,b)=>a.X-b.X||a.Y-b.Y);return{V:Z,thick:Z.filter(z=>z.thick)}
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
 if(!localSwitch(H))return{best:null,early:true};let F=localCandidateMaps(n,H,false).V,M=maxGeneral(n,H,F);ck(JSON.stringify(M.V)===JSON.stringify(bruteMax(n,H)),'complete maximal enumeration general K4-free');let k=M.thick.filter(R=>R.r===2).length,stats={choices:0,pass:0,local:0,compat:0,rotation:0,coverChecks:0},best=Infinity,found=null,all=[];
 for(let f=0;f<1<<k;f++){let q=assignment(n,H,M,F,f);stats.choices++;if(q.reject)stats[q.reject]++;else{stats.pass++;if(q.price<best){best=q.price;found=q}}all.push({f,cost:q.price,reject:q.reject||null});for(let z=0;z<(n<=8?1<<n:0);z++){let C=Array.from({length:n},(_,i)=>i).filter(i=>z>>i&1);if(C.length!==q.cover.length||!q.res.every(([a,b])=>C.includes(a)||C.includes(b)))continue;let w=assignment(n,H,M,F,f,C);ck(!!w.B===!!q.B&&w.price===q.price,'any min general cover');stats.coverChecks++}}
 return{best:found?best:null,found,k,stats,all,M}
}
function bipartite(n,H){let N=Array.from({length:n},()=>[]);for(let[a,b]of H){N[a].push(b);N[b].push(a)}let C=Array(n).fill(-1);for(let v=0;v<n;v++)if(C[v]<0){C[v]=0;let Q=[v];for(let x of Q)for(let y of N[x])if(C[y]<0){C[y]=1-C[x];Q.push(y)}else if(C[y]===C[x])return false}return true}

function k4free(n,H){let A=Array(n).fill(0);for(let[a,b]of H){A[a]|=1<<b;A[b]|=1<<a}for(let[a,b]of H){let C=A[a]&A[b];for(let c=0;c<n;c++)if(C>>c&1&&A[c]&C)return false}return true}
function independent(n,S,H){return !H.some(([a,b])=>(S>>a&1)&&(S>>b&1))}
function fanOK(n,H){let A=Array(n).fill(0);for(let[a,b]of H){A[a]|=1<<b;A[b]|=1<<a}for(let x=0;x<n;x++)for(let[u,v]of H){if(x===u||x===v||!((A[x]>>u&1)&&(A[x]>>v&1)))continue;if(u<x&&x<v)[u,v]=[v,u];let pos=false;for(let r=(u+1)%n;r!==v;r=(r+1)%n)if(A[x]>>r&1){let m=!!(A[u]>>r&1),z=!!(A[v]>>r&1);if(m===z)return false;if(pos&&z)return false;if(m)pos=true}}return true}
function canon(n,H){let m=Infinity,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let T=new Map(E.map((e,i)=>[ek(...e),i]));for(let j=0;j<n;j++)for(let d of [-1,1]){let q=0;for(let e of H){let[a,b]=e.map(x=>(j+d*x+n)%n);q|=1<<T.get(ek(a,b))}m=Math.min(m,q)}return m}
function auditFlags(n,H,M,F,Q){
 let r2=M.thick.filter(R=>R.r===2),N=new Map;for(let i=0;i<n;i++)N.set('o'+i,1<<i);let checks=0;
 for(let z of Q.all){let q=assignment(n,H,M,F,z.f);if(!q.B)continue;let V=unsignedTrace(q.B).map(w=>norm(w.X.reduce((s,x)=>s|N.get(x),0),w.Y.reduce((s,x)=>s|N.get(x),0)));for(let i=0;i<r2.length;i++){let R=r2[i],yes=V.some(t=>t.X===R.X&&t.Y===R.Y);ck(yes===!!(z.f>>i&1),'exact accepted full flag');checks++}
  // Same-side edge connecting distinct runs forbids a full signature via the general egress Jordan obstruction.
  for(let R of M.thick){let W=runsOf(R,n),where=new Map;for(let i=0;i<W.length;i++)for(let u of W[i])where.set(u,i);let bad=H.some(([a,b])=>where.has(a)&&where.has(b)&&where.get(a)!==where.get(b)&&((R.X>>a&1)===(R.X>>b&1)));if(bad)ck(!V.some(t=>t.X===R.X&&t.Y===R.Y),'no full across same-side demand')}
 }
 return checks
}
function packet(mode='small'){let stats={stocks:0,nontri:0,Jpass:0,fanPass:0,feasible:0,infeasible:0,nonindMax:0,nonindR2:0,nonindFeasible:0,assignments:0,passFlags:0,localReject:0,compatReject:0,rotationReject:0,coverChecks:0,flagChecks:0,oracle:0,negativeOracle:0,oracleNodes:0,random:0,maxK:0},examples={},seed=17273;
 function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
 function add(n,H,exact=true){
  ck(k4free(n,H));stats.stocks++;stats.nontri+=+!trianglefree(n,H);let J=localSwitch(H);stats.Jpass+=+J;if(!J)return;stats.fanPass+=+fanOK(n,H);let F=localCandidateMaps(n,H,false).V,Q=binary(n,H),M=Q.M,bad=M.thick.filter(z=>!independent(n,z.X,H)||!independent(n,z.Y,H));ck(bad.every(z=>independent(n,z.X,H)||independent(n,z.Y,H)),'one independent side');stats.nonindMax+=bad.length;stats.nonindR2+=bad.filter(z=>z.r===2).length;stats.maxK=Math.max(stats.maxK,Q.k);stats.assignments+=Q.stats.choices;stats.passFlags+=Q.stats.pass;stats.localReject+=Q.stats.local;stats.compatReject+=Q.stats.compat;stats.rotationReject+=Q.stats.rotation;stats.coverChecks+=Q.stats.coverChecks;stats.flagChecks+=auditFlags(n,H,M,F,Q);
  if(Q.best===null)stats.infeasible++;else{stats.feasible++;stats.nonindFeasible+=+!!bad.length;ck(fanOK(n,H),'actual feasible passes F')}
  if(exact&&(Q.best!==null||H.length<=6||fanOK(n,H))){stats.negativeOracle+=+(Q.best===null);let Z=solveSmall(n,H,Q.best??Math.ceil(3.5*H.length));ck(Z.price===Q.best,'general K4-free binary exactly independent Hasse oracle');stats.oracle++;stats.oracleNodes+=Z.stat.nodes}
  let tag=(bad.length?'nonind':'ind')+':'+(Q.best===null?'NO':'YES')+':'+(Q.stats.pass===Q.stats.choices?'all':'mixed');if(!examples[tag])examples[tag]={n,H,bad,assignments:Q.all,price:Q.best,B:Q.best===null?null:Q.found.B}
 }
 for(let n=3;n<=(mode==='small'?5:6);n++){let E=[],seen=new Set;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let m=0;m<1<<E.length;m++){let H=E.filter((_,i)=>m>>i&1);if(!k4free(n,H)||trianglefree(n,H)||!localSwitch(H))continue;if(n===6){let q=canon(n,H);if(seen.has(q))continue;seen.add(q)}add(n,H,true)}}
 let max=mode==='small'?2:3;for(let a=1;a<=max;a++)for(let b=1;b<=max;b++)for(let c=1;c<=max;c++){let n=a+b+c,H=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((i<a?0:i<a+b?1:2)!==(j<a?0:j<a+b?1:2))H.push([i,j]);add(n,H,n<=6);let Q=binary(n,H),L=[a,b,c].filter(x=>x>=2).length;ck(Q.best===2+Math.max(0,L-2),'known consecutive tripartite price')}
 for(let k=0;k<(mode==='small'?150:800);k++){let n=6+r(mode==='small'?3:6),M=new Map,ok=true;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(r(6)===0){let H=[...M.values(),[a,b]];if(k4free(n,H))M.set(ek(a,b),[a,b])}
 for(let go=true;go&&ok;){let pre=M.size,W=[...M.values()];for(let i=0;i<W.length&&ok;i++)for(let j=i+1;j<W.length&&ok;j++)if(crossing(...W[i],...W[j])){let[a,b]=W[i],[c,d]=W[j],opts=[[[a,c],[b,d]],[[a,d],[b,c]]];if(opts.some(L=>L.every(e=>M.has(ek(...e)))))continue;if(r(2))opts.reverse();let F=opts.find(L=>k4free(n,[...new Map([...M,...L.map(e=>[ek(...e),e.sort((a,b)=>a-b)])]).values()]));if(!F){ok=false;break}for(let e of F)M.set(ek(...e),e.sort((a,b)=>a-b))}go=M.size>pre}
 if(ok){let H=[...M.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(!trianglefree(n,H)){stats.random++;add(n,H,n<=7&&stats.random<=30)}}}
 return{stats,examples}
}

function expandRaw(G,rotation){
 let E=G.E.map(x=>({...x})),old=G.old,ring=G.ring,labels=new Map(G.labels),R=new Map([...rotation].map(([v,L])=>[v,L.slice()])),other=(e,v)=>E[e].u===v?E[e].v:E[e].u,sgn=(v,e)=>E[e].u===v?E[e].su:E[e].sv;
 for(let[v,z]of [...labels]){let C=R.get(v),i=C.findIndex((e,i)=>sgn(v,e)==='-'&&sgn(v,C[(i+C.length-1)%C.length])==='+');ck(i>=0);let Q=C.slice(i).concat(C.slice(0,i)),G=[],W=[];for(let e of Q){if(sgn(v,e)==='-'&&W.length&&sgn(v,W.at(-1))==='+'){G.push(W);W=[]}W.push(e)}if(W.length)G.push(W);ck(G.length===z.r);
  if(G.length===1)continue;let k=G.length,N=G.map((_,i)=>v+'@'+i);R.delete(v);labels.delete(v);for(let i=0;i<k;i++){let u=N[i];labels.set(u,z);R.set(u,G[i]);for(let e of G[i]){let w=E[e];if(w.u===v)w.u=u;else{ck(w.v===v);w.v=u}}}let J=[];for(let i=0;i<k;i++){J.push(E.length);E.push({u:N[i],v:N[(i+1)%k],su:'+',sv:'-',rim:false})}for(let i=0;i<k;i++)R.set(N[i],[J[(i+k-1)%k],...G[i],J[i]])
 }
 let port=(v,e)=>labels.has(v)?v+sgn(v,e):v,match=[...labels.keys()].map(v=>[v+'+',v+'-']),comp=E.flatMap((e,i)=>e.rim?[]:[[port(e.u,i),port(e.v,i)]]),rot={};
 for(let [v,C]of R){if(!labels.has(v))rot[v]=C.map(e=>port(other(e,v),e));else for(let bit of ['+','-']){let i=C.findIndex((e,i)=>sgn(v,e)===bit&&sgn(v,C[(i+C.length-1)%C.length])!==bit);ck(i>=0);let Q=C.slice(i).concat(C.slice(0,i)),A=Q.filter(e=>sgn(v,e)===bit);ck(Q.slice(0,A.length).every(e=>sgn(v,e)===bit));rot[v+bit]=A.map(e=>port(other(e,v),e)).concat(v+(bit==='+'?'-':'+'))}}
 let W={physical:{old,ring,comp,match,rot}},B=baseNormalized(W);for(let[v,z]of labels){let D=literalData(B),bits=L=>L.reduce((m,x)=>m|1<<old.indexOf(x),0);ck(bits(D.desc.get(v+'+'))===z.A&&bits(D.desc.get(v+'-'))===z.B,'actual signature reconstructed')}
 return B
}

function geomAssignment(n,H,M,F,flag,override=null){
 let L=[],k=0,N=Array(n).fill(0);for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}
 for(let R of M.thick){if(R.r!==2||flag>>k++&1){L.push(norm(R.X,R.Y));continue}for(let W of runsOf(R,n))if(W.length>=2){let Z=W.reduce((s,i)=>s|1<<i,0);L.push((R.X>>W[0]&1)?norm(Z,R.Y):norm(R.X,Z))}}
 let U=[...new Map(L.map(z=>[z.X+','+z.Y,z])).values()],S=U.filter(R=>!U.some(T=>T!==R&&contains(R,T))),res=H.filter(([a,b])=>!S.some(R=>(R.X>>a&1)&&(R.Y>>b&1)||(R.X>>b&1)&&(R.Y>>a&1)));
 for(let e of res)for(let f of H)ck(!crossing(...e,...f),'triangle-free residual noncrossing');
 let cover0=minCoverGeneral(n,res),cover=override||cover0,W=S.concat(cover.map(i=>norm(1<<i,N[i]))),C=W.map(z=>{let P=Array.from({length:n},(_,i)=>i).filter(i=>(z.X|z.Y)>>i&1),r=P.reduce((s,v,i)=>s+ +((z.X>>v&1)!==(z.X>>P[(i+P.length-1)%P.length]&1)),0)/2;return{A:z.X,B:z.Y,r}}),price=C.reduce((s,z)=>s+z.r,0);ck(cover.length===cover0.length&&res.every(([a,b])=>cover.includes(a)||cover.includes(b)));
 if(!C.every(z=>F.has(z.A+','+z.B)||F.has(z.B+','+z.A)))return{reject:'local',price,res,cover};
 if(!C.every((z,i)=>C.slice(0,i).every(t=>compatibleOrbit(z,t))))return{reject:'compat',price,res,cover};
 let G=signedOrbitGraph(n,H,C),rot=canonicalOrbitRotation(G);if(!rot)return{reject:'rotation',price,res,cover};
 let B=expandOrbit(G,rot);ck(JSON.stringify(B.H)===JSON.stringify(H)&&B.match.length===price);return{B,price,res,cover,G,rot,C}
}
function ends(E,e,v){let q=E[e];return q.u===v?q.v:q.u}
function sg(E,e,v){let q=E[e];return q.u===v?q.su:q.sv}
function faces(G,rot){let {E}=G,seen=new Set,L=[];for(let [v,R]of rot)for(let e of R){let k=v+'>'+e;if(seen.has(k))continue;let a=v,b=e,W=[],D=[];do{let h=a+'>'+b;ck(!seen.has(h),'face permutation');seen.add(h);W.push(a);D.push(b);let u=ends(E,b,a),Q=rot.get(u);b=Q[(Q.indexOf(b)+1)%Q.length];a=u}while(a!==v||b!==e);L.push({W,D})}ck(seen.size===[...rot.values()].reduce((s,L)=>s+L.length,0));return L}
function maskRun(W){return W.reduce((m,i)=>m|1<<i,0)}
function badMax(M,H,n){let W=runsOf(M,n),where=new Map;for(let i=0;i<W.length;i++)for(let u of W[i])where.set(u,i);return H.some(([a,b])=>where.has(a)&&where.has(b)&&where.get(a)!==where.get(b)&&((M.X>>a&1)===(M.X>>b&1)))}
function faceFor(G,rot,R,n){
 let T=runsOf(R,n).map(maskRun),{E,old,labels}=G;
 for(let f of faces(G,rot)){let {W,D}=f;if(new Set(W).size!==W.length||D.some(e=>E[e].rim))continue;let C=[];
 for(let i=0;i<W.length;i++){let v=W[i],e0=D[(i+W.length-1)%W.length],e1=D[i],s0=sg(E,e0,v),s1=sg(E,e1,v),A=0,B=0;
 if(old.includes(v)){B=1<<old.indexOf(v);A=0;for(let e of rot.get(v)){if(E[e].rim)continue;let z=ends(E,e,v),s=sg(E,e,z);if(old.includes(z))A|=1<<old.indexOf(z);else{let q=labels.get(z);A|=s==='+'?q.B:q.A}}}
 else if(s0===s1){let z=labels.get(v);A=s0==='+'?z.A:z.B;B=s0==='+'?z.B:z.A}
 else continue;
 C.push({i,v,s:s0,A,B,e0,e1})}
 if(C.length!==4)continue;let ok=false;
 for(let j=0;j<4;j++)for(let d of [-1,1])if(C.every((c,i)=>{let mask=T[(j+d*i+8)%4],opp=mask&R.X?R.Y:R.X;return c.B===mask&&(c.A&opp)===opp}))ok=true;
 if(ok)return{...f,C}
 }return null
}
function addFull(G,rot,R,n){
 let F=faceFor(G,rot,R,n);ck(F,'actual safe split rectangle empty macro face not found');let {E,labels}=G,z='full@'+G.labels.size+'#'+E.length;labels.set(z,{A:R.Y,B:R.X,r:2});let J=[];
 for(let c of F.C){let e=E.length;E.push({u:c.v,v:z,su:c.s,sv:c.B&R.X?'-':'+',rim:false});let L=rot.get(c.v),i=L.indexOf(c.e0);ck(L[(i+1)%L.length]===c.e1);L.splice(i+1,0,e);J.push(e)}
 rot.set(z,J.slice().reverse());let ff=faces(G,rot);ck(ff.length===2-rot.size+E.length,'insertion rotation plane');return{z,face:F.W.length,corners:F.C.map(c=>c.v)}
}
function splitAll(G,rot,Z,n){
 let {E,old,labels}=G,ct=0;
 for(let v of Z){let r=labels.get(v),C=rot.get(v),i=C.findIndex((e,i)=>sg(E,e,v)==='-'&&sg(E,C[(i+C.length-1)%C.length],v)==='+');ck(i>=0);let W=C.slice(i).concat(C.slice(0,i)),groups=[];for(let e of W){let s=sg(E,e,v);if(!groups.length||groups.at(-1).s!==s)groups.push({s,L:[],mask:0});let g=groups.at(-1),w=ends(E,e,v),s2=sg(E,e,w),q=labels.get(w);g.L.push(e);g.mask|=old.includes(w)?1<<old.indexOf(w):s2==='+'?q.B:q.A}ck(groups.length===4&&groups.every(g=>g.mask));
 let N=groups.map((g,i)=>v+'split'+i),J=[];rot.delete(v);labels.delete(v);
 for(let i=0;i<4;i++){let g=groups[i],u=N[i];labels.set(u,{A:g.s==='+'?r.B:r.A,B:g.mask,r:1});for(let e of g.L){let q=E[e];if(q.u===v){q.u=u;q.su='-'}else{ck(q.v===v);q.v=u;q.sv='-'}}}
 for(let i=0;i<4;i++){J.push(E.length);E.push({u:N[i],v:N[(i+1)%4],su:'+',sv:'+',rim:false})}
 for(let i=0;i<4;i++)rot.set(N[i],[J[(i+3)%4],...groups[i].L,J[i]]);ct++
 }
 ck(faces(G,rot).length===2-rot.size+E.length,'split rotation plane');return ct
}
function flagsActual(B,M,n){let V=unsignedTrace(B).map(z=>norm(maskRun(z.X.map(x=>+x.slice(1))),maskRun(z.Y.map(x=>+x.slice(1)))));return M.thick.filter(R=>R.r===2).map(R=>+V.some(t=>t.X===R.X&&t.Y===R.Y))}
function surgeryPacket(mode='small'){let stats={stocks:0,nontri:0,flags:0,safeSplit:0,safeFull:0,badSplit:0,insertions:0,splits:0,rawPairs:0,maxFace:0,bigFace:0,sharedTriangle:0},seed=193,examples={};function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}function add(n,H){
 if(!k4free(n,H)||!localSwitch(H)||!fanOK(n,H))return;let F=localCandidateMaps(n,H,false).V,M=maxGeneral(n,H,F),K=M.thick.filter(R=>R.r===2),bad=K.reduce((m,R,i)=>m|(badMax(R,H,n)?1<<i:0),0);if(!K.length)return;stats.stocks++;stats.nontri+=+!trianglefree(n,H);
 for(let f=0;f<1<<K.length;f++){if(f&bad)continue;let q=geomAssignment(n,H,M,F,f);ck(q.B,'safe candidate actual');stats.flags++;let B=q.B,G=q.G,rot=q.rot;let flags=flagsActual(B,M,n);ck(flags.every((x,i)=>x===(f>>i&1)),'initial flags');let insertions=[];
 for(let i=0;i<K.length;i++)if(!(f>>i&1)&&!(bad>>i&1)){stats.safeSplit++;let R=K[i],z=addFull(G,rot,R,n);insertions.push(z);stats.insertions++;stats.maxFace=Math.max(stats.maxFace,z.face);stats.bigFace+=+(z.face>4);B=expandRaw(G,rot);ck(JSON.stringify(B.H)===JSON.stringify(H),'insertion exact H');ck(flagsActual(B,M,n)[i]===1,'insertion exact newly full');stats.rawPairs+=B.match.length}
 let ff=flagsActual(B,M,n);ck(ff.every((x,i)=>x===+( !(bad>>i&1))),'all safe full after insertions');
 let Z=[];for(let [v,z]of G.labels){let R=norm(z.A,z.B);if(K.some((K,i)=>!(bad>>i&1)&&K.X===R.X&&K.Y===R.Y))Z.push(v)}stats.safeFull+=Z.length;stats.badSplit+=K.filter((_,i)=>bad>>i&1).length;
 if(Z.length){stats.splits+=splitAll(G,rot,Z,n);let C=expandRaw(G,rot);ck(JSON.stringify(C.H)===JSON.stringify(H),'split exact H');ck(flagsActual(C,M,n).every(x=>!x),'all split after surgery');stats.rawPairs+=C.match.length;let tag=insertions.some(z=>z.face>4)?'longFace':insertions.length?'insert':'split';if(!examples[tag])examples[tag]={H,n,initial:q.B,allFull:B,final:C,insertions}}
 }
 }
 for(let n=4;n<=(mode==='small'?6:7);n++){let E=[],seen=new Set;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let m=0;m<1<<E.length;m++){let H=E.filter((_,i)=>m>>i&1);if(!k4free(n,H)||!localSwitch(H)||!fanOK(n,H))continue;if(n>=6){let q=canon(n,H);if(seen.has(q))continue;seen.add(q)}add(n,H)}}
 for(let k=0;k<(mode==='small'?500:3000);k++){let n=6+r(8),M=new Map,ok=true;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(r(6)===0&&k4free(n,[...M.values(),[a,b]]))M.set(ek(a,b),[a,b]);for(let go=true;go&&ok;){let pre=M.size,W=[...M.values()];for(let i=0;i<W.length&&ok;i++)for(let j=i+1;j<W.length&&ok;j++)if(crossing(...W[i],...W[j])){let[a,b]=W[i],[c,d]=W[j],opts=[[[a,c],[b,d]],[[a,d],[b,c]]];if(opts.some(L=>L.every(e=>M.has(ek(...e)))))continue;if(r(2))opts.reverse();let F=opts.find(L=>k4free(n,[...new Map([...M,...L.map(e=>[ek(...e),e.sort((a,b)=>a-b)])]).values()]));if(!F){ok=false;break}for(let e of F)M.set(ek(...e),e.sort((a,b)=>a-b))}go=M.size>pre}if(ok)add(n,[...M.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]))}
 return{stats,examples}}

function runInfo(n,H,M){
 let K=M.thick.filter(R=>R.r===2),bad=K.map(R=>badMax(R,H,n)),safe=K.map((_,i)=>i).filter(i=>!bad[i]),good=[],priv=K.map(()=>0),rec=[],strict=0,discard=0;
 for(let i=0;i<K.length;i++){let R=K[i];for(let W of runsOf(R,n))if(W.length>=2){let C=maskRun(W),Y=C&R.X?R.Y:R.X,L=norm(C,Y),isGood=!bad[i]||independent(n,C,H)&&independent(n,C&R.X?R.X:R.Y,H);if(!isGood){discard++;continue}
 let Q=M.thick.filter(S=>contains(L,S));ck(Q.length===1||Q.length===2,'good fragment completions');let z=Q.find(S=>S.X!==R.X||S.Y!==R.Y);if(!z){priv[i]++;good.push({i,L,type:'private',C});continue}let j=K.findIndex(S=>S.X===z.X&&S.Y===z.Y);if(j<0){good.push({i,L,type:'forced',C});continue}let D=runsOf(z,n).map(maskRun).find(D=>(Y&D)===Y);ck(D,'second opposite run contains old opposite');let Z=norm(C,D),isGood2=!bad[j]||independent(n,D,H)&&independent(n,D&z.X?z.X:z.Y,H);ck(isGood2,'good fragment strict/equal dominator');if(D===Y){rec.push({i,j,L,C});good.push({i,L,type:'recip',C,j})}else{strict++;ck(M.thick.filter(S=>contains(Z,S)).length===1,'strict top private');good.push({i,L,type:'strict',C,j})}
 }}
 for(let x of rec)ck(rec.some(y=>y.i===x.j&&y.j===x.i&&y.L.X===x.L.X&&y.L.Y===x.L.Y),'reciprocity symmetric');let R=rec.filter(x=>x.i<x.j);ck(new Set(R.map(x=>x.i+','+x.j)).size===R.length,'one shared per pair');let C0=M.thick.filter(z=>z.r!==2).reduce((s,z)=>s+z.r,0);
 let E0=[];for(let e of H){let list=M.thick.filter(R=>(R.X>>e[0]&1)&&(R.Y>>e[1]&1)||(R.X>>e[1]&1)&&(R.Y>>e[0]&1));if(list.some(R=>R.r!==2||runsOf(R,n).some(W=>W.length>1&&e.some(v=>W.includes(v)))))continue;let I=K.map((R,i)=>!bad[i]&&list.includes(R)?i:-1).filter(i=>i>=0);ck(I.length<=2,'at most 2 safe residual faces');E0.push({e,I});for(let f of H)ck(!crossing(...e,...f))}
 return{K,bad,safe,good,priv,rec:R,C0,E0,strict,discard}
}
function formula(n,H,P,flagF){let split=i=>!(flagF>>i&1);let ns=P.C0+P.K.reduce((s,R,i)=>s+(split(i)?P.priv[i]:2),0)+P.rec.reduce((s,z)=>s+ +(split(z.i)&&split(z.j)),0),res=P.E0.filter(z=>z.I.every(split)).map(z=>z.e);return{price:ns+minCoverGeneral(n,res).length,res,ns}}
function carrier(G,a,b){
 let E=G.E,old=G.old,mp=(v,s)=>old.includes(v)?'sink:'+v:v+(s==='+'?'-':'+'),lit=(v,s)=>old.includes(v)?v:v+s,O=new Map;for(let i=0;i<E.length;i++){let e=E[i];if(e.rim)continue;for(let [u,v]of [[lit(e.u,e.su),mp(e.v,e.sv)],[lit(e.v,e.sv),mp(e.u,e.su)]]){let L=O.get(u)||[];L.push([v,i]);O.set(u,L)}}
 let src=old[a],dst='sink:'+old[b],Q=[src],pre=new Map([[src,null]]);for(let u of Q)for(let [v,i]of O.get(u)||[])if(!pre.has(v)){pre.set(v,[u,i]);Q.push(v)}ck(pre.has(dst),'residual carrier exists');let W=[dst],D=[];while(W.at(-1)!==src){let [u,i]=pre.get(W.at(-1));W.push(u);D.push(i)}return{W:W.reverse(),D:D.reverse()}
}
function factorEmbed(n,H,M,P){
 let F=localCandidateMaps(n,H,false).V,q=geomAssignment(n,H,M,F,0);ck(q.B,'all-split actual for factor embedding');let G=q.G,rot=q.rot,E=G.E,old=G.old,labels=G.labels;
 let Q=new Map,faceKeys=new Set;for(let i of P.safe){let F=faceFor(G,rot,P.K[i],n);ck(F,'actual safe allsplit face');let key=F.D.slice().sort((a,b)=>a-b).join(',');ck(!faceKeys.has(key),'distinct safe faces');faceKeys.add(key);Q.set(i,F)}
 let contacts=new Map(P.safe.map(i=>[i,[]])),retain=new Set,center=new Map,aux=new Set,rv={};
 for(let z of P.rec)if(!P.bad[z.i]&&!P.bad[z.j]){
  let a=Q.get(z.i).C.find(c=>c.B===z.C&&(c.A& (z.C&z.L.X?z.L.Y:z.L.X))!==0),b=Q.get(z.j).C.find(c=>c.v===a?.v);ck(a&&b,'same exact reciprocal macro vertex');let lab=labels.get(a.v),L=norm(lab.A,lab.B);ck(L.X===z.L.X&&L.Y===z.L.Y,'shared strict same signature');ck(!aux.has(a.v));aux.add(a.v);contacts.get(z.i).push({v:a.v,e0:a.e0,e1:a.e1,pos:a.i*2});contacts.get(z.j).push({v:b.v,e0:b.e0,e1:b.e1,pos:b.i*2});rv[z.i+','+z.j]=a.v
 }
 let factors=[],replacement=new Map;
 for(let z of P.E0){let[a,b]=z.e,W=carrier(G,a,b),vpath=W.W.map(x=>x.startsWith('sink:')?x.slice(5):old.includes(x)?x:x.slice(0,-1));ck(W.D.length<=3,'residual star-only chain');let centers=vpath.map((v,i)=>{if(old.includes(v))return v;let L=labels.get(v),ab=1<<a,bb=1<<b,ct=L.A===ab||L.B===ab?old[a]:old[b];ck(L.A===(ct===old[a]?ab:bb)||L.B===(ct===old[a]?ab:bb),'thin star center');if(center.has(v))ck(center.get(v)===ct);center.set(v,ct);return ct});let k=centers.findIndex((v,i)=>i+1<centers.length&&centers[i+1]!==v);ck(k>=0&&centers.slice(0,k+1).every(v=>v===old[a])&&centers.slice(k+1).every(v=>v===old[b]),'one residual central edge');let ee=W.D[k];ck(!replacement.has(ee),'central edge private residual');let e=E[ee],u=e.u,v=e.v,f='factor'+factors.length,p=E.length;E.push({u,v:f,su:null,sv:null,rim:false});let t=E.length;E.push({u:f,v,su:null,sv:null,rim:false});replacement.set(ee,{u,v,p,t,f});let U=rot.get(u),V=rot.get(v);U[U.indexOf(ee)]=p;V[V.indexOf(ee)]=t;rot.set(f,[p,t]);retain.add(p);retain.add(t);for(let j of W.D)if(j!==ee)retain.add(j);factors.push({f,e:z.e,I:z.I,oldEdge:ee,W});
 for(let i of z.I){let F=Q.get(i),j=F.D.indexOf(ee);ck(j>=0,'face singleton side uses unique central wire edge');let start=F.W[j],e0=start===u?p:t,e1=start===u?t:p;contacts.get(i).push({v:f,e0,e1,pos:j*2+1})}
 }
 // replace each obsolete central edge with null; keep all indexing stable.
 let useAt=(e,v)=>{let r=replacement.get(e);if(!r)return e;return r.u===v?r.p:r.t};
 for(let i of P.safe){let L=contacts.get(i).sort((a,b)=>a.pos-b.pos),v='var'+i;if(!L.length){rot.set(v,[]);continue}let J=[];for(let c of L){let e0=c.v.startsWith('factor')?c.e0:useAt(c.e0,c.v),e1=c.v.startsWith('factor')?c.e1:useAt(c.e1,c.v),W=rot.get(c.v),j=W.indexOf(e0);ck(W[(j+1)%W.length]===e1,'artificial face contact wedge');let e=E.length;E.push({u:c.v,v,su:null,sv:null,rim:false});W.splice(j+1,0,e);J.push(e);retain.add(e)}rot.set(v,J.reverse())}
 // Euler of augmented plane graph (nonisolated vertices; obsolete central edges omitted, rim connected).
 let active=[...rot].filter(([v,L])=>L.length),used=new Set(active.flatMap(([v,L])=>L));let count=faces({E},new Map(active)).length;ck(count===2-active.length+used.size,'augmented actual Euler');
 // retain rim and all designated spokes/paths. Every remaining star has its old center edge.
 for(let i=0;i<E.length;i++)if(E[i].rim)retain.add(i);let R=new Map([...rot].map(([v,L])=>[v,L.filter(e=>retain.has(e))]).filter(([v,L])=>L.length||v.startsWith('var')||old.includes(v)));
 function contract(e,u,v){let U=R.get(u),V=R.get(v);ck(U.includes(e)&&V.includes(e));let a=U.indexOf(e),b=V.indexOf(e);R.set(u,U.slice(a+1).concat(U.slice(0,a),V.slice(b+1),V.slice(0,b)));R.delete(v);retain.delete(e);for(let q of R.get(u)){let w=E[q];if(w.u===v)w.u=u;else if(w.v===v)w.v=u;ck(w.u!==w.v,'no loop during factor contraction')}}
 for(let [v,u]of center){if(!R.has(v))continue;let e=R.get(v).find(e=>ends(E,e,v)===u);ck(e!==undefined,'thin residual star-center edge retained');contract(e,u,v)}
 for(let [key,v]of Object.entries(rv)){let i=+key.split(',')[0],u='var'+i,e=R.get(v).find(e=>ends(E,e,v)===u);ck(e!==undefined&&R.get(v).length===2,'recip degree two');contract(e,u,v)}
 // compare actual retained edge set to intended incidence graph plus rim.
 let T=new Set;for(let z of P.rec)if(!P.bad[z.i]&&!P.bad[z.j])T.add(['var'+z.i,'var'+z.j].sort().join('|'));for(let z of factors){for(let v of [old[z.e[0]],old[z.e[1]],...z.I.map(i=>'var'+i)])T.add([z.f,v].sort().join('|'))}
 let S=new Set;for(let e of retain)if(!E[e].rim){let{u,v}=E[e];S.add([u,v].sort().join('|'))}ck(JSON.stringify([...T].sort())===JSON.stringify([...S].sort()),'actual contracted incidence exact');ck(S.size===[...retain].filter(e=>!E[e].rim).length,'no duplicate factor edges');
 let QQ=[...R].filter(([v,L])=>L.length),ff=faces({E},new Map(QQ)).length;let ecount=new Set(QQ.flatMap(([v,L])=>L)).size;let seenPlane=new Set,components=0;for(let [v]of QQ)if(!seenPlane.has(v)){components++;let W=[v];seenPlane.add(v);for(let w of W)for(let e of R.get(w)){let z=ends(E,e,w);if(!seenPlane.has(z)){seenPlane.add(z);W.push(z)}}}ck(ff===2*components-QQ.length+ecount,'contracted actual Euler');
 // remove old variables and rim, verify interior forest.
 let I=new Map([...R.keys()].filter(v=>v.startsWith('var')||v.startsWith('factor')).map(v=>[v,[]]));for(let e of retain){let{u,v}=E[e];if(I.has(u)&&I.has(v)){I.get(u).push(v);I.get(v).push(u)}}let seen=new Set;for(let v of I.keys())if(!seen.has(v)){let Q=[[v,null]];seen.add(v);for(let [u,p]of Q)for(let w of I.get(u))if(w!==p){ck(!seen.has(w),'factor interior forest');seen.add(w);Q.push([w,u])}}
 let adjacency=[...T].map(x=>x.split('|'));return{adjacency,residual:P.E0.length,var:P.safe.length,factors:factors.length,rec:Object.keys(rv).length,interior:[...I.values()].reduce((s,L)=>s+L.length,0)/2,faces:Q.size,euler:ff}
}
function decompose(adj){
 let G=new Map(Object.entries(adj).map(([v,L])=>[v,new Set(L)])),bags=[],order=[],w=0;while(G.size){let best=null,score=Infinity,deg=Infinity;for(let[v,L]of G){let A=[...L],f=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(!G.get(A[i]).has(A[j]))f++;if(f<score||f===score&&A.length<deg){best=v;score=f;deg=A.length}}let L=[...G.get(best)];w=Math.max(w,L.length);bags.push([best,...L]);order.push(best);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){G.get(L[i]).add(L[j]);G.get(L[j]).add(L[i])}for(let a of L)G.get(a).delete(best);G.delete(best)}
 let idx=new Map(order.map((v,i)=>[v,i])),parents=bags.map((L,i)=>L.length===1?bags.length:Math.min(...L.slice(1).map(v=>idx.get(v))));bags.push([]);return{bags,parents,width:w};
}
function checkBags(B,P,adj=null,scopes=[]){let T=B.map(()=>[]);for(let i=0;i<P.length;i++){let j=P[i];ck(j>i&&j<B.length);T[i].push(j);T[j].push(i)}let V=new Set(B.flat());for(let v of V){let I=B.map((L,i)=>L.includes(v)?i:-1).filter(i=>i>=0),S=new Set(I),Q=[I[0]],seen=new Set(Q);for(let j of Q)for(let k of T[j])if(S.has(k)&&!seen.has(k)){seen.add(k);Q.push(k)}ck(seen.size===I.length,'running intersection')}
 if(adj)for(let[v,L]of Object.entries(adj)){ck(V.has(v));for(let u of L)ck(B.some(b=>b.includes(v)&&b.includes(u)),'edge bag')}
 for(let z of scopes)ck(B.some(b=>z.every(v=>b.includes(v))),'scope bag');return Math.max(0,...B.map(L=>L.length-1))
}
function optimizeGeneral(n,P,I){let A={};for(let i=0;i<n;i++)A['o'+i]=[];for(let i of P.safe)A['var'+i]=[];for(let j=0;j<P.E0.length;j++)A['factor'+j]=[];for(let [u,v]of I.adjacency){A[u].push(v);A[v].push(u)}let D=decompose(A);ck(checkBags(D.bags,D.parents,A)===D.width);let B=D.bags.map(L=>[...new Set(L.flatMap(v=>v.startsWith('factor')?A[v]:[v]))]),F=[],C0=P.C0;
 for(let i=0;i<n;i++)F.push({V:['o'+i],fn:a=>a[0]});for(let i=0;i<P.K.length;i++)if(P.bad[i])C0+=P.priv[i];else F.push({V:['var'+i],fn:a=>a[0]?P.priv[i]:2});for(let z of P.rec){if(P.bad[z.i]&&P.bad[z.j])C0++;else if(P.bad[z.i]||P.bad[z.j])F.push({V:['var'+(P.bad[z.i]?z.j:z.i)],fn:a=>a[0]});else F.push({V:['var'+z.i,'var'+z.j],fn:a=>a[0]*a[1]})}for(let z of P.E0)F.push({V:['o'+z.e[0],'o'+z.e[1],...z.I.map(i=>'var'+i)],fn:a=>a[0]||a[1]||a.slice(2).some(x=>!x)?0:1e9});
 let w=checkBags(B,D.parents,null,F.map(f=>f.V)),local=B.map(()=>[]),children=B.map(()=>[]);ck(w<24);for(let f of F){let i=B.findIndex(L=>f.V.every(v=>L.includes(v)));local[i].push({pos:f.V.map(v=>B[i].indexOf(v)),fn:f.fn})}for(let i=0;i<D.parents.length;i++)children[D.parents[i]].push(i);let DP=[],entries=0;for(let i=0;i<B.length;i++){let L=B[i],F=local[i],R=new Float64Array(1<<L.length),proj=[];for(let j of children[i]){let Q=B[j].filter(v=>L.includes(v)),pj=Q.map(v=>B[j].indexOf(v)),pi=Q.map(v=>L.indexOf(v)),best=new Float64Array(1<<Q.length);best.fill(1e9);let key=(m,P)=>P.reduce((s,v,i)=>s|((m>>v&1)<<i),0);for(let m=0;m<DP[j].length;m++){let k=key(m,pj);best[k]=Math.min(best[k],DP[j][m])}proj.push({pi,best,key})}for(let m=0;m<R.length;m++){let z=0;for(let f of F)z+=f.fn(f.pos.map(v=>m>>v&1));for(let c of proj)z+=c.best[c.key(m,c.pi)];R[m]=z}DP.push(R);entries+=R.length}return{cost:DP.at(-1)[0]+C0,incWidth:D.width,primalWidth:w,entries}}
function structuredK4(){let H=[],G=[],v=0,leaves=[];for(let k=0;k<4;k++){let g=[];for(let j=0;j<4;j++){if(j===2)leaves.push({v:v++,run:k});g.push(v++)}G.push(g)}for(let a of G[0].concat(G[2]))for(let b of G[1].concat(G[3]))H.push([a,b].sort((a,b)=>a-b));for(let z of leaves)for(let a of G[z.run])H.push([a,z.v].sort((a,b)=>a-b));return{n:v,H:H.sort((a,b)=>a[0]-b[0]||a[1]-b[1])}}
function blow(n,H,m){let V=[],k=0;for(let i=0;i<n;i++)V.push(Array.from({length:m[i]},()=>k++));let E=H.flatMap(([a,b])=>V[a].flatMap(x=>V[b].map(y=>[x,y]))).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return{n:k,H:E}}

function pricePacket(mode='small'){let stats={stocks:0,nontri:0,safe:0,unsafe:0,good:0,discard:0,strict:0,rec:0,recUnsafe:0,E0:0,flags:0,embed:0,maxSafe:0,maxVarFactor:0,maxIncWidth:0,maxPrimalWidth:0,dpEntries:0,dpCost:0,blowups:0},seed=19013,examples={};function r(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}function add(n,H){if(!k4free(n,H)||!localSwitch(H)||!fanOK(n,H))return;let F=localCandidateMaps(n,H,false).V,M=maxGeneral(n,H,F),P=runInfo(n,H,M);if(!P.K.length)return;stats.stocks++;stats.nontri+=+!trianglefree(n,H);stats.safe+=P.safe.length;stats.unsafe+=P.bad.filter(x=>x).length;stats.good+=P.good.length;stats.discard+=P.discard;stats.strict+=P.strict;stats.rec+=P.rec.length;stats.recUnsafe+=P.rec.filter(z=>P.bad[z.i]||P.bad[z.j]).length;stats.E0+=P.E0.length;stats.maxSafe=Math.max(stats.maxSafe,P.safe.length);stats.maxVarFactor=Math.max(stats.maxVarFactor,...P.E0.map(z=>z.I.length),0);let best=Infinity;for(let f=0;f<1<<P.K.length;f++){if(P.bad.some((b,i)=>b&&(f>>i&1)))continue;let q=assignment(n,H,M,F,f),z=formula(n,H,P,f);ck(q.B&&q.price===z.price&&JSON.stringify(q.res)===JSON.stringify(z.res),'general K4-free quadratic exact every safe flag');stats.flags++;best=Math.min(best,z.price)}let B=factorEmbed(n,H,M,P),opt=optimizeGeneral(n,P,B);ck(opt.cost===best,'actual incidence DP exact against all safe flags');stats.embed++;stats.maxIncWidth=Math.max(stats.maxIncWidth,opt.incWidth);stats.maxPrimalWidth=Math.max(stats.maxPrimalWidth,opt.primalWidth);stats.dpEntries+=opt.entries;stats.dpCost+=opt.cost;let tag=P.rec.some(z=>P.bad[z.i]||P.bad[z.j])?'mixedRec':P.strict?'strict':P.discard?'discard':P.rec.length?'recip':'plain';if(!examples[tag])examples[tag]={n,H,P,B,best,opt}}
 for(let z of [structuredK4()])add(z.n,z.H);let strictH=[[0,1],[0,3],[1,2],[1,4],[1,6],[2,3],[3,4],[3,6],[4,5],[5,6]];add(7,strictH);add(7,strictH.concat([[1,3]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]));for(let n=4;n<=(mode==='small'?6:7);n++){let E=[],seen=new Set;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let m=0;m<1<<E.length;m++){let H=E.filter((_,i)=>m>>i&1);if(!k4free(n,H)||!localSwitch(H)||!fanOK(n,H))continue;if(n>=6){let q=canon(n,H);if(seen.has(q))continue;seen.add(q)}add(n,H);if(n===6&&r(mode==='small'?25:5)===0){let z=blow(n,H,Array.from({length:n},()=>1+r(3)));add(z.n,z.H);stats.blowups++}}}
 for(let k=0;k<(mode==='small'?1000:8000);k++){let n=6+r(9),M=new Map,ok=true;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(r(6)===0&&k4free(n,[...M.values(),[a,b]]))M.set(ek(a,b),[a,b]);for(let go=true;go&&ok;){let pre=M.size,W=[...M.values()];for(let i=0;i<W.length&&ok;i++)for(let j=i+1;j<W.length&&ok;j++)if(crossing(...W[i],...W[j])){let[a,b]=W[i],[c,d]=W[j],opts=[[[a,c],[b,d]],[[a,d],[b,c]]];if(opts.some(L=>L.every(e=>M.has(ek(...e)))))continue;if(r(2))opts.reverse();let F=opts.find(L=>k4free(n,[...new Map([...M,...L.map(e=>[ek(...e),e.sort((a,b)=>a-b)])]).values()]));if(!F){ok=false;break}for(let e of F)M.set(ek(...e),e.sort((a,b)=>a-b))}go=M.size>pre}if(ok)add(n,[...M.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]))}
 return{stats,examples}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(pricePacket(process.argv[2]||'small'),null,2));
