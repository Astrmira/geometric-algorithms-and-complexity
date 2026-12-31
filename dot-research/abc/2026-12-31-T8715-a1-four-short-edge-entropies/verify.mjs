let assertions=0;const A=(x,m='check')=>{assertions++;if(!x)throw Error(m)};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error('zero denominator');let g=gcd(n,d);return[n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),nz=a=>a[0]!==0n,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1],sum=xs=>xs.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),va=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(v,k)=>v.map(x=>mul(x,k)),outer=(a,b)=>a.map(x=>scale(b,x)),id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1:0))),tr=A=>sum(A.map((r,i)=>r[i])),T=A=>A[0].map((_,j)=>A.map(r=>r[j])),ms=(A,B)=>A.map((r,i)=>vs(r,B[i])),ma=(A,B)=>A.map((r,i)=>va(r,B[i])),sm=(A,t)=>A.map(r=>scale(r,t)),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>{let C=T(B);return A.map(r=>C.map(c=>dot(r,c)))},meq=(A,B)=>A.every((r,i)=>r.every((x,j)=>eq(x,B[i][j]))),zero=(n,m)=>Array.from({length:n},()=>Array.from({length:m},()=>Q(0)));
function inv(M){let n=M.length,X=M.map((r,i)=>r.concat(id(n)[i]));for(let j=0;j<n;j++){let p=j;while(p<n&&!nz(X[p][j]))p++;if(p===n)throw Error('singular');[X[p],X[j]]=[X[j],X[p]];const u=X[j][j];X[j]=X[j].map(x=>div(x,u));for(let i=0;i<n;i++)if(i!==j){let t=X[i][j];if(nz(t))X[i]=X[i].map((x,k)=>sub(x,mul(t,X[j][k])))}}return X.map(r=>r.slice(n))}
function psd(M){M=M.map(r=>r.slice());for(let k=0;k<M.length;k++){let p=M[k][k];if(p[0]<0n)return false;if(!nz(p)){if(M[k].slice(k+1).some(nz))return false;continue}for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=sub(M[i][j],div(mul(M[i][k],M[k][j]),p))}return true}
function ref(e){return ms(id(e.length),sm(outer(e,e),div(Q(2),dot(e,e))))}
function sphere(v){const s=v.reduce((a,b)=>a+BigInt(b)**2n,0n),D=1n+s;return [Q(1n-s,D),...v.map(x=>Q(2n*BigInt(x),D))]}
function basis(p){const e=id(p.length)[0],a=vs(e,p);const H=nz(dot(a,a))?ref(a):id(p.length);A(mv(H,e).every((x,i)=>eq(x,p[i])),'basis maps to p');return H.map(r=>r.slice(1))}
let state=0x81da998c;function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function mchart(v){let s=dot(v,v),D=add(Q(1),s);return [div(sub(Q(1),s),D),...scale(v,div(Q(2),D))]}
const normals={banks:0,upper:0,lower:0,zeroAnchorBanks:0,nearOneBanks:0,regretPairChecks:0,decisionChordChecks:0,expectedRegretChecks:0};
for(let d=2;d<=7;d++)for(const R0 of [16,64,256])for(const t0 of [0,1,3,16,128]){
 const R=Q(1,R0),tr=Q(t0,128),den=add(Q(1),sq(tr)),aa=div(mul(Q(2),tr),den),bb=div(sub(Q(1),sq(tr)),den),p=[aa,bb,...Array.from({length:d-2},()=>Q(0))];
 A(eq(dot(p,p),Q(1)));const pos=[];
 if(!nz(aa))normals.zeroAnchorBanks++;if(eq(aa,Q(1)))normals.nearOneBanks++;
 // Rational points in cap chosen via v stereographic coordinate; |u| ≤ 2|v|≤R.
 const full=[];
 for(let k=0;k<30;k++){
  let v=Array.from({length:d-1},()=>mul(R,Q(rand(21)-10,100*d)));
  if(!nz(aa)&&v[0][0]<=0n)v[0]=mul(R,Q(1+rand(10),100*d));
  const m=mchart(v),u=m.slice(1),s=dot(p,m);A(le(dot(u,u),sq(R)));if(s[0]>0n)full.push({m,u,q:mv(ref(m),p),s})
 }
 // A subbox near u≈(R/2,0), or u≈0 if a is large. Its rational stereo radius is tiny fixed R.
 for(let k=0;k<20;k++){
  const v=Array.from({length:d-1},(_,j)=>add(j===0&&le(Q(1,2),bb)?mul(R,Q(1,4)):Q(0),mul(R,Q(rand(21)-10,10000*d))));
  const m=mchart(v),u=m.slice(1),s=dot(p,m);A(le(dot(u,u),sq(R)));A(le(mul(Q(1,8),add(aa,R)),s));pos.push({m,u,q:mv(ref(m),p),s})
 }
 const ans=add(aa,R);
 function metric(x,y){const z=vs(x.u,y.u);return add(sq(z[0]),mul(sq(ans),dot(z.slice(1),z.slice(1))))}
 function pair(x,y,low){
  const est=metric(x,y),act=dot(vs(x.q,y.q),vs(x.q,y.q));A(le(act,mul(Q(256),est)));normals.upper++;
  if(low){A(le(mul(Q(1,256),est),act));normals.lower++}
  const D=vs(x.m,y.m),ch=dot(D,D);
  if(nz(ch)){
   const u=dot(D,x.m),v=dot(D,y.m);A(u[0]>0n&&v[0]<0n&&eq(u,neg(v)));A(eq(mul(Q(2),u),ch));
   const gapX=div(sq(mul(Q(2),mul(x.s,u))),ch),gapY=div(sq(mul(Q(2),mul(y.s,v))),ch);
   A(eq(gapX,mul(sq(x.s),ch)));A(eq(gapY,mul(sq(y.s),ch)));
   if(low){const l=mul(sq(mul(Q(1,8),ans)),ch);A(le(l,gapX)&&le(l,gapY));normals.regretPairChecks++; const l1=mul(Q(2),x.s),l2=mul(Q(2),y.s),L=add(l1,l2),V=va(scale(x.m,l1),scale(y.m,l2)),lowDef=div(mul(mul(l1,l2),ch),mul(Q(2),L));A(le(Q(0),sub(L,lowDef))&&le(dot(V,V),sq(sub(L,lowDef))));normals.expectedRegretChecks++}
   A(le(dot(vs(x.u,y.u),vs(x.u,y.u)),ch));normals.decisionChordChecks++;
  }
 }
 for(let i=0;i<full.length;i++)for(let j=i+1;j<full.length;j++)pair(full[i],full[j],false);
 for(let i=0;i<pos.length;i++)for(let j=i+1;j<pos.length;j++)pair(pos[i],pos[j],true);
 normals.banks++;
}
// Explicit near-duplicate anchor a=0: perturb normals along hard and soft chart axes,
// same R-local cell. Soft endpoint separation is order R times angular separation.
let phase=[];
for(const d of [3,4,6])for(const H of [16,64,256,1024,4096]){
 const R=Q(1,H),p=[Q(0),Q(1),...Array.from({length:d-2},()=>Q(0))],v=[mul(R,Q(1,4)),...Array.from({length:d-2},()=>Q(0))];
 const m=mchart(v),q=mv(ref(m),p),st=v.slice(),so=v.slice();st[0]=add(st[0],mul(R,Q(1,64)));so[1]=add(so[1],mul(R,Q(1,64)));
 const mh=mchart(st),msf=mchart(so),qh=mv(ref(mh),p),qs=mv(ref(msf),p),hard=dot(vs(qh,q),vs(qh,q)),soft=dot(vs(qs,q),vs(qs,q)),dh=dot(vs(mh,m),vs(mh,m)),ds=dot(vs(msf,m),vs(msf,m));
 A(le(dh,hard)&&le(hard,mul(Q(4),dh)));
 A(le(mul(Q(1,32),mul(sq(R),ds)),soft)&&le(soft,mul(Q(8),mul(sq(R),ds))));
 const sh=dot(p,m),ss=dot(p,msf),D=vs(m,msf),ch=dot(D,D);
 const trueReg=mul(sq(sh),ch),compReg=mul(sq(ss),ch);
 A(le(mul(Q(1,16),mul(sq(R),ch)),trueReg)&&le(mul(Q(1,16),mul(sq(R),ch)),compReg));
 function f(x){return Number(x[0])/Number(x[1])}
 phase.push({d,H,hardPerDirectionSq:f(div(hard,dh)),softPerDirectionSq:f(div(soft,ds)),softPerR2:f(div(soft,mul(sq(R),ds))),conflictGapSq:f(trueReg)});
}
console.log(JSON.stringify({assertions,normals,phase},null,2));
