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


function greedyPrepare(n){
 let p=[];
 function collect(t){let C=new Map,pts=new Map,m=t.length;
  for(let a=0;a<m;a++)for(let c=a+1;c<m;c++)for(let b=c+1;b<m;b++)for(let d=b+1;d<m;d++){
   let x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),k=fmt(x)+':'+fmt(y);if(pts.has(k))return null;let z={x,y,id:n+pts.size};pts.set(k,z);C.set([a,c,b,d].join(','),z);
  }
  return {C,byid:new Map([...pts.values()].map(x=>[x.id,x]))}
 }
 for(let i=0;i<n;i++){let t=i?p.at(-1)+2n:2n,ok=false;for(let j=0;j<=1+i**5*15;j++,t+=2n){if(collect([...p,t])){p.push(t);ok=true;break}}ck(ok,'finite excluded roots')}
 let tt=p.flatMap(x=>[x,x+1n]);tt.push(p.at(-1)+2n);return {t:p,tt,...collect(p)};
}


function classify(r,s){
 let ix=(i,j)=>{if(i>j)[i,j]=[j,i];return i*(2*r-i-1)/2+j-i-1},bit=(i,j)=>s>>ix(i,j)&1,Q=Array.from({length:r},(_,i)=>i).filter(i=>i&&bit(0,i)),P=Array.from({length:r},(_,i)=>i).filter(i=>!Q.includes(i)),ok=true;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)if(Q.includes(i)===Q.includes(j)&&bit(i,j))return false;
 for(let i of P)for(let j of Q)if(!bit(i,j)){if(i>=Q[0]||j<=P.at(-1)||P.length!==Q[0])return false;for(let x of P)if(x>i&&bit(x,j))return false;for(let y of Q)if(y<j&&bit(i,y))return false}
 return true
}
function localOK(r,s){let ix=(i,j)=>i*(2*r-i-1)/2+j-i-1;for(let a=0;a<r;a++)for(let b=a+1;b<r;b++)for(let c=b+1;c<r;c++){let p=s>>ix(a,b)&1,q=s>>ix(a,c)&1,t=s>>ix(b,c)&1;if((p^q^t)&&!(p===0&&q===1&&t===0))return false}return true}
function enumerateSign(r,cb){for(let q=0;q<1<<(r-1);q++){let Q=Array.from({length:r-1},(_,i)=>i+1).filter(i=>q>>(i-1)&1),P=Array.from({length:r},(_,i)=>i).filter(i=>!Q.includes(i)),p0=Q.length?Q[0]:r,q0=Q.filter(j=>j>P.at(-1)),ix=(i,j)=>i<j?i*(2*r-i-1)/2+j-i-1:j*(2*r-j-1)/2+i-j-1;
 let s=Array(r*(r-1)/2).fill(0);for(let i of P)for(let j of Q)s[ix(i,j)]=1;if(P.length!==p0){cb(s);continue}function go(j,lo){if(j===q0.length){cb(s.slice());return}for(let k=lo;k<=p0;k++){for(let a=1;a<p0;a++)s[ix(a,q0[j])]=+(a<k);go(j+1,k)}}go(0,1)
 }}
function arrangement(r,M){
 let E=Array.from({length:r},(_,i)=>[i,i+r]),C=[],L=E.map(()=>[]);for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){let k=C.length,p=cp(M,...E[i],...E[j]);C.push([i,j]);L[i].push({k,p});L[j].push({k,p})}return {E,C,L:L.map(A=>A.sort((a,b)=>cmp(a.p.x,b.p.x)).map(x=>x.k))}
}
function learned(r,G,s){let n=2*r,O=Array.from({length:2*n+2*G.C.length},()=>[]),{E,C,L}=G;let id=(i,k,d)=>2*n+2*k+(d^(C[k][1]===i?s[k]:0));
 for(let i=0;i<r;i++){let[a,b]=E[i],P=[a,...L[i].map(k=>id(i,k,0)),b+n],Q=[b,...L[i].slice().reverse().map(k=>id(i,k,1)),a+n];for(let X of [P,Q])for(let j=1;j<X.length;j++)O[X[j-1]].push(X[j])}
 let self=[],H=[];for(let a=0;a<n;a++){let Q=[a],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O[Q[j]])if(!S.has(v)){S.add(v);Q.push(v)}if(S.has(a+n))self.push(a);for(let b=a+1;b<n;b++)if(S.has(b+n))H.push([a,b])}return {self,H}
}
function controls(){let R=[];for(let r=2;r<=7;r++){let count=0;for(let s=0;s<1<<(r*(r-1)/2);s++){let a=classify(r,s),b=localOK(r,s);ck(a===b,'classification');count+=+a}let gen=0;enumerateSign(r,()=>gen++);ck(gen===count);R.push({r,count,all:1<<(r*(r-1)/2)})}return R}
function experiment(){let R=[];for(let r=3;r<=8;r++){let st={r,signs:0,layouts:0,valid:0,bad:0,first:null},G=Array.from({length:12},()=>arrangement(r,prepare(2*r)));enumerateSign(r,s=>{st.signs++;for(let g of G){st.layouts++;let q=learned(r,g,s);if(q.self.length){st.bad++;if(!st.first)st.first={s,g,q}}else st.valid++}});R.push(st)}return R}

