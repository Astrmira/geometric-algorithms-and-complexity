function verifyFullSpace(D){
 const P=D.P.map(p=>p.map(BigInt)),Old=Array.from({length:14},(_,i)=>i),V=Old.concat([14]),choose=(A,k)=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=A.length-(k-S.length);j++){S.push(A[j]);f(j+1,S);S.pop()}}f(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),ids=m=>V.filter(i=>m&(1<<i)),pc=m=>ids(m).length,sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),N=P.map(p=>dot(p,p)),abs=x=>x<0n?-x:x,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
 const stats={regularLeaves:0,hybridLeaves:0,cloneLeaves:0,staticCertificates:0,dynamicCertificates:0,hybridCenters:0,hybridUncertainSpheres:0,hybridUncertainPlanes:0,trees:[],reserved:0};
 let oldCir=choose(Old,5).map(Q=>{let L=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((x,j)=>i!==j).map(j=>P[j]))),F=L.reduce((s,x,i)=>s+x*N[Q[i]],0n);if(!F||L.some(x=>!x))throw Error("old nongp");let S=bit(Q.filter((_,i)=>L[i]*F>0n));return{S,B:bit(Q)^S}});
 let dyn=choose(Old,4).map(Q=>{let A=Q.map(i=>P[i]),D=ori(...A),sg=D>0n?1n:-1n;D=abs(D);if(!D)throw Error("old zero orient");let co=Q.map((_,i)=>{let f=x=>{let W=A.slice();W[i]=x;return sg*ori(...W)},b=f([0n,0n,0n]);return [f([1n,0n,0n])-b,f([0n,1n,0n])-b,f([0n,0n,1n])-b,b]});if(co.some((a,i)=>A.some((p,j)=>dot(a.slice(0,3),p)+a[3]!== (i===j?D:0n))))throw Error("barycentric check");let C=[0,1,2].map(k=>co.reduce((s,a,i)=>s+a[k]*N[Q[i]],0n)),b=-co.reduce((s,a,i)=>s+a[3]*N[Q[i]],0n),M=bit(Q)|16384;return{Q,D,co,C,b,M}});
 const R=P.flat().reduce((m,x)=>max(m,abs(x)),0n)*4n;if(R!==BigInt(D.R))throw Error("R mismatch");
 function intervalAdd(a,b){return[a[0]+b[0],a[1]+b[1]]}
 function intervalScale(a,k){return k>=0n?[k*a[0],k*a[1]]:[k*a[1],k*a[0]]}
 function intervalMul(a,b){let v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return[v.reduce(min),v.reduce(max)]}
 function squares(a){let [l,h]=a;return[l<=0n&&h>=0n?0n:min(l*l,h*h),max(l*l,h*h)]}
 function linear(co,L,H,q){let A=[co[3]*q,co[3]*q];for(let j=0;j<3;j++)A=intervalAdd(A,intervalScale([L[j],H[j]],co[j]));return A}
 function sgn([l,h]){if(l>0n)return 1;if(h<0n)return -1;return 0}
 // Exact separable minimum multiplied by 4D, without rounding. The maximum uses exact endpoint maxima.
 function quad(D,C,b,L,H,q){let lo=4n*D*b*q*q,hi=lo;
 for(let j=0;j<3;j++){let A=D,B=C[j]*q,u=A*L[j]*L[j]-B*L[j],v=A*H[j]*H[j]-B*H[j];hi+=4n*D*max(u,v);lo+=2n*A*L[j]<=B&&B<=2n*A*H[j]?-B*B:4n*D*min(u,v)}return[lo,hi]}
 function linU(a,b){let[u,v]=b.other;return intervalAdd([a[b.a]*b.s*b.q,a[b.a]*b.s*b.q],intervalAdd(intervalScale([b.lo[0],b.hi[0]],a[u]),intervalScale([b.lo[1],b.hi[1]],a[v])))}
 function boxSign(B,c){
  let {lo:L,hi:H,q}=B,S=16384;
  for(let i=0;i<4;i++){let a=c.co[i],v;
   if(B.type===0)v=linear(a,L,H,q);
   else if(B.type===1){let [u,w]=B.other;v=linear([R*a[u],R*a[w],a[3],R*B.s*a[B.a]],L,H,q)}
   else {let base=dot(a.slice(0,3),P[B.i])+a[3],U=linU(a,B);if(!base)v=U;else v=intervalAdd([base*q*q,base*q*q],intervalScale(intervalMul([L[2],H[2]],U),B.R))}
   let sign=sgn(v);if(!sign)return 0;if(sign<0)S|=1<<c.Q[i];
  }
  let F;
  if(B.type===0)F=quad(c.D,c.C,c.b,L,H,q);
  else if(B.type===1){let [u,v]=B.other,Z=intervalAdd([q*q,q*q],intervalAdd(squares([L[0],H[0]]),squares([L[1],H[1]]))),K=linU(c.C,B);F=intervalAdd(intervalScale(Z,c.D*R*R),intervalAdd(intervalScale(intervalMul([L[2],H[2]],K),-R),intervalScale(squares([L[2],H[2]]),c.b)));}
  else{let base=c.D*N[B.i]-dot(c.C,P[B.i])+c.b,g=c.C.map((x,j)=>2n*c.D*P[B.i][j]-x),U=linU(g,B),Z=intervalAdd([q*q,q*q],intervalAdd(squares([L[0],H[0]]),squares([L[1],H[1]]))),t=[L[2],H[2]];
    if(!base)F=intervalAdd(intervalScale(U,q*q),intervalScale(intervalMul(t,Z),c.D*B.R));
    else F=intervalAdd([base*q**4n,base*q**4n],intervalAdd(intervalScale(intervalMul(t,U),B.R*q*q),intervalScale(intervalMul(squares(t),Z),c.D*B.R*B.R)));
  }
  let sign=sgn(F);return sign===0?0:sign>0?S:c.M^S;
 }
 function rootFor(key){
  if(key==="cube")return{key,type:0,lo:[-R,-R,-R],hi:[R,R,R],q:1n};
  if(key.startsWith("outside-")){let a=Number(key[8]),s=key.endsWith("--1")?-1n:1n;return{key,type:1,a,s,other:[0,1,2].filter(j=>j!==a),lo:[-1n,-1n,0n],hi:[1n,1n,1n],q:1n}}
  let m=/^clone-(\d+)-(\d+)-(-?1)$/.exec(key);if(!m)throw Error("bad chart "+key);let i=Number(m[1]),a=Number(m[2]),s=BigInt(m[3]),r=D.radii.find(q=>q[0]===i);if(!r)throw Error("bad radius");return{key,type:2,i,a,s,R:BigInt(r[1]),other:[0,1,2].filter(j=>j!==a),lo:[-1n,-1n,0n],hi:[1n,1n,1n],q:1n};
 }
 function reconstruct(key,path){let b=rootFor(key);for(let k of path){let j=0;for(let i=1;i<3;i++)if(b.hi[i]-b.lo[i]>b.hi[j]-b.lo[j])j=i;let m=b.lo[j]+b.hi[j];b.lo=b.lo.map(x=>2n*x);b.hi=b.hi.map(x=>2n*x);b.q*=2n;if(k==="0")b.hi[j]=m;else if(k==="1")b.lo[j]=m;else throw Error("bad bit")}return b}
 function checkLeaf(x){let b=reconstruct(x.chart,x.path),W=ids(x.w);if(W.length!==5||x.c.length!==10)throw Error("bad witness");let triples=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)triples.push(x.w^(1<<W[i])^(1<<W[j]));
 for(let i=0;i<10;i++){let T=triples[i],k=x.c[i];if(k<0){let c=oldCir[-k-1];if(!c||(c.S&T)!==c.S||(c.B&T))throw Error("static cert");stats.staticCertificates++}else{let c=dyn[k-1];if(!c)throw Error("dynamic id");let S=boxSign(b,c);if(!S||(S&T)!==S||((c.M^S)&T))throw Error("dynamic cert "+JSON.stringify({chart:x.chart,path:x.path,k,T,S}));stats.dynamicCertificates++}}
 if(b.type===2)stats.cloneLeaves++;else stats.regularLeaves++;
 }
 function treeCheck(key,paths){let S=new Set(paths);if(S.size!==paths.length)throw Error("duplicate path");let used=0;function f(p){if(S.has(p)){used++;return}if(!paths.some(x=>x.startsWith(p)))throw Error("missing tree child "+key+" "+p);f(p+"0");f(p+"1")}f("");if(used!==paths.length)throw Error("prefix overlap");stats.trees.push({key,leaves:used});}
 // Independent exact true triples at the GP center of each hybrid leaf, from all circuit blockers.
 function centerTrace(num,q){let Z=num.map(BigInt),n0=BigInt(q),blocked=new Set(),zn=dot(Z,Z),mark=(M,S)=>{if(pc(S)===3)blocked.add(S);else if(pc(S)===2)for(let j of V)if(!(M&(1<<j)))blocked.add(S|(1<<j))};
 for(let c of oldCir)mark(c.S|c.B,c.S);
 for(let c of dyn){let v=c.co.map(a=>dot(a.slice(0,3),Z)+a[3]*n0),F=c.D*zn-n0*(dot(c.C,Z)-c.b*n0);if(v.some(x=>!x)||!F)throw Error("hybrid center nongp");let S=16384;for(let i=0;i<4;i++)if(v[i]<0n)S|=1<<c.Q[i];if(F<0n)S=c.M^S;mark(c.M,S)}
 return new Set(choose(V,3).map(bit).filter(T=>!blocked.has(T)));
 }
 let lowSp=dyn.map(c=>{let inside=Old.filter(j=>!c.Q.includes(j)&&c.D*N[j]-dot(c.C,P[j])+c.b<0n);return {...c,inside}}).filter(c=>c.inside.length<=1);
 function ori2(a,b,c,u,v){return(b[u]-a[u])*(c[v]-a[v])-(b[v]-a[v])*(c[u]-a[u])}
 let lowPl=choose(Old,3).map(Q=>{let plus=[],minus=[];for(let i of Old)if(!Q.includes(i))(ori(...Q.map(j=>P[j]),P[i])>0n?plus:minus).push(i);if(Math.min(plus.length,minus.length)>1)return null;
 let A=Q.map(i=>P[i]),x=sub(A[1],A[0]),y=sub(A[2],A[0]),normal=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],b=-dot(normal,A[0]),k=[0,1,2].find(i=>normal[i]),axes=[0,1,2].filter(i=>i!==k),U=ori2(...A,...axes),sign=U>0n?1n:-1n,co=Q.map((_,i)=>{let f=x=>{let R=A.slice();R[i]=x;return sign*ori2(...R,...axes)},b=f([0n,0n,0n]);return[f([1n,0n,0n])-b,f([0n,1n,0n])-b,f([0n,0n,1n])-b,b]}),C=[0,1,2].map(j=>co.reduce((s,a,i)=>s+a[j]*N[Q[i]],0n)),cc=-co.reduce((s,a,i)=>s+a[3]*N[Q[i]],0n);return{Q,plus,minus,normal,b,D:abs(U),co,C,cc};
 }).filter(Boolean);
 if(lowSp.length!==186||lowPl.length!==26)throw Error("shallow family count");
 function checkHybrid(x){let b=reconstruct(x.chart,x.path),{lo:L,hi:H,q}=b;if(b.type!==0)throw Error("hybrid noncube");let c=x.center,num=c.num.map(BigInt),den=BigInt(c.den);if(den<=0n||num.some((p,i)=>p*q<L[i]*den||p*q>H[i]*den))throw Error("center outside box");
 let U=centerTrace(c.num,c.den);stats.hybridCenters++;
 for(let s of lowSp){if(sgn(quad(s.D,s.C,s.b,L,H,q)))continue;stats.hybridUncertainSpheres++;let signs=s.co.map(a=>sgn(linear(a,L,H,q))),Q=s.Q.concat([14]),S=16384|bit(s.Q.filter((_,i)=>signs[i]<0)),A=[];
 if(signs.some(x=>!x)){A=choose(Q,3-s.inside.length).map(q=>bit(q)|bit(s.inside))}
 else {let B=bit(Q)^S;A=[S,B].map(T=>T|bit(s.inside)).filter(T=>pc(T)===3)}
 A.forEach(t=>U.add(t));
 }
 for(let p of lowPl){if(sgn(linear([...p.normal,p.b],L,H,q)))continue;stats.hybridUncertainPlanes++;let signs=p.co.map(a=>sgn(linear(a,L,H,q))),Q=p.Q.concat([14]),S=16384|bit(p.Q.filter((_,i)=>signs[i]<0)),sides=[];
 if(signs.some(x=>!x))sides=choose(Q,2).concat(choose(Q,3)).map(bit);
 else{let B=bit(Q)^S;if(pc(S)===1)sides=[B];else if(pc(B)===1)sides=[S];else{let z=sgn(quad(p.D,p.C,p.cc,L,H,q));sides=z>0?[S]:z<0?[B]:[S,B]}}
 for(let s of sides)for(let I of [p.plus,p.minus])if(pc(s|bit(I))===3)U.add(s|bit(I));
 }
 if(ids(x.w).length!==5||choose(ids(x.w),3).map(bit).some(t=>U.has(t)))throw Error("hybrid witness false");stats.hybridLeaves++;
 }
 for(let x of D.regular)checkLeaf(x);for(let x of D.hybrid)checkHybrid(x);for(let x of D.clone)checkLeaf(x);
 for(let x of D.reserved){let b=reconstruct(x.chart,x.path);if(!D.radii.some(([i,r])=>b.lo.every((l,j)=>l>b.q*(P[i][j]-BigInt(r))&&b.hi[j]<b.q*(P[i][j]+BigInt(r)))))throw Error("uncovered clone box");stats.reserved++}
 const main=D.regular.concat(D.hybrid,D.reserved),keys=["cube",...Array.from({length:3},(_,i)=>["outside-"+i+"--1","outside-"+i+"-1"]).flat()];
 for(let key of keys)treeCheck(key,main.filter(x=>x.chart===key).map(x=>x.path));
 for(let [i]of D.radii)for(let a=0;a<3;a++)for(let s of [-1,1]){let key="clone-"+i+"-"+a+"-"+s;treeCheck(key,D.clone.filter(x=>x.chart===key).map(x=>x.path))}
 if(stats.trees.length!==7+6*D.radii.length)throw Error("tree inventory");
 return stats;
}

// Node replay: place the proof data alongside this file with the displayed suffixes.
const fs=require("fs"),path=require("path"),file=process.argv[2]||"meta.json",D=JSON.parse(fs.readFileSync(file,"utf8")),dir=path.dirname(file);
const read=(f)=>JSON.parse(fs.readFileSync(path.join(dir,f),"utf8"));
D.regular=[];for(let a of D.regularFiles){let q=read(a.file);if(q.length!==a.count)throw Error("regular part count");D.regular.push(...q.map(([i,p,w,c])=>({chart:D.regularCharts[i],path:p,w,c})))}
D.hybrid=[];for(let a of D.hybridFiles){let q=read(a.file);if(q.length!==a.count)throw Error("hybrid part count");D.hybrid.push(...q)}
D.clone=read(D.cloneFile).map(([chart,path,w,c])=>({chart,path,w,c}));if(D.regular.length!==4938||D.hybrid.length!==275||D.clone.length!==452||D.reserved.length!==70)throw Error("inventory");
const stats=verifyFullSpace(D);console.log(JSON.stringify(stats,null,2));
