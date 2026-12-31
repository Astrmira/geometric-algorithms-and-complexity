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


function rimCounter(order=0,mask=63){
 let labels=[],raw=[];for(let i=0;i<6;i++){labels.push('o'+i);let L=[];if(mask>>((i+1)%6)&1)L.push('s'+((i+1)%6));if(mask>>((i+5)%6)&1)L.push('e'+((i+5)%6));if(order>>i&1)L.reverse();labels.push(...L)}
 let index=new Map(labels.map((x,i)=>[x,i])),Eraw=[];for(let i=0;i<3;i++)Eraw.push({e:[index.get('o'+i),index.get('o'+(i+3))],core:i});for(let i=0;i<6;i++)if(mask>>i&1){let start=index.get('s'+i),end=index.get('e'+i);Eraw.push({e:[start,end].sort((a,b)=>a-b),connector:i,start,end})}Eraw.sort((a,b)=>a.e[0]-b.e[0]);let E=Eraw.map(q=>q.e),r=E.length,t=prepare(2*r).t,gset=arrangementsGeneral(E,t),g=gset.G[0],T=Eraw.map((q,i)=>q.core===undefined?-1:i).filter(i=>i>=0);
 let cIndex=gset.links[0].find(x=>x.triangle.every(i=>T.includes(i)));if(!cIndex)return {order,mask,r,noEmpty:true};
 let h=gset.G[cIndex.to],fix=g.C.map(([i,j],k)=>{
  let a=Eraw[i],b=Eraw[j];if(a.core!==undefined&&b.core!==undefined)return +(a.core===0&&b.core===2);
  if(a.core===undefined&&b.core===undefined)return null;
  let u=a.core!==undefined?a:b,v=a.core!==undefined?b:a,arm=[v.connector,(v.connector+1)%6].find(x=>x%3===u.core);ck(arm!==undefined,'radial arm');
  let dc=+(arm>=3),dv=+(v.start!==v.e[0]);return dc^dv^(arm===v.connector?0:1)
 }),F=fix.map((v,i)=>v===null?i:-1).filter(i=>i>=0),s=fix.slice(),st={order,mask,r,cross:g.C.length,free:F.length,layouts:gset.G.length,both:0,best:null,equal:null};
 for(let z=0;z<1<<F.length;z++){for(let i=0;i<F.length;i++)s[F[i]]=z>>i&1;let a=learned(r,g,s),b=learned(r,h,s);if(a.self.length||b.self.length)continue;st.both++;let A=new Set(a.H.map(e=>e.join())),B=new Set(b.H.map(e=>e.join())),diff=[...A].filter(e=>!B.has(e)).length+[...B].filter(e=>!A.has(e)).length;
 if(!st.best||diff<st.best.diff)st.best={s:s.slice(),diff,A:a.H.length,B:b.H.length};if(diff===0){st.equal={g,h,s:s.slice(),H:a.H,labels,t:t.map(String)};break}}
 return st
}