function sorting(r,choose){let P=Array.from({length:r},(_,i)=>i),C=[],ix=Array.from({length:r},()=>Array(r).fill(-1)),L=P.map(()=>[]);for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){ix[i][j]=C.length;C.push([i,j])}
 for(let t=0;t<C.length;t++){let cand=[];for(let i=0;i<r-1;i++)if(P[i]<P[i+1])cand.push(i);ck(cand.length);let j=choose(cand,P,t),a=P[j],b=P[j+1],id=ix[a][b];L[a].push(id);L[b].push(id);[P[j],P[j+1]]=[b,a]}
 return {E:Array.from({length:r},(_,i)=>[i,i+r]),C,L}
}
function sortExp(){let R=[];for(let r=3;r<=9;r++){let G=[sorting(r,A=>A[0]),sorting(r,A=>A.at(-1)),...Array.from({length:150},()=>sorting(r,A=>A[rnd(A.length)]))],z={r,signs:0,none:0,left:0,right:0,either:0,first:null};
 enumerateSign(r,s=>{z.signs++;let a=!learned(r,G[0],s).self.length,b=!learned(r,G[1],s).self.length;z.left+=+a;z.right+=+b;z.either+=+(a||b);if(!a&&!b&&!G.slice(2).some(g=>!learned(r,g,s).self.length)){z.none++;if(!z.first)z.first=s}});R.push(z)}return R}

function flipArrangements(r){
 let base=sorting(r,A=>A[0]),ix=Array.from({length:r},()=>Array(r).fill(-1));base.C.forEach(([a,b],i)=>ix[a][b]=ix[b][a]=i);
 let key=L=>L.map(A=>A.join(',')).join('|'),Q=[base.L],S=new Set([key(base.L)]);let triples=[];for(let a=0;a<r;a++)for(let b=a+1;b<r;b++)for(let c=b+1;c<r;c++)triples.push([[a,ix[a][b],ix[a][c]],[b,ix[a][b],ix[b][c]],[c,ix[a][c],ix[b][c]]]);
 for(let t=0;t<Q.length;t++){let L=Q[t];for(let Z of triples){let p=Z.map(([i,j,k])=>[i,L[i].indexOf(j),L[i].indexOf(k)]);if(p.some(([i,j,k])=>Math.abs(j-k)!==1))continue;let W=L.slice();for(let[i,j,k]of p){W[i]=W[i].slice();[W[i][j],W[i][k]]=[W[i][k],W[i][j]]}let z=key(W);if(!S.has(z)){S.add(z);Q.push(W)}}}
 return Q.map(L=>({...base,L}))
}
function descriptor(r,s){let ix=(i,j)=>i*(2*r-i-1)/2+j-i-1,Q=Array.from({length:r},(_,i)=>i).filter(i=>i&&s[ix(0,i)]),P=Array.from({length:r},(_,i)=>i).filter(i=>!Q.includes(i));if(s.reduce((a,b)=>a+b,0)===P.length*Q.length)return {bal:true};return {p:P.length,q:Q.length,thresholds:Q.map(b=>P.filter(a=>s[ix(a,b)]).length)}}
function flipControls(limit=6){let R=[];for(let r=3;r<=limit;r++){let G=flipArrangements(r),out=[];enumerateSign(r,s=>{let count=0,Hs=new Set,first=null;for(let i=0;i<G.length;i++){let q=learned(r,G[i],s);if(!q.self.length){count++;Hs.add(q.H.map(e=>e.join(',')).join('|'));if(first===null)first=i}}out.push({s,d:descriptor(r,s),count,Hs:Hs.size,first})});R.push({r,layouts:G.length,patterns:out,none:out.filter(x=>!x.count).map(x=>x.d)})}return R}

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
function parseSigns(r,s){
 let ix=(i,j)=>i*(2*r-i-1)/2+j-i-1,Q=Array.from({length:r},(_,i)=>i).filter(i=>i&&s[ix(0,i)]),P=Array.from({length:r},(_,i)=>i).filter(i=>!Q.includes(i)),m=s.reduce((a,b)=>a+b,0);
 if(m===P.length*Q.length)return{bal:true,P,Q};
 let d=descriptor(r,s),h=d.thresholds.filter(k=>k<d.p),rr=new Set(h);if(rr.size!==1)return{bal:false,rect:false,P,Q,d};return{bal:false,rect:true,P,Q,d,X:P.slice(0,h[0]),Y:P.slice(h[0]),Z:Q.slice(0,h.length),W:Q.slice(h.length)}
}
function mode(r,G,s,D){if(D.bal)return 0;if(!D.rect)return -1;let chi=null,ix=(i,j)=>i*(2*r-i-1)/2+j-i-1;
 for(let a=0;a<r;a++)for(let b=a+1;b<r;b++)for(let c=b+1;c<r;c++){let p=ix(a,b),q=ix(a,c),t=ix(b,c);if(!(s[p]^s[q]^s[t]))continue;let z=+(G.L[a].indexOf(p)>G.L[a].indexOf(q)),kind=b>=D.P.length?1:0;z^=kind;if(chi===null)chi=z;else if(chi!==z)return -1}ck(chi!==null);return chi
}
function expected(r,D,chi){let x=i=>D.P.includes(i)?i:i+r,y=i=>D.P.includes(i)?i+r:i,I=Array.from({length:r},(_,i)=>i),groups=D.bal?[I.map(x),I.map(y)]:chi===0?[I.filter(i=>!D.Z.includes(i)).map(x),D.Z.map(x).concat(D.Y.map(y)),I.filter(i=>!D.Y.includes(i)).map(y)]:[I.filter(i=>!D.Y.includes(i)).map(x),D.Y.map(x).concat(D.Z.map(y)),I.filter(i=>!D.Z.includes(i)).map(y)];let z=Array(2*r);groups.forEach((G,i)=>G.forEach(a=>{ck(z[a]===undefined);z[a]=i}));ck(z.every(i=>i!==undefined));let H=[];for(let a=0;a<2*r;a++)for(let b=a+1;b<2*r;b++)if(z[a]!==z[b])H.push([a,b]);return {H,groups}}
function selfProof(r,G,s){
 let n=2*r,O=Array.from({length:2*n+2*G.C.length},()=>[]),{E,C,L}=G;let id=(i,k,d)=>2*n+2*k+(d^(C[k][1]===i?s[k]:0));
 for(let i=0;i<r;i++){let[a,b]=E[i],P=[a,...L[i].map(k=>id(i,k,0)),b+n],Q=[b,...L[i].slice().reverse().map(k=>id(i,k,1)),a+n];for(let X of [P,Q])for(let j=1;j<X.length;j++)O[X[j-1]].push(X[j])}
 for(let a=0;a<n;a++){let Q=[a],P=new Map([[a,null]]);for(let j=0;j<Q.length;j++)for(let v of O[Q[j]])if(!P.has(v)){P.set(v,Q[j]);Q.push(v)}if(P.has(a+n)){let z=a+n,L=[];while(z!==null){L.push(z);z=P.get(z)}return L.reverse()}}
 return null
}
function fullAudit(limit=6){let R=[],bad5=null,quad=[];for(let r=3;r<=limit;r++){let G=flipArrangements(r),st={r,layouts:G.length,signs:0,tests:0,yes:0,bad:0,bal:0,rect:0,nonrect:0,uniform:0,Hchecks:0,none:0};enumerateSign(r,s=>{st.signs++;let D=parseSigns(r,s),num=0,key=new Set,chiSet=new Set;if(D.bal)st.bal++;else if(D.rect)st.rect++;else st.nonrect++;
   for(let g of G){let q=learned(r,g,s),m=mode(r,g,s,D);ck((m>=0)===!q.self.length,'uniform iff');st.tests++;if(m>=0){num++;st.yes++;if(!D.bal)st.uniform++;chiSet.add(m);let want=expected(r,D,m).H;ck(JSON.stringify(q.H)===JSON.stringify(want),'complete multipartite support');st.Hchecks+=q.H.length;key.add(q.H.map(e=>e.join()).join('|'))}else st.bad++}
   if(!num)st.none++;else ck(key.size===(D.bal?1:2));if(r===4&&!D.bal)quad.push({s,descriptor:D.d,valid:num,chi:[...chiSet]});
   if(r===5&&!D.rect&&!D.bal){ck(!bad5);bad5={s,descriptor:D.d,diagrams:G.map(g=>({L:g.L,selfPath:selfProof(r,g,s)}))};ck(bad5.diagrams.every(x=>x.selfPath))}
 });R.push(st)}return {R,quad,bad5}}
