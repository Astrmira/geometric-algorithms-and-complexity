import fs from "node:fs";
const data=JSON.parse(fs.readFileSync(process.argv[2]||"data.json","utf8"));
const Z=BigInt,sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(a,v)=>a.map(x=>x*v),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c));
let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
const scale=10000000000n,epsD=10000000000n,baseD=Z(data.D),H=20n;
const rnd=v=>v.map(Z),V=rnd(data.v),B=data.stock.map(s=>s.p.map(Z)),P=data.P;
ck(V[0]<0n,"lift orientation");const proj=x=>[V[1]*x[0]-V[0]*x[1],V[2]*x[0]-V[0]*x[2]];
const dual=w=>[V[1]*w[0]+V[2]*w[1],-V[0]*w[0],-V[0]*w[1]];
let R=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>4*i+j)),C=Array.from({length:4},(_,j)=>Array.from({length:4},(_,i)=>4*i+j)),Dg=P.map((j,i)=>4*i+j),F=[...R,...C,Dg];
let U=B.map(proj),D=[],E=[],W=[];
for(let i=0;i<16;i++){
 let [d,ws]=data.dw[i],q=rnd(d),d3=[0n,q[0],q[1]],e3=[0n,-q[1],q[0]];D.push(d3);E.push(e3);
 ck(det(V,d3,e3)!==0n,"vertical tetra directions span");
 let inc=F.map((f,j)=>f.includes(i)?j:-1).filter(j=>j>=0);ck(inc.length===ws.length,"incident normal count");
 let row={};for(let j=0;j<inc.length;j++){let l=inc[j],w=dual(rnd(ws[j]));row[l]=w;ck(dot(w,V)===0n,"projected normal");ck(dot(w,d3)<0n,"vertical free wedge");for(let k of F[l])if(k!==i)ck(dot(w,sub(B[k],B[i]))>0n,"strict incident projection separator")}
 W.push(row)
}
const points=[];const denom=baseD*scale*epsD**2n;
for(let k=0;k<4;k++)for(let i=0;i<16;i++){let q=Z(k);
 points.push(add(add(sc(B[i],scale*epsD**2n),sc(V,H*q*baseD*epsD**2n)),add(sc(D[i],q*q*baseD*epsD),sc(E[i],q**3n*baseD))))}
const G=[];for(let k=0;k<4;k++)for(let l=0;l<9;l++)G.push({k,l,vertices:F[l].map(i=>16*k+i)});for(let i=0;i<16;i++)G.push({i,vertices:Array.from({length:4},(_,k)=>16*k+i)});
const volume=G.map(o=>{let [a,b,c,d]=o.vertices.map(i=>points[i]);let v=det(sub(b,a),sub(c,a),sub(d,a));ck(v!==0n,"genuine tetra");return String(v)});
function deltaPair(A,B,n,p=null){let a=A.vertices.map(i=>dot(n,points[i])),b=B.vertices.map(i=>dot(n,points[i]));
 if(p===null){
  let ma=a.reduce((x,y)=>x<y?x:y),mb=b.reduce((x,y)=>x>y?x:y);return ma-mb
 }
 let c=dot(n,points[p]);let x=A.vertices.filter(i=>i!==p).map(i=>dot(n,points[i])-c),y=B.vertices.filter(i=>i!==p).map(i=>c-dot(n,points[i]));return [...x,...y].reduce((x,y)=>x<y?x:y)
}
const Uvec=[10000n,-100n,0n],Vvec=[100n,10000n,0n],baseNorm=o=>[-B[o][1],-B[o][0],baseD];
function baseSep(l,m){ // A=F[l] positive; B=F[m] negative
 if(l<4&&m<4)return negV(Uvec);
 if(l>=4&&m<8)return negV(Vvec);
 if(l<4&&m>=4&&m<8)return baseNorm(l*4+m-4);
 if(m===8){ // construct D positive, row/col negative, then negate
  let i,j,n;
  if(l<4){i=l;j=P[i];let o=i*4+j;
   if(i===0||i===3)n=sc(Uvec,i===0?1n:-1n);
   else{let lam=i===1?3n:-3n,t=i===1?-1n:1n;n=add(add(sc(baseNorm(o),2n*25n*10001n),sc(Uvec,-lam*baseD*25n)),sc(Vvec,t*2n*baseD))}
  } else {j=l-4;i=P.indexOf(j);let o=i*4+j;
   if(j===0||j===3)n=sc(Vvec,j===0?1n:-1n);
   else {let lam=i===0?3n:-3n;n=add(sc(baseNorm(o),2n*10001n),sc(Vvec,-lam*baseD))}
  }
  return negV(n)
 }
 throw Error("base case")
}
function negV(a){return sc(a,-1n)}
let certs=[],classes={};function emit(a,b,n,kind){
 let A=G[a],B=G[b],same=A.vertices.filter(x=>B.vertices.includes(x));ck(same.length<=1,"line family linear");let p=same.length?same[0]:null;
 let m=deltaPair(A,B,n,p);ck(m>0n,"strict separator "+a+","+b+" "+kind);
 classes[kind]=(classes[kind]||0)+1;certs.push({a,b,n:n.map(String),shared:p,margin:String(m)})
}
function projSep(l,i){let f=F[l];for(let a of f)for(let b of f)if(a!==b){
 let d=sub(U[b],U[a]),w=[-d[1],d[0]],side=f.map(j=>dot(w,sub(U[j],U[a]))),out=dot(w,sub(U[i],U[a]));
 if(side.every(z=>z>=0n)&&out<0n)return dual(w);
 }throw Error("no nonincident projected separator")}
for(let a=0;a<G.length;a++)for(let b=a+1;b<G.length;b++){
 let A=G[a],B=G[b];
 if(a<36&&b<36){if(A.k===B.k)emit(a,b,baseSep(A.l,B.l),"same_slice");else emit(a,b,negV(V),"different_slice")}
 else if(a>=36){let w=sub(U[A.i],U[B.i]);emit(a,b,dual(w),"two_vertical")}
 else{
  let i=B.i;if(!F[A.l].includes(i))emit(a,b,projSep(A.l,i),"nonincident");
  else{let q=Z(A.k),t=add(add(sc(V,H*epsD**2n),sc(D[i],2n*q*epsD)),sc(E[i],3n*q*q)),n0=W[i][A.l],den=dot(V,t);
   ck(den>0n,"curve tangent denominator");let n=sub(sc(n0,den),sc(V,dot(n0,t)));ck(dot(n,t)===0n,"corrected plane tangent");emit(a,b,n,"incident")}
 }
}
ck(certs.length===1326,"all pairs");
console.log(JSON.stringify({denom:String(denom),points:points.map(v=>v.map(String)),V:V.map(String),D:D.map(v=>v.map(String)),E:E.map(v=>v.map(String)),tetra:G.map(g=>g.vertices),volume,classes,certs,checks}))
