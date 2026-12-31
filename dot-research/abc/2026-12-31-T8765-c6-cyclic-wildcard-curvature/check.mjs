const Z=BigInt,zero=[0n,0n,0n],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),sc=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c)),min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
let seed=971621;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function sep(A,B){let u=sub(A[1],A[0]),v=sub(B[1],B[0]),w=cross(u,v);
 function ok(w){return min(A.map(p=>dot(w,p)))>max(B.map(p=>dot(w,p)))}
 if(w.some(x=>x)){if(ok(w))return w;if(ok(sc(w,-1n)))return sc(w,-1n)}
 for(let a of A){let d=dot(v,v),s=dot(sub(a,B[0]),v);s=s<0n?0n:s>d?d:s;let w=sub(sc(sub(a,B[0]),d),sc(v,s));if(ok(w))return w}
 for(let b of B){let d=dot(u,u),s=dot(sub(b,A[0]),u);s=s<0n?0n:s>d?d:s;let w=sub(sc(u,s),sc(sub(b,A[0]),d));if(ok(w))return w}
 return null
}
function run(n,l){
 let N=4**n,W=[1n,0n,0n],words=Array.from({length:N},(_,x)=>Array.from({length:n},(_,i)=>(x>>(2*i))&3));
 let S=Array.from({length:n},(_,s)=>Array.from({length:l},(_,j)=>(s+j)%n));
 let lines=[];
 for(let s=0;s<n;s++){let M=new Map;for(let j=0;j<N;j++){let w=words[j],t=w[S[s][0]];if(S[s].some(i=>w[i]!==t))continue;let key=w.map((v,i)=>S[s].includes(i)?"*":v).join("");if(!M.has(key))M.set(key,[]);M.get(key).push(j)}
  for(let e of M.values()){e.sort((a,b)=>words[a][S[s][0]]-words[b][S[s][0]]);ck(e.length===4,"combinatorial line size");lines.push({s,e})}}
 let good=null;
 for(let trial=0;trial<30;trial++){
  let u=Array.from({length:n},(_,i)=>[1000000n+Z(rng()%1999)-999n,Z(Math.round(1e6*Math.cos(2*Math.PI*i/n)))+Z(rng()%1999)-999n,Z(Math.round(1e6*Math.sin(2*Math.PI*i/n)))+Z(rng()%1999)-999n]);
  let Q=u.map(v=>cross(v,W)),VS=S.map(A=>A.map(i=>u[i]).reduce(add,zero)),QS=VS.map(v=>cross(v,W)),RS=S.map(A=>sc(W,Z(A.length)));
  let ok=true;for(let i=0;i<n;i++){if(det(VS[i],QS[i],RS[i])===0n)ok=false;for(let j=i+1;j<n;j++){let v=cross(VS[i],VS[j]);if(dot(v,QS[i])<=0n||dot(v,QS[j])>=0n)ok=false}}if(!ok)continue;
  let P=words.map(w=>w.map((x,i)=>sc(u[i],Z(x))).reduce(add,zero));if(new Set(P.map(x=>x.join())).size!==N)continue;
  let normals=[],nshared=0,ndisjoint=0;
  outer:for(let a=0;a<lines.length;a++)for(let b=a+1;b<lines.length;b++){
   let A=lines[a],B=lines[b],p=A.e.find(i=>B.e.includes(i));
   if(p!==undefined){nshared++;normals.push({a,b,p});continue}
   let v=sep([P[A.e[0]],P[A.e[3]]],[P[B.e[0]],P[B.e[3]]]);if(!v){ok=false;break outer}ndisjoint++;normals.push({a,b,v})
  }
  if(ok){good={trial,u,Q,VS,QS,RS,P,normals,nshared,ndisjoint};break}
 }
 ck(!!good,"found rational baseline");
 let {u,Q,VS,QS,RS,P,normals,nshared,ndisjoint}=good,den=100n,pcert=null;
 for(let z=0;z<20;z++,den*=10n){
  let P1=words.map((w,i)=>add(sc(P[i],den*den),add(w.map((x,j)=>sc(Q[j],den*Z(x)**2n)).reduce(add,zero),sc(W,w.reduce((s,x)=>s+Z(x)**3n,0n)))));
  let ok=true,md=null;
  for(let e of lines){let [a,b,c,d]=e.e.map(i=>P1[i]);if(det(sub(b,a),sub(c,a),sub(d,a))===0n){ok=false;break}}
  if(!ok)continue;
  for(let q of normals){let A=lines[q.a],B=lines[q.b],v=q.v;
   if(q.p!==undefined){let i=A.s,j=B.s,t=Z(words[q.p][S[i][0]]),r=Z(words[q.p][S[j][0]]);
    let a=add(sc(VS[i],den*den),add(sc(QS[i],2n*den*t),sc(RS[i],3n*t*t)));
    let b=add(sc(VS[j],den*den),add(sc(QS[j],2n*den*r),sc(RS[j],3n*r*r)));v=cross(a,b);
    if(dot(v,QS[i])<0n)v=sc(v,-1n);
    let p=dot(v,P1[q.p]),d=min([...A.e.filter(x=>x!==q.p).map(x=>dot(v,P1[x])-p),...B.e.filter(x=>x!==q.p).map(x=>p-dot(v,P1[x]))]);if(d<=0n){ok=false;break}if(md===null||d<md)md=d;
   }else{let d=min(A.e.map(x=>dot(v,P1[x])))-max(B.e.map(x=>dot(v,P1[x])));if(d<=0n){ok=false;break}if(md===null||d<md)md=d}
  }
  if(ok){pcert={den:String(den),minRaw:String(md),points:P1.map(p=>p.map(String))};break}
 }
 ck(!!pcert,"complete physical pair separation");
 checks+=lines.length+normals.length;
 let obj={n,l,N,lines:lines.length,nshared,ndisjoint,trial:good.trial,directions:u.map(v=>v.map(String)),epsDen:pcert.den,minRaw:pcert.minRaw,checks};
 return obj
}
let ans=[];for(let n=2;n<=4;n++)for(let l=1;l<n;l++)ans.push(run(n,l));for(let [n,l] of [[5,2],[5,3],[5,4],[6,4],[6,5]])ans.push(run(n,l));console.log(JSON.stringify({ans,checks,lines:ans.reduce((s,x)=>s+x.lines,0),pairs:ans.reduce((s,x)=>s+x.nshared+x.ndisjoint,0)}))
