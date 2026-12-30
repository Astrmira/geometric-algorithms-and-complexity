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
const core=[[1,0,-1],[-1,-1/100,-1],[0,1,-1],[-2/100,-1,-1]];
function realize(seed){
 let h=BigInt(seed),rand=()=>{h=(h*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number((h>>32n)%1001n)-500};
 // Each guard family uses globally distinct slopes and independent strict-margin offsets.
 let C=[[R(1),Z,R(-1)],[R(-1),R(-1,100),R(-1)],[Z,R(1),R(-1)],[R(-2,100),R(-1),R(-1)]];
 for(let f=0;f<4;f++)for(let j=0;j<3;j++){
  let d=R(1+3*f+j,2000),a=f===0?O:f===1?neg(O):d,b=f===2?O:f===3?neg(O):d,
    t=add(R(3),R(rand(),100000));C.push([a,b,t])
 }
 let P=[[Z,Z,R(-1)],[Z,Z,O]];
 for(let [a,b,t] of C){
  let slope=sub(div(t,T),R(1000+rand(),500)),lambda=div(sub(t,mul(T,slope)),add(mul(slope,slope),div(add(mul(a,a),mul(b,b)),R(4))));
  assert(sg(lambda)>0,'positive scale');
  let p=[div(mul(lambda,a),T),div(mul(lambda,b),T),add(O,mul(slope,lambda))];
  assert(cmp(sub(sq(p),O),mul(lambda,t))===0,'physical oriented line');P.push(p)
 }
 let gp=signsInt(P);return gp?{P,C,gp,seed}:null
}
let X=null;for(let seed=1;seed<=30;seed++){X=realize(seed);if(X)break}if(!X)throw Error('no GP realization');
let {P,C,gp,seed}=X,rows=[],physicalChecks=0,feasibility=0,patterns=[];
for(let k=0;k<=3;k++)for(let D of comb(C.length,k)){
 let c=FM(C.filter((_,i)=>!D.includes(i)));feasibility++;if(!c)continue;
 let center=[...c,Z],r2=add(sq(c),O),inside=[];
 for(let i=0;i<P.length;i++){let sg0=cmp(sq(diff(P[i],center)),r2);if(i<2){if(sg0)throw Error('owners not tied')}else{if(!D.includes(i-2)&&sg0!==1)throw Error('actual sphere');if(sg0<0)inside.push(i-2)}physicalChecks++}
 rows.push({D,center:fmtv(center),r2:fmt(r2),inside});
 if(k===2)patterns.push(D);
}
assert(rows.filter(r=>r.D.length<=1).length===0&&patterns.length===4,'four minimal patterns');
let expected=[[0,2],[0,3],[1,2],[1,3]].map(x=>x.join(',')).sort();assert(JSON.stringify(patterns.map(x=>x.join(',')).sort())===JSON.stringify(expected),'pattern inventory');
let sunflower=0,conflicts=0,shallow=0,conflictChecks=0;for(let j of comb(patterns.length,3)){let pats=j.map(i=>patterns[i]),I=(a,b)=>a.filter(x=>b.includes(x)).join(',');if(I(pats[0],pats[1])===I(pats[0],pats[2])&&I(pats[0],pats[1])===I(pats[1],pats[2]))sunflower++}
for(let U of comb(C.length,3)){conflictChecks++;if(FM(U.map(i=>C[i])))continue;conflicts++;if(U.every(i=>patterns.some(D=>D.filter(j=>U.includes(j)).join(',')===String(i))))shallow++}
assert(!sunflower&&!shallow,'sunflower/conflict detected');
let comps={};for(let k=0;k<=3;k++){let ds=rows.filter(r=>r.D.length===k).map(r=>r.D),seen=new Set,cc=0;for(let i=0;i<ds.length;i++)if(!seen.has(i)){cc++;let q=[i];seen.add(i);for(let at=0;at<q.length;at++)for(let j=0;j<ds.length;j++)if(!seen.has(j)){
 let common=ds[q[at]].filter(x=>ds[j].includes(x));if(FM(C.filter((_,i)=>!common.includes(i)))){seen.add(j);q.push(j)}}}comps[k]=cc}
assert(comps[0]===0&&comps[1]===0&&comps[2]===4&&comps[3]===1,'component counts');
console.log(JSON.stringify({seed,P:P.map(fmtv),C:C.map(fmtv),gp,feasibility,physicalChecks,patterns,sunflower,conflicts,shallow,conflictChecks,comps,rows},null,2));
