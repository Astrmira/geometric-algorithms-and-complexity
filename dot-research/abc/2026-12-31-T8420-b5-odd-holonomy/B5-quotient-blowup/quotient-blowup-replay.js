
"use strict";
const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
const cross=(a,b,c,d)=>a!==c&&a!==d&&b!==c&&b!==d&&((Math.min(a,b)<c&&c<Math.max(a,b))!==(Math.min(a,b)<d&&d<Math.max(a,b)));
function stockBase(n,E,mass){
 let adj=Array.from({length:n},()=>[]);for(let[a,b]of E){ck(a<b);adj[a].push(b);adj[b].push(a)}for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)ck(!cross(...E[i],...E[j]),'base crossing');
 let off=[0],group=[];for(let i=0;i<n;i++){ck(mass[i]>=1);off.push(off.at(-1)+mass[i]);for(let j=0;j<mass[i];j++)group.push(i)}
 let N=off.at(-1),force=adj.map((A,i)=>+(A.length>=2&&mass[i]>=2)),R=E.filter(([a,b])=>!force[a]&&!force[b]),r=R.length,cv=0,price=Infinity;
 if(!R.length){price=0;cv=0;}else for(let mask=0;mask<(1<<n);mask++){ck(n<31,'small replay residual bound');if(!R.every(([a,b])=>(mask>>a&1)||(mask>>b&1)))continue;let c=0;for(let i=0;i<n;i++)c+=(mask>>i&1);if(c<price){price=c;cv=mask}}
 let U=force.map((f,i)=>!!f||!!(cv>>i&1));ck(U.filter(Boolean).length===force.reduce((s,a)=>s+a,0)+price);
 for(let[a,b]of E)ck(U[a]||U[b]);for(let i=0;i<n;i++)if(!U[i])ck(mass[i]===1||adj[i].length<=1);
 return{n,E,mass,adj,off,group,N,force,R,cv,U,price:U.filter(Boolean).length,vc:price}
}
function blowupWitness(n,E,mass,details=false){
 let P=stockBase(n,E,mass),{adj,off,group,N,U}=P,rot={},D=[],pairs=[],oldAdj=Array.from({length:N},()=>[]),pos=Array.from({length:n},()=>[]),neg=Array.from({length:n},()=>[]),F=Array.from({length:n},(_,i)=>Array.from({length:mass[i]},(_,j)=>'o'+(off[i]+j))),bnd=[];
 let pn=i=>'p'+i,nn=i=>'m'+i,on=a=>'o'+a,parse=a=>a[0]==='o'?group[+a.slice(1)]:+a.slice(1);
 function wire(a,b){D.push([a,b]);if(a[0]==='o')oldAdj[+a.slice(1)].push(b);else(a[0]==='p'?pos:neg)[+a.slice(1)].push(b);if(b[0]==='o')oldAdj[+b.slice(1)].push(a);else(b[0]==='p'?pos:neg)[+b.slice(1)].push(a)}
 for(let i=0;i<n;i++)if(U[i]){pairs.push([pn(i),nn(i)]);for(let a of F[i])wire(a,nn(i))}
 for(let[i,j]of E){if(U[i]&&U[j])wire(pn(i),pn(j));else if(U[i])for(let a of F[j])wire(pn(i),a);else if(U[j])for(let a of F[i])wire(a,pn(j));else ck(false)}
 let rel=(i,j)=>(j-i+n)%n,sortFan=(i,A)=>A.sort((a,b)=>rel(i,parse(a))-rel(i,parse(b))||(+a.slice(1))-(+b.slice(1)));
 for(let a=0;a<N;a++){let prev='b'+((a+N-1)%N),next='b'+a;rot[on(a)]=[prev,next,...sortFan(group[a],oldAdj[a])];rot[next]=[on(a),on((a+1)%N)];bnd.push(on(a),next)}
 for(let i=0;i<n;i++)if(U[i]){rot[pn(i)]=[nn(i),...sortFan(i,pos[i])];rot[nn(i)]=[pn(i),...neg[i].sort((a,b)=>(+a.slice(1))-(+b.slice(1)))]}
 let seen=new Set,darts=0,faces=[],Fset=new Set(bnd);
 for(let a of Object.keys(rot))for(let b of rot[a]){ck(rot[b]?.includes(a),'reverse dart');darts++;let d=a+'>'+b;if(seen.has(d))continue;let x=a,y=b,Q=[];do{let k=x+'>'+y;ck(!seen.has(k),'early repeated face dart');seen.add(k);Q.push(x);let R=rot[y],z=R[(R.indexOf(x)+1)%R.length];x=y;y=z;}while(x+'>'+y!==d);faces.push(Q)}
 ck(darts===2*(D.length+pairs.length+2*N),'dart count');ck(Object.keys(rot).length-darts/2+faces.length===2,'Euler '+JSON.stringify({E,mass,U,rot,faces}));ck(faces.some(F=>F.length===bnd.length&&F.every(x=>Fset.has(x))),'outer boundary');
 let flip=a=>a[0]==='o'?'z'+a.slice(1):a[0]==='p'?'m'+a.slice(1):'p'+a.slice(1),O=new Map;function arc(a,b){let L=O.get(a)||[];L.push(b);O.set(a,L)}for(let[a,b]of D){arc(a,flip(b));arc(b,flip(a))}
 let reaches=0,expected=E.reduce((s,[a,b])=>s+mass[a]*mass[b],0);for(let a=0;a<N;a++){let Q=[on(a)],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let b of O.get(Q[j])||[])if(!S.has(b)){S.add(b);Q.push(b)}for(let b=0;b<N;b++){let want=adj[group[a]].includes(group[b]),got=S.has('z'+b);ck(got===want,'literal reach');reaches+=+got}}
 ck(reaches===2*expected);
 return{n,N,price:P.price,forced:P.force.reduce((s,v)=>s+v,0),vc:P.vc,wires:D.length,darts,reaches:expected,oldChecks:N*N,...(details?{mass,E,selected:U.map((v,i)=>v?i:-1).filter(i=>i>=0),pairs,D,rot}: {})}
}
function C4free(n,E){let A=Array.from({length:n},()=>new Set);for(let[a,b]of E){A[a].add(b);A[b].add(a)}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if([...A[a]].filter(v=>A[b].has(v)).length>=2)return false;return true}


