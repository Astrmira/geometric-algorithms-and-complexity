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


function arrangementT(t){let r=t.length/2,E=Array.from({length:r},(_,i)=>[i,i+r]),C=[],L=E.map(()=>[]),seen=new Set;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){let a=i,b=i+r,c=j,d=j+r,x=frac(t[a]*t[b]-t[c]*t[d],t[a]+t[b]-t[c]-t[d]),y=sub(mul(frac(t[a]+t[b]),x),frac(t[a]*t[b])),key=fmt(x)+':'+fmt(y);if(seen.has(key))return null;seen.add(key);let k=C.length;C.push([i,j]);L[i].push({k,x});L[j].push({k,x})}return {E,C,L:L.map(A=>A.sort((a,b)=>cmp(a.x,b.x)).map(z=>z.k))}}

function rectSigns(masses){let [a,b,c,d=0]=masses,r=a+b+c+d,s=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)s.push(+(i<a+b&&j>=a+b&&!(i>=a&&j<a+b+c)));return s}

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


function adjacentChordBase(n,E){
 let C=[],L=E.map(()=>[]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)ck(!cross(...E[i],...E[j]),'outerplanar base');
 let w=directedCounterRotation(n,{E,C,L,sign:[]},true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}
}


function crownOrders(n){let count=0,valid=0,first=null,seen=0;let A=Array.from({length:n},(_,i)=>i),B=A.slice();
 function perm(X,cb){if(!X.length){cb([]);return}for(let i=0;i<X.length;i++)perm(X.filter((_,j)=>j!==i),L=>cb([X[i],...L]))}
 function positions(){let out=[];function g(i,a){if(a.length===n){out.push(a);return}for(let j=i;j<2*n;j++)g(j+1,a.concat(j))}g(1,[0]);return out}
 let AP=positions();for(let apos of AP){let S=new Set(apos),bp=Array.from({length:2*n},(_,i)=>i).filter(i=>!S.has(i));perm(B,bperm=>{count++;let posB=Array(n);bperm.forEach((b,i)=>posB[b]=bp[i]);let ok=true;
 // Missing pair i,i; demands from a_i to b_j and a_k to b_i cannot cross, j,k!=i.
 outer:for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(j!==i)for(let k=0;k<n;k++)if(k!==i&&cross(apos[i],posB[j],apos[k],posB[i])){ok=false;break outer}
 if(ok){valid++;if(!first)first={apos,posB}}
 })}return {n,count,valid,first}}


function tournamentProfiles(){
 let classes=[],pairs=[[0,1],[0,2],[1,2]];for(let z=0;z<8;z++){let out=[0,0,0];for(let k=0;k<3;k++){let[a,b]=pairs[k];if(z>>k&1)out[b]|=1<<a;else out[a]|=1<<b}classes.push(out.map((x,i)=>{let s=0;for(let v=0;v<8;v++)if(v>>i&1&&(v&~(x|1<<i))===0)s|=1<<v;return s}))}
 let profiles=new Map;for(let M=1;M<256;M++){let bits=0;for(let t=0;t<8;t++)if(classes[t].every(S=>M&S))bits|=1<<t;let size=0;for(let x=M;x;x&=x-1)size++;let z=profiles.get(bits);if(!z||z.size<size)profiles.set(bits,{bits,size,M})}
 return {classes,profiles:[...profiles.values()]}
}
function gapProduct(kmax=15){let {classes,profiles}=tournamentProfiles(),pow3=Array.from({length:8},(_,i)=>3**i),dp=new Map([[0,{product:1n,path:[]}]]),R=[];
 function extend(code,bits){let d=code;for(let i=0;i<8;i++)if(bits>>i&1){if(Math.floor(code/pow3[i])%3===2)return null;d+=pow3[i]}return d}
 for(let k=1;k<=kmax;k++){let next=new Map;for(let [z,v]of dp)for(let q of profiles){let w=extend(z,q.bits);if(w===null)continue;let p=v.product*BigInt(q.size),old=next.get(w);if(!old||old.product<p)next.set(w,{product:p,path:v.path.concat(q.M)})}dp=next;let best=[...dp.values()].reduce((a,b)=>b.product>a.product?b:a),T=1;if(k<=2){R.push({k,M:best.product.toString(),path:best.path});continue;}while((8n**BigInt(k))**BigInt(T)<=best.product**BigInt(T)*BigInt(k)**BigInt(k))T++;let l=3*T,exact=((1n<<BigInt(l))/BigInt(k))**BigInt(k)>best.product**BigInt(T)*(2n**BigInt(k*(l-3*T)));R.push({k,profileCount:profiles.length,states:dp.size,M:best.product.toString(),path:best.path,T,l,exact})}
 return {profiles,R}
}


