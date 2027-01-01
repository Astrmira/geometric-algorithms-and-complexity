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


function pureRunBlock(old,sourceSet,prefix){
 let st=old.findIndex((x,i)=>sourceSet.has(x)&&!sourceSet.has(old[(i+old.length-1)%old.length]));ck(st>=0);let W=old.slice(st).concat(old.slice(0,st)),G=[];
 for(let x of W){if(sourceSet.has(x)&&(!G.length||!sourceSet.has(G.at(-1).at(-1))))G.push([]);G.at(-1).push(x)}let r=G.length,comp=[],match=[],rot=Object.fromEntries(old.map(x=>[x,[]]));
 for(let i=0;i<r;i++){let u=prefix+i,p=u+'-',q=u+'+',NR=[],PR=[];match.push([p,q]);if(r>1){NR.push(prefix+((i+r-1)%r)+'+');PR.push(prefix+((i+1)%r)+'-');comp.push([q,prefix+((i+1)%r)+'-'])}for(let x of G[i]){if(sourceSet.has(x)){NR.push(x);rot[x]=[p];comp.push([x,p])}else{rot[x]=[q];comp.push([q,x])}}PR=G[i].filter(x=>!sourceSet.has(x)).concat(PR);rot[p]=NR.concat(q);rot[q]=PR.concat(p)}
 let B={old,match,comp,rot},z=auditBase(B);ck(!z.self.length);B.H=z.H;ck(B.H.length===sourceSet.size*(old.length-sourceSet.size));return{B,r}
}