function rimGeometry(n){
 const R=1000000000,delta=Math.PI/(5*n),P=new Map,old=[],E=[],types=[],outer=[];
 const point=(a,scale=10n)=>{let x=BigInt(Math.round(R*Math.cos(a))),y=BigInt(Math.round(R*Math.sin(a)));return{x:scale*x,y:scale*y}};
 for(let i=0;i<n;i++){let a=2*Math.PI*i/n;for(let [name,b]of [['o'+i,a],['s'+i,a-delta*(0.71+0.17*i/n)],['e'+((i+n-1)%n),a+delta*(1.19+0.13*i/n)]])P.set(name,point(b));P.set('p'+i,point(a,1n));}
 for(let i=0;i<n;i++){outer.push('o'+i,'e'+((i+n-1)%n),'s'+((i+1)%n));types.push(i,i,(i+1)%n);}
 for(let i=0;i<n;i++)E.push({a:'o'+i,b:'p'+i,type:i,radial:true});
 for(let i=0;i<n;i++)E.push({a:'s'+i,b:'e'+i,type:i,radial:false});
 const sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y}),cross=(a,b)=>a.x*b.y-a.y*b.x,ea=E.map(e=>P.get(e.a)),dv=E.map((e,i)=>sub(P.get(e.b),ea[i]));
 function frac(a,b){if(b<0n){a=-a;b=-b}let x=a<0n?-a:a,y=b;while(y){let z=x%y;x=y;y=z}return[a/x,b/x]}
 const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0};
 let X=[],L=E.map(()=>[]),seen=new Set;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
  let den=cross(dv[i],dv[j]);if(!den)continue;let d=sub(ea[j],ea[i]),u=frac(cross(d,dv[j]),den),v=frac(cross(d,dv[i]),den);
  if(u[0]<=0n||u[0]>=u[1]||v[0]<=0n||v[0]>=v[1])continue;let x=frac(ea[i].x*u[1]+dv[i].x*u[0],u[1]),y=frac(ea[i].y*u[1]+dv[i].y*u[0],u[1]),key=x.join('/')+':'+y.join('/');ck(!seen.has(key),'generic rim crossings');seen.add(key);
  let sign;if(i<n){ck(j>=n&&(i===j-n||i===(j-n+1)%n),'rim radial pattern');sign=+(i!==(j-n));}else{ck((j-i===1)||(j-i===n-1),'rim connector pattern');sign=1}
  let k=X.length;X.push({i,j,sign,x:x.map(String),y:y.map(String)});L[i].push({k,t:u});L[j].push({k,t:v});
 }
 ck(X.length===3*n,'rim crossing count');L=L.map(A=>A.sort((a,b)=>cmp(a.t,b.t)).map(z=>z.k));
 for(let i=0;i<n;i++){ck(L[i].length===2&&L[i+n].length===4,'marker count');let Q=L[i+n],other=k=>X[k].i===i+n?X[k].j:X[k].i;
  ck(new Set(Q.slice(0,2).map(other)).size===2&&Q.slice(0,2).map(other).includes(i)&&Q.slice(0,2).map(other).includes(n+(i+n-1)%n),'input half markers');
  ck(Q.slice(2).map(other).includes((i+1)%n)&&Q.slice(2).map(other).includes(n+(i+1)%n),'output half markers');
 }
 // Verify strict convexity of the outer integer rounded points.
 for(let i=0;i<outer.length;i++){let a=P.get(outer[i]),b=P.get(outer[(i+1)%outer.length]),c=P.get(outer[(i+2)%outer.length]);ck(cross(sub(b,a),sub(c,b))>0n,'outer convex');}
 return {P,outer,types,E,X,L,dv};
}
function physicalAudit(comp,match,rot,old,ring,expected=null){
 const mate=new Map;for(let [a,b] of match){ck(!mate.has(a)&&!mate.has(b));mate.set(a,b);mate.set(b,a)}for(let x of old){ck(!mate.has(x));mate.set(x,'z:'+x);mate.set('z:'+x,x)}
 let O=new Map;function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let[a,b]of comp){ck(mate.has(a)&&mate.has(b),'endpoint mate');arc(a,mate.get(b));arc(b,mate.get(a))}
 let H=[],self=[];for(let i=0;i<old.length;i++){let Q=[old[i]],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}if(S.has(mate.get(old[i])))self.push(i);for(let j=i+1;j<old.length;j++)if(S.has(mate.get(old[j])))H.push([i,j]);}
 if(expected){ck(!self.length,'graft self');ck(JSON.stringify(H)===JSON.stringify(expected),'graft support')}
 let seen=new Set,darts=0,F=[];for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w]?.includes(v),'twin dart');darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j),'face walk');seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(comp.length+match.length+ring.length),'edge count');ck(Object.keys(rot).length-darts/2+F.length===2,'plane Euler');ck(F.some(Z=>Z.length===ring.length&&Z.every(v=>ring.includes(v))),'fixed outer ring');
 return {H,self,darts,faces:F.length,paid:match.length,vertices:Object.keys(rot).length}
}
function rimGraft(base){
 let n=base.old.length,R=rimGeometry(n),outer=R.outer,types=R.types,old=outer.map(x=>'o:'+x),comp=[],match=[],rot={},rename=new Map(base.old.map((v,i)=>[v,'p:'+i+':0'])),ran=x=>rename.get(x)||x;
 for(let [a,b] of base.comp)comp.push([ran(a),ran(b)]);for(let [a,b] of base.match)match.push([a,b]);
 for(let [v,A] of Object.entries(base.rot)){rot[ran(v)]=A.map(ran);if(rename.has(v)){let i=base.old.indexOf(v);rot[ran(v)].push('p:'+i+':1');match.push(['p:'+i+':0','p:'+i+':1']);}}
 const literal=(k,d)=>'r:'+k+':'+d,sd=(i,k)=>R.X[k].i===i?0:R.X[k].sign;
 let arms=Array.from({length:R.X.length},()=>[]),outNeighbor=new Map,pNeighbor=new Map;
 R.E.forEach((e,i)=>{
  let Z=[{name:'o:'+e.a},...R.L[i].map(k=>({name:literal(k,sd(i,k)),k})),{name:e.radial?'p:'+e.type+':0':'z:o:'+e.b}];
  let neg=v=>v.k!==undefined?literal(v.k,sd(i,v.k)^1):v.name.startsWith('p:')?v.name.slice(0,-1)+'1':v.name.slice(2); // last old sink z:o:...
  for(let j=1;j<Z.length;j++){let a=Z[j-1].name,b=neg(Z[j]);comp.push([a,b]);
   if(j===1)outNeighbor.set(a,b);
   if(j===Z.length-1){if(e.radial)pNeighbor.set(e.type,a);else outNeighbor.set(b,a)}
   if(j>1)arms[Z[j-1].k].push({d:sd(i,Z[j-1].k),neighbor:b,v:R.dv[i]});
   if(j<Z.length-1)arms[Z[j].k].push({d:sd(i,Z[j].k)^1,neighbor:a,v:{x:-R.dv[i].x,y:-R.dv[i].y}});
  }
 });
 const half=v=>v.y>0n||(v.y===0n&&v.x>=0n)?0:1,ang=(a,b)=>{let h=half(a.v)-half(b.v);if(h)return h;let x=a.v.x*b.v.y-a.v.y*b.v.x;return x>0n?-1:x<0n?1:0};
 for(let k=0;k<arms.length;k++){let A=arms[k].sort(ang),i=A.findIndex((x,i)=>x.d===0&&A[(i+3)%4].d===1);ck(i>=0&&A.length===4);let B=A.slice(i).concat(A.slice(0,i));ck(B[0].d===0&&B[1].d===0&&B[2].d===1&&B[3].d===1,'split contiguous rim');for(let d=0;d<2;d++)rot[literal(k,d)]=B.filter(x=>x.d===d).map(x=>x.neighbor).concat(literal(k,d^1));match.push([literal(k,0),literal(k,1)])}
 for(let i=0;i<n;i++)rot['p:'+i+':1']=['p:'+i+':0',pNeighbor.get(i)];
 let ring=[];for(let i=0;i<old.length;i++){let a=old[i],b=old[(i+1)%old.length],v='bd:'+i,prev='bd:'+((i+old.length-1)%old.length);rot[a]=[prev,v,outNeighbor.get(a)];rot[v]=[a,b];ring.push(a,v)}
 let Hbase=new Set(base.H.map(e=>e.join())),wanted=[];for(let i=0;i<old.length;i++)for(let j=i+1;j<old.length;j++){let a=types[i],b=types[j];if(a!==b&&(Math.abs(a-b)===1||Math.abs(a-b)===n-1||Hbase.has([Math.min(a,b),Math.max(a,b)].join())))wanted.push([i,j])}
 let audit=physicalAudit(comp,match,rot,old,ring,wanted);ck(audit.paid===base.match.length+4*n,'paid overhead');
 return{n,old:old.length,basePaid:base.match.length,baseEdges:base.H.length,added:4*n,paid:audit.paid,outerEdges:audit.H.length,darts:audit.darts,faces:audit.faces,crossings:R.X.length,baseOldFans:base.old.map(v=>base.rot[v].length),outerGroups:types};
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
function exactStraightNeutral(){
 const macros=[[18,143,244,357,486,671],[2,167,172,249,346,491]],labels=[],Eraw=[];
 for(let i=0;i<6;i++)labels.push('s'+i,'o'+i,'e'+((i+5)%6));let ix=new Map(labels.map((x,i)=>[x,i]));
 for(let i=0;i<3;i++)Eraw.push({e:[ix.get('o'+i),ix.get('o'+(i+3))],core:i});
 for(let i=0;i<6;i++){let start=ix.get('s'+i),end=ix.get('e'+i);Eraw.push({e:[start,end].sort((a,b)=>a-b),connector:i,start,end})}
 Eraw.sort((a,b)=>a.e[0]-b.e[0]);let E=Eraw.map(x=>x.e),r=E.length,H=null,rec=[];
 for(let chi=0;chi<2;chi++){let good=null;for(let trial=0;trial<100&&!good;trial++){
  let t=macros[chi].flatMap(x=>[BigInt(x)*1000000000n-BigInt(1+rnd(100000)),BigInt(x)*1000000000n,BigInt(x)*1000000000n+BigInt(1+rnd(100000))]);let g=arrangementsGeneral(E,t).G[0],seen=new Set,ok=true;
  for(let [i,j] of g.C){let [a,b]=E[i],[c,d]=E[j],x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key)){ok=false;break}seen.add(key)}
  if(ok)good={t,g}
 }ck(good);let {t,g}=good,s=g.C.map(([i,j])=>{let a=Eraw[i],b=Eraw[j];if(a.core!==undefined&&b.core!==undefined)return +(a.core===0&&b.core===2);if(a.core===undefined&&b.core===undefined)return 1^(a.start!==a.e[0]?1:0)^(b.start!==b.e[0]?1:0);let u=a.core!==undefined?a:b,v=a.core!==undefined?b:a,arm=[v.connector,(v.connector+1)%6].find(x=>x%3===u.core);ck(arm!==undefined);return +(arm>=3)^+(v.start!==v.e[0])^(arm===v.connector?0:1)});
 let w=directedCounterRotation(2*r,{...g,sign:s},true,true);ck(!w.self.length);let types=labels.map((x,i)=>Math.floor(i/3)),want=[];for(let i=0;i<2*r;i++)for(let j=i+1;j<2*r;j++)if(types[i]!==types[j])want.push([i,j]);ck(JSON.stringify(w.learned)===JSON.stringify(want),'straight neutral exact H');if(H)ck(JSON.stringify(H)===JSON.stringify(w.learned));else H=w.learned;
 let T=Eraw.map((x,i)=>x.core!==undefined?i:-1).filter(i=>i>=0),[u,v,wc]=T,find=(a,b)=>g.C.findIndex(e=>e[0]===a&&e[1]===b),ch=+(g.L[u].indexOf(find(u,v))>g.L[u].indexOf(find(u,wc)));ck(ch===chi,'opposite actual core chiralities');rec.push({chi,g,s,t:t.map(String),darts:w.darts,paid:w.hidden,H:w.learned.length});
 }ck(JSON.stringify(rec[0].s)===JSON.stringify(rec[1].s)&&JSON.stringify(rec[0].g.C)===JSON.stringify(rec[1].g.C),'same signed crossing pairing');return{labels,Eraw,rec,H}
}


