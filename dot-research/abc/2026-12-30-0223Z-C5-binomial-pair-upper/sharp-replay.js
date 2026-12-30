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

const C=[[-8,6,-9],[6,9,-4],[-2,-8,5],[-10,12,-12],[2,-2,-10]].map(r=>r.map(x=>R(x)));let P=null,gp=null,seed=0;
for(let k=1;k<=30;k++){
 let h=BigInt(k),rand=()=>{h=(h*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return Number((h>>32n)%1001n)-500},Q=[[Z,Z,R(-1)],[Z,Z,O]];
 for(let [a,b,t] of C){let slope=sub(div(t,T),R(1000+rand(),500)),l=div(sub(t,mul(T,slope)),add(mul(slope,slope),div(add(mul(a,a),mul(b,b)),R(4))));Q.push([div(mul(l,a),T),div(mul(l,b),T),add(O,mul(slope,l))])}
 let g=signsInt(Q);if(g){P=Q;gp=g;seed=k;break}
}
assert(P,'no literal GP stock');let F=[];
for(let r=0;r<=2;r++)for(let D of comb(C.length,r)){let c=FM(C.filter((_,i)=>!D.includes(i)));if(!c)continue;
 let ctr=[...c,Z],r2=add(sq(c),O),inside=[];for(let i=0;i<P.length;i++){let s=cmp(sq(diff(P[i],ctr)),r2);if(i<2)assert(!s,'owner tie');else{if(D.includes(i-2)){assert(s<0,'minimal blocker not violated');inside.push(i-2)}else assert(s>0,'outsider not strict')}}
 F.push({D,center:fmtv(ctr),r2:fmt(r2),inside})
}
assert(F.length===6&&F.every(x=>x.D.length===2),'sharp phi2');console.log(JSON.stringify({C:C.map(fmtv),P:P.map(fmtv),gp,seed,F},null,2))
