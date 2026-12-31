let assertions=0;const A=(x,m='check')=>{assertions++;if(!x)throw Error(m)};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error('zero denominator');let g=gcd(n,d);return[n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),nz=a=>a[0]!==0n,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1],sum=xs=>xs.reduce(add,Q(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),va=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(v,k)=>v.map(x=>mul(x,k)),outer=(a,b)=>a.map(x=>scale(b,x)),id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Q(i===j?1:0))),tr=A=>sum(A.map((r,i)=>r[i])),T=A=>A[0].map((_,j)=>A.map(r=>r[j])),ms=(A,B)=>A.map((r,i)=>vs(r,B[i])),ma=(A,B)=>A.map((r,i)=>va(r,B[i])),sm=(A,t)=>A.map(r=>scale(r,t)),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>{let C=T(B);return A.map(r=>C.map(c=>dot(r,c)))},meq=(A,B)=>A.every((r,i)=>r.every((x,j)=>eq(x,B[i][j]))),zero=(n,m)=>Array.from({length:n},()=>Array.from({length:m},()=>Q(0)));
function inv(M){let n=M.length,X=M.map((r,i)=>r.concat(id(n)[i]));for(let j=0;j<n;j++){let p=j;while(p<n&&!nz(X[p][j]))p++;if(p===n)throw Error('singular');[X[p],X[j]]=[X[j],X[p]];const u=X[j][j];X[j]=X[j].map(x=>div(x,u));for(let i=0;i<n;i++)if(i!==j){let t=X[i][j];if(nz(t))X[i]=X[i].map((x,k)=>sub(x,mul(t,X[j][k])))}}return X.map(r=>r.slice(n))}
function psd(M){M=M.map(r=>r.slice());for(let k=0;k<M.length;k++){let p=M[k][k];if(p[0]<0n)return false;if(!nz(p)){if(M[k].slice(k+1).some(nz))return false;continue}for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=sub(M[i][j],div(mul(M[i][k],M[k][j]),p))}return true}
function ref(e){return ms(id(e.length),sm(outer(e,e),div(Q(2),dot(e,e))))}
function sphere(v){const s=v.reduce((a,b)=>a+BigInt(b)**2n,0n),D=1n+s;return [Q(1n-s,D),...v.map(x=>Q(2n*BigInt(x),D))]}
function basis(p){const e=id(p.length)[0],a=vs(e,p);const H=nz(dot(a,a))?ref(a):id(p.length);A(mv(H,e).every((x,i)=>eq(x,p[i])),'basis maps to p');return H.map(r=>r.slice(1))}
function det2(a,b){return sub(mul(a[0],b[1]),mul(a[1],b[0]))}
function J(a){return[neg(a[1]),a[0]]}
function rotate(a,c,s){return va(scale(a,c),scale(J(a),s))}
function ratrot(t){const D=add(Q(1),sq(t));return [div(sub(Q(1),sq(t)),D),div(mul(Q(2),t),D)]}
function polar(p){return p[1][0]>0n||(p[1][0]===0n&&p[0][0]>=0n)?0:1}
function angleCmp(a,b){let r=polar(a)-polar(b);if(r)return r;const d=det2(a,b);return d[0]>0n?-1:d[0]<0n?1:0}
function sort(P){return P.slice().sort(angleCmp)}
function box(a,b){return sort([[a,b],[neg(a),b],[neg(a),neg(b)],[a,neg(b)]])}
function tri(){return sort([[Q(1),Q(0)],[Q(-3,5),Q(4,5)],[Q(-3,5),Q(-4,5)]])}
function poly6(){const A=[[Q(1),Q(0)],[Q(3,5),Q(4,5)],[Q(-3,5),Q(4,5)]];return sort(A.concat(A.map(p=>scale(p,Q(-1)))))}
function poly8(){const A=[[Q(1),Q(0)],[Q(4,5),Q(3,5)],[Q(0),Q(1)],[Q(-3,5),Q(4,5)]];return sort(A.concat(A.map(p=>scale(p,Q(-1)))))}
function winner(P,u){const ss=P.map(x=>dot(x,u));let i=0;for(let j=1;j<ss.length;j++)if(le(ss[i],ss[j]))i=j;return i}
function rank(M,N){M=M.map(r=>r.slice());let k=0;for(let j=0;j<N&&k<M.length;j++){let p=k;while(p<M.length&&!nz(M[p][j]))p++;if(p===M.length)continue;[M[p],M[k]]=[M[k],M[p]];let a=M[k][j];for(let i=k+1;i<M.length;i++){let b=M[i][j];if(nz(b))M[i]=M[i].map((x,l)=>sub(mul(a,x),mul(b,M[k][l])))}k++}return k}
function cellQueries(polys){const all=[];for(const P of polys)for(let i=0;i<P.length;i++){const v=va(P[i],P[(i+1)%P.length]);A(det2(P[i],P[(i+1)%P.length])[0]>0n,'strict origin interior arc<pi');if(!all.some(w=>!nz(det2(v,w))&&dot(v,w)[0]>0n))all.push(v)}
 const S=sort(all);return S.map((v,i)=>va(v,S[(i+1)%S.length]))}
