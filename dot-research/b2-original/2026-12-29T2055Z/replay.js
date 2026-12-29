'use strict';
const chk=(v,s)=>{if(!v)throw Error(s)};
const pos=x=>Math.max(0,x),sum=a=>a.reduce((s,x)=>s+x,0);
function build(N,rows,known,g,name){
 chk(rows.length===N&&new Set(rows.map(r=>[...r].sort((a,b)=>a-b).join(','))).size===N,'distinct rows');
 const G=Array.from({length:N*2},()=>[]);
 for(let i=0;i<N;i++){chk(rows[i].length===3&&new Set(rows[i]).size===3,'simple row');for(let v of rows[i]){G[v].push(N+i);G[N+i].push(v);}}
 chk(G.every(a=>a.length===3),'cubic incidence');
 let girth=Infinity;for(let r=0;r<G.length;r++){let d=new Int32Array(G.length);d.fill(-1);let p=new Int32Array(G.length);p.fill(-1);let q=[r];d[r]=0;
 for(let i=0;i<q.length;i++){let u=q[i];for(let v of G[u])if(d[v]<0){p[v]=u;d[v]=d[u]+1;q.push(v);}else if(p[v]!==u&&p[u]!==v)girth=Math.min(girth,d[u]+d[v]+1);}
 chk(q.length===2*N,'connected');
 }
 chk(girth===2*g,'independent complete all-roots girth');
 if(known){let X=new Set(known);chk(known.length===N/3&&rows.every(r=>r.filter(v=>X.has(v)).length===1),'supplied legal cover');}
 return{N,rows,G,known,g,name,girthChecks:2*N};
}
const rng=seed=>n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n;};
function perm(N,seed){let a=Array.from({length:N},(_,i)=>i),r=rng(seed);for(let i=0;i<N;i++){let j=i+r(N-i);[a[i],a[j]]=[a[j],a[i]];}return a;}
function latin(){let rows=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)rows.push([a,3+b,6+(a+b)%3]);return build(9,rows,[0,1,2],3,"Latin3");}
function Fano(){let rows=Array.from({length:7},(_,i)=>[i,(i+1)%7,(i+3)%7]);return build(7,rows,null,3,"Fano");}
function sixDuads(){let E=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)E.push([a,b]);let rows=[];
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)for(let k=j+1;k<E.length;k++)if(new Set([...E[i],...E[j],...E[k]]).size===6)rows.push([i,j,k]);
return build(15,rows,E.map((e,i)=>e.includes(0)?i:-1).filter(i=>i>=0),4,"K6 duads-synthemes");
}
function cyclic(m,V,g){let rows=[];for(let a=0;a<3;a++)for(let i=0;i<m;i++)rows.push([i,m+(i+V[a][0])%m,2*m+(i+V[a][1])%m]);return build(3*m,rows,Array.from({length:m},(_,i)=>i),g,"cyclic lift m="+m);}
function affine(p,V,g){const m=p*(p-1),mod=x=>((x%p)+p)%p,enc=(a,b)=>(a-1)*p+b;
 function mul(x,y){let a=Math.floor(x/p)+1,b=x%p,[c,d]=y;return enc(mod(a*c),mod(a*d+b));}
 let rows=[];for(let k=0;k<3;k++)for(let x=0;x<m;x++)rows.push([x,m+mul(x,V[k][0]),2*m+mul(x,V[k][1])]);return build(3*m,rows,Array.from({length:m},(_,i)=>i),g,"affine lift p="+p);
}
function shells(stock,h){let{G,N}=stock,out=[];for(let r=0;r<N;r++){
 let levels=Array.from({length:2*h+1},()=>[]),q=[r],d=new Int32Array(2*N),p=new Int32Array(2*N);d.fill(-1);p.fill(-1);d[r]=0;
 for(let i=0;i<q.length;i++){let u=q[i];levels[d[u]].push(u);if(d[u]===2*h)continue;
 for(let v of G[u])if(d[v]<0){p[v]=u;d[v]=d[u]+1;q.push(v);}else chk(p[v]===u||p[u]===v,'ball is tree');
 }
 chk(levels[0].length===1&&levels.slice(1).every((L,i)=>L.length===3*2**i),'complete degree-three ball');
 out.push(levels);
 }
return out;
}
function K(h){let k=0;for(let a=0;a<h;a++)k+=3*4**a*Math.abs(1-(-2)**(h-a));return k;}
for(let h=1;h<=15;h++)chk(5*K(h)===18*4**h-15*2**h-3*(-1)**h,'closed K(h)');
function check(stock,h,L,X){
 const{N,rows}=stock,k=X.length,w=N-3*k,s=(-2)**h,M=2*4**h-1,e=N-M;
 chk(w>=0&&new Set(X).size===k&&e>=0,'admissible known X and Moore');let f=new Int32Array(N);f.fill(-1);for(let v of X)f[v]=2;
 let t=rows.map(r=>sum(r.map(v=>(f[v]+1)/3))-1),D=t.filter(z=>z===-1||z===1).length,A=sum(t.map(Math.abs));
 chk(sum(t)===-w&&A<=2*D-w&&D>=w&&(D-w)%2===0,'slot imbalance and parity');
 const KK=K(h),low=-2*e-w,high=e-w;let epsSum=0,epsAbs=0,P=0,Q=0,Pk=0,Qk=0;
 for(let v=0;v<N;v++){
  let fsum=0,c=0;for(let a=0;a<=h;a++)fsum+=sum(L[v][2*a].map(j=>f[j]));
  for(let a=0;a<h;a++)c+=(1-(-2)**(h-a))*sum(L[v][2*a+1].map(j=>t[j-N]));
  chk(fsum===s*f[v]+c,'local radial defect identity');
  chk(low<=fsum&&fsum<=high,'global variable capacity');
  epsSum+=c;epsAbs+=Math.abs(c);P+=pos(low-s*f[v]);Q+=pos(s*f[v]-high);
 }
 const W=(M-s)*w;
 chk(epsSum===-W,'signed total error');
 chk(epsAbs<=KK*A,'absolute error upper');
 chk(epsAbs>=Math.max(2*P+W,2*Q-W),'signed error lower');
 chk(KK*(2*D-w)>=Math.max(2*P+W,2*Q-W),'robust profile');
 if(w===0){let rhs=h%2===0?N*pos(2*2**h-e):2*N*pos(2**h-e);chk(3*KK*D>=rhs,'balanced profile');}
 return{h,N,k,D,w,M,e,P,Q,W,absolute:epsAbs,positiveLower:Math.max(2*P+W,2*Q-W)>0};
}
let controls=[];
for(let stock of[Fano(),latin(),sixDuads(),cyclic(43,[[0,0],[35,14],[19,10]],5),cyclic(101,[[0,0],[53,68],[59,18]],6),affine(17,[[[1,0],[1,0]],[[4,1],[9,11]],[[15,8],[5,9]]],7)]){
 let N=stock.N,A=[];
 if(stock.known){A.push(stock.known);A.push(stock.known.slice(1));let X=new Set(stock.known),outer=Array.from({length:N},(_,v)=>v).filter(v=>!X.has(v));A.push([...stock.known.slice(1),outer[0]]);A.push([...stock.known.slice(2),outer[1],outer[2]]);}
 for(let j=0;j<10;j++){let P=perm(N,N+17*j),k=Math.floor(N/3)-(j%Math.min(3,Math.floor(N/3)+1));A.push(P.slice(0,k));}
 let out=[];
 for(let h=1;2*h+1<=stock.g;h++){let L=shells(stock,h),stats=A.map(X=>check(stock,h,L,X));if(stock.known)chk(stats[0].D===0,'known zero residual');
 out.push({h,subsets:stats.length,rootIdentities:N*stats.length,nonzeroProfile:stats.filter(s=>s.positiveLower).length,minD:Math.min(...stats.map(s=>s.D)),maxD:Math.max(...stats.map(s=>s.D)),known:stock.known?stats[0]:null});
 }
 controls.push({name:stock.name,N,g:stock.g,girthChecks:stock.girthChecks,h:out});
}
// Fano explicit two points: every pair lies on exactly one row and D=3.
// The parity-rounded robust lower already proves >=3.
let F=Fano(),FL=shells(F,1);
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++){let o=check(F,1,FL,[a,b]);chk(o.D===3&&o.w===1&&o.P===6&&o.Q===15&&o.W===9,'Fano sharp parity-rounded profile');}
// Classical ordinary Moore equalities for the two known-cover small shapes.
chk(latin().N===2**3-1+2&&sixDuads().N===2**4-1,'sharp small Moore examples');
function* matching(a){if(!a.length){yield[];return;}for(let j=1;j<a.length;j++)for(let b of matching(a.filter((v,i)=>i!==0&&i!==j)))yield[[a[0],a[j]],...b];}
const n=13,mod=x=>(x+130)%13;
const B=Array.from({length:26},(_,i)=>(i<n?[0,1,4]:[0,2,7]).map(x=>mod(i%n+x)));
const PB=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<B.length;i++)for(let x of B[i])for(let y of B[i])if(x!==y){chk(PB[x][y]<0,'STS pair uniqueness');PB[x][y]=i;}
chk(PB.every((row,i)=>row.every((v,j)=>i===j?v===-1:v>=0)),'STS pair completeness');
const base=B.map((b,i)=>b.includes(0)?i:-1).filter(i=>i>=0);
function shift(u,i){return(u<n?0:n)+mod(u%n+i);}
let cyclicControls=[];
for(let m of matching(base)){
 const rows=[],mate=Array.from({length:n},()=>new Map());for(let p=0;p<n;p++)for(let[u,v]of m){let a=shift(u,p),b=shift(v,p);mate[p].set(a,b);mate[p].set(b,a);rows.push([p,n+a,n+b]);}
 let stock=build(39,rows,Array.from({length:n},(_,i)=>i),4,'cyclic STS13');
 let first=null,triCount=0,threePaired=0,twoPaired=0,triangleTotal=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
  let bb=[PB[b][c],PB[c][a],PB[a][b]];if(new Set(bb).size!==3)continue;triangleTotal++;
  let flag=[mate[a].get(bb[1])===bb[2],mate[b].get(bb[2])===bb[0],mate[c].get(bb[0])===bb[1]],s=flag.filter(Boolean).length;
  if(s>=2){triCount++;if(!first)first={points:[a,b,c],blocks:bb,flag};if(s===2)twoPaired++;else threePaired++;}
 }
 let quadCount=0;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)for(let d=0;d<n;d++){
  let P=[a,b,c,d];if(new Set(P).size!==4||a>Math.min(b,c,d)||b>d)continue;
  let bb=P.map((p,i)=>PB[p][P[(i+1)%4]]);if(new Set(bb).size!==4)continue;
  if(P.every((p,i)=>mate[p].get(bb[(i+3)%4])===bb[i]))quadCount++;
 }
 chk(triangleTotal===260&&triCount>0&&twoPaired>0&&threePaired===0,'exact cyclic template obstruction');
 // Recover first witnessed 8-cycle directly from the named actual expanded rows.
 let {points:P,blocks:bb,flag}=first,cycle=[];
 for(let i=0;i<3;i++){
  let p=P[i],a=bb[(i+1)%3],b=bb[(i+2)%3]; // adjacent blocks at point p
  let ra=rows.findIndex(r=>r.includes(p)&&r.includes(n+a)),rb=rows.findIndex(r=>r.includes(p)&&r.includes(n+b));
  chk(ra>=0&&rb>=0&&(ra===rb)===flag[i],'certificate row match');
  cycle.push(n+a,39+ra);if(ra!==rb)cycle.push(p,39+rb);
 }
 chk(cycle.length===8&&new Set(cycle).size===8&&cycle.every((u,i)=>stock.G[u].includes(cycle[(i+1)%8])),'literal eight-cycle certificate');
 cyclicControls.push({matching:m,girth:2*stock.g,triangleTotal,triCount,twoPaired,threePaired,quadCount,first,cycle});
}
chk(cyclicControls.length===15,'all point-zero pairings');
const data={controls,closedKChecks:15,fanoPairs:21,cyclicSTS:{base,templates:cyclicControls}};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;