function arrangementT(t){let r=t.length/2,E=Array.from({length:r},(_,i)=>[i,i+r]),C=[],L=E.map(()=>[]),seen=new Set;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){let a=i,b=i+r,c=j,d=j+r,x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key))return null;seen.add(key);let k=C.length;C.push([i,j]);L[i].push({k,x});L[j].push({k,x})}return {E,C,L:L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(z=>z.k))}}
function rectSigns(masses){let [a,b,c,d=0]=masses,r=a+b+c+d,s=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)s.push(+(i<a+b&&j>=a+b&&!(i>=a&&j<a+b+c)));return s}
function straightControls(){let R=[],macro={},total=0;for(let groups of [3,4]){let s=rectSigns(Array(groups).fill(1));for(let k=0;k<1000&&(!macro[groups+'-0']||!macro[groups+'-1']);k++){let M=prepare(2*groups),g=arrangementT(M.t),D=parseSigns(groups,s),chi=mode(groups,g,s,D);if(chi>=0&&!macro[groups+'-'+chi])macro[groups+'-'+chi]=M.t.map(String)}ck(macro[groups+'-0']&&macro[groups+'-1'])}
 let masses=[[1,1,1],[2,3,4],[4,2,5],[7,3,6],[1,1,1,1],[2,3,4,1],[1,5,2,6],[4,3,3,8],[7,5,6,7]];
 for(let m of masses){let r=m.reduce((a,b)=>a+b),s=rectSigns(m),D=parseSigns(r,s);for(let chi=0;chi<2;chi++){let T=macro[m.length+'-'+chi].map(BigInt),good=null;for(let trial=0;trial<80&&!good;trial++){let L=[];for(let side=0;side<2;side++)for(let j=0;j<m.length;j++){let z=0;for(let k=0;k<m[j];k++){z+=1+rnd(10000);L.push(T[side*m.length+j]*1000000000000n+BigInt(z))}}let g=arrangementT(L);if(g&&mode(r,g,s,D)===chi)good={g,L};}
    ck(good,'generic cluster');let {g,L}=good,w=directedCounterRotation(2*r,{...g,sign:s},true,true),want=expected(r,D,chi).H,q=learned(r,g,s);ck(!w.self.length&&!q.self.length&&JSON.stringify(w.learned)===JSON.stringify(want)&&JSON.stringify(q.H)===JSON.stringify(want),'actual straight tripartite');R.push({masses:m,r,chi,paid:w.hidden,darts:w.darts,oldEdges:want.length,params:L.map(String)});total+=w.darts
 }}return {macro,R,total}
}

