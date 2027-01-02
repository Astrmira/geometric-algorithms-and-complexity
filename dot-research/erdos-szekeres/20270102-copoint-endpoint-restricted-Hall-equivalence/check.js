
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
function planeBoxes(P,O,T){
 let n=P.length,V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),F=O.map((v,r)=>{let W=[];for(let k=0;k<n;k++)W.push({lo:V[v[k]][r],hi:V[v[k]][r],inc:true,L:k,U:k});for(let k=0;k<=n;k++)W.push({lo:k?V[v[k-1]][r]:-Infinity,hi:k<n?V[v[k]][r]:Infinity,inc:false,L:k,U:k-1});return W;}),G=new Map;
 for(let a of F[0])for(let b of F[1])for(let c of F[2]){let lo=a.lo+b.lo+c.lo,hi=a.hi+b.hi+c.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&b.inc&&c.inc))continue;let A=[a,b,c],g=A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0);G.set(g.join(),g);}
 return maximal([...G.values()]);
}
function maximal(A){let M=new Map(A.map(x=>[x.join(),x]));let B=[...M.values()];return B.filter(x=>!B.some(y=>x!==y&&y.every((v,i)=>v>=x[i])));}
function project(B,mask){return maximal(B.map(x=>x.map((v,r)=>mask>>r&1?v:0)));}
function cells(B,mask=7){let S=new Set;for(let b of B){let L=b.map((v,r)=>mask>>r&1?v:1);for(let x=1;x<=L[0];x++)for(let y=1;y<=L[1];y++)for(let z=1;z<=L[2];z++)S.add([x,y,z].map((v,r)=>mask>>r&1?v:0).join());}return S;}
function equal(A,B){return A.size===B.size&&[...A].every(x=>B.has(x));}
function pairB(O,T,r){let n=O[0].length,q=(r+1)%3,B=[];for(let i=0;i<n;i++){let x=[0,0,0];x[r]=T[r][0][i];x[q]=T[q][i][n-1];B.push(x);}return maximal(B);}


function arcs(P,W){let n=P.length,{O,I}=stage(P),T=W.map((w,r)=>table(O,I,r,w)),E=[];
for(let r=0;r<3;r++){let H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-((i+1<n)?T[r][i+1][j]:0),m=p(i,j)-p(i,j-1);if(m<0)throw Error("negative");if(m)H.push([i,j,m,O[r][i],O[(r+1)%3][j]]);}E.push(H);}return {E,O,I,T};}

