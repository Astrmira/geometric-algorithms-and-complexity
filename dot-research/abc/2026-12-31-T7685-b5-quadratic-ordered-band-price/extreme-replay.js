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
 let A=L.map((l,i)=>Array.from({length:Math.max(...R)+1},(_,j)=>+(j>=l&&j<=R[i])));ck(L.every((x,i)=>i===0||x>L[i-1])&&R.every((x,i)=>i===0||x>R[i-1]));ck(Array.from({length:A[0].length},(_,j)=>j).every(j=>L.includes(j)||R.includes(j)));
 let m=A.length,n=A[0].length;ck(strong(A));
 const a=Array.from({length:m},(_,i)=>BigInt(11*i*i+71*i+17)),b=Array.from({length:n},(_,j)=>BigInt(7*j*j+89*j+13));
 let E=[],pts=new Map,adj=new Map,kind=new Map;
 function point(x,y,name,type){let key=kf(x)+':'+kf(y);if(!name)name='h'+pts.size;if(pts.has(key))return pts.get(key).name;pts.set(key,{x,y,name});adj.set(name,[]);kind.set(name,type);return name}
 for(let i=0;i<m;i++)point(frac(0n),frac(a[i]),'a'+i,'A');
 for(let j=0;j<n;j++)point(frac(1n),frac(b[j]),'b'+j,'B');
 for(let i=0;i<m;i++){E.push({i,j:L[i],side:L[i]===R[i]?'both':'left',list:[]});if(R[i]!==L[i])E.push({i,j:R[i],side:'right',list:[]});}
 for(let u=0;u<E.length;u++)for(let v=u+1;v<E.length;v++){
  let P=E[u],Q=E[v];if((P.i-Q.i)*(P.j-Q.j)>=0)continue;
  let x=frac(a[Q.i]-a[P.i],b[P.j]-a[P.i]-b[Q.j]+a[Q.i]),y=add(frac(a[P.i]),mul(x,frac(b[P.j]-a[P.i])));
  ck(cmp(x,frac(0n))>0&&cmp(x,frac(1n))<0);let h=point(x,y,null,'H');for(let S of [P,Q])if(!S.list.some(v=>v.h===h))S.list.push({x,h});
 }
 let dirs=new Map,treeEdges=new Set;
 function key(a,b){return a<b?a+'|'+b:b+'|'+a}
 function edge(a,b,directed=false){let k=key(a,b);ck(a!==b);if(!treeEdges.has(k)){treeEdges.add(k);adj.get(a).push(b);adj.get(b).push(a)}if(directed)dirs.set(k,[a,b])}
 const C=E.reduce((z,e)=>z+e.list.length,0)/2;ck(C===L.reduce((s,x,i)=>s+R.slice(0,i).filter(y=>x<y).length,0));
 const Ul=E.filter(e=>!e.list.length&&e.side==='left'),Ur=E.filter(e=>!e.list.length&&e.side==='right'),iso=E.filter(e=>!e.list.length&&e.side==='both');
 const compat=(e,f)=>e.i===f.i||e.j===f.j,mat=Array(Ur.length).fill(-1),used=Array(Ul.length).fill(false);
 function aug(i,seen){for(let j=0;j<Ur.length;j++)if(compat(Ul[i],Ur[j])&&!seen[j]){seen[j]=true;if(mat[j]<0||aug(mat[j],seen)){mat[j]=i;return true}}return false}
 let mu=0;for(let i=0;i<Ul.length;i++)mu+=+aug(i,Array(Ur.length).fill(false));
 for(let i of mat)if(i>=0){ck(!used[i]);used[i]=true}
 // Independently check the alternating-tree minimum vertex cover, certifying max matching.
 let reachL=new Set(Ul.flatMap((_,i)=>used[i]?[]:[i])),reachR=new Set;
 while(true){let cnt=reachL.size+reachR.size;for(let i of [...reachL])for(let j=0;j<Ur.length;j++)if(mat[j]!==i&&compat(Ul[i],Ur[j]))reachR.add(j);
  for(let j of [...reachR])if(mat[j]>=0)reachL.add(mat[j]);if(cnt===reachL.size+reachR.size)break}
 ck(Ul.length-reachL.size+reachR.size===mu);for(let i=0;i<Ul.length;i++)for(let j=0;j<Ur.length;j++)if(compat(Ul[i],Ur[j]))ck(!reachL.has(i)||reachR.has(j));
 function ymid(S){return frac(a[S.i]+b[S.j],2n)}
 let dummy=0;for(let j=0;j<Ur.length;j++)if(mat[j]>=0){let S=Ul[mat[j]],T=Ur[j],x=frac(1n,2n),y=mul(add(ymid(S),ymid(T)),frac(1n,2n)),n0=pts.size,h=point(x,y,null,'H');ck(pts.size===n0+1);S.list.push({x,h});T.list.push({x,h});dummy++}
 for(let S of E){
  if(!S.list.length){let x=frac(1n,2n),y=ymid(S),n0=pts.size,h=point(x,y,null,'H');ck(pts.size===n0+1);S.list.push({x,h});dummy++}
  S.list.sort((p,q)=>cmp(p.x,q.x));let seq=['a'+S.i,...S.list.map(v=>v.h),'b'+S.j];for(let j=1;j<seq.length;j++)edge(seq[j-1],seq[j],true);
 }
 ck(dummy===Ul.length+Ur.length+iso.length-mu);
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
 ck(Object.keys(Rot).length-D/2+faces.length===2);
 let bdFace=faces.some(f=>f.length===bd.length&&f.every(x=>bd.includes(x)));ck(bdFace);
 // Directed physical comparison literal graph: keep forward orientation plus complement reversed.
 // Forward graph nodes are original hidden-positive literal names, source A and sink B; reverse complementary component disjoint.
 let Out=new Map;for(let [u,v]of dirs.values()){let a=Out.get(u)||[];a.push(v);Out.set(u,a)}
 let reaches=0;for(let i=0;i<m;i++){
  let Q=['a'+i],S=new Set(Q);for(let k=0;k<Q.length;k++)for(let v of Out.get(Q[k])||[])if(!S.has(v)){S.add(v);Q.push(v)}
  for(let j=0;j<n;j++){ck(S.has('b'+j)===Boolean(A[i][j]),'switched path leakage');reaches+=+S.has('b'+j)}
 }
 let h=[...kind.values()].filter(x=>x==='H').length;ck(h===C+dummy);return {m,n,extremes:E.length,hidden:h,dummy,reaches,darts:D,C,mu,L,R};
}
function choose(n,k){let M=[];function f(z,i){if(z.length===k){M.push(z);return}for(let j=i;j<=n-(k-z.length);j++)f([...z,j],j+1)}f([],0);return M}
let stats={stocks:0,extremes:0,hidden:0,dummy:0,reaches:0,darts:0,C:0,mu:0,maxHidden:0,wide:[]};
function run(L,R,wide=false){let o=make(L,R);if(wide){let m=L.length;ck(o.hidden===(m===1?1:m*(m-1)/2+2));stats.wide.push({m,t:o.hidden,reaches:o.reaches,darts:o.darts})}stats.stocks++;for(let k of ['extremes','hidden','dummy','reaches','darts','C','mu'])stats[k]+=o[k];stats.maxHidden=Math.max(stats.maxHidden,o.hidden)}
for(let m=1;m<=5;m++)for(let n=m;n<=2*m;n++){let X=choose(n,m);for(let L of X)for(let R of X)if(L.every((v,i)=>v<=R[i])&&new Set([...L,...R]).size===n)run(L,R)}
for(let m of [6,8,12,16,24,32,48,64])run(Array.from({length:m},(_,i)=>i),Array.from({length:m},(_,i)=>m+i),true);
console.log(JSON.stringify(stats));