function phaseOrders(r){
 let E=Array.from({length:r},(_,i)=>[i,i+r]),C=[],ix=Array.from({length:r},()=>Array(r).fill(-1));for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){ix[i][j]=ix[j][i]=C.length;C.push([i,j])}
 let tri=[];for(let a=0;a<r;a++)for(let b=a+1;b<r;b++)for(let c=b+1;c<r;c++)tri.push([[a,ix[a][b],ix[a][c]],[b,ix[a][b],ix[b][c]],[c,ix[a][c],ix[b][c]]]);
 let out=[],B=Array.from({length:r},(_,i)=>C.map((e,k)=>[e,k]).filter(([e])=>e.includes(i)).map(([e,k])=>k)),pos=B.map(A=>new Map(A.map((k,i)=>[k,i]))),K=r-1;
 for(let s=0;s<1<<tri.length;s++){let rank=Array.from({length:r},()=>Array(K).fill(0));
  for(let j=0;j<tri.length;j++)for(let [i,a,b] of tri[j])rank[i][pos[i].get((s>>j&1)?a:b)]++;
  if(rank.some(A=>new Set(A).size!==K))continue;
  let L=B.map((A,i)=>A.slice().sort((a,b)=>rank[i][pos[i].get(a)]-rank[i][pos[i].get(b)]));out.push({E,C,L});
 }return out
}
function independentOrders(){let R=[];for(let r=3;r<=5;r++){let A=phaseOrders(r),G=flipArrangements(r),key=g=>g.L.map(a=>a.join()).join('|'),S=new Set(G.map(key));ck(A.length===G.length&&A.every(g=>S.has(key(g))),'phase order superset');R.push({r,allPhaseAssignments:1<<((r*(r-1)*(r-2))/6),consistent:A.length,flipSame:true})}return R}

function tinyLemmas(){let triple=[],quad=[];for(let k=0;k<8;k++){let s=[k&1,k>>1&1,k>>2&1],want=localOK(3,k),T=phaseOrders(3).map(g=>{let q=learned(3,g,s);ck((!q.self.length)===want,'triple table');return{L:g.L,self:q.self,H:q.H,path:selfProof(3,g,s)}});triple.push({s,T})}
 enumerateSign(4,s=>{let D=parseSigns(4,s);if(D.bal)return;let T=phaseOrders(4).map(g=>{let m=mode(4,g,s,D),q=learned(4,g,s);ck((m>=0)===!q.self.length,'quad consistency');return{L:g.L,mode:m,self:q.self,path:selfProof(4,g,s)}});ck(T.filter(q=>q.mode>=0).length===6);quad.push({s,descriptor:D.d,T})});return{triple,quad}}
function main(){let local=controls(),full=fullAudit(6),straight=straightControls(),independent=independentOrders(),tiny=tinyLemmas();return {local,full,straight,independent,tiny}}