function vcBranch(n,E){
 let memo=new Map;function go(m){if(!m)return 0;if(memo.has(m))return memo.get(m);let i=0;while(!(m>>i&1))i++;let [a,b]=E[i],mask=v=>E.reduce((s,[x,y],j)=>s|((x===v||y===v)?(1<<j):0),0),r=1+Math.min(go(m&~mask(a)),go(m&~mask(b)));memo.set(m,r);return r}ck(E.length<31);return go((1<<E.length)-1)
}
function independentBound(n,E,mass,P){
 let A=Array.from({length:n},()=>new Set);for(let[a,b]of E){A[a].add(b);A[b].add(a)}

 let checks=0,S=P.force.map((v,i)=>v?i:-1).filter(v=>v>=0);for(let i of S){let L=[...A[i]];for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++){let j=L[a],k=L[b];for(let h=0;h<n;h++)if(h!==i){ck(!(A[h].has(j)&&A[h].has(k)),'center unique');checks++}}}
 ck(vcBranch(n,P.R)===P.vc);return checks
}
function blowCensus(n){
 let E0=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E0.push([a,b]);let X=[];for(let i=0;i<E0.length;i++)for(let j=i+1;j<E0.length;j++)if(cross(...E0[i],...E0[j]))X.push((1<<i)|(1<<j));
 let N=1<<E0.length,st={n,all:N,outer:0,outerC4free:0,stocks:0,outerOld:0,paid:0,forced:0,vc:0,wires:0,darts:0,reaches:0,checks:0,lowerBankChecks:0,mixed:0,priceWithResidual:0,zero:0};
 for(let m=0;m<N;m++){if(X.some(q=>(m&q)===q))continue;st.outer++;let E=E0.filter((_,i)=>m>>i&1);if(!C4free(n,E))continue;st.outerC4free++;
  for(let q=0;q<(1<<n);q++){let mass=Array.from({length:n},(_,i)=>1+(q>>i&1));if(n===1&&q===0)continue;let P=stockBase(n,E,mass),w=blowupWitness(n,E,mass);st.stocks++;st.outerOld+=w.N;st.paid+=w.price;st.forced+=w.forced;st.vc+=w.vc;st.wires+=w.wires;st.darts+=w.darts;st.reaches+=w.reaches;st.checks+=w.oldChecks;st.lowerBankChecks+=independentBound(n,E,mass,P);st.mixed+=+(q>0&&q<(1<<n)-1);st.priceWithResidual+=+(w.forced>0&&w.vc>0);st.zero+=+(w.price===0)}
 }return st
}

