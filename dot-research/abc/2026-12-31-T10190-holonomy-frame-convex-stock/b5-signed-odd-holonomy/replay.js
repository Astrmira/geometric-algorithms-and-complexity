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





function stock(seq,m,d=5,tries=50){
 let p=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>false)),k=0;
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++,k++)p[i][j]=p[j][i]=!!(m>>k&1);
 function relation(i,j){let a=seq[i],b=seq[j];if(i===j)return 0;if(a<d&&b<d)return +p[a][b];if(a>=d&&b>=d)return -1;if(a>=d)[a,b]=[b,a];return (b-d)>>a&1}
 let n=seq.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(relation(i,j)===1)E.push([i,j]);
 let C=[],choice=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){
 let[a,b]=E[i],[c,d]=E[j],yes=[0,1].filter(s=>s?relation(a,c)!==0&&relation(b,d)!==0:relation(a,d)!==0&&relation(b,c)!==0);if(!yes.length)return {bad:"local"};
 C.push([i,j]);choice.push(yes);
 }
 let stats={tried:0,self:0,extra:0,fail:0},out=null;
 for(let t=0;t<tries;t++){
 let M=prepare(n),L=E.map(()=>[]);for(let i=0;i<C.length;i++){let [a,b]=C[i],p=cp(M,...E[a],...E[b]);L[a].push({k:i,p});L[b].push({k:i,p})}
 L=L.map(A=>A.sort((a,b)=>cmp(a.p.x,b.p.x)).map(x=>x.k));
 let sign=choice.map(x=>x[rnd(x.length)]);stats.tried++;let w=directedCounterRotation(n,{E,C,L,sign},true,true);if(!w.ok){stats.fail++;continue;}if(w.self.length){stats.self++;continue;}if(w.learned.some(([a,b])=>relation(a,b)===0)){stats.extra++;continue;}
 out={seq,m,d,t:M.t.map(String),E,C,L,sign,w};break;
 }
 return {stats,crosses:C.length,ambig:choice.filter(x=>x.length>1).length,out};
}

function tripleObstruction(seq,d=3){let C=seq.filter(x=>x>=d),P=new Map(seq.map((v,i)=>[v,i])),E=C.map(x=>Array.from({length:d},(_,i)=>i).filter(a=>(x-d)>>a&1).map(a=>[a,x]));let found=[];for(let a of E[0])for(let b of E[1])for(let c of E[2]){let z=[a,b,c];if(new Set(z.map(e=>e[0])).size!==3||!cross(...a.map(v=>P.get(v)),...b.map(v=>P.get(v)))||!cross(...a.map(v=>P.get(v)),...c.map(v=>P.get(v)))||!cross(...b.map(v=>P.get(v)),...c.map(v=>P.get(v))))continue;let six=seq.filter(v=>z.flat().includes(v)),type=six.map(v=>v<d?0:1);if(!type.every((v,i)=>v!==type[(i+1)%six.length]))found.push(z)}return found;}
function census3(){let st={orders:0,localBad:0,tripleBad:0,survived:0,physical:0,unknown:[],obstructions:[],witnesses:[]};function go(S,L){if(!L.length){if(S.indexOf(1)>S.indexOf(2))return;st.orders++;let q=stock(S,7,3,0);if(q.bad){st.localBad++;return;}let tr=tripleObstruction(S);if(tr.length){st.tripleBad++;st.obstructions.push({S,tr});return;}st.survived++;let r=stock(S,7,3,500);if(!r.out)st.unknown.push({S,r});else {st.physical++;st.witnesses.push(r.out)}return;}for(let v of L)go(S.concat(v),L.filter(x=>x!==v))};go([0],[1,2,6,8,9]);return st;}

