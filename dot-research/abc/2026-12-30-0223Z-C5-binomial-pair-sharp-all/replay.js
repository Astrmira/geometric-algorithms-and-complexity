// Exact BigInt rational strict/weak nearest-contact sphere interval classifier.
// Run node replay.js > results.json or with a JSON config array argument.
const qg=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}let g=qg(a,b);return [a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);const div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sg=a=>a[0]>0n?1:a[0]<0n?-1:0, cmp=(a,b)=>sg(sub(a,b));
const Z=R(0),O=R(1),T=R(2);
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const diff=(a,b)=>a.map((x,i)=>sub(x,b[i])), sq=a=>dot(a,a);
const exp=(q,k)=>k<0?R(1n,q**BigInt(-k)):R(q**BigInt(k));
const fmt=a=>a[0]+'/'+a[1];

function* comb(n,k,a=[],l=0){if(!k){yield a;return}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,[...a,i],i+1)}
const fmtv=x=>x.map(fmt);
function assert(x,msg){if(!x)throw Error(msg)}
function strict1(C){let lo=null,hi=null;for(let [a,b] of C){if(!sg(a)){if(sg(b)<=0)return null;continue}let q=div(b,a);if(sg(a)>0){if(!hi||cmp(q,hi)<0)hi=q}else if(!lo||cmp(q,lo)>0)lo=q}if(lo&&hi&&cmp(lo,hi)>=0)return null;return lo&&hi?div(add(lo,hi),T):lo?add(lo,O):hi?sub(hi,O):Z}
function FM(C){let eq=C.filter(r=>!sg(r[1])).map(r=>[r[0],r[2]]),lower=C.filter(r=>sg(r[1])<0),upper=C.filter(r=>sg(r[1])>0);
 for(let a of lower)for(let b of upper)eq.push([sub(mul(b[1],a[0]),mul(a[1],b[0])),sub(mul(b[1],a[2]),mul(a[1],b[2]))]);
 let x=strict1(eq);if(!x)return null;
 let y=strict1(C.map(([a,b,c])=>[b,sub(c,mul(a,x))]));if(!y)throw Error('FM witness');
 for(let [a,b,c] of C)if(cmp(add(mul(a,x),mul(b,y)),c)>=0)throw Error('inequality');return [x,y]
}
function det(A){if(A.length===1)return A[0][0];let s=Z;for(let j=0;j<A.length;j++)if(sg(A[0][j]))s=add(s,mul(mul(R(j%2?-1:1),A[0][j]),det(A.slice(1).map(r=>r.filter((_,k)=>j!==k)))));return s}
function signsInt(P){
 // convert to common homogeneous integral rows; determinant with exact integer Bareiss
 let affine=0,sphere=0;function intRow(r){let d=r.reduce((s,x)=>s*x[1],1n);return r.map(x=>x[0]*(d/x[1]))}
 let A=P.map(p=>intRow([O,...p])),B=P.map(p=>intRow([O,...p,sq(p)]));
 function dI(X){let M=X.map(r=>r.slice()),d=1n,sgn=1n,n=M.length;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!M[i][k])i++;if(i===n)return 0n;if(i!==k){[M[i],M[k]]=[M[k],M[i]];sgn=-sgn}let p=M[k][k];for(let j=k+1;j<n;j++)for(let l=k+1;l<n;l++)M[j][l]=(p*M[j][l]-M[j][k]*M[k][l])/d;for(let j=k+1;j<n;j++)M[j][k]=0n;d=p}return sgn*M[n-1][n-1]}
 for(let F of comb(P.length,4)){affine++;if(!dI(F.map(i=>A[i])))return null}
 for(let F of comb(P.length,5)){sphere++;if(!dI(F.map(i=>B[i])))return null}
 return {affine,sphere}
}