let controls={banks:0,queryCells:0,identicalGauge:0,rankZeroGauge:0,openingBanks:0,physicalShiftBanks:0,physicalSecondScale:[]};
const P=box(Q(3,5),Q(4,5)),Qb=box(Q(4,5),Q(3,5)),H=poly6(),O=poly8(),Tr=tri();
for(const Ps of [[P,P],[P,P,P],[H,H,H,H],[O,O],[P,Qb],[P,H],[H,O],[P,P,Tr],[Tr,Tr],[P,Qb,H],[O,O,P],[H,H,H]]){
 const m=Ps.length,K=Ps.map(x=>x.length%2===0?1:0),k=K.reduce((a,b)=>a+b,0),queries=cellQueries(Ps),rows=[];
 const E=Array.from({length:m-1},(_,i)=>[i,i+1]),cols=K.map((x,i)=>x?i:-1).filter(i=>i>=0);
 for(const u of queries){controls.queryCells++;const G=Ps.map((P,i)=>{if(!K[i])return[Q(0),Q(0)];let j=winner(P,u);return scale(J(P[j]),Q(j%2?-1:1))});
  for(const [i,j] of E)for(let l=0;l<2;l++)rows.push(cols.map(v=>v===i?G[i][l]:v===j?neg(G[j][l]):Q(0)));
 }
 const r=rank(rows,k),ident=Ps.every(x=>x.length%2===0&&x.length===Ps[0].length&&x.every((p,i)=>p.every((v,j)=>eq(v,Ps[0][i][j]))));
 A(k-r===(ident?1:0));if(ident)controls.identicalGauge++;else controls.rankZeroGauge++;controls.banks++;
 if(!ident)continue;
 // Exact patch opening at one common true vertex, perturb first group's hard global angle.
 const g=J(Ps[0][0]),p=Ps[0][0],baseRows=[],openRows=[];
 for(const [i,j] of E)for(let l=0;l<2;l++){
  baseRows.push(Array.from({length:m-1},(_,q)=>q+1===i?g[l]:q+1===j?neg(g[l]):Q(0)));
  openRows.push(baseRows.at(-1).concat([i===0?neg(p[l]):j===0?p[l]:Q(0)]));
 }
 A(rank(baseRows,m-1)===m-1&&rank(openRows,m)===m,'scaled gauge opening independent');controls.openingBanks++;
 for(const R0 of [16,64,256,1024]){
  const t=Q(1,R0),[c,s]=ratrot(t),[cc,ss]=ratrot(t);const P1=Ps[0].map(p=>rotate(p,c,s)),P1shift=P1.map((p,j)=>rotate(p,cc,j%2?neg(ss):ss)),Pshift=Ps[0].map((p,j)=>rotate(p,cc,j%2?neg(ss):ss));
  // On fixed original vertex ray u=p, each variant keeps the first vertex winning for small t.
  A(winner(P1,p)===0&&winner(P1shift,p)===0&&winner(Pshift,p)===0);
  const diff=sub(sub(dot(p,P1shift[0]),dot(p,P1[0])),sub(dot(p,Pshift[0]),dot(p,Ps[0][0])));
  A(nz(diff));const ratio=div(sq(diff),sq(mul(t,t)));A(le(Q(1),ratio)&&le(ratio,Q(32)));
  // Within each actual alternating-shift stock, normal fan is preserved exactly: midpoint wall ray parallel positive.
  for(const [a,b] of [[P1,P1shift],[Ps[0],Pshift]])for(let j=0;j<a.length;j++){const n1=va(a[j],a[(j+1)%a.length]),n2=va(b[j],b[(j+1)%b.length]);A(!nz(det2(n1,n2))&&dot(n1,n2)[0]>0n,'actual preserved even polygon boundary')}
  controls.physicalShiftBanks++;controls.physicalSecondScale.push({m,R0,ratio:Number(ratio[0])/Number(ratio[1])});
 }
}
console.log(JSON.stringify({assertions,controls},null,2));