function arrangementsGeneral(E,t){
 let r=E.length,C=[],L=E.map(()=>[]),ix=Array.from({length:r},()=>Array(r).fill(-1));for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)if(cross(...E[i],...E[j])){let[a,b]=E[i],[c,d]=E[j],x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]);let k=C.length;C.push([i,j]);ix[i][j]=ix[j][i]=k;L[i].push({k,x});L[j].push({k,x})}
 L=L.map(A=>A.sort((x,y)=>cmp(x.x,y.x)).map(x=>x.k));let key=L=>L.map(a=>a.join(',')).join('|'),Q=[L],S=new Map([[key(L),0]]),links=[],tri=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)for(let k=j+1;k<r;k++)if(ix[i][j]>=0&&ix[i][k]>=0&&ix[j][k]>=0)tri.push([[i,ix[i][j],ix[i][k]],[j,ix[i][j],ix[j][k]],[k,ix[i][k],ix[j][k]]]);
 for(let i=0;i<Q.length;i++){let L=Q[i],A=[];for(let T of tri){let p=T.map(([i,j,k])=>[i,L[i].indexOf(j),L[i].indexOf(k)]);if(p.some(([i,j,k])=>Math.abs(j-k)!==1))continue;let W=L.slice();for(let [i,j,k] of p){W[i]=W[i].slice();[W[i][j],W[i][k]]=[W[i][k],W[i][j]]}let z=key(W);if(!S.has(z)){S.set(z,Q.length);Q.push(W)}A.push({to:S.get(z),triangle:T.map(v=>v[0]),edges:[T[0][1],T[0][2],T[1][2]]})}links.push(A)}
 return {G:Q.map(L=>({E,C,L})),links,tri};
}
function matchings(n,cb){function go(A,E){if(!A.length){cb(E);return}let a=A[0];for(let j=1;j<A.length;j++){let b=A[j];go(A.filter(x=>x!==a&&x!==b),E.concat([[a,b]]))}}go(Array.from({length:n},(_,i)=>i),[])}
function fiberTest(r,sample=0){let t=prepare(2*r).t,st={r,stocks:0,totalDiagrams:0,signs:0,states:0,feasible:0,fibers:0,disconnected:0,first:null},cur=0;
 function one(E){st.stocks++;let {G,links,tri}=arrangementsGeneral(E,t),m=G[0].C.length;st.totalDiagrams+=G.length;for(let j=0;j<1<<m;j++){let s=Array.from({length:m},(_,i)=>j>>i&1);if(tri.some(T=>{let [a,b,c]=[T[0][1],T[0][2],T[1][2]].map(i=>s[i]);return (a^b^c)&&!(a===0&&b===1&&c===0)}))continue;st.signs++;let key=G.map(g=>{let v=learned(r,g,s);st.states++;if(v.self.length)return null;st.feasible++;return v.H.map(e=>e.join()).join('|')});let S=new Set,lookup=new Map;
 for(let i=0;i<G.length;i++)if(key[i]!==null&&!S.has(i)){let z=key[i],Q=[i];S.add(i);for(let h=0;h<Q.length;h++)for(let {to} of links[Q[h]])if(key[to]===z&&!S.has(to)){S.add(to);Q.push(to)}if(lookup.has(z)){st.disconnected++;if(!st.first)st.first={E,s,C:G[0].C,key:z,comps:[lookup.get(z),Q],L:G.map(g=>g.L),links,keyAll:key}}else{lookup.set(z,Q);st.fibers++}}
 }}
 matchings(2*r,E=>{cur++;if(sample===0||cur%sample===0)one(E)});return st;
}


function uniformCut(E,G,s,T){let odd=T.filter(Z=>s[Z[0][1]]^s[Z[0][2]]^s[Z[1][2]]).map(Z=>({strands:Z.map(x=>x[0]),chi:+(G.L[Z[0][0]].indexOf(Z[0][1])>G.L[Z[0][0]].indexOf(Z[0][2]))}));let n=2*E.length;
 for(let c=0;c<n;c++){let z=new Set(odd.map(q=>q.chi^(q.strands.reduce((a,i)=>a+E[i].filter(e=>e<c).length,0)&1)));if(z.size<=1)return {c,chi:[...z][0]||0,odd}}return {c:null,odd}
}
function phaseCutTest(r,sample=0){let t=prepare(2*r).t,st={r,stocks:0,states:0,feasible:0,none:0,first:null};let cur=0;matchings(2*r,E=>{cur++;if(sample&&cur%sample)return;st.stocks++;let {G,tri}=arrangementsGeneral(E,t),m=G[0].C.length;if(tri.length<2)return;
 let A=Array.from({length:r},()=>[]);for(let [i,j] of G[0].C){A[i].push(j);A[j].push(i)}let Q=[0],S=new Set(Q);for(let h=0;h<Q.length;h++)for(let j of A[Q[h]])if(!S.has(j)){S.add(j);Q.push(j)}if(Q.length!==r)return;
 for(let j=0;j<1<<m;j++){let s=Array.from({length:m},(_,i)=>j>>i&1);if(tri.some(T=>{let [a,b,c]=[T[0][1],T[0][2],T[1][2]].map(i=>s[i]);return(a^b^c)&&!(a===0&&b===1&&c===0)}))continue;for(let g of G){st.states++;let q=learned(r,g,s);if(q.self.length)continue;st.feasible++;let z=uniformCut(E,g,s,tri);if(z.c===null){st.none++;if(!st.first)st.first={g,s,q,odd:z.odd}}}}
 });return st;}


function phaseRandom(r,stocks=300,per=200){let st={r,stocks:0,states:0,feasible:0,none:0,first:null};for(let a=0;a<stocks&&!st.first;a++){let A=Array.from({length:2*r},(_,i)=>i);for(let i=A.length-1;i>0;i--){let j=rnd(i+1);[A[i],A[j]]=[A[j],A[i]]}let E=[];for(let i=0;i<A.length;i+=2)E.push([A[i],A[i+1]].sort((a,b)=>a-b));E.sort((a,b)=>a[0]-b[0]);let gset=arrangementsGeneral(E,prepare(2*r).t),m=gset.G[0].C.length;if(gset.tri.length<2)continue;
 let Adj=Array.from({length:r},()=>[]);for(let [i,j] of gset.G[0].C){Adj[i].push(j);Adj[j].push(i)}let Q=[0],S=new Set(Q);for(let h=0;h<Q.length;h++)for(let j of Adj[Q[h]])if(!S.has(j)){S.add(j);Q.push(j)}if(Q.length!==r)continue;st.stocks++;
 for(let j=0;j<per&&!st.first;j++){let g=gset.G[rnd(gset.G.length)],q=Array.from({length:r},()=>rnd(131071)&1),fs=new Set;for(let k=0;k<1+rnd(Math.min(5,m));k++)fs.add(rnd(m));let s=g.C.map(([i,j],k)=>q[i]^q[j]^(fs.has(k)?1:0));if(gset.tri.some(T=>{let [a,b,c]=[T[0][1],T[0][2],T[1][2]].map(i=>s[i]);return (a^b^c)&&!(a===0&&b===1&&c===0)}))continue;let v=learned(r,g,s);st.states++;if(v.self.length)continue;st.feasible++;let z=uniformCut(E,g,s,gset.tri);if(z.c===null){st.none++;st.first={g,s,q,v,odd:z.odd};}}
 }return st}