function rimControls(){let R=[],st={tree:0,chord:0,baseOldMulti:0,basePaid:0,addedPaid:0,old:0,oldEdges:0,darts:0,faces:0,baseEdges:0,stocks:[]};function one(kind,B){let q=rimGraft(B);st[kind]++;st.baseOldMulti+=q.baseOldFans.filter(x=>x>1).length;for(let k of ['basePaid','old','baseEdges','darts','faces'])st[k]+=q[k];st.addedPaid+=q.added;st.oldEdges+=q.outerEdges;st.stocks.push({kind,...q})}
 for(let n=6;n<=23;n++)for(let i=0;i<4;i++)one('tree',treeBase(n,1+rnd(n+2)));
 for(let n=6;n<=16;n++)for(let i=0;i<4;i++){let m=3+rnd(Math.floor(n*n/4)-2);one('chord',chordBase(n,m,i%2))}
 return st}

function neutralDirect(){let R=[],best=null;for(let i=0;i<64;i++){let q=rimCounter(i);R.push({order:i,noEmpty:!!q.noEmpty,both:q.both||0,bestDiff:q.best?.diff??null});if(q.equal){ck(!best);best=q.equal}}ck(best&&R.filter(q=>q.both).length===1);let X=[best.g,best.h].map(g=>{let w=directedCounterRotation(2*g.E.length,{...g,sign:best.s},true,true);ck(!w.self.length&&JSON.stringify(w.learned)===JSON.stringify(best.H));return {paid:w.hidden,darts:w.darts,H:w.learned.length}});let t=best.t.map(BigInt),seen=new Set;for(let [i,j] of best.g.C){let [a,b]=best.g.E[i],[c,d]=best.g.E[j],x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);ck(!seen.has(key));seen.add(key)}return{R,best,rotation:X,initialGeneric:seen.size}}
function mainRim(){let direct=neutralDirect(),straight=exactStraightNeutral(),general=rimControls();return {direct,straight,general}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(mainRim()));
