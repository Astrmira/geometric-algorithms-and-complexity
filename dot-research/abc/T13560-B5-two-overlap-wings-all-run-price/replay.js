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


function pureRunBlock(old,sourceSet,prefix){
 let st=old.findIndex((x,i)=>sourceSet.has(x)&&!sourceSet.has(old[(i+old.length-1)%old.length]));ck(st>=0);let W=old.slice(st).concat(old.slice(0,st)),G=[];
 for(let x of W){if(sourceSet.has(x)&&(!G.length||!sourceSet.has(G.at(-1).at(-1))))G.push([]);G.at(-1).push(x)}let r=G.length,comp=[],match=[],rot=Object.fromEntries(old.map(x=>[x,[]]));
 for(let i=0;i<r;i++){let u=prefix+i,p=u+'-',q=u+'+',NR=[],PR=[];match.push([p,q]);if(r>1){NR.push(prefix+((i+r-1)%r)+'+');PR.push(prefix+((i+1)%r)+'-');comp.push([q,prefix+((i+1)%r)+'-'])}for(let x of G[i]){if(sourceSet.has(x)){NR.push(x);rot[x]=[p];comp.push([x,p])}else{rot[x]=[q];comp.push([q,x])}}PR=G[i].filter(x=>!sourceSet.has(x)).concat(PR);rot[p]=NR.concat(q);rot[q]=PR.concat(p)}
 let B={old,match,comp,rot},z=auditBase(B);ck(!z.self.length);B.H=z.H;ck(B.H.length===sourceSet.size*(old.length-sourceSet.size));return{B,r}
}
function wingInstance(top,bottom){let TL=['a'],BL=['b'],AS=new Set(['a']),topA=[],topB=[],botA=[],botB=[];for(let[i,z]of [...top].entries()){let x=(z==='A'?'c':'d')+i;TL.push(x);if(z==='A'){AS.add(x);topA.push(x)}else topB.push(x)}TL.push('b');for(let[i,z]of [...bottom].entries()){let x=(z==='A'?'e':'f')+i;BL.push(x);if(z==='A'){AS.add(x);botA.push(x)}else botB.push(x)}BL.push('a');return{TL,BL,old:TL.slice(0,-1).concat(BL.slice(0,-1)),AS,topA,topB,botA,botB}}
const rule=function rule(ma,mb,T,W){let r=w=>[...w].filter((x,i)=>x!==w[(i+w.length-1)%w.length]).length/2;let R=[r('A'+T+'B'),r('B'+W+'A')],A=[T[0]==='B',W.at(-1)==='B'],B=[T.at(-1)==='A',W[0]==='A'],a=[T,W].map(s=>[...s].filter(x=>x==='A').length),b=[T,W].map(s=>[...s].filter(x=>x==='B').length),best=Infinity,out=[];for(let u=+(ma>1);u<2;u++)for(let v=+(mb>1);v<2;v++){let L=R.map((r,i)=>r===2&&(u&&A[i]&&b[i]===1||v&&B[i]&&a[i]===1)?1:r),t=u+v+L[0]+L[1];if(t<best){best=t;out=[]}if(t===best)out.push({u,v,L})}return{best,out,R,A,B,a,b}};