function quadScores(){
 let {classes}=tournamentProfiles(),T=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]],score3=Array(256).fill(0);for(let M=0;M<256;M++)for(let t of classes)score3[M]+=+t.every(S=>S&M);
 let pop=x=>{let z=0;for(;x;x&=x-1)z++;return z},best=Array(33).fill(null);
 // Projection of every subset of 4-bit patterns to each triple.
 let pm=T.map(t=>Array.from({length:16},(_,x)=>1<<t.reduce((z,j,i)=>z+((x>>j&1)<<i),0)));
 for(let M=1;M<65536;M++){let s=0;for(let p of pm){let Q=0;for(let v=0;v<16;v++)if(M>>v&1)Q|=p[v];s+=score3[Q]}let z=pop(M);if(!best[s]||best[s].size<z)best[s]={size:z,M}}
 let R=[];for(let k=3;k<=16;k++){let dp=Array(65).fill(null);dp[0]={p:1n,path:[]};for(let j=0;j<k;j++){let next=Array(65).fill(null);for(let s=0;s<=64;s++)if(dp[s])for(let t=0;t+s<=64&&t<=32;t++)if(best[t]){let p=dp[s].p*BigInt(best[t].size),old=next[s+t];if(!old||old.p<p)next[s+t]={p,path:dp[s].path.concat(t)}}dp=next}let x=dp.filter(Boolean).reduce((a,b)=>a.p>b.p?a:b),u=1;while((16n**BigInt(k))**BigInt(u)<=x.p**BigInt(u)*BigInt(k)**BigInt(k))u++;let l=4*u,exact=((1n<<BigInt(l))/BigInt(k))**BigInt(k)>x.p**BigInt(u);R.push({k,M:x.p.toString(),path:x.path,t:u,l,exact})}
 return {best,R}
}


function crownTop(){let A=[0,1,2],best=null,count=0,valid=0;
 function perm(X,cb){if(!X.length){cb([]);return}for(let i=0;i<X.length;i++)perm(X.filter((_,j)=>j!==i),L=>cb([X[i],...L]))}
 for(let a1=1;a1<7;a1++)for(let a2=a1+1;a2<7;a2++){let ap=[0,a1,a2],S=new Set(ap),bp=Array.from({length:7},(_,i)=>i).filter(i=>!S.has(i));perm([0,1,2,3],B=>{count++;let pos=Array(4);B.forEach((x,i)=>pos[x]=bp[i]);let ok=true;outer:for(let i=0;i<3;i++)for(let j=0;j<4;j++)if(j!==i)for(let k=0;k<3;k++)if(k!==i&&cross(ap[i],pos[j],ap[k],pos[i])){ok=false;break outer}if(ok){valid++;best={ap,pos}}})}
 return {count,valid,best}}
