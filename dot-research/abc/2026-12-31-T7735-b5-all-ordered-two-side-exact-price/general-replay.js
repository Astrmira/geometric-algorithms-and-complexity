'use strict';const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
function strong(A){let m=A.length,n=A[0].length;for(let i=0;i<m;i++)for(let k=i+1;k<m;k++)for(let j=0;j<n;j++)for(let l=0;l<j;l++)if(A[i][j]&&A[k][l]&&(!A[i][l]||!A[k][j]))return false;return true}
function band(A){let m=A.length,n=A[0].length,cols=Array.from({length:n},(_,j)=>j).filter(j=>A.some(r=>r[j])),rows=A.filter(r=>r.some(Boolean)).map(r=>cols.map(j=>r[j]));
 let ps=rows.map(r=>[r.indexOf(1),r.lastIndexOf(1)]);return ps.every(([l,u],i)=>rows[i].slice(l,u+1).every(Boolean)&&(!i||(l>=ps[i-1][0]&&u>=ps[i-1][1])))}
function frac(n,d=1n){if(d<0){n=-n;d=-d}let a=n<0?-n:n,b=d;while(b){let c=a%b;a=b;b=c}return [n/a,d/a]}
function add(a,b){return frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
function mul(a,b){return frac(a[0]*b[0],a[1]*b[1])}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
function kf(a){return a.join('/')}
function make(L,R){
 let A=L.map((l,i)=>Array.from({length:Math.max(...R)+1},(_,j)=>+(j>=l&&j<=R[i])));let m=A.length,n=A[0].length;ck(strong(A)&&Array.from({length:n},(_,j)=>j).every(j=>A.some(r=>r[j])));
 const a=Array.from({length:m},(_,i)=>BigInt(11*i*i+71*i+17)),b=Array.from({length:n},(_,j)=>BigInt(7*j*j+89*j+13));
 let E=[],pts=new Map,adj=new Map,kind=new Map;
 function point(x,y,name,type){let key=kf(x)+':'+kf(y);if(!name)name='h'+pts.size;if(pts.has(key))return pts.get(key).name;pts.set(key,{x,y,name});adj.set(name,[]);kind.set(name,type);return name}
 for(let i=0;i<m;i++)point(frac(0n),frac(a[i]),'a'+i,'A');
 for(let j=0;j<n;j++)point(frac(1n),frac(b[j]),'b'+j,'B');
 
 const Gleft=new Map,Gright=new Map;for(let i=0;i<m;i++){Gleft.set(L[i],i);if(!Gright.has(R[i]))Gright.set(R[i],i)}
 function rep(i,j,side){let e=E.find(e=>e.i===i&&e.j===j);if(e){e.side='both';return e}e={i,j,list:[],side};E.push(e);return e}
 const el=new Map,fr=new Map;for(let [j,i]of Gleft)el.set(j,rep(i,j,'left'));for(let [j,i]of Gright)fr.set(j,rep(i,j,'right'));
 for(let u=0;u<E.length;u++)for(let v=u+1;v<E.length;v++){
  let P=E[u],Q=E[v];if((P.i-Q.i)*(P.j-Q.j)>=0)continue;
  let x=frac(a[Q.i]-a[P.i],b[P.j]-a[P.i]-b[Q.j]+a[Q.i]),y=add(frac(a[P.i]),mul(x,frac(b[P.j]-a[P.i])));
  ck(cmp(x,frac(0n))>0&&cmp(x,frac(1n))<0);let h=point(x,y,null,'H');for(let S of [P,Q])if(!S.list.some(v=>v.h===h))S.list.push({x,h});
 }
 let dirs=new Map,treeEdges=new Set;
 function key(a,b){return a<b?a+'|'+b:b+'|'+a}
 function edge(a,b,directed=false){let k=key(a,b);ck(a!==b);if(!treeEdges.has(k)){treeEdges.add(k);adj.get(a).push(b);adj.get(b).push(a)}if(directed)dirs.set(k,[a,b])}

 const C=E.reduce((z,e)=>z+e.list.length,0)/2;let CC=0;for(let e of el.values())for(let f of fr.values())if(e.i>f.i&&e.j<f.j)CC++;ck(C===CC);
 const extremeN=E.length,un=E.filter(e=>!e.list.length);
 let P=Array.from({length:n},()=>[]),Q=Array.from({length:m},()=>[]),inTap=[],outTap=[];
 function meet(e,f){let b=e.list.filter(v=>f.list.some(w=>w.h===v.h));ck(b.length===1);return b[0].h}
 for(let i=0;i<m;i++){
   if(L[i]===R[i]){P[L[i]].push(i);continue}
   let e=el.get(L[i]),f=fr.get(R[i]);ck(e.i>=i&&f.i<=i);
   if(e.i===f.i){ck(e.i===i);continue}
   let h=meet(e,f);if(i!==e.i&&i!==f.i)inTap.push(['a'+i,h]);
 }
 for(let j=0;j<n;j++)if(!el.has(j)&&!fr.has(j)){
    let II=Array.from({length:m},(_,i)=>i).filter(i=>A[i][j]);ck(II.length);
    if(II.length===1)Q[II[0]].push(j);
    else {let a=II[0],b=II.at(-1),e=el.get(L[b]),f=fr.get(R[a]);ck(e.i===b&&f.i===a);outTap.push([meet(e,f),'b'+j,a,b])}
 }
 let fa=new Set(Q.flatMap((v,i)=>v.length?[i]:[])),fb=new Set(P.flatMap((v,j)=>v.length?[j]:[]));
 let Res=un.filter(e=>!fa.has(e.i)&&!fb.has(e.j)),mat=Array(n).fill(-1),ma=Array(m).fill(false);
 function aug(i,S){for(let e of Res.filter(e=>e.i===i)){let j=e.j;if(S[j])continue;S[j]=true;if(mat[j]<0||aug(mat[j],S)){mat[j]=i;return true}}return false}
 let mu=0;for(let i=0;i<m;i++)mu+=+aug(i,Array(n).fill(false));
 for(let i of mat)if(i>=0){ck(!ma[i]);ma[i]=true}
 let RL=new Set(ma.flatMap((x,i)=>x?[]:[i])),RR=new Set;while(true){let cnt=RL.size+RR.size;for(let e of Res)if(RL.has(e.i)&&mat[e.j]!==e.i)RR.add(e.j);for(let j of RR)if(mat[j]>=0)RL.add(mat[j]);if(cnt===RL.size+RR.size)break}
 let ca=new Set(ma.flatMap((_,i)=>fa.has(i)||!RL.has(i)?[i]:[])),cb=new Set(Array.from({length:n},(_,j)=>j).filter(j=>fb.has(j)||RR.has(j)));
 ck(ca.size+cb.size===fa.size+fb.size+mu&&un.every(e=>ca.has(e.i)||cb.has(e.j)));
 let brute=0;if(m+n<=16){let best=Infinity;for(let s=0;s<2**(m+n);s++){let yes=v=>s>>v&1;if([...fa].some(i=>!yes(i))||[...fb].some(j=>!yes(m+j))||un.some(e=>!yes(e.i)&&!yes(m+e.j)))continue;let z=s,c=0;while(z){z&=z-1;c++}best=Math.min(best,c)}ck(best===ca.size+cb.size);brute=1}
 function newQ(i,j){let e=E.find(e=>e.i===i&&e.j===j);if(e)return e;e={i,j,side:'extra',list:[]};E.push(e);return e}
 let Agroup=Array.from({length:m},()=>[]),Bgroup=Array.from({length:n},()=>[]);for(let e of un){if(cb.has(e.j))Bgroup[e.j].push(e);else {ck(ca.has(e.i));Agroup[e.i].push(e)}}
 for(let i=0;i<m;i++)for(let j of Q[i])Agroup[i].push(newQ(i,j));
 for(let j=0;j<n;j++)for(let i of P[j]){let e=newQ(i,j);if(!Bgroup[j].includes(e))Bgroup[j].push(e)}
 function ymid(S){return frac(a[S.i]+b[S.j],2n)}
 let dummy=0;
 function fan(S){ck(S.length&&S.every(e=>!e.list.length));let x=frac(1n,2n),y=mul(S.map(ymid).reduce(add),frac(1n,BigInt(S.length))),n0=pts.size,h=point(x,y,null,'H');ck(pts.size===n0+1,'fan coincidence');for(let e of S)e.list.push({x,h});dummy++}
 for(let i of ca)fan(Agroup[i]);for(let j of cb)fan(Bgroup[j]);
 for(let S of E){ck(S.list.length>0);S.list.sort((p,q)=>cmp(p.x,q.x));let seq=['a'+S.i,...S.list.map(v=>v.h),'b'+S.j];for(let j=1;j<seq.length;j++)edge(seq[j-1],seq[j],true)}
 for(let [a,h]of inTap)edge(a,h,true);for(let [h,b]of outTap)edge(h,b,true);
 ck(dummy===ca.size+cb.size);
 const bot=a[0]<b[0]?a[0]-31n:b[0]-31n,top=a.at(-1)>b.at(-1)?a.at(-1)+31n:b.at(-1)+31n;
 for(let [x,y,v]of [[0n,bot,'la'],[0n,top,'ha'],[1n,top,'hb'],[1n,bot,'lb']])point(frac(x),frac(y),v,'boundary');
 let bd=['la',...a.map((_,i)=>'a'+i),'ha','hb',...b.map((_,j)=>'b'+j).reverse(),'lb'];for(let j=0;j<bd.length;j++)edge(bd[j],bd[(j+1)%bd.length]);
 let byname=new Map([...pts.values()].map(p=>[p.name,p]));
 function direction(v,u){let a=byname.get(v),b=byname.get(u);return [sub(b.x,a.x),sub(b.y,a.y)]}
 function angle(p,q){const side=x=>cmp(x[1],frac(0n))>0||cmp(x[1],frac(0n))===0&&cmp(x[0],frac(0n))>=0?0:1;
  if(side(p)!==side(q))return side(p)-side(q);let d=cmp(mul(p[0],q[1]),mul(p[1],q[0]));ck(d!==0);return -d;}
 let Rot={};
 const pole=(v,u)=>kind.get(v)==='H'?(dirs.get(key(v,u))[1]===v?v+'N':v+'P'):v;
 for(let [v,N]of adj){
  N.sort((p,q)=>angle(direction(v,p),direction(v,q)));
  if(kind.get(v)!=='H'){Rot[v]=N.map(u=>pole(u,v));continue}
  let incoming=N.map(u=>dirs.get(key(v,u))[1]===v);let start=incoming.findIndex((x,i)=>x&&!incoming[(i+N.length-1)%N.length]);ck(start>=0);
  let L=N.slice(start).concat(N.slice(0,start)),I=L.filter(u=>dirs.get(key(v,u))[1]===v),O=L.filter(u=>dirs.get(key(v,u))[0]===v);ck(I.length>0&&O.length>0&&L.join()===I.concat(O).join());
  Rot[v+'N']=I.map(u=>pole(u,v)).concat(v+'P');Rot[v+'P']=O.map(u=>pole(u,v)).concat(v+'N');
 }
 let seen=new Set,faces=[],D=0;for(let v of Object.keys(Rot))for(let u of Rot[v]){
  ck(Rot[u].includes(v));D++;let s=v+'>'+u;if(seen.has(s))continue;let x=v,y=u,f=[];
  do{let k=x+'>'+y;ck(!seen.has(k));seen.add(k);f.push(x);let l=Rot[y],z=l[(l.indexOf(x)+1)%l.length];x=y;y=z}while(x+'>'+y!==s);faces.push(f)}
 ck(Object.keys(Rot).length-D/2+faces.length===2,'euler '+JSON.stringify({L,R,adj:[...adj],faces}));
 let bdFace=faces.some(f=>f.length===bd.length&&f.every(x=>bd.includes(x)));ck(bdFace);
 // Directed physical comparison literal graph: keep forward orientation plus complement reversed.
 // Forward graph nodes are original hidden-positive literal names, source A and sink B; reverse complementary component disjoint.
 let Out=new Map;for(let [u,v]of dirs.values()){let a=Out.get(u)||[];a.push(v);Out.set(u,a)}
 let reaches=0;for(let i=0;i<m;i++){
  let Q=['a'+i],S=new Set(Q);for(let k=0;k<Q.length;k++)for(let v of Out.get(Q[k])||[])if(!S.has(v)){S.add(v);Q.push(v)}
  for(let j=0;j<n;j++){ck(S.has('b'+j)===Boolean(A[i][j]),'switched path leakage');reaches+=+S.has('b'+j)}
 }
 let h=[...kind.values()].filter(x=>x==='H').length;ck(h===C+dummy);return {m,n,extremes:extremeN,hidden:h,dummy,reaches,darts:D,C,mu,forcedA:fa.size,forcedB:fb.size,inTap:inTap.length,outTap:outTap.length,brute};
}

let stats={stocks:0,extremes:0,hidden:0,dummy:0,reaches:0,darts:0,C:0,mu:0,forcedA:0,forcedB:0,inTap:0,outTap:0,brute:0,maxHidden:0};
function run(L,R){let z=make(L,R);stats.stocks++;for(let k of ['extremes','hidden','dummy','reaches','darts','C','mu','forcedA','forcedB','inTap','outTap','brute'])stats[k]+=z[k];stats.maxHidden=Math.max(stats.maxHidden,z.hidden)}
function sequences(n,k){let V=[];function f(z,i){if(z.length===k){V.push(z);return}for(let j=i;j<n;j++)f([...z,j],j)}f([],0);return V}
for(let m=1;m<=5;m++)for(let n=1;n<=5;n++){let V=sequences(n,m);for(let L of V)for(let R of V)if(L[0]===0&&R.at(-1)===n-1&&L.every((x,i)=>x<=R[i])&&R.slice(0,-1).every((v,i)=>L[i+1]<=v+1))run(L,R)}
let seed=0x23fc78ba;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let m of [6,8,12,16,24,32,48,64])for(let i=0;i<20;i++){
 let L=[0];for(let j=1;j<m;j++)L.push(L.at(-1)+rnd(3));let R=[];for(let j=0;j<m;j++)R.push(Math.max(L[j],j?L[j]:rnd(5),j?R[j-1]+rnd(4):0,L[Math.min(j+1,m-1)]-1));
 run(L,R);
}
console.log(JSON.stringify(stats));