function crossedCensus(n){
 let E0=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E0.push([a,b]);let st={n,all:1<<E0.length,c4free:0,good:0,bad:0,forcedMissing:0};
 for(let m=0;m<st.all;m++){let E=E0.filter((_,i)=>m>>i&1);if(!C4free(n,E))continue;st.c4free++;let H=new Set(E.map(e=>e.join(','))),has=(a,b)=>H.has([Math.min(a,b),Math.max(a,b)].join(',')),bad=false;
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(...E[i],...E[j])){let[a,b]=E[i],[c,d]=E[j];ck(!(has(a,c)&&has(b,d))&&!(has(a,d)&&has(b,c)),'four-group crossing cannot switch');st.forcedMissing++;bad=true}
  if(bad)st.bad++;else st.good++;
 }return st
}
function largeBlowControls(){
 let st={stocks:0,old:0,price:0,oldChecks:0,darts:0,coherent:0,noncoherent:0,activeDarts:0,activeReaches:0,oddEdges:0,largest:0,records:[]};
 function check(n,E,mass,tag){ck(C4free(n,E));let w=blowupWitness(n,E,mass),c=coherentBlowupPhysical(n,E,mass);st.stocks++;st.old+=w.N;st.price+=w.price;st.oldChecks+=w.oldChecks;st.darts+=w.darts;st.largest=Math.max(st.largest,n);if(c.ok){st.coherent++;st.activeDarts+=c.darts;st.activeReaches+=c.reaches;}else{st.noncoherent++;st.oddEdges+=c.certificate.parity}
  if(tag==='cycle'&&mass.every(v=>v>=2)){ck(w.price===n);ck(c.ok===(n%2===0));if(!c.ok)ck(c.certificate.parity===n)}
  st.records.push({tag,n,mass,E,price:w.price,N:w.N,darts:w.darts,forced:w.forced,vc:w.vc,coherent:c.ok,...(c.ok?{activePaid:c.paid,activeDarts:c.darts}:{odd:c.certificate})})
 }
 for(let n of [5,6,7,8,9,10,15,16,21,22,31,32,41,42]){let E=[[0,n-1],...Array.from({length:n-1},(_,i)=>[i,i+1])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),mass=Array.from({length:n},(_,i)=>2+(i%4));check(n,E,mass,'cycle')}
 for(let n of [8,11,14]){let E=[[0,n-1],...Array.from({length:n-1},(_,i)=>[i,i+1])];for(let j=4;j<n-1;j+=3)E.push([0,j]);E.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);for(let z=0;z<16;z++){let mass=Array.from({length:n},(_,i)=>(z===0?2:1+((i*157+z*31+i*z*17+i*i)%4)));check(n,E,mass,'pentagon-fan')}}
 return st
}