function wordInterleavings(a,b){let R=[];function go(A,i,j){if(i===a&&j===b){R.push(A);return}if(i<a)go(A.concat(i),i+1,j);if(j<b)go(A.concat(a+j),i,j+1)}go([],0,0);return R}
function forcedOppositeOrder(){let checks=0,valid=0,R=[];for(let x=1;x<=3;x++)for(let y=1;y<=3;y++)for(let z=1;z<=3;z++){let [A,B,C]=[wordInterleavings(x,y),wordInterleavings(x,z),wordInterleavings(y,z)],n=0,v=0;
 for(let a of A)for(let b of B)for(let c of C){checks++;n++;let ok=true;outer:for(let X=0;X<x;X++)for(let Y=0;Y<y;Y++)for(let Z=0;Z<z;Z++){
  let aa=a.indexOf(X)<a.indexOf(x+Y),bb=b.indexOf(X)<b.indexOf(x+Z),cc=c.indexOf(Y)<c.indexOf(y+Z);
  // At shared X, comparison on A vs B must be opposite. At Y, Y<X on A vs Y<Z on C opposite; at Z, Z<X on B vs Z<Y on C opposite.
  if(aa===bb||(!aa)===cc||(!bb)===(!cc)){ok=false;break outer}
 }if(ok){v++;valid++;let separate=(L,p)=>{let K=L.map(z=>z<p);return K.filter((v,i)=>i>0&&v!==K[i-1]).length===1};ck(separate(a,x)&&separate(b,x)&&separate(c,y),'complete interaction blocks')}
 }
 ck(v===2,'exact cyclic alternatives');R.push({x,y,z,orders:n,blockAlternatives:v});
 }return {checks,valid,R}}
function shatterCheck(n,H,A){let sets=Array.from({length:n},()=>new Set);for(let[a,b]of H){sets[a].add(b);sets[b].add(a)}let M=new Map;for(let x=0;x<n;x++){let mask=0;for(let j=0;j<A.length;j++)if(sets[x].has(A[j]))mask|=1<<j;if(!M.has(mask))M.set(mask,x)}ck(M.size===1<<A.length);return [...M.entries()].sort((a,b)=>a[0]-b[0])}
function physicalVC(){
 let B=adjacentChordBase(6,[[0,1],[1,2],[2,3],[3,4]]),q=auditBase(B),vc2={H:q.H,A:[1,3],patterns:shatterCheck(6,q.H,[1,3]),paid:q.paid,darts:q.darts};ck(!q.self.length);
 let P=new Map,comp=[],match=[],rot={},old=[],edge=(a,b,A)=>{A.push([a,b]);(rot[a]??=[]).push(b);(rot[b]??=[]).push(a)};
 for(let i=0;i<4;i++){P.set('v'+i,[200*i,-100]);old.push('v'+i);if(i<3){P.set('w'+i,[200*i+50,-100]);old.push('w'+i);P.set('p'+i,[200*i+200,0]);P.set('m'+i,[200*i+100,0]);P.set('u'+i,[200*i+10,-98]);P.set('z'+i,[200*i+30,-98]);edge('v'+i,'u'+i,comp);edge('u'+i,'z'+i,match);edge('z'+i,'w'+i,comp)}}
 P.set('isolated',[800,-100]);old.push('isolated');rot.isolated=[];
 for(let i=0;i<3;i++){edge('m'+i,'p'+i,match);edge('v'+i,'m'+i,comp);edge('v'+(i+1),'p'+i,comp);if(i<2)edge('p'+i,'m'+(i+1),comp)}
 for(let [v,A]of Object.entries(rot))A.sort((x,y)=>Math.atan2(P.get(x)[1]-P.get(v)[1],P.get(x)[0]-P.get(v)[0])-Math.atan2(P.get(y)[1]-P.get(v)[1],P.get(y)[0]-P.get(v)[0]));
 let all=comp.concat(match),orient=(a,b,c)=>{let A=P.get(a),B=P.get(b),C=P.get(c);return (B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])},inside=(a,b,c)=>{let A=P.get(a),B=P.get(b),C=P.get(c);return Math.min(A[0],B[0])<=C[0]&&C[0]<=Math.max(A[0],B[0])&&Math.min(A[1],B[1])<=C[1]&&C[1]<=Math.max(A[1],B[1])};for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){let[a,b]=all[i],[c,d]=all[j];if(new Set([a,b,c,d]).size!==4)continue;let x=orient(a,b,c),y=orient(a,b,d),z=orient(c,d,a),w=orient(c,d,b);ck(!(x*y<0&&z*w<0)&&!(x===0&&inside(a,b,c))&&!(y===0&&inside(a,b,d))&&!(z===0&&inside(c,d,a))&&!(w===0&&inside(c,d,b)),'actual integer drawing no nonincident contact')}let w=auditBase({old,comp,match,rot}),A=[0,2,4];ck(!w.self.length);let vc3={old,coords:[...P],rot,comp,match,H:w.H,A,patterns:shatterCheck(8,w.H,A),paid:w.paid,darts:w.darts};ck(w.H.length===9&&w.paid===6);return{vc2,vc3}
}
function vcThreshold(K){function sum(d){let c=1n,s=1n;for(let j=1;j<=K;j++){c=c*BigInt(d-j+1)/BigInt(j);s+=c}return s}
 let d=2*K+1;while((1n<<BigInt(d))<=BigInt(d)*(1n+sum(d)))d++;return{K,firstExcluded:d,bound:d-1,left:(1n<<BigInt(d)).toString(),right:(BigInt(d)*(1n+sum(d))).toString(),prevLeft:(1n<<BigInt(d-1)).toString(),prevRight:(BigInt(d-1)*(1n+sum(d-1))).toString()}
}
function mainVC(){let profiles=gapProduct(8),quads=quadScores(),order=forcedOppositeOrder(),crown=[3,4,5,6].map(crownOrders),top=crownTop(),physical=physicalVC(),threshold=[14,11].map(vcThreshold);ck(quads.R.find(x=>x.k===4).M==='9216');for(let v of profiles.profiles)ck(v.bits.toString(2).split('1').length-1>=2*(v.size-4));ck(top.valid===0&&crown[0].valid===1&&crown.slice(1).every(x=>x.valid===0));return {profiles,quads,order,crown,top,physical,threshold,support:supportControls()}}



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