function macroInput(M){let old=[],run=[],source=new Set,groups=[];for(let k=0;k<4;k++){let g=[];for(let j=0;j<M[k];j++){let x='r'+k+'_'+j;old.push(x);run.push(k);g.push(x);if(k%2===0)source.add(x)}groups.push(g)}let H=[];for(let i=0;i<old.length;i++)for(let j=i+1;j<old.length;j++)if(run[i]%2!==run[j]%2)H.push([i,j]);return{M,old,run,source,groups,H}}
function coverRule(M){let forced=M.reduce((s,n,i)=>s|(n>1?1<<i:0),0),out=[],best=5;for(let q=0;q<16;q++)if((q&forced)===forced&&[0,1,2,3].every(i=>(q>>i&1)||(q>>((i+1)%4)&1))){let n=[0,1,2,3].filter(i=>q>>i&1).length;if(n<best){best=n;out=[]}if(n===best)out.push(q)}return{forced,best,out}}
function macroBuild(M,mask){
 let D=macroInput(M),{old,groups}=D,match=[],comp=[],pos={},macro=[];
 for(let k=0;k<4;k++){let th=k*Math.PI/2,g=groups[k];for(let i=0;i<g.length;i++){let a=th+(i-(g.length-1)/2)*.07/g.length;pos[g[i]]=[Math.cos(a),Math.sin(a)]}
  if(mask>>k&1){let inn='v'+k+'i',out='v'+k+'o';pos[inn]=[.64*Math.cos(th),.64*Math.sin(th)];pos[out]=[.84*Math.cos(th),.84*Math.sin(th)];match.push([inn,out]);for(let x of g)comp.push([x,out]);macro.push(inn)}else{ck(g.length===1);macro.push(g[0])}
 }
 for(let i=0;i<4;i++)comp.push([macro[i],macro[(i+1)%4]]);let rot=Object.fromEntries(Object.keys(pos).map(v=>[v,[]]));for(let[a,b]of match.concat(comp)){rot[a].push(b);rot[b].push(a)}
 let angle=(v,w)=>Math.atan2(pos[w][1]-pos[v][1],pos[w][0]-pos[v][0]);
 for(let sg of[1,-1]){let R={};for(let[v,L]of Object.entries(rot)){if(old.includes(v)){let i=old.indexOf(v),n=old[(i+1)%old.length],ori=angle(v,n),d=w=>((sg*(angle(v,w)-ori))%(2*Math.PI)+2*Math.PI)%(2*Math.PI);R[v]=L.slice().sort((a,b)=>d(a)-d(b))}else R[v]=L.slice().sort((a,b)=>sg*(angle(v,a)-angle(v,b)))}let B={old,match,comp,rot:R};try{let q=auditBase(B);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(D.H));ck(comp.every(([a,b])=>!old.includes(a)||!old.includes(b)));B.H=q.H;return B}catch(e){}}
 throw Error('macro rotation');
}
function addSubdivision(B,index,tag){
 let [a,b]=B.comp[index],p='sub'+tag+'-',q='sub'+tag+'+';ck(!B.rot[p]);B.comp.splice(index,1,[a,p],[q,b]);B.match.push([p,q]);B.rot[a]=B.rot[a].map(x=>x===b?p:x);B.rot[b]=B.rot[b].map(x=>x===a?q:x);B.rot[p]=[a,q];B.rot[q]=[b,p];return B
}
function traceCheck(D,B,expectFull){
 let T=literalData(B),A=D.groups[0].concat(D.groups[2]),Z=D.groups[1].concat(D.groups[3]),same=(x,y)=>x.length===y.length&&x.every(v=>y.includes(v)),S=B.match.map(([p,q])=>[T.desc.get(p),T.desc.get(q)]).map(([a,b])=>a.some(v=>D.source.has(v))?[a,b]:[b,a]);
 let full=S.some(([a,b])=>same(a,A)&&same(b,Z)),cross=0;for(let[a,b]of S){ck(a.length&&b.length&&a.every(v=>D.source.has(v))&&b.every(v=>!D.source.has(v)));let c=D.groups[0].some(v=>a.includes(v))&&D.groups[2].some(v=>a.includes(v))&&D.groups[1].some(v=>b.includes(v))&&D.groups[3].some(v=>b.includes(v));if(c){cross++;ck(same(a,A)&&same(b,Z))}}
 ck(full===expectFull);
 if(!full)for(let k=0;k<4;k++)if(D.M[k]>1)ck(S.some(([a,b])=>k%2===0?same(a,D.groups[k])&&same(b,Z):same(a,A)&&same(b,D.groups[k])),'forced split run trace');
 return{cross,full,traces:S.length}
}
function solveNoFull(n,H,cap){
 let C=makeOrbitChoices(n,H).filter(x=>x.mask!==(1<<H.length)-1),full=(1<<H.length)-1,stat={nodes:0,families:0,covered:0},S=[],found=null,cache=new Map,tail=Array(C.length+1).fill(0);for(let i=C.length-1;i>=0;i--)tail[i]=tail[i+1]|C[i].mask;
 const cp=(i,j)=>{let k=i+','+j;if(!cache.has(k))cache.set(k,compatibleOrbit(C[i],C[j]));return cache.get(k)};
 function run(start,left,mask){stat.nodes++;if(!left){if(mask!==full)return false;stat.covered++;let F=S.map(i=>C[i]),G=signedOrbitGraph(n,H,F);stat.families++;let rot=canonicalOrbitRotation(G);if(rot){let B=expandOrbit(G,rot);ck(JSON.stringify(B.H)===JSON.stringify(H));found=B;return true}return false}
  if(start>=C.length||(mask|tail[start])!==full)return false;for(let i=start;i<C.length;i++){let z=C[i];if(z.r>left)break;if(S.every(j=>cp(j,i))){S.push(i);if(run(i+1,left-z.r,mask|z.mask))return true;S.pop()}}return false
 }
 let price=null;for(let t=1;t<=cap;t++)if(run(0,t,0)){price=t;break}return{price,B:found,stat}
}
function packet(mode='small'){let stats={stocks:0,covers:0,minCovers:0,full:0,subdivided:0,subdivisionPairs:0,forcedRunTests:0,noFullBankTests:0,exact:0,exactNodes:0,byPrice:{}},examples={},max=mode==='small'?2:4;
 for(let a=1;a<=max;a++)for(let b=1;b<=max;b++)for(let c=1;c<=max;c++)for(let d=1;d<=max;d++){let M=[a,b,c,d],D=macroInput(M),P=coverRule(M);stats.stocks++;stats.byPrice[P.best]=(stats.byPrice[P.best]||0)+1;
  let f=pureRunBlock(D.old,D.source,'F').B;ck(f.match.length===2);traceCheck(D,f,true);stats.full++;
  for(let mask=0;mask<16;mask++)if((mask&P.forced)===P.forced&&[0,1,2,3].every(i=>(mask>>i&1)||(mask>>((i+1)%4)&1))){let B=macroBuild(M,mask),z=traceCheck(D,B,false);stats.covers++;stats.noFullBankTests+=z.traces;stats.forcedRunTests+=M.filter(x=>x>1).length;if(P.out.includes(mask)){ck(B.match.length===P.best);stats.minCovers++;if(!examples[P.best])examples[P.best]={M,mask,B}}
   let Y=JSON.parse(JSON.stringify(B));for(let j=0,index=0;j<B.comp.length;j++,index+=2)addSubdivision(Y,index,j);let q=auditBase(Y);ck(!q.self.length&&JSON.stringify(q.H)===JSON.stringify(D.H));let zz=traceCheck(D,Y,false);stats.subdivided++;stats.subdivisionPairs+=Y.match.length-B.match.length;stats.noFullBankTests+=zz.traces
  }
  if(D.old.length<=(mode==='small'?7:9)&&D.H.length<=26){let z=solveNoFull(D.old.length,D.H,P.best);ck(z.price===P.best,'independent no-full orbit exact');let W={...D,old:z.B.old,source:new Set(z.B.old.filter((_,i)=>D.source.has(D.old[i]))),groups:D.groups.map(g=>g.map(v=>z.B.old[D.old.indexOf(v)]))};traceCheck(W,z.B,false);stats.exact++;stats.exactNodes+=z.stat.nodes}
 }
 return{stats,examples}
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(packet(process.argv[2]||'small'),null,2));