function inducedColor(n,E,mass){
 let col=Array(n).fill(-1),A=Array.from({length:n},()=>[]);for(let[a,b]of E)if(mass[a]>=2&&mass[b]>=2){A[a].push(b);A[b].push(a)}
 let parent=Array(n).fill(-1);
 for(let a=0;a<n;a++)if(mass[a]>=2&&col[a]<0){col[a]=0;let Q=[a];for(let j=0;j<Q.length;j++){let u=Q[j];for(let v of A[u]){if(col[v]<0){col[v]=1-col[u];parent[v]=u;Q.push(v)}else if(col[v]===col[u]){
    let U=[],V=[],p=u,q=v;while(p>=0){U.push(p);p=parent[p]}while(q>=0){V.push(q);q=parent[q]}while(U.length>0&&V.length>0&&U.at(-1)===V.at(-1)){p=U.pop();V.pop()}
    let C=U.concat(p,[...V].reverse());ck(C.length%2===1&&new Set(C).size===C.length);let Y=[...C].sort((a,b)=>a-b);for(let i=0;i<Y.length;i++)ck(A[Y[i]].includes(Y[(i+1)%Y.length]),'noncrossing odd cycle sorted');return{ok:false,cycle:Y}
 }}}}return{ok:true,col}
}
function oddCertificate(n,E,mass,C){
 let off=[0],A=new Set(E.map(e=>e.join(',')));for(let m of mass)off.push(off.at(-1)+m);let has=(a,b)=>a!==b&&A.has([Math.min(a,b),Math.max(a,b)].join(',')),G=a=>{let i=0;while(off[i+1]<=a)i++;return i};
 let L=C.map((v,i)=>[off[v],off[C[(i+1)%C.length]]+1]),parity=[];
 for(let i=0;i<C.length;i++){let[a,b]=L[i],[u,v]=L[(i+1)%L.length];ck(cross(a,b,u,v));let same=has(G(a),G(v))&&has(G(u),G(b)),opp=has(G(a),G(u))&&has(G(b),G(v));ck(!same&&opp,'odd forced opposite');parity.push(+opp)}
 ck(parity.reduce((s,v)=>s^v,0)===1);return {cycle:C,representatives:L,parity:parity.length}
}
function coherentBlowupPhysical(n,E,mass,details=false){
 let c=inducedColor(n,E,mass);if(!c.ok)return {ok:false,certificate:oddCertificate(n,E,mass,c.cycle)};
 let N=mass.reduce((s,m)=>s+m,0),U=mass.map(m=>m>=2),off=[0],group=[],adj=Array.from({length:n},()=>[]),rot={},D=[],pairs=[],sel=new Set,oldFans=Array.from({length:N},()=>[]),pos=Array.from({length:n},()=>[]),neg=Array.from({length:n},()=>[]),bnd=[],F=[];
 for(let i=0;i<n;i++){off.push(off.at(-1)+mass[i]);F.push([]);for(let j=0;j<mass[i];j++){group.push(i);F[i].push('o'+(off[i]+j))}}for(let[i,j]of E){adj[i].push(j);adj[j].push(i)}
 let pn=i=>'p'+i,nn=i=>'m'+i,on=a=>'o'+a,parse=a=>a[0]==='o'?group[+a.slice(1)]:+a.slice(1),flip=a=>a[0]==='o'?'z'+a.slice(1):a[0]==='p'?'m'+a.slice(1):a[0]==='m'?'p'+a.slice(1):a[0]==='q'?'r'+a.slice(1):'q'+a.slice(1);
 function wire(a,b,aa=undefined,bb=undefined){D.push([a,b]);if(a[0]==='o')oldFans[+a.slice(1)].push([aa??parse(b),b]);else if(a[0]==='p'||a[0]==='m')(a[0]==='p'?pos:neg)[+a.slice(1)].push(b);if(b[0]==='o')oldFans[+b.slice(1)].push([bb??parse(a),a]);else if(b[0]==='p'||b[0]==='m')(b[0]==='p'?pos:neg)[+b.slice(1)].push(a)}
 for(let i=0;i<n;i++)if(U[i]){pairs.push([pn(i),nn(i)]);sel.add(c.col[i]===0?pn(i):nn(i));for(let a of F[i])wire(a,nn(i))}
 let k=0,dir=new Set;
 for(let[i,j]of E){let x,y;
  if(U[i]&&U[j]){wire(pn(i),pn(j));[x,y]=c.col[i]===0?[i,j]:[j,i]}
  else if(U[i]){wire(pn(i),F[j][0]);[x,y]=c.col[i]===0?[i,j]:[j,i]}
  else if(U[j]){wire(F[i][0],pn(j));[x,y]=c.col[j]===0?[j,i]:[i,j]}
  else {x=i;y=j;let a='q'+k,b='r'+k;k++;pairs.push([a,b]);sel.add(b);wire(F[i][0],a,j);wire(b,F[j][0],undefined,i);rot[a]=[F[i][0],b];rot[b]=[a,F[j][0]]}
  for(let a of F[x])for(let b of F[y])dir.add(a+'>'+b)
 }
 let rel=(i,j)=>(j-i+n)%n,sortFan=(i,A)=>A.sort((a,b)=>rel(i,parse(a))-rel(i,parse(b))||(+a.slice(1))-(+b.slice(1)));
 for(let a=0;a<N;a++){let prev='b'+((a+N-1)%N),next='b'+a,Z=oldFans[a].sort((x,y)=>rel(group[a],x[0])-rel(group[a],y[0])).map(z=>z[1]);rot[on(a)]=[prev,next,...Z];rot[next]=[on(a),on((a+1)%N)];bnd.push(on(a),next)}
 for(let i=0;i<n;i++)if(U[i]){rot[pn(i)]=[nn(i),...sortFan(i,pos[i])];rot[nn(i)]=[pn(i),...neg[i].sort((a,b)=>(+a.slice(1))-(+b.slice(1)))]}
 let seen=new Set,darts=0,faces=[],Fset=new Set(bnd);
 for(let a of Object.keys(rot))for(let b of rot[a]){ck(rot[b]?.includes(a),'reverse dart');darts++;let d=a+'>'+b;if(seen.has(d))continue;let x=a,y=b,Q=[];do{let k=x+'>'+y;ck(!seen.has(k));seen.add(k);Q.push(x);let R=rot[y],z=R[(R.indexOf(x)+1)%R.length];x=y;y=z;}while(x+'>'+y!==d);faces.push(Q)}
 ck(darts===2*(D.length+pairs.length+2*N));ck(Object.keys(rot).length-darts/2+faces.length===2,'coherence Euler');ck(faces.some(F=>F.length===bnd.length&&F.every(x=>Fset.has(x))));
 let O=new Map,T=new Map;function arc(A,a,b){let L=A.get(a)||[];L.push(b);A.set(a,L)}for(let[a,b]of D)for(let [x,y]of [[a,flip(b)],[b,flip(a)]]){arc(O,x,y);if((x[0]==='o'||sel.has(x))&&(y[0]==='z'||sel.has(y)))arc(T,x,y)}
 let reaches=0,act=0;for(let a=0;a<N;a++)for(let A of [O,T]){let Q=[on(a)],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let b of A.get(Q[j])||[])if(!S.has(b)){S.add(b);Q.push(b)}for(let b=0;b<N;b++){let want=A===O?adj[group[a]].includes(group[b]):dir.has(on(a)+'>'+on(b)),got=S.has('z'+b);ck(got===want,'coherent blowup reach');if(A===O)reaches+=+got;else act+=+got}}
 ck(reaches===2*act&&act===dir.size);return {ok:true,paid:pairs.length,darts,reaches:act,oldChecks:2*N*N,...(details?{E,mass,pairs,D,rot,active:[...sel],dir:[...dir]}:{})}
}
function coherenceCensus(n){
 let E0=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E0.push([a,b]);let X=[];for(let i=0;i<E0.length;i++)for(let j=i+1;j<E0.length;j++)if(cross(...E0[i],...E0[j]))X.push((1<<i)|(1<<j));let st={n,all:1<<E0.length,outer:0,stocks:0,positive:0,negative:0,physical:0,oldChecks:0,darts:0,paid:0,reaches:0,oddEdges:0,maxOdd:0,noC4Neg:0};
 for(let m=0;m<st.all;m++){if(X.some(q=>(m&q)===q))continue;st.outer++;let E=E0.filter((_,i)=>m>>i&1),C4=C4free(n,E);
  for(let q=0;q<(1<<n);q++){let mass=Array.from({length:n},(_,i)=>1+(q>>i&1)),c=inducedColor(n,E,mass);st.stocks++;if(!c.ok){st.negative++;let cert=oddCertificate(n,E,mass,c.cycle);st.oddEdges+=cert.parity;st.maxOdd=Math.max(st.maxOdd,cert.parity);st.noC4Neg+=+C4;continue}st.positive++;if(n<=5||st.positive%17===0){let w=coherentBlowupPhysical(n,E,mass);ck(w.ok);st.physical++;st.oldChecks+=w.oldChecks;st.darts+=w.darts;st.paid+=w.paid;st.reaches+=w.reaches;}}
 }return st
}


