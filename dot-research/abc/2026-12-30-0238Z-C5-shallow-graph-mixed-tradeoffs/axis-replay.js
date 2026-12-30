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


const det2=(a,b)=>a[0]*b[1]-a[1]*b[0];
const intRow=a=>{let d=a.reduce((s,x)=>s*x[1]/qg(s,x[1]),1n);return a.map(x=>x[0]*(d/x[1]))};
function construct(r,seed){
 let h=BigInt(seed),rand=()=>{h=(h*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return (h>>32n)%201n-100n};
 let s=Math.floor(r/2),t=r-s,B=t+2,eps=R(1,100000n*BigInt(B+1)),nom=[],C=[],P=[[Z,Z,R(-1)],[Z,Z,O]];
 for(let g=0;g<2;g++)for(let j=1;j<=(g?t:s);j++){
   nom.push([R(g?0:-1),R(g?-1:0),R(-4*j-1,4)]);
   nom.push([R(g?0:1),R(g?1:0),R(4*j-1,4)]);
 }
 for(let [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])for(let j=0;j<=r;j++)nom.push([R(a),R(b),R(B)]);
 for(let line of nom){
  let row=line.map(x=>add(x,mul(eps,R(rand())))),[u,v,c]=row,h=sub(div(c,T),R(1000n+rand(),500)),l=div(sub(c,mul(T,h)),add(mul(h,h),div(add(mul(u,u),mul(v,v)),R(4))));
  assert(sg(l)>0,'λ');let p=[div(mul(l,u),T),div(mul(l,v),T),add(O,mul(h,l))];assert(cmp(sub(sq(p),O),mul(l,c))===0,'comparison exact');
  P.push(p);C.push(row)
 }
 let gp=signsInt(P);return gp?{r,s,t,B,eps,nom,C,P,gp,seed}:null
}
function fmInteger(C){
 let low=null,high=null,lo=[],hi=[];const cmpR=(a,b)=>{let d=a[0]*b[1]-a[1]*b[0];return d>0n?1:d<0n?-1:0}
 function put(a,t){if(!a)return t>0n;let r=a<0n?[-t,-a]:[t,a];if(a>0n){if(!high||cmpR(r,high)<0)high=r}else if(!low||cmpR(r,low)>0)low=r;return !high||!low||cmpR(low,high)<0}
 for(let [a,b,t] of C)if(b>0n)hi.push([a,b,t]);else if(b<0n)lo.push([a,b,t]);else if(!put(a,t))return false;
 for(let a of lo)for(let b of hi)if(!put(b[1]*a[0]-a[1]*b[0],b[1]*a[2]-a[1]*b[2]))return false;return true
}
function validate(Z0){
 let {r,s,t,B,eps,nom,C,P,gp,seed}=Z0,m=C.length,minimal=new Set,witnesses=[],powerChecks=0,perturbChecks=0;
 let rows=P.slice(2).map(p=>intRow([mul(T,p[0]),mul(T,p[1]),sub(sq(p),O)])); 
 for(let i=0;i<m;i++)for(let j=0;j<3;j++){let d=sub(C[i][j],nom[i][j]);if(sg(d)<0)d=neg(d);assert(cmp(d,mul(R(100),eps))<=0,'perturb margin');perturbChecks++;}
 for(let a=0;a<=s;a++)for(let b=0;b<=t;b++){
   let ctr=[R(2*a+1,2),R(2*b+1,2),Z],R2=add(sq(ctr),O),D=[];
   for(let j=1;j<=s;j++)D.push(2*(j-1)+(j<=a?1:0));
   for(let j=1;j<=t;j++)D.push(2*s+2*(j-1)+(j<=b?1:0));
   for(let i=0;i<P.length;i++){let got=cmp(sq(diff(P[i],ctr)),R2),want=i<2?0:D.includes(i-2)?-1:1;assert(got===want,'physical power');powerChecks++}
   minimal.add(D.join(','));witnesses.push({a,b,D,ctr:fmtv(ctr),r2:fmt(R2)});
 }
 let fullQueries=0,fullFeasible=0;
 if(r<=3)for(let d=0;d<=r;d++)for(let D of comb(m,d)){fullQueries++;let f=fmInteger(rows.filter((_,i)=>!D.includes(i)));assert(f===minimal.has(D.join(',')),'deletion inventory');if(f)fullFeasible++;}
 let triples=0,conflicts=0,shallow=0,pairTransversals=0;
 for(let J of comb(m,3)){
  triples++;let [a,b,c]=J.map(i=>rows[i]),w=[det2(b,c),det2(c,a),det2(a,b)];
  assert(w.every(x=>x!==0n),'affine GP line normals');if(!(w.every(x=>x>0n)||w.every(x=>x<0n)))continue;if(w[0]<0n)w=w.map(x=>-x);
  let rhs=w[0]*a[2]+w[1]*b[2]+w[2]*c[2];assert(rhs!==0n,'sphere GP line concurrency');if(rhs>0n)continue;
  conflicts++;let ds=witnesses.map(f=>f.D.filter(i=>J.includes(i)));assert(ds.every(d=>d.length),'conflict not hit');
  let isShallow=J.every(i=>ds.some(d=>d.length===1&&d[0]===i));if(isShallow)shallow++;
  assert(!isShallow,'shallow conflict in independent axis construction');
  let H=J.filter(i=>!ds.some(d=>d.length===1&&d[0]===i));assert(H.length>0,'pair transversal missing');
  let e=J.filter(i=>i!==H[0]);assert(witnesses.every(f=>e.some(i=>f.D.includes(i))),'bad transversal');pairTransversals++;
 }
 return {r,s,t,n:P.length,m,seed,GP:gp,perturbChecks,powerChecks,witnessCount:witnesses.length,fullQueries,fullFeasible,triples,conflicts,shallow,pairTransversals,C:C.map(fmtv),P:P.map(fmtv),witnesses}
}
let out=[];for(let r of [2,3,4,5]){
 let X=null;for(let k=1;k<=20;k++){X=construct(r,k);if(X)break}if(!X)throw Error('GP failed r='+r);out.push(validate(X));
}

console.log(JSON.stringify(out,null,2));