function convertBase(n,G){let w=directedCounterRotation(n,G,true,true);ck(!w.self.length);let comp=w.D.map(([a,p,b,q])=>[a<n?'o'+a:'h'+a+':'+p,b<n?'o'+b:'h'+b+':'+q]),match=[],rot={},old=Array.from({length:n},(_,i)=>'o'+i);for(let i=0;i<n;i++)rot['o'+i]=w.rot['o'+i].slice(2);for(let i=n;i<n+w.hidden;i++){let a='h'+i+':0',b='h'+i+':1';match.push([a,b]);rot[a]=w.rot[a];rot[b]=w.rot[b]}return{old,comp,match,rot,H:w.learned}}


function nonbipBase(r,mass){let t=[],C=100*r*r;for(let z of[0,1])for(let i=1;i<=r;i++){let x=(i+(z?1:-1)*Math.sqrt(4*C-3*i*i))/2;t.push(BigInt(Math.round(x*1e9)))}let g=arrangementT(t);ck(g);return convertBase(2*r,{...g,sign:rectSigns(mass)})}



function axaxCheck(F){let count=0;for(let i=0;i<F.length;i++)for(let j=0;j<F.length;j++)if(i!==j){let Y=new Set(F[j]),X=F[i].filter(v=>!Y.has(v));for(let a=0;a<X.length;a++)for(let b=a+1;b<X.length;b++)for(let c=0;c<F[j].length;c++)for(let d=c+1;d<F[j].length;d++){ck(!cross(X[a],X[b],F[j][c],F[j][d]),'axax necessary');count++}}return count}
function outerSupport(n,F){let E=new Set,adds=0,cuts=0,key=(a,b)=>a<b?a+','+b:b+','+a,add=(a,b)=>{if(a!==b)E.add(key(a,b))};let range=Array.from({length:n},(_,i)=>i);
 function rec(V,G){if(V.length<2)return;for(let i=0;i<V.length;i++)add(V[i],V[(i+1)%V.length]);if(V.length<=3)return;let H=null,a=-1,b=-1;
  outer:for(let Q of G){if(Q.length<2)continue;let S=new Set(Q),runs=V.filter((v,i)=>S.has(v)&&!S.has(V[(i+V.length-1)%V.length])).length;if(runs<=1)continue;let pos=V.map((v,i)=>S.has(v)?i:-1).filter(i=>i>=0);for(let i=0;i<pos.length;i++){let u=pos[i],v=pos[(i+1)%pos.length],dist=(v-u+V.length)%V.length;if(dist>1&&dist<V.length-1){a=u;b=v;H=Q;break outer}}}
  if(!H)return;let u=V[a],v=V[b],i=Math.min(a,b),j=Math.max(a,b),L=V.slice(i,j+1),R=V.slice(j).concat(V.slice(0,i+1)),LS=new Set(L),RS=new Set(R);ck(L.length<V.length&&R.length<V.length,'strict polygon cut');
  for(let Q of G){let l=Q.some(x=>LS.has(x)&&x!==u&&x!==v),r=Q.some(x=>RS.has(x)&&x!==u&&x!==v);if(l&&r)ck(Q.includes(u)||Q.includes(v),'straddle endpoint axax');}
  add(u,v);cuts++;rec(L,G.map(Q=>Q.filter(x=>LS.has(x))));rec(R,G.map(Q=>Q.filter(x=>RS.has(x))));
 }
 rec(range,F);let edges=[...E].map(x=>x.split(',').map(Number)),adj=Array.from({length:n},()=>[]);for(let[a,b]of edges){adj[a].push(b);adj[b].push(a)}
 for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)ck(!cross(...edges[i],...edges[j]),'outerplane support chords');
 for(let Q of F)if(Q.length){let T=new Set(Q),V=[Q[0]],S=new Set(V);for(let i=0;i<V.length;i++)for(let w of adj[V[i]])if(T.has(w)&&!S.has(w)){S.add(w);V.push(w)}ck(V.length===Q.length,'range connected support')}
 return{edges,cuts,adj}
}
function weightedNet(n,F,S,k,W){if(!n)return[];if(n<=2)return Array.from({length:n},(_,i)=>i);
 let E=S.edges.map(e=>e.slice()),key=(a,b)=>a<b?a+','+b:b+','+a,K=new Set(E.map(e=>e.join()));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!K.has(key(a,b))&&!E.some(e=>cross(a,b,...e))){E.push([a,b]);K.add(key(a,b))}
 let T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(K.has(key(a,b))&&K.has(key(a,c))&&K.has(key(b,c)))T.push([a,b,c]);ck(T.length===n-2,'polygon triangulation bags');
 let Adj=T.map(()=>[]);for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(T[i].filter(v=>T[j].includes(v)).length===2){Adj[i].push(j);Adj[j].push(i)}
 let total=W.reduce((a,b)=>a+b,0),assigned=Array(T.length).fill(0);for(let v=0;v<n;v++){let i=T.findIndex(Q=>Q.includes(v));ck(i>=0);assigned[i]+=W[v]}
 let marked=new Set,visited=new Set;function dfs(i,p){ck(!visited.has(i));visited.add(i);let z=assigned[i];for(let j of Adj[i])if(j!==p)z+=dfs(j,i);if(z*k>=total){marked.add(i);return 0}return z}dfs(0,-1);ck(visited.size===T.length&&marked.size<=k);
 let net=new Set([...marked].flatMap(i=>T[i]));ck(net.size<=3*k);let unseen=new Set(Array.from({length:n},(_,i)=>i).filter(i=>!net.has(i)));while(unseen.size){let v=unseen.values().next().value,Q=[v],mass=0;unseen.delete(v);for(let i=0;i<Q.length;i++){mass+=W[Q[i]];for(let j of S.adj[Q[i]])if(unseen.has(j)){unseen.delete(j);Q.push(j)}}ck(mass*k<total,'support component strict light')}
 for(let A of F)if(A.reduce((x,v)=>x+W[v],0)*k>=total)ck(A.some(v=>net.has(v)),'strong weighted net exact');return [...net]
}
function supportControls(){let st={stocks:0,primal:0,dual:0,nonbipGround:0,axaxChecks:0,intersectionChecks:0,supportEdges:0,cuts:0,weightedNets:0,netPoints:0,heavyRanges:0,codegreeTests:0,first:null,all:[]};
 function one(kind,B){let n=B.old.length,adj=Array.from({length:n},()=>new Set);for(let[a,b]of B.H){adj[a].add(b);adj[b].add(a)}let ord=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=rnd(i+1);[ord[i],ord[j]]=[ord[j],ord[i]]}let A=[];for(let x of ord)if(A.every(y=>!adj[x].has(y)))A.push(x);A.sort((a,b)=>a-b);let C=ord.filter(x=>!A.includes(x)).sort((a,b)=>a-b);if(!C.length)return;st.stocks++;st.nonbipGround+=+C.some(x=>C.some(y=>adj[x].has(y)));let primal=C.map(x=>A.map((y,i)=>adj[x].has(y)?i:-1).filter(i=>i>=0)),dual=A.map(x=>C.map((y,i)=>adj[x].has(y)?i:-1).filter(i=>i>=0));let row={kind,A,C,H:B.H};
 for(let [side,F,m]of [['primal',primal,A.length],['dual',dual,C.length]]){st[side]++;st.axaxChecks+=axaxCheck(F);let S=outerSupport(m,F);st.supportEdges+=S.edges.length;st.cuts+=S.cuts;let cmax=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)cmax=Math.max(cmax,F.filter(Q=>Q.includes(i)&&Q.includes(j)).length);let E=F.reduce((a,Q)=>a+Q.length,0);ck(E<=F.filter(Q=>Q.length).length+cmax*S.edges.length,'support incidence');st.codegreeTests++;let nets=[];
  for(let k of [2,3,5,7]){let W=Array.from({length:m},()=>rnd(13));if(W.every(x=>!x))W[0]=1;let N=weightedNet(m,F,S,k,W),total=W.reduce((a,b)=>a+b,0);st.weightedNets++;st.netPoints+=N.length;st.heavyRanges+=F.filter(Q=>Q.reduce((a,v)=>a+W[v],0)*k>=total).length;nets.push({k,W,N})}
  row[side]={F,support:S.edges,nets};
 }
 for(let i=0;i<primal.length;i++)for(let j=i+1;j<primal.length;j++)if(!primal[i].some(x=>primal[j].includes(x)))for(let a=0;a<primal[i].length;a++)for(let b=a+1;b<primal[i].length;b++)for(let c=0;c<primal[j].length;c++)for(let d=c+1;d<primal[j].length;d++){ck(!cross(primal[i][a],primal[i][b],primal[j][c],primal[j][d]),'strong intersection property');st.intersectionChecks++}
 if(!st.first&&row.primal.support.some(e=>Math.abs(e[0]-e[1])>1&&Math.abs(e[0]-e[1])!==A.length-1))st.first=row;st.all.push({kind,n,a:A.length,c:C.length,primalEdges:row.primal.support.length,dualEdges:row.dual.support.length});
 }
 for(let n=4;n<=18;n++)for(let i=0;i<5;i++){one('tree',treeBase(n,1+rnd(n)));one('chord',chordBase(n,Math.min(22,Math.floor(n*n/4)),i%2))}
 for(let r=3;r<=10;r++)one('nonbip',nonbipBase(r,[1,r-2,1]));return st
}

if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(mainVC()));