function verify(P){
 let n=P.length,S=P.map(v=>[v[0],v[1]-v[0],-v[1]]),W=[0,1,2].map(()=>Array(n).fill(1)),{E,O,I,T}=arcs(P,W),pairs=new Map,rows=[],miss=0,domChecks=0,neighborChecks=0,subsetVolume=0,downsets=0,restrictedMatrices=0,endpointChecks=0;
 let L=(r,s,t,strictS=false,strictT=false)=>E[r].filter(e=>(strictS?S[e[3]][r]>s:S[e[3]][r]>=s)&&(strictT?S[e[4]][(r+1)%3]<t:S[e[4]][(r+1)%3]<=t)).length;
 function ok(A){let lo=[S[A[2][4]][0],S[A[0][4]][1],S[A[1][4]][2]],hi=[S[A[0][3]][0],S[A[1][3]][1],S[A[2][3]][2]];return lo.every((v,r)=>v<=hi[r])&&lo.reduce((a,b)=>a+b)<=0&&hi.reduce((a,b)=>a+b)>=0;}
 for(let e1 of E[1])for(let e2 of E[2]){
 let C=S[e1[3]][1],d1=S[e1[4]][2],D=S[e2[3]][2],A=S[e2[4]][0];if(d1>D)continue;
 let a=Math.max(A,-C-D),c=Math.min(C,-A-d1),d=-a-c,y,z,typ;
 if(d1>-A-C){typ=1;y=L(1,c,d,true,false);z=L(2,d,a);}
 else if(D<-A-C){typ=2;y=L(1,c,d);z=L(2,d,a,false,true);}
 else{typ=3;y=L(1,c,d);z=L(2,d,a);}
 let key=[y,z].join(),h=L(0,a,c),mask=0;for(let i=0;i<n;i++)if(S[i][0]>=a&&S[i][1]<=c)mask|=1<<i;
 if(y<1||z<1||pairs.has(key))throw Error("pair cell collision");let obj={a,c,d,y,z,h,mask,typ};pairs.set(key,obj);rows.push(obj);
 let K=E[0].filter(e0=>ok([e0,e1,e2]));if(K.length!==h)throw Error("pair capacity");
 let Xi=P.map((p,i)=>i).filter(i=>mask>>i&1),X=Xi.map(i=>P[i]);if(X.length){let Rx=arcs(X,[0,1,2].map(()=>X.map(()=>1))).E[0].map(e=>[Xi[e[3]],Xi[e[4]]].join()),orig=K.map(e=>[e[3],e[4]].join());if(Rx.length!==orig.length||Rx.some(e=>!orig.includes(e)))throw Error("restricted critical matrix");restrictedMatrices++;}
 obj.outMasks=[];obj.inMasks=[];obj.outOnly=[];obj.inOnly=[];
 for(let e0 of K){let o=0,ii=0;for(let i=0;i<n;i++){let b=ok([[I[0][i],I[1][i],1,i,i],e1,e2]);if(b!==Boolean(mask>>i&1))throw Error("replace formula");neighborChecks++;if(I[0][e0[4]]>=I[0][i]&&I[1][e0[4]]<=I[1][i])o|=1<<i;if(I[0][e0[3]]>=I[0][i]&&I[1][e0[3]]<=I[1][i])ii|=1<<i;}
 obj.outMasks.push(o&mask);obj.inMasks.push(ii&mask);obj.outOnly.push(o);obj.inOnly.push(ii);}
 }
 let D=planeBoxes(P,O,T),YZ=cells(project(D,6),6);if(YZ.size!==pairs.size||[...YZ].some(v=>!pairs.has(v.split(',').slice(1).join())))throw Error("projection");
 for(let [k,p] of pairs){let h=Math.max(0,...D.filter(v=>v[1]>=p.y&&v[2]>=p.z).map(v=>v[0]));if(h!==p.h)throw Error("height");}
 let U=O.map((o,r)=>{let X=[];for(let i=0;i<n;i++)X.push({lo:S[o[i]][r],hi:S[o[i]][r],inc:true,L:i,U:i});for(let i=0;i<=n;i++)X.push({lo:i?S[o[i-1]][r]:-Infinity,hi:i<n?S[o[i]][r]:Infinity,inc:false,L:i,U:i-1});return X;});
 for(let a of U[0])for(let c of U[1])for(let d of U[2]){let lo=a.lo+c.lo+d.lo,hi=a.hi+c.hi+d.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&c.inc&&d.inc))continue;
 let Y=c.L<n&&d.U>=0?T[1][c.L][d.U]:0,Z=d.L<n&&a.U>=0?T[2][d.L][a.U]:0,ma=Math.max(a.lo,-c.hi-d.hi),mc=Math.min(c.hi,-a.lo-d.lo);
 for(let y=1;y<=Y;y++)for(let z=1;z<=Z;z++){let p=pairs.get([y,z].join());if(!p||ma<p.a||mc>p.c)throw Error("canonical dominance "+JSON.stringify({P,p,a,c,d,ma,mc}));domChecks++;}}
 for(let m=1;m<1<<n;m++){let X=P.filter((p,i)=>m>>i&1),w=[0,1,2].map(()=>X.map(()=>1)),X0=stage(X),V=cells(planeBoxes(X,X0.O,w.map((v,r)=>table(X0.O,X0.I,r,v)))).size,NN=rows.filter(o=>o.mask&m).reduce((s,o)=>s+o.h,0);if(NN<V)throw Error("subset bound");for(let type of ["outMasks","inMasks","outOnly","inOnly"]){let v=rows.reduce((s,o)=>s+o[type].filter(z=>z&m).length,0);if(v<V)throw Error("endpoint Hall bound "+type);endpointChecks++;}subsetVolume+=V;let down=true;for(let x=0;x<n;x++)if(m>>x&1)for(let y=0;y<n;y++)if(I[0][y]<=I[0][x]&&I[1][y]>=I[1][x]&&!(m>>y&1))down=false;downsets+=down;}
 return {pairs:pairs.size,domChecks,neighborChecks,subsetVolume,downsets,subsets:(1<<n)-1,volume:cells(D).size,restrictedMatrices,endpointChecks};
}
let Q={banks:0,roots:0,pairs:0,domChecks:0,neighborChecks:0,subsets:0,subsetVolume:0,downsets:0,volume:0,mixedZero:0,restrictedMatrices:0,endpointChecks:0};
for(let i=0;i<600;i++){let n=1+rand(8),P;for(;;){P=Array.from({length:n},()=>[rand(101),rand(101)]);if([0,1,2].every(r=>new Set(P.map(v=>r===0?v[0]:r===1?v[1]-v[0]:-v[1])).size===n))break;}
 let v=verify(P);Q.banks++;Q.roots+=n;for(let k of Object.keys(v))Q[k]+=v[k];
 for(let a of P)for(let c of P)for(let d of P)if(a[0]+c[1]-c[0]-d[1]===0&&!(a===c&&c===d))Q.mixedZero++;}
console.log(JSON.stringify(Q,null,2));