function moduleCounter(){
 let M=loadHack(),ms=[0,0,1,1],raw=[],Eraw=[],names=[];
 for(let i=0;i<ms.length;i++){let T=M[ms[i]].map(BigInt).map(t=>1000000000000n*BigInt(i)+1000000n*t);
  for(let j=0;j<6;j++)raw.push({name:'m'+i+':'+j,t:T[j]});
  for(let j=0;j<3;j++)Eraw.push([['m'+i+':'+j,'m'+i+':'+(j+3)],i,j]);
  if(i>0)raw.push({name:'b'+(i-1)+':1',t:(T[0]+T[1])/2n+17n*BigInt(i)});
  if(i+1<ms.length)raw.push({name:'b'+i+':0',t:(T[4]+T[5])/2n+23n*BigInt(i+1)})
 }
 for(let i=0;i+1<ms.length;i++)Eraw.push([['b'+i+':0','b'+i+':1'],-1,i]);
 raw.sort((a,b)=>a.t<b.t?-1:1);let index=new Map(raw.map((x,i)=>[x.name,i]));
 Eraw=Eraw.map(([e,a,b])=>({e:e.map(x=>index.get(x)),a,b})).sort((x,y)=>x.e[0]-y.e[0]);
 let E=Eraw.map(x=>x.e),t=raw.map(x=>x.t),{G,tri}=arrangementsGeneral(E,t),g=G[0],s=g.C.map(([i,j])=>+(Eraw[i].a>=0&&Eraw[i].a===Eraw[j].a&&Eraw[i].b===0&&Eraw[j].b===2));
 let q=learned(E.length,g,s),z=uniformCut(E,g,s,tri),rot=directedCounterRotation(2*E.length,{...g,sign:s},true,true);return {ms,Eraw,g,s,q,z,paid:rot.hidden,darts:rot.darts,t:t.map(String),allLayouts:G.length,rotationAgrees:JSON.stringify(rot.learned)===JSON.stringify(q.H)};
}
function loadHack(){return [["18","143","244","357","486","671"],["2","167","172","249","346","491"]]}


function module2Counter(choices=0){
 let M=loadHack(),ms=[0,0,1,1],raw=[],Eraw=[];
 for(let i=0;i<ms.length;i++){let T=M[ms[i]].map(BigInt).map(t=>1000000000000n*BigInt(i)+1000000n*t);
  for(let j=0;j<6;j++)raw.push({name:'m'+i+':'+j,t:T[j]});
  for(let j=0;j<3;j++)Eraw.push([['m'+i+':'+j,'m'+i+':'+(j+3)],i,j]);
  let lo=(T[0]+T[1])/2n,hi=(T[4]+T[5])/2n;
  if(i>0){raw.push({name:'in'+i+':A',t:lo+11n*BigInt(i+1)});raw.push({name:'in'+i+':B',t:hi+13n*BigInt(i+1)})}
  if(i+1<ms.length){raw.push({name:'out'+i+':A',t:lo+107n*BigInt(i+1)});raw.push({name:'out'+i+':B',t:hi+109n*BigInt(i+1)})}
 }
 for(let i=0;i+1<ms.length;i++){let flip=choices>>i&1;Eraw.push([['out'+i+':A','in'+(i+1)+':'+(flip?'A':'B')],-1,2*i]);Eraw.push([['out'+i+':B','in'+(i+1)+':'+(flip?'B':'A')],-1,2*i+1])}
 raw.sort((a,b)=>a.t<b.t?-1:1);let index=new Map(raw.map((x,i)=>[x.name,i]));
 Eraw=Eraw.map(([e,a,b])=>({e:e.map(x=>index.get(x)),a,b})).sort((x,y)=>x.e[0]-y.e[0]);let E=Eraw.map(x=>x.e),t=raw.map(x=>x.t),r=E.length;let gset=arrangementsGeneral(E,t),g=gset.G[0],fixed=g.C.map(([i,j])=>Eraw[i].a>=0&&Eraw[i].a===Eraw[j].a?+(Eraw[i].b===0&&Eraw[j].b===2):null),F=fixed.map((x,i)=>x===null?i:-1).filter(i=>i>=0),s=fixed.slice(),tri=gset.tri,checks=0,valid=0,first=null;
 for(let z=0;z<1<<F.length;z++){for(let k=0;k<F.length;k++)s[F[k]]=z>>k&1;
  if(tri.some(T=>{let [a,b,c]=[T[0][1],T[0][2],T[1][2]].map(i=>s[i]);return(a^b^c)&&!(a===0&&b===1&&c===0)}))continue;checks++;
  let q=learned(r,g,s);if(!q.self.length){valid++;let z=uniformCut(E,g,s,tri);if(z.c===null){first={s:s.slice(),H:q.H,z};break}}
 }
 let adj=Array.from({length:r},()=>[]);for(let [i,j] of g.C){adj[i].push(j);adj[j].push(i)}
 function components(skip){let S=new Set([skip]),c=0;for(let i=0;i<r;i++)if(!S.has(i)){c++;let Q=[i];S.add(i);for(let h=0;h<Q.length;h++)for(let v of adj[Q[h]])if(!S.has(v)){S.add(v);Q.push(v)}}return c}
 let articulation=Array.from({length:r},(_,i)=>i).filter(i=>components(i)>1);
 return {choices,r,Eraw,g,t:t.map(String),F:F.length,checks,valid,first,articulation,connected:components(-1)===1,layouts:gset.G.length}
}