function wingBlock(old,AS,L,save,prefix){
 if(!save)return pureRunBlock(old,new Set(old.filter(x=>AS.has(x))),prefix).B;
 let virtual=save==='A'?'a':'b',role=save==='A'?false:true,other=old.filter(x=>x!=='a'&&x!=='b'&&AS.has(x)===role);ck(other.length===1);
 let d=other[0],i=old.indexOf(virtual),j=old.indexOf(d),n=old.length;ck((i+1)%n===j||(j+1)%n===i,'save adjacent');
 let reduced=old.filter(x=>x!==virtual),P=pureRunBlock(reduced,new Set(reduced.filter(x=>AS.has(x))),prefix).B;
 P.old=old;P.comp.push([virtual,d]);P.rot[virtual]=[d];
 // The comparison to the previous boundary root is in the first interior slot,
 // to the next root in the last (try both explicitly below).
 let R=P.rot[d].slice();return {...P,choices:[{v:d,L:[virtual,...R]},{v:d,L:[...R,virtual]}]};
}
function expandForced(base,ma,mb,u,v,expected){
 let old=[],match=base.match.map(e=>e.slice()),comp=base.comp.map(e=>e.slice()),rot=Object.fromEntries(Object.entries(base.rot).map(([v,L])=>[v,L.slice()])),ops=[];
 for(let x of base.old){let n=x==='a'?ma:x==='b'?mb:1,expand=x==='a'?u:x==='b'?v:0;if(!expand){ck(n===1);old.push(x);continue}let s=x==='a'?'FA':'GB',p=s+'v',q=s+'o',newOld=Array.from({length:n},(_,i)=>x+'_'+i);
  old.push(...newOld);comp=comp.map(([a,b])=>[a===x?p:a,b===x?p:b]);for(let w of Object.keys(rot))if(w!==x)rot[w]=rot[w].map(z=>z===x?p:z);let L=rot[x];delete rot[x];rot[p]=[q,...L];rot[q]=[p,...newOld];for(let a of newOld){rot[a]=[q];comp.push([a,q])}match.push([p,q]);ops.push({q,p,newOld})
 }
 let B={old,match,comp,rot};
 for(let mask=0;mask<1<<ops.length;mask++){for(let[i,o]of ops.entries())rot[o.q]=[o.p,...(mask>>i&1?o.newOld.slice().reverse():o.newOld)];try{let a=auditBase(B);ck(!a.self.length);ck(JSON.stringify(a.H)===JSON.stringify(expected(B.old)));B.H=a.H;return B}catch(e){}}
 return null;
}
function allOverlapUpper(T,W,ma,mb,o){
 let P=rule(ma,mb,T,W),D=wingInstance(T,W),{u,v,L}=o;
 let sav=P.R.map((r,i)=>r===L[i]?null:u&&P.A[i]&&P.b[i]===1?'A':'B');
 let X=wingBlock(D.TL,D.AS,L[0],sav[0],'T'),Y=wingBlock(D.BL,D.AS,L[1],sav[1],'B'),match=X.match.concat(Y.match),comp=X.comp.concat(Y.comp),seam=!!sav[0]&&!!sav[1];
 if(seam)comp.push(['a','b']);
 let expected=old=>{let source=x=>D.AS.has(x)||x.startsWith('a_'),w1=x=>D.TL.includes(x)||x.startsWith('a_')||x.startsWith('b_'),w2=x=>D.BL.includes(x)||x.startsWith('a_')||x.startsWith('b_'),H=[];for(let i=0;i<old.length;i++)for(let j=i+1;j<old.length;j++)if(source(old[i])!==source(old[j])&&(w1(old[i])&&w1(old[j])||w2(old[i])&&w2(old[j])))H.push([i,j]);return H};
 for(let Z of X.choices||[null])for(let V of Y.choices||[null])for(let i of[0,1])for(let j of[0,1]){
  let rot={...X.rot,...Y.rot};if(Z)rot[Z.v]=Z.L;if(V)rot[V.v]=V.L;
  rot.a=i?X.rot.a.concat(seam?['b']:[],Y.rot.a):Y.rot.a.concat(seam?['b']:[],X.rot.a);
  rot.b=j?X.rot.b.concat(seam?['a']:[],Y.rot.b):Y.rot.b.concat(seam?['a']:[],X.rot.b);
  let B=expandForced({old:D.old,comp,match,rot},ma,mb,u,v,expected);if(B){ck(B.match.length===P.best);let olds=new Set(B.old);ck(B.comp.every(([a,b])=>!olds.has(a)||!olds.has(b)),'no old-old');return {B,sav,seam,o}}
 }
 throw Error(JSON.stringify({T,W,ma,mb,o,sav,seam}));
}
function packet(mode='small'){
 let words=[];for(let n=2;n<=(mode==='small'?4:6);n++)for(let m=1;m<(1<<n)-1;m++)words.push(Array.from({length:n},(_,i)=>m>>i&1?'A':'B').join(''));
 let stats={stocks:0,witnesses:0,old:0,paid:0,comp:0,save1:0,save2:0,sameSave:0,oppositeSave:0,seam:0,Aextra:0,Bextra:0,rMax:0,by:{}},examples={};
 for(let T of words)for(let W of words){if(T.length+W.length>(mode==='small'?6:9))continue;
  for(let ma=1;ma<=(mode==='small'?2:3);ma++)for(let mb=1;mb<=(mode==='small'?2:3);mb++){let P=rule(ma,mb,T,W);stats.stocks++;
   for(let o of P.out){let {B,sav,seam}=allOverlapUpper(T,W,ma,mb,o);stats.witnesses++;stats.old+=B.old.length;stats.paid+=B.match.length;stats.comp+=B.comp.length;let n=sav.filter(Boolean).length;stats.save1+=+(n===1);stats.save2+=+(n===2);stats.sameSave+=+(n===2&&sav[0]===sav[1]);stats.oppositeSave+=+(n===2&&sav[0]!==sav[1]);stats.seam+=+seam;stats.Aextra+=+(o.u&&ma===1);stats.Bextra+=+(o.v&&mb===1);stats.rMax=Math.max(stats.rMax,...P.R);let k=ma+','+mb+':'+P.R.join('')+':'+P.best;stats.by[k]=(stats.by[k]||0)+1;
    let key=(sav[0]||'full')+','+(sav[1]||'full')+':'+o.u+o.v;if(!examples[key])examples[key]={T,W,ma,mb,o,sav,seam,B}
   }
  }
 }
 return {stats,examples}
}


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