function minimalOddControls(){
 let st={cycles:0,deletionProfiles:0,old:0,oldChecks:0,normalDarts:0,activeDarts:0,priceBefore:0,priceAfter:0,maxK:0,records:[]};
 for(let k of [3,5,7,9,15,21,31,41]){let E=[[0,k-1],...Array.from({length:k-1},(_,i)=>[i,i+1])].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),mass=Array(k).fill(2),w=blowupWitness(k,E,mass),c=coherentBlowupPhysical(k,E,mass);ck(w.price===k&&!c.ok&&c.certificate.parity===k);st.cycles++;st.priceBefore+=w.price;st.maxK=k;let r={k,cert:c.certificate,deleted:0,price:k-1,normalDarts:0,activeDarts:0};
  for(let i=0;i<k;i++){let m=Array(k).fill(2);m[i]=1;let a=blowupWitness(k,E,m),b=coherentBlowupPhysical(k,E,m);ck(a.price===k-1&&b.ok&&b.paid===k-1);st.deletionProfiles++;st.old+=a.N;st.oldChecks+=a.oldChecks+b.oldChecks;st.normalDarts+=a.darts;st.activeDarts+=b.darts;st.priceAfter+=a.price;r.deleted++;r.normalDarts+=a.darts;r.activeDarts+=b.darts}st.records.push(r)
 }return st
}


const mode=typeof process==='undefined'?'price2':(process.argv[2]||'price2'),jobs={large:()=>largeBlowControls(),deletion:()=>minimalOddControls()};
for(let n=2;n<=6;n++){jobs['price'+n]=()=>blowCensus(n);jobs['crossed'+n]=()=>crossedCensus(n);jobs['coherent'+n]=()=>coherenceCensus(n)}
if(mode==='all'){for(const [k,f]of Object.entries(jobs))console.log(k,JSON.stringify(f()));}else {ck(jobs[mode]);console.log(JSON.stringify(jobs[mode]()));}