function phaseConnected(stock){
 let odd=stock.odd;if(!odd.length)return false;let S=new Set(odd[0].strands),old=-1;
 while(old!==S.size){old=S.size;for(let t of odd)if(t.strands.some(i=>S.has(i)))for(let i of t.strands)S.add(i)}
 return odd.every(t=>t.strands.every(i=>S.has(i)))
}
function moduleOddLink(gaps=[1,3]){let M=loadHack(),ms=[0,0,1,1],raw=[],Eraw=[];
 for(let i=0;i<ms.length;i++){let T=M[ms[i]].map(BigInt).map(t=>1000000000000n*BigInt(i)+1000000n*t);
  for(let j=0;j<6;j++)raw.push({name:'m'+i+':'+j,t:T[j]});for(let j=0;j<3;j++)Eraw.push([['m'+i+':'+j,'m'+i+':'+(j+3)],i,j]);
  let [l,h]=gaps;if(i>0)raw.push({name:'b'+(i-1)+':1',t:(T[l]+T[l+1])/2n+17n*BigInt(i)});
  if(i+1<ms.length)raw.push({name:'b'+i+':0',t:(T[h]+T[h+1])/2n+23n*BigInt(i+1)})
 }
 for(let i=0;i+1<ms.length;i++)Eraw.push([['b'+i+':0','b'+i+':1'],-1,i]);
 raw.sort((a,b)=>a.t<b.t?-1:1);let index=new Map(raw.map((x,i)=>[x.name,i]));Eraw=Eraw.map(([e,a,b])=>({e:e.map(x=>index.get(x)),a,b})).sort((x,y)=>x.e[0]-y.e[0]);let E=Eraw.map(x=>x.e),t=raw.map(x=>x.t),r=E.length;let gset=arrangementsGeneral(E,t),g=gset.G[0],fixed=g.C.map(([i,j])=>Eraw[i].a>=0&&Eraw[i].a===Eraw[j].a?+(Eraw[i].b===0&&Eraw[j].b===2):null),F=fixed.map((x,i)=>x===null?i:-1).filter(i=>i>=0),s=fixed.slice(),tri=gset.tri,checks=0,valid=0,oddConnected=0,first=null;
 for(let z=0;z<1<<F.length;z++){for(let k=0;k<F.length;k++)s[F[k]]=z>>k&1;if(tri.some(T=>{let [a,b,c]=[T[0][1],T[0][2],T[1][2]].map(i=>s[i]);return(a^b^c)&&!(a===0&&b===1&&c===0)}))continue;checks++;let v=learned(r,g,s);if(v.self.length)continue;valid++;
  let u=uniformCut(E,g,s,tri);ck(u.c===null);if(!phaseConnected(u))continue;oddConnected++;if(!first)first={s:s.slice(),H:v.H,odd:u.odd};
 }return {gaps,r,Eraw,g,t:t.map(String),F:F.length,checks,valid,oddConnected,first,layouts:gset.G.length};
}

