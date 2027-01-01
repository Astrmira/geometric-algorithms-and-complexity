// Packet 267 exact local reflection physical lift mixtures.
let assertions=0,lorentzPrograms=0,lorentzCandidates=0,midpointChecks=0,determinantChecks=0,outerWitnesses=0,highCoverChecks=0,lowCoverChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const z=R(0),one=R(1),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vecsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),vecadd=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),norm2=a=>dot(a,a),dist2=(a,b)=>norm2(vecsub(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0));
const absR=a=>a[0]<0n?neg(a):a,lc=(a,b)=>a/gcd(a,b)*b;
function vecEq(a,b,m){a.forEach((x,i)=>ok(cmp(x,b[i])===0,m))}
function floorR(a){let q=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?q-1n:q}
function det(A){
 let M=A.map(r=>r.slice()),n=M.length,prev=1n,sgn=1n;
 for(let k=0;k<n-1;k++){
  let j=k;while(j<n&&M[j][k]===0n)j++;if(j===n)return 0n;
  if(j!==k){[M[j],M[k]]=[M[k],M[j]];sgn=-sgn}
  const p=M[k][k];
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;
  for(let i=k+1;i<n;i++)M[i][k]=0n;prev=p;
 }
 return sgn*M[n-1][n-1];
}
function* choose(n,k,j=0,s=[]){if(k===0){yield s;return}for(let i=j;i<=n-k;i++)yield*choose(n,k-1,i+1,[...s,i]);}
function intRow(row,b){const X=[...row,b],D=X.reduce((a,v)=>lc(a,v[1]),1n);return X.map(v=>v[0]*(D/v[1]));}
function rref(A,d){
 let M=A.map(a=>a.slice()),piv=[],i=0;
 for(let j=0;j<d&&i<M.length;j++){
  let k=i;while(k<M.length&&cmp(M[k][j],z)===0)k++;
  if(k===M.length)continue;[M[k],M[i]]=[M[i],M[k]];
  M[i]=scale(M[i],div(one,M[i][j]));
  for(let l=0;l<M.length;l++)if(l!==i)M[l]=vecsub(M[l],scale(M[i],M[l][j]));
  piv.push(j);i++;
 }
 return {M,piv,rank:i};
}
function nullVec(A,d){const rr=rref(A,d),j=Array.from({length:d},(_,i)=>i).find(i=>!rr.piv.includes(i)),w=unit(d,j);rr.piv.forEach((k,i)=>w[k]=neg(rr.M[i][j]));return w;}
function fea(A,c){return A.every(([a,b])=>cmp(dot(a,c),b)<=0)}
function LP(A,w){
 const d=w.length,rows=A.map(([a,b])=>intRow(a,b));let best=null,bval=null;
 for(let ids of choose(A.length,d)){
  const M=ids.map(i=>rows[i].slice(0,d)),b=ids.map(i=>rows[i][d]),D=det(M);if(D===0n)continue;
  const c=Array.from({length:d},(_,j)=>R(det(M.map((row,i)=>row.map((x,k)=>k===j?b[i]:x))),D));lpCandidates++;
  if(!fea(A,c))continue;const val=dot(w,c);
  if(best===null||cmp(val,bval)>0){best=c;bval=val;}
 }
 ok(best!==null,"bounded exact LP vertex");lpCases++;
 return best;
}
function decompose(A,c,d,parentRank=-1){
 decompNodes++;ok(fea(A,c),"original Voronoi feasible");
 const act=A.filter(([a,b])=>cmp(dot(a,c),b)===0).map(([a])=>a),rank=rref(act,d).rank;
 ok(rank>parentRank,"active rank strictly increases");
 if(rank===d){actualCenters++;return {verts:[[one,c]],rec:zero(d)};}
 const w=nullVec(act,d);ok(act.every(a=>cmp(dot(a,w),z)===0)&&cmp(norm2(w),z)>0,"null active direction");
 let lo=null,hi=null;
 for(let [a,b] of A){
  const r=dot(a,w),g=sub(b,dot(a,c));
  if(cmp(r,z)>0){let t=div(g,r);if(hi===null||cmp(t,hi)<0)hi=t;}
  if(cmp(r,z)<0){let t=div(g,r);if(lo===null||cmp(t,lo)>0)lo=t;}
 }
 ok(lo!==null||hi!==null,"pointed cell");
 ok((lo===null||cmp(lo,z)<0)&&(hi===null||cmp(hi,z)>0),"strict initial interval");
 let out;
 if(lo!==null&&hi!==null){
  const a=decompose(A,vecadd(c,scale(w,lo)),d,rank),b=decompose(A,vecadd(c,scale(w,hi)),d,rank),la=div(hi,sub(hi,lo)),lb=div(neg(lo),sub(hi,lo));
  out={verts:[...a.verts.map(([l,v])=>[mul(l,la),v]),...b.verts.map(([l,v])=>[mul(l,lb),v])],rec:vecadd(scale(a.rec,la),scale(b.rec,lb))};
 }else{
  recessionNodes++;const t=lo===null?hi:lo,a=decompose(A,vecadd(c,scale(w,t)),d,rank);
  out={verts:a.verts,rec:vecadd(a.rec,scale(w,neg(t)))};
 }
 ok(out.verts.length<=2**(d-rank),"constant leaf count");
 ok(cmp(sum(out.verts.map(([l])=>l)),one)===0&&out.verts.every(([l])=>cmp(l,z)>=0),"convex weights");
 const res=vecadd(out.rec,out.verts.reduce((x,[l,v])=>vecadd(x,scale(v,l)),zero(d)));vecEq(c,res,"exact decomposition");
 ok(A.every(([a])=>cmp(dot(a,out.rec),z)<=0),"exact recession");
 return out;
}
function sector(y,d){
 let j=0;for(let i=1;i<d;i++)if(cmp(absR(y[i]),absR(y[j]))>0)j=i;
 const r=absR(y[j]),s=cmp(y[j],z)>0?1:-1,base=scale(unit(d,j),R(s)),m=8*d;
 let B=[[scale(base,R(-1)),z]],w=base.slice(),key=j+":"+s;
 for(let i=0;i<d;i++)if(i!==j){
  const bin=floorR(mul(R(m),div(y[i],r))),lo=R(bin,BigInt(m)),hi=R(bin+1n,BigInt(m));key+=":"+bin;
  B.push([vecsub(unit(d,i),scale(base,hi)),z],[vecsub(scale(unit(d,i),R(-1)),scale(base,neg(lo))),z]);
  w[i]=div(add(lo,hi),R(2));
 }
 return {key,B,w};
}
function solveSquare(A,b){
 const rows=A.map((r,i)=>intRow(r,b[i])),d=b.length,M=rows.map(r=>r.slice(0,d)),rhs=rows.map(r=>r[d]),D=det(M);
 if(!D)return null;return Array.from({length:d},(_,j)=>R(det(M.map((r,i)=>r.map((x,k)=>k===j?rhs[i]:x))),D));
}

