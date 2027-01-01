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
}function trianglefree(n,H){let N=Array(n).fill(0);for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}return H.every(([a,b])=>!(N[a]&N[b]))}
function localSwitch(H){let E=new Set(H.map(e=>ek(...e)));for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){let[a,b]=H[i],[c,d]=H[j];if(!cross(a,b,c,d))continue;if(!(E.has(ek(a,c))&&E.has(ek(b,d)))&&!(E.has(ek(a,d))&&E.has(ek(b,c))))return false}return true}
function bipartite(n,H){let N=Array.from({length:n},()=>[]);for(let[a,b]of H){N[a].push(b);N[b].push(a)}let C=Array(n).fill(-1);for(let v=0;v<n;v++)if(C[v]<0){C[v]=0;let Q=[v];for(let x of Q)for(let y of N[x])if(C[y]<0){C[y]=1-C[x];Q.push(y)}else if(C[y]===C[x])return false}return true}


function explicit(n,H,ts){
 let t=ts.map(BigInt),C=[],S=new Set(H.map(e=>ek(...e)));for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++)if(cross(...H[i],...H[j]))C.push([i,j]);let sign=C.map(([i,j])=>{let[a,b]=H[i],[c,d]=H[j],s0=S.has(ek(a,d))&&S.has(ek(b,c)),s1=S.has(ek(a,c))&&S.has(ek(b,d));ck(s0!==s1);return+s1}),L=H.map(()=>[]),seen=new Set;for(let k=0;k<C.length;k++){let[i,j]=C[k],[a,b]=H[i],[c,d]=H[j],den=t[a]+t[b]-t[c]-t[d];ck(den!==0n);let x=frac(t[a]*t[b]-t[c]*t[d],den),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);ck(!seen.has(key));seen.add(key);L[i].push({k,x});L[j].push({k,x})}L=L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(v=>v.k));let G={E:H,C,L,sign},w=directedCounterRotation(n,G,true,true),old=Array.from({length:n},(_,i)=>'o'+i),comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),rot={},match=[];for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}let B={old,comp,match,rot,H:w.learned},a=auditBase(B);ck(JSON.stringify(a.H)===JSON.stringify(w.learned)&&JSON.stringify(a.self)===JSON.stringify(w.self));return{t:ts,E:H,C,L,sign,B,a}
}
function k4free(n,H){let N=Array(n).fill(0);for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}for(let[a,b]of H){let C=N[a]&N[b];for(let c=0;c<n;c++)if(C>>c&1&&N[c]&C)return false}return true}
function k221(n,H){let N=Array(n).fill(0);for(let[a,b]of H){N[a]|=1<<b;N[b]|=1<<a}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){if((N[a]>>c&1)||(N[b]>>d&1))continue;if((N[a]>>b&1)&&(N[a]>>d&1)&&(N[c]>>b&1)&&(N[c]>>d&1)){let X=N[a]&N[b]&N[c]&N[d];if(X)return {a,b,c,d,x:31-Math.clz32(X&-X)}}}return null}

function fanOK(n,H){let A=Array(n).fill(0);for(let[a,b]of H){A[a]|=1<<b;A[b]|=1<<a}for(let x=0;x<n;x++)for(let[u,v]of H){if(x===u||x===v)continue;if(!((A[x]>>u&1)&&(A[x]>>v&1)))continue;if(u<x&&x<v)[u,v]=[v,u];let pos=false;for(let r=(u+1)%n;r!==v;r=(r+1)%n)if(A[x]>>r&1){let m=!!(A[u]>>r&1),z=!!(A[v]>>r&1);if(m===z)return false;if(pos&&z)return false;if(m)pos=true}}return true}
function canon(n,H){let m=Infinity,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let T=new Map(E.map((e,i)=>[ek(...e),i]));for(let j=0;j<n;j++)for(let d of [-1,1]){let q=0;for(let e of H){let[a,b]=e.map(x=>(j+d*x+n)%n);q|=1<<T.get(ek(a,b))}m=Math.min(m,q)}return m}