function construct(r,seed){
 let h=BigInt(seed),rand=()=>{h=(h*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return (h>>32n)%201n-100n},
 a=R(2*r-1,6),eps=R(1,100000n*BigInt((r+1)**2)),base=[[-1,0],[0,-1],[1,1]],C=[],P=[[Z,Z,R(-1)],[Z,Z,O]];
 for(let g=0;g<3;g++)for(let j=0;j<=r;j++){
  let row=[add(R(base[g][0]),mul(eps,R(rand()))),add(R(base[g][1]),mul(eps,R(rand()))),add(sub(R(j),a),mul(eps,R(rand())))];
  let [u,v,t]=row,s=sub(div(t,T),R(1000n+rand(),500)),l=div(sub(t,mul(T,s)),add(mul(s,s),div(add(mul(u,u),mul(v,v)),R(4))));
  assert(sg(l)>0,'λ');let p=[div(mul(l,u),T),div(mul(l,v),T),add(O,mul(s,l))];assert(cmp(sub(sq(p),O),mul(l,t))===0,'comparison exact');
  P.push(p);C.push(row)
 }
 let gp=signsInt(P);return gp?{r,a,P,C,gp,seed}:null
}
const intRow=a=>{let d=a.reduce((s,x)=>s*x[1]/qg(s,x[1]),1n);return a.map(x=>x[0]*(d/x[1]))},det2=(a,b)=>a[0]*b[1]-a[1]*b[0];
function validate(X){
 let {r,a,P,C,gp,seed}=X,m=C.length,L=r+1,
 rows=P.slice(2).map(p=>intRow([mul(T,p[0]),mul(T,p[1]),sub(sq(p),O)])),certChecks=0,minimal={},witnesses=[],powerChecks=0;
 for(let i=0;i<=r-1;i++)for(let j=0;j<=r-1-i;j++)for(let k=0;k<=r-1-i-j;k++){
  let J=[i,L+j,2*L+k], [x,y,z]=J.map(i=>rows[i]),w=[det2(y,z),det2(z,x),det2(x,y)];assert(w.every(v=>v>0n),'Farkas normal orientation');
  let rhs=w[0]*x[2]+w[1]*y[2]+w[2]*z[2];assert(rhs<0n,'maximum triple not contradictory');assert(w[0]*x[0]+w[1]*y[0]+w[2]*z[0]===0n&&w[0]*x[1]+w[1]*y[1]+w[2]*z[1]===0n,'bad Farkas');certChecks++
 }
 for(let i=0;i<=r;i++)for(let j=0;j<=r-i;j++){let k=r-i-j,
   ctr=[add(sub(a,R(i)),R(1,6)),add(sub(a,R(j)),R(1,6)),Z],R2=add(sq(ctr),O),F=[i,j,k],D=[];
   for(let g=0;g<3;g++)for(let t=0;t<F[g];t++)D.push(g*L+t);
   for(let p=0;p<P.length;p++){let v=cmp(sq(diff(P[p],ctr)),R2),want=p<2?0:D.includes(p-2)?-1:1;assert(v===want,'literal physical sphere power');powerChecks++}
   witnesses.push({F,D,ctr:fmtv(ctr),r2:fmt(R2)});minimal[D.join(',')]=true;
 }
 assert(witnesses.length===(r+1)*(r+2)/2,'compositions count');assert(certChecks===r*(r+1)*(r+2)/6,'certificate count');
 let fullQueries=0,fullFeasible=0;
 if(r<=3)for(let d=0;d<=r;d++)for(let D of comb(m,d)){
  fullQueries++;let f=FM(C.filter((_,i)=>!D.includes(i)));assert(!!f===!!minimal[D.join(',')],'full deletion inventory');if(f)fullFeasible++;
 }
 return {r,n:P.length,m,seed,GP:gp,certChecks,witnessCount:witnesses.length,powerChecks,fullQueries,fullFeasible,C:C.map(fmtv),P:P.map(fmtv),witnesses}
}
let results=[];for(let r of [1,2,3,4,5,6,8]){
 let X=null;for(let k=1;k<=20;k++){X=construct(r,k);if(X)break}if(!X)throw Error('no GP realization r='+r);
 results.push(validate(X))
}
console.log(JSON.stringify(results,null,2));