function commonOverlapInstance(ma,mb,T,W){let old=[],AA=new Set,BB=new Set,wing1=new Set,wing2=new Set,commonA=[],commonB=[];function put(name,n,role,wing){for(let i=0;i<n;i++){let x=name+i;old.push(x);(role==='A'?AA:BB).add(x);if(wing!==2)wing1.add(x);if(wing!==1)wing2.add(x);if(wing===0)(role==='A'?commonA:commonB).push(x)}}
 put('a',ma,'A',0);for(let[i,z]of [...T].entries())put((z==='A'?'c':'d')+i+'_',1,z,1);put('b',mb,'B',0);for(let[i,z]of [...W].entries())put((z==='A'?'e':'f')+i+'_',1,z,2);
 let H=[];for(let i=0;i<old.length;i++)for(let j=i+1;j<old.length;j++){let x=old[i],y=old[j];if(AA.has(x)===AA.has(y))continue;if(wing1.has(x)&&wing1.has(y)||wing2.has(x)&&wing2.has(y))H.push([i,j])}
 return{old,H,AA,BB,wing1,wing2,commonA,commonB}
}

function exactSmallCheck(mode='small'){
 let rows=[],stats={stocks:0,matches:0,nodes:0,candidates:0,canonicalFamilies:0,by:{}},words=['AB','BA','AAB','ABA','BAA','ABB','BAB','BBA','AABB','BBAA','ABAB','BABA'];
 for(let ma=1;ma<=3;ma++)for(let mb=1;mb<=3;mb++)for(let T of words)for(let W0 of words){
  let W=[...W0].map(x=>x==='A'?'B':'A').join(''),n=ma+mb+T.length+W.length;if(n>(mode==='small'?8:9)||ma===1&&mb===1)continue;let D=commonOverlapInstance(ma,mb,T,W);if(D.H.length>26)continue;let P=rule(ma,mb,T,W),cap=P.R[0]+P.R[1]+ +(ma>1)+ +(mb>1),z=solveSmall(n,D.H,cap);ck(z.price===P.best,'exact independent orbit families price '+JSON.stringify({ma,mb,T,W,expected:P.best,actual:z.price}));
  stats.stocks++;stats.matches++;stats.nodes+=z.stat.nodes;stats.candidates+=z.candidates;stats.canonicalFamilies+=z.stat.families;let key=ma+','+mb+':'+P.R.join('')+':'+z.price;stats.by[key]=(stats.by[key]||0)+1;rows.push({ma,mb,T,W,t:z.price});
 }
 return{stats,rows}
}
function run(mode='small'){return{construct:packet(mode),census:exactSmallCheck(mode)}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(process.argv[2]||'small'),null,2));