function classifyLocal(seq,d=3){
 let n=seq.length,rel=(a,b)=>{let x=seq[a],y=seq[b];if(x<d&&y<d)return 1;if(x>=d&&y>=d)return -1;if(x>=d)[x,y]=[y,x];return (y-d)>>x&1},E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rel(i,j)===1)E.push([i,j]);
 let switches=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){
 let[a,b]=E[i],[c,f]=E[j],X=[[a,c],[b,f]],Y=[[a,f],[b,c]],test=Z=>Z.map(([x,y])=>rel(x,y)),x=test(X),y=test(Y);ck(x.every(v=>v!==0)||y.every(v=>v!==0));
 switches.push({i,j,demand:[E[i],E[j]],alternatives:[{pairs:X,status:x},{pairs:Y,status:y}]});
 }return{E,switches};
}
function cycleControls(){
 let rows=[];for(let r=3;r<=8;r++){let n=1<<r,count=0,one=0,other=0,selfOne=0,selfOther=0;
 for(let E=0;E<n;E++){if(E.toString(2).split('1').length%2!==0)continue; // odd number of negative epsilon
 for(let D=0;D<n;D++){count++;let e=i=>(E>>i)&1,d=i=>(D>>i)&1,mismatch=0;
  for(let i=0;i<r;i++)mismatch+=(d(i)^e(i)^d((i+1)%r));
  ck(mismatch%2===1);let adj=Array.from({length:6*r},()=>[]),neg=v=>v^1,arc=(x,y)=>{adj[x].push(y);adj[neg(y)].push(neg(x));},L=i=>2*i,R=i=>2*(r+i),meet=i=>2*(2*r+i);
  // At meeting p_i, P_i forward uses literal 0, while P_(i+1) forward uses epsilon_i.
  for(let i=0;i<r;i++){let prev=(i+r-1)%r,a=meet(prev)+e(prev),b=meet(i),Q=d(i)?[b,a]:[a,b];arc(L(i),Q[0]);arc(Q[0],Q[1]);arc(Q[1],neg(R(i)));}
  let self=false;for(let i=0;i<2*r&&!self;i++){let start=2*i,A=[start],seen=new Set(A);for(let v of A)for(let w of adj[v])if(!seen.has(w)){seen.add(w);A.push(w)}if(seen.has(start^1))self=true}
  if(mismatch===1){one++;ck(self,'one mismatch forces literal self');selfOne+=+self}else{other++;selfOther+=+self}
 }}rows.push({r,count,one,other,selfOne,selfOther})}return rows;
}
function endpointsControls(){let rows=[];for(let mask=0;mask<8;mask++){let starts=Array.from({length:3},(_,i)=>i+3*((mask>>i)&1)),type=Array.from({length:6},(_,i)=>+starts.includes(i)),alt=type.every((v,i)=>v!==type[(i+1)%6]),arc=(a,b,x)=>0<(x-a+6)%6&&(x-a+6)%6<(b-a+6)%6,ext=starts.filter((s,i)=>{let p=(s+3)%6,A=starts.filter(v=>v!==s);return arc(s,p,A[0])===arc(s,p,A[1])});ck(alt?ext.length===0:ext.length===2);rows.push({mask,starts,alt,ext})}return rows;}
function holonomyPacket(){let S=[0,1,2,6,9,8],q=census3(),local=classifyLocal(S),x=stock(S,7,3,300);ck(!x.bad&&!x.out&&x.stats.self===300);let positive={"seq":[0,8,1,6,2,9],"E":[[0,1],[0,2],[0,3],[0,4],[1,4],[2,3],[2,4],[2,5],[4,5]],"C":[[1,4],[2,4],[2,6],[2,7],[3,7],[4,7]],"L":[[],[0],[3,1,2],[4],[0,5,1],[],[2],[5,3,4],[]],"sign":[1,0,0,1,1,0],"t":["14","103","188","353","358","435"]};let actual=directedCounterRotation(6,positive,true,true);ck(actual.ok&&!actual.self.length);return {local,negativeStraight:x,positive:{...positive,actual},census:q,cycleControls:cycleControls(),endpoints:endpointsControls()}}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(holonomyPacket()));