function negTriples(n,H){let A=Array(n).fill(0);for(let[a,b]of H){A[a]|=1<<b;A[b]|=1<<a}let K=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++)for(let f=e+1;f<n;f++){let V=[a,b,c,d,e,f];for(let flag=0;flag<2;flag++){let W=flag?[f,a,b,c,d,e]:V;let yes=true;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(!!(A[W[i]]>>W[j]&1)!==((i>>1)!==(j>>1)))yes=false;if(yes)K.push(W)}}return K}
function safe(n,K){let F=Array.from({length:n},()=>Array(n).fill(0));for(let W of K){let G=[];for(let i=0;i<6;i+=2){let A=[];for(let j=W[i];j!==W[i+1];j=(j+1)%n)A.push(j);G.push(A)}for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let a of G[i])for(let b of G[j])F[a][b]=F[b][a]=1}let D=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n-1;i++)D[i][i+1]=i;for(let l=2;l<n;l++)for(let i=0;i+l<n;i++){let j=i+l;if(F[i][j])continue;for(let k=i+1;k<j;k++)if(D[i][k]>=0&&D[k][j]>=0){D[i][j]=k;break}}return {ok:D[0][n-1]>=0,F,D}}

function construct(n,K){
 let {ok,F,D}=safe(n,K);ck(ok,'safe triangulation absent from native candidate');let triangles=[];function rec(i,j){if(j-i<=1)return;let k=D[i][j];ck(i<k&&k<j);triangles.push([i,k,j]);rec(i,k);rec(k,j)}rec(0,n-1);ck(triangles.length===n-2);let M=new Map,A=Array.from({length:2*n-2},()=>[]);for(let i=0;i<triangles.length;i++){let[a,b,c]=triangles[i];for(let[x,y]of[[a,b],[b,c],[a,c]]){ck(!F[x][y]);let k=ek(x,y),L=M.get(k)||[];L.push(i);M.set(k,L)}}
 function edge(a,b){A[a].push(b);A[b].push(a)}
 for(let [key,L]of M){let [a,b]=key.split(',').map(Number),boundary=b===a+1||a===0&&b===n-1;if(boundary){ck(L.length===1);let leaf=b===a+1?b:0;edge(leaf,n+L[0])}else{ck(L.length===2);edge(n+L[0],n+L[1])}}
 ck(A.slice(0,n).every(L=>L.length===1)&&A.slice(n).every(L=>L.length===3));let P=Array(A.length).fill(-1),Dep=P.map(()=>0),Q=[0];P[0]=0;for(let v of Q)for(let w of A[v])if(P[w]===-1){P[w]=v;Dep[w]=Dep[v]+1;Q.push(w)}ck(Q.length===A.length);let S=A.map(()=>[]);for(let i=0;i<n;i++)S[i].push(i);for(let v of Q.slice(1).reverse())S[P[v]].push(...S[v]);for(let v of Q){let Z=S[v].slice().sort((a,b)=>a-b);ck(!Z.length||Z.at(-1)-Z[0]+1===Z.length,'rooted plane leaf intervals')}
 let lca=(a,b)=>{while(Dep[a]>Dep[b])a=P[a];while(Dep[b]>Dep[a])b=P[b];while(a!==b){a=P[a];b=P[b]}return a},dist=(a,b)=>Dep[a]+Dep[b]-2*Dep[lca(a,b)],maxD=Math.max(...Dep),base=BigInt(2*n**3+1),t=[0n],minSlack=Infinity,positiveSplits=0;
 for(let W of K){let p=0,q=0;for(let i=0;i<6;i++){let z=dist(W[i],W[(i+1)%6]);if(i&1)q+=z;else p+=z}ck(q>=p+2,'strict tree metric separation');minSlack=Math.min(minSlack,q-p);let plus=0;for(let v of Q.slice(1)){let L=new Set(S[v]),a=0,b=0;for(let i=0;i<6;i++)if(L.has(W[i])!==L.has(W[(i+1)%6])){if(i&1)b++;else a++}ck(b>=a,'all full-tree splits safe');if(b>a)plus++}ck(plus>0);positiveSplits+=plus}
 for(let i=0;i<n-1;i++)t.push(t.at(-1)+base**BigInt(maxD-Dep[lca(i,i+1)]));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ck(Math.min(...Array.from({length:j-i},(_,k)=>Dep[lca(i+k,i+k+1)]))===Dep[lca(i,j)],'interval LCA minimum')
 let N=n**5+1,Mm=BigInt(100*N),T=[],perturbTries=0;
 function poly(a,b,c,d,e,f){return (b-a)*(d-c)*(f-e)-(c-b)*(e-d)*(f-a)}
 for(let i=0;i<n;i++){let found=false;for(let z=0;z<=N;z++){perturbTries++;let x=Mm*t[i]+BigInt(z),ok=true;outer:for(let a=0;a<i;a++)for(let b=a+1;b<i;b++)for(let c=b+1;c<i;c++)for(let d=c+1;d<i;d++)for(let e=d+1;e<i;e++)if(poly(T[a],T[b],T[c],T[d],T[e],x)===0n){ok=false;break outer}if(ok){T.push(x);found=true;break}}ck(found,'deterministic generic integer perturbation')}
 for(let W of K){let p=1n,q=1n;for(let i=0;i<6;i++){let z=T[W[i]]-T[W[(i+1)%6]];if(z<0n)z=-z;if(i&1)q*=z;else p*=z}ck(p<q,'all exact conic alternating products')}
 return {triangles,t:T.map(String),minSlack,positiveSplits,perturbTries}
}
function packet(mode='small'){
 let stats={stocks:0,constraints:0,safeTriangulations:0,successfulExact:0,wrongReach:0,positiveSplits:0,perturbTries:0,banks:0,maxN:0,maxDigits:0},examples={};function add(n,H){if(!localSwitch(H)||!k4free(n,H)||!fanOK(n,H))return;let K=negTriples(n,H);if(!K.length)return;stats.stocks++;stats.constraints+=K.length;let Q=construct(n,K);stats.safeTriangulations++;stats.positiveSplits+=Q.positiveSplits;stats.perturbTries+=Q.perturbTries;stats.maxN=Math.max(stats.maxN,n);stats.maxDigits=Math.max(stats.maxDigits,...Q.t.map(x=>x.length));let B=explicit(n,H,Q.t);stats.banks+=B.a.paid;let good=!B.a.self.length&&JSON.stringify(B.a.H)===JSON.stringify(H);if(good)stats.successfulExact++;else{stats.wrongReach++;if(!examples.failure)examples.failure={n,H,K,Q,B}}let tag=n+':'+K.length;if(!examples[tag]&&(K.length>=4||n<=7))examples[tag]={n,H,K,Q,paid:B.a.paid,good}}
 // All n<=7 dihedral supports with negative triples.
 let n=mode==='small'?6:7,E=[],seen=new Set;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let m=0;m<1<<E.length;m++){let H=E.filter((_,i)=>m>>i&1);if(!k4free(n,H)||trianglefree(n,H)||!localSwitch(H)||!fanOK(n,H))continue;let q=canon(n,H);if(seen.has(q))continue;seen.add(q);add(n,H)}
 // Structured overlapping K222 with transitive conflict (nonedge critical class contains demanded pair)
 let fixed=(strong)=>{let H=[],put=(A,B)=>{for(let a of A)for(let b of B)H.push([a,b].sort((a,b)=>a-b))};if(strong){let A=[5,6],D=[7,8],C=[9,10],L1=[1,2],L2=[3,4],R1=[11,12],R2=[13,14];put([0,...A],L1);put([0,...A],L2);put(L1,L2);put([0,...C],R1);put([0,...C],R2);put(R1,R2);put(A,D);put(A,C);put(D,C);add(15,H.sort((a,b)=>a[0]-b[0]||a[1]-b[1]))}else{put([0,5],[1,2]);put([0,5],[3,4]);put([1,2],[3,4]);put([0,6],[7,8]);put([0,6],[9,10]);put([7,8],[9,10]);H.push([5,6]);add(11,H.sort((a,b)=>a[0]-b[0]||a[1]-b[1]))}};fixed(false);fixed(true);
 // Complete three-color blocks with variable masses and every cyclic rotation.
 for(let a=2;a<=(mode==='small'?3:4);a++)for(let b=2;b<=(mode==='small'?3:4);b++)for(let c=2;c<=(mode==='small'?3:4);c++){let n=a+b+c,C=Array(n).fill(0).map((_,i)=>i<a?0:i<a+b?1:2);for(let z=0;z<n;z++){let H=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(C[(i+z)%n]!==C[(j+z)%n])H.push([i,j]);add(n,H)}}
 return{stats,examples}
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(packet(process.argv[2]||'small'),null,2));