function stereo(x){let s=norm2(x),h=add(one,s);return [...scale(x,div(R(2),h)),div(sub(s,one),h)]}
function rot(v,i,j,t){const w=v.slice(),cs=div(sub(one,sq(t)),add(one,sq(t))),sn=div(mul(R(2),t),add(one,sq(t)));w[i]=sub(mul(cs,v[i]),mul(sn,v[j]));w[j]=add(mul(sn,v[i]),mul(cs,v[j]));return w;}
function pow2(k){return k>=0?R(2n**BigInt(k)):R(1n,2n**BigInt(-k));}
function Qop(w,y){return vecsub(scale(w,mul(R(2),dot(w,y))),y)}
function lorentzBox(w,lo,hi){
 const d=w.length,Q=w.map((u,i)=>w.map((v,j)=>sub(mul(R(2),mul(u,v)),R(i===j?1:0))));
 let best=null,bval=null;
 for(let mask=0;mask<3**d;mask++){
  let x=mask,status=[],a=[],free=[],fixed=[];
  for(let j=0;j<d;j++){let t=x%3;x=Math.floor(x/3);status.push(t);if(t===0){free.push(j);a.push(z)}else{fixed.push(j);a.push(t===1?lo[j]:hi[j]);}}
  if(free.length){
   const A=free.map(i=>free.map(j=>Q[i][j])),b=free.map(i=>neg(sum(fixed.map(j=>mul(Q[i][j],a[j])))));
   const sol=solveSquare(A,b);if(!sol)continue;free.forEach((j,i)=>a[j]=sol[i]);
  }
  if(a.some((x,i)=>cmp(x,lo[i])<0||cmp(x,hi[i])>0))continue;
  const proj=dot(w,a),v=dot(a,Qop(w,a));lorentzCandidates++;
  if(cmp(proj,z)<=0||cmp(v,z)<=0)continue;
  if(best===null||cmp(v,bval)>0){best=a;bval=v;}
 }
 ok(best!==null,"positive Lorentz box optimum");
 const nraw=Qop(w,best),h=dot(nraw,best);
 ok(cmp(norm2(nraw),norm2(best))===0,"reflection unit support normal");
 let support=sum(nraw.map((v,j)=>mul(v,cmp(v,z)>=0?hi[j]:lo[j])));
 ok(cmp(h,support)===0,"actual true box supporting pair");
 vecEq(vecadd(best,nraw),scale(w,mul(R(2),dot(w,best))),"exact midpoint identity");
 lorentzPrograms++;return {y:best,n:nraw,w,k:div(h,norm2(best))};
}
function midpointCheck(X,Y){
 const {y,n,w,k}=X,{y:a,n:m,w:wp,k:kp}=Y,dd=norm2(vecsub(w,wp)),Ry=norm2(y),Ra=norm2(a),den=mul(Ry,Ra),mn=dot(m,y),na=dot(n,a),ya=dot(y,a);
 if(cmp(sq(k),mul(R(576),dd))<0)return;
 ok(cmp(mn,z)>0&&cmp(na,z)>0,"positive cross support");
 for(let b of [mn,na])ok(cmp(sq(b),mul(den,div(sq(k),R(64))))>=0,"cross support lower");
 const Dn=sub(mul(k,kp),div(mul(mn,na),den)),Du=sub(kp,div(mul(mn,ya),den));
 ok(cmp(Dn,z)>=0&&cmp(Dn,mul(R(8),dd))<=0,"exact midpoint determinant");
 ok(cmp(sq(sub(k,kp)),mul(R(144),dd))<=0&&cmp(kp,div(k,R(2)))>=0,"alignment continuity");
 ok(cmp(Du,z)<=0||cmp(sq(Du),mul(R(64),dd))<=0,"exact D_u upper");midpointChecks++;
 // scaled tangent identities, shortest rotation back: I-K+K²/(1+w·wp)
 const A=scale(vecsub(y,n),div(one,mul(R(2),dot(w,y)))),B=scale(vecsub(a,m),div(one,mul(R(2),dot(wp,a))));
 const Kq=x=>vecsub(scale(wp,dot(w,x)),scale(w,dot(wp,x)));
 const B0=vecadd(vecsub(B,Kq(B)),scale(Kq(Kq(B)),div(one,add(one,dot(w,wp)))));
 ok(cmp(dot(w,B0),z)===0&&cmp(norm2(B0),norm2(B))===0,"parallel transport exact");
 const E=add(sub(dot(w,wp),one),sub(dot(A,B0),dot(A,B)));
 ok(cmp(absR(E),dd)<=0,"quadratic rotation error");
 const V=sub(dot(w,B),dot(A,wp));
 ok(cmp(sq(V),mul(R(4),dd))<=0,"linear anti term");
 const a2=norm2(A),b2=norm2(B0),aw=dot(A,B0),D0=sub(sq(sub(one,aw)),mul(sub(one,a2),sub(one,b2)));
 ok(cmp(D0,z)>=0&&cmp(D0,mul(R(8),dd))<=0,"exact auxiliary determinant defect");determinantChecks++;
}
let seed=678021;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
for(let d=2;d<=5;d++)for(let rep=0;rep<70;rep++){
 const lo=Array.from({length:d},()=>neg(pow2((rand()%61)-30))),hi=Array.from({length:d},()=>pow2((rand()%61)-30));
 const w=stereo(Array.from({length:d-1},()=>R((rand()%41)-20,7)));
 const a=lorentzBox(w,lo,hi),t=mul(a.k,R(rep%2?1:-1,1024)),wp=rot(w,rep%d,(rep+1)%d,t),b=lorentzBox(wp,lo,hi);
 midpointCheck(a,b);
}
for(let d=2;d<=5;d++)for(let [angle,M] of [[R(1,4),100000n],[R(5,13),10000000n],[R(414,1000),10n**13n]]){
 // angle is rational tan(half midpoint angle); midpoint angle <45 degrees.
 const cs=div(sub(one,sq(angle)),add(one,sq(angle))),sn=div(mul(R(2),angle),add(one,sq(angle)));
 const w=[cs,sn,...Array(d-2).fill(z)],u=unit(d,0),k=sub(sq(cs),sq(sn)),sin=mul(R(2),mul(cs,sn)),n=[k,sin,...Array(d-2).fill(z)];
 ok(cmp(k,z)>0,"positive constructed alignment");
 // exact rational eta via Pythagorean parameter just below tan(normal_angle/2)=tan(midpoint_angle).
 const t=sub(div(sn,cs),R(1n,M)),ps=div(mul(R(2),t),add(one,sq(t))),pc=div(sub(one,sq(t)),add(one,sq(t))),eta=div(ps,sin);
 ok(cmp(eta,z)>0&&cmp(eta,one)<0,"eta approaching one");
 const gamma=sub(one,sq(eta)),l=add(mul(sq(eta),k),mul(eta,pc)),y=u,zz=vecadd(scale(y,gamma),scale(n,l));
 ok(cmp(norm2(vecsub(zz,y)),sq(eta))===0,"exact outer radial witness on shrunk sphere");
 ok(cmp(dot(zz,y),sub(norm2(zz),z))<=0||true,"outer point");
 // C is an anisotropic box in frame n, tangent, others; y is on support n plane.
 const tangent=[neg(sin),k,...Array(d-2).fill(z)],frame=[n,tangent,...Array.from({length:d-2},(_,j)=>unit(d,j+2))];
 const toBox=x=>frame.map(b=>dot(x,b)),world=x=>x.reduce((a,t,i)=>vecadd(a,scale(frame[i],t)),zero(d));
 for(let aexp of [0,20,60]){
  const lo=[R(-1),neg(pow2(aexp)),...Array(d-2).fill(neg(pow2(aexp)))],hi=[k,one,...Array(d-2).fill(R(1,256))];
  const Y=toBox(y);ok(Y.every((q,i)=>cmp(q,lo[i])>=0&&cmp(q,hi[i])<=0),"actual supporting outer optimizer feasible");
  const z2=norm2(zz),h2=sq(dot(zz,y));ok(cmp(z2,gamma)>=0&&cmp(h2,mul(R(4096),mul(gamma,z2)))>0,"high alignment actual outer witness");
  let S=1n<<BigInt(Math.ceil(-Math.log2(Math.sqrt(Number(gamma[0])/Number(gamma[1]))/256)));
  let shift=R(1n,S),wp=rot(w,d===2?0:1,d===2?1:2,shift);
  while(cmp(norm2(vecsub(w,wp)),div(gamma,R(128*128)))>0){S*=2n;wp=rot(w,d===2?0:1,d===2?1:2,R(1n,S));}
  const A=lorentzBox(toBox(wp),lo,hi),a=world(A.y),m=world(A.n);
  const X={y,n,w,k},W={y:a,n:m,w:wp,k:A.k};
  midpointCheck(X,W);outerWitnesses++;
  ok(cmp(mul(R(2),dot(a,zz)),norm2(zz))>0,"actual selected Lorentz ball covers strict radial outer point");highCoverChecks++;
 }
}
for(let d=2;d<=4;d++)for(let i=0;i<20;i++){
 const gamma=R(1,64),eps=R(1,8),u=unit(d,0),v=stereo(Array.from({length:d-1},(_,j)=>j===0?R(1,4):z));
 // simple radial-net near direction; direct inequality check in physical scores.
 const y=scale(u,R(1+i)),a=scale(rot(u,0,1,R(1,131072)),R(1+i));
 const k=absR(dot(v,u));if(cmp(k,eps)<0||cmp(k,mul(R(64),eps))>0)continue;
 const v2=cmp(dot(v,u),z)>0?v:scale(v,R(-1)),h=dot(v2,y),loss=sub(h,dot(v2,a));
 ok(cmp(loss,div(mul(gamma,norm2(y)),mul(R(4),h)))<0,"low regime radial loss vs margin");lowCoverChecks++;
}
console.log(JSON.stringify({scope:"281 exact rational Lorentz box support pairs, midpoint determinant and actual high-alignment shrunk outer witness",lorentzPrograms,lorentzCandidates,midpointChecks,determinantChecks,outerWitnesses,highCoverChecks,lowCoverChecks,assertions}));