function fullIdeal(r){let E=Array.from({length:r},(_,i)=>[i,i+r]),{G,links,tri}=arrangementsGeneral(E,prepare(2*r).t),st={r,layouts:G.length,fibers:0,nodes:0,edges:0,paths:0,maxDistance:0,nonPrincipal:0,first:null};let masks=G.map(g=>tri.reduce((x,T,j)=>x+2**j*(g.L[T[0][0]].indexOf(T[0][1])>g.L[T[0][0]].indexOf(T[0][2])?1:0),0)),pop=x=>{let c=0;for(;x;x&=x-1)c++;return c},full=2**tri.length-1;
 enumerateSign(r,s=>{let D=parseSigns(r,s);if(!D.bal&&!D.rect)return;for(let chi=0;chi<(D.bal?1:2);chi++){let ids=G.map((g,i)=>[g,i]).filter(([g])=>mode(r,g,s,D)===chi).map(([g,i])=>i),I=new Set(ids);if(!ids.length)throw Error();
  let shift=!D.bal&&D.W.length?D.X.length:0,mask=tri.reduce((z,T,k)=>z+2**k*(T.filter(x=>x[0]<shift).length%2),0),target=D.bal?0:chi^(shift?1:0),norm=m=>m^mask^(target?full:0),N=ids.map(i=>norm(masks[i])),ext=ids.find(i=>norm(masks[i])===0);ck(ext!==undefined,'canonical extreme');st.fibers++;st.nodes+=ids.length;
  let odd=tri.reduce((z,T,k)=>z+2**k*(s[T[0][1]]^s[T[0][2]]^s[T[1][2]]),0);for(let i=0;i<G.length;i++)ck(I.has(i)===!(norm(masks[i])&odd),'exact ideal');
  let U=N.reduce((a,b)=>a|b,0);if(!N.includes(U)){st.nonPrincipal++;if(!st.first)st.first={s,descriptor:D.d,masses:D.bal?null:[D.X.length,D.Y.length,D.Z.length,D.W.length],chi,shift,odd,normMasks:N,U}}
  let dist=new Int32Array(G.length).fill(-1),Q=[ext];dist[ext]=0;for(let h=0;h<Q.length;h++){let i=Q[h];for(let {to,edges} of links[i]){if(!I.has(to))continue;st.edges++;ck(!(s[edges[0]]^s[edges[1]]^s[edges[2]]),'even edge');if(dist[to]>=0||pop(norm(masks[to]))!==pop(norm(masks[i]))+1)continue;dist[to]=dist[i]+1;Q.push(to)}}ck(Q.length===ids.length,'monotone connectivity');for(let i of ids){ck(dist[i]===pop(norm(masks[i])));st.paths++;st.maxDistance=Math.max(st.maxDistance,dist[i]);}
 }});return st
}

function cubeTest(r){let E=Array.from({length:r},(_,i)=>[i,i+r]),{G,links,tri}=arrangementsGeneral(E,prepare(2*r).t),bits=G.map(g=>tri.reduce((x,T,j)=>x+((g.L[T[0][0]].indexOf(T[0][1])>g.L[T[0][0]].indexOf(T[0][2]))?2**j:0),0));let pop=n=>{let k=0;for(;n;n&=n-1)k++;return k};let cnt=0,first=null;
 for(let i=0;i<G.length&&!first;i++){let d=new Int32Array(G.length).fill(-1),Q=[i];d[i]=0;for(let p=0;p<Q.length;p++)for(let {to} of links[Q[p]])if(d[to]<0){d[to]=d[Q[p]]+1;Q.push(to)}
 for(let j=i+1;j<G.length;j++){cnt++;let want=pop(bits[i]^bits[j]);if(d[j]!==want){first={i,j,L1:G[i].L,L2:G[j].L,bit1:bits[i],bit2:bits[j],dist:d[j],hamming:want};break}}}
 return{r,diagrams:G.length,checked:cnt,first};
}

function canonicalStraight(){
 let R=[];for(let r of [3,4,6,12,25])for(let chi=0;chi<2;chi++){
  let t=[],C=100*r*r;for(let z of [0,1])for(let i=1;i<=r;i++){
   let disc=chi?5*i*i+4*C:4*C-3*i*i,root=(i+(z?1:-1)*Math.sqrt(disc))/2;
   t.push(BigInt(Math.round(root*1e9)));
  }ck(t.every((x,i)=>!i||t[i-1]<x),'convex endpoints');let g=arrangementT(t);ck(g,'generic straight extreme');
  let want=sorting(r,chi?A=>A.at(-1):A=>A[0]);ck(JSON.stringify(g.L)===JSON.stringify(want.L),'canonical straight order');
  let s=Array(g.C.length).fill(0),w=directedCounterRotation(2*r,{...g,sign:s},true,true);ck(!w.self.length&&w.learned.length===r*r);R.push({r,chi,t:t.map(String),paid:w.hidden,darts:w.darts,H:w.learned.length})
 }return R
}
function physicalModule(which,q){
 let g=q.g,s=which===0?q.s:q.first.s,H=which===0?q.q.H:q.first.H,r=g.E.length,w=directedCounterRotation(2*r,{...g,sign:s},true,true);
 let t=q.t.map(BigInt),seen=new Set;for(let [i,j] of g.C){let [a,b]=g.E[i],[c,d]=g.E[j],x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);ck(!seen.has(key),'generic physical crossing');seen.add(key)}
 ck(!w.self.length&&JSON.stringify(w.learned)===JSON.stringify(H),'literal physical agreement');return {paid:w.hidden,darts:w.darts,oldEdges:H.length,actualSelf:w.self,rotationAgrees:true,generic:seen.size}
}
function mainPhaseFiber(){let ideal=[3,4,5,6].map(fullIdeal),straight=canonicalStraight(),one=moduleCounter(),two=module2Counter(0),odd=moduleOddLink([1,1]);ck(one.z.c===null&&one.q.self.length===0);ck(two.first&&two.connected&&two.articulation.length===0);ck(odd.first&&phaseConnected({odd:odd.first.odd}));let modules=[{one,physical:physicalModule(0,one)},{two,physical:physicalModule(1,two)},{odd,physical:physicalModule(2,odd)}],cube=cubeTest(6);ck(cube.first&&cube.first.dist>cube.first.hamming);let fibers=[fiberTest(5),fiberTest(6,7)];ck(fibers.every(x=>!x.disconnected));return{ideal,straight,modules,cube,fibers}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(mainPhaseFiber()));
