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

const mask=I=>I.reduce((m,i)=>m|1<<i,0),pc=m=>m?1+pc(m&(m-1)):0;
const ab=a=>sg(a)<0?neg(a):a,max=A=>A.reduce((a,b)=>cmp(a,b)>0?a:b),key=P=>P.map(fmt).join(',');
const vdot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
function lex(a,b){for(let i of [2,0,1]){let c=cmp(a[i],b[i]);if(c)return c}return 0}
function vertex(rows){let A=rows.map(r=>r.slice(0,3)),b=rows.map(r=>r[3]),d=det(A);if(!sg(d))return null;return [0,1,2].map(k=>div(det(A.map((r,i)=>r.map((x,j)=>j===k?b[i]:x))),d))}
function verify(C,label){
 let m=C.length,all=(1<<m)-1,F=[],witnessMax=R(1);
 for(let D=0;D<=all;D++){let w=FM(C.filter((_,i)=>!(D>>i&1)));F[D]=!!w;if(w)witnessMax=max([witnessMax,...w.map(ab)])}
 let M=witnessMax[0]/witnessMax[1]+10n,T0=1n+BigInt(10+m);for(let r of C){if(sg(r[2])<0)T0+=100n+(-r[2][0]/r[2][1])}
 let seed=23n,P=null;
 function rnd(){seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return (seed>>32n)%1001n}
 for(let trial=0;trial<10;trial++){
  let fixed=[[O,Z,Z,add(R(M),R(rnd(),10000))],[neg(O),Z,Z,add(R(M),R(rnd(),10000))],[Z,O,Z,add(R(M),R(rnd(),10000))],[Z,neg(O),Z,add(R(M),R(rnd(),10000))],[Z,Z,neg(O),Z],[Z,Z,O,add(R(T0),R(rnd(),10000))]],
  orig=C.map(([a,b,c])=>[a,b,neg(add(O,R(rnd(),10000))),c]),rows=[...orig,...fixed],verts=new Map,degenerate=false,triples=0;
  for(let J of comb(rows.length,3)){let x=vertex(J.map(i=>rows[i]));if(!x)continue;triples++;
    if(fixed.some(r=>cmp(vdot(r.slice(0,3),x),r[3])>0))continue;
    let active=[],bad=0;for(let i=0;i<rows.length;i++){let a=cmp(vdot(rows[i].slice(0,3),x),rows[i][3]);if(a===0)active.push(i);if(a>0&&i<m)bad|=1<<i}
    if(active.length!==3){degenerate=true;break}verts.set(key(x),{x,bad,active:active.filter(i=>i<m)})
  }
  if(degenerate)continue;
  let sorted=[...verts.values()].sort((a,b)=>lex(a.x,b.x)),opt=[];
  for(let S=0;S<=all;S++){let x=sorted.find(v=>!(v.bad&S));assert(x,'no slack LP vertex');opt[S]=x;assert((!sg(x.x[2]))===F[all^S],'original strict feasibility mismatch')}
  // For each subset verify unique minimal active ORIGINAL basis.
  let originalBasis=[],ok=true;
  for(let S=0;S<=all;S++){
   let v=opt[S],B=mask(v.active)&S,good=key(opt[B].x)===key(v.x);for(let i of v.active)if(S>>i&1&&key(opt[B^(1<<i)].x)===key(v.x))good=false;
   if(!good){ok=false;break}let candidates=[];for(let J=S;;J=(J-1)&S){if(pc(J)<=3&&key(opt[J].x)===key(v.x)&&!Array.from({length:m},(_,i)=>i).some(i=>J>>i&1&&key(opt[J^(1<<i)].x)===key(v.x)))candidates.push(J);if(!J)break}
   if(candidates.length!==1||candidates[0]!==B){ok=false;break}originalBasis[S]=B;
  }
  if(!ok)continue;P={orig,fixed,sorted,opt,originalBasis,triples,trial};break
 }
 assert(P,'no simple slack LP control found '+label);
 let {opt,originalBasis}=P,padded=new Map,which=[],intervalChecks=0;
 for(let S=0;S<=all;S++)if(pc(S)>=3){
  let B=originalBasis[S],E=[];for(let i=m-1;i>=0&&E.length<3-pc(B);i--)if((S>>i&1)&&!(B>>i&1))E.push(i);
  let Bp=B|mask(E),maxSet=all^opt[S].bad;
  if(E.length)for(let i=E.at(-1)+1;i<m;i++)if(!(Bp>>i&1))maxSet&=~(1<<i);
  if(padded.has(Bp)){let old=padded.get(Bp);assert(old.maxSet===maxSet&&old.B===B&&old.feasible===F[all^S],'same padded interval differs')}
  else padded.set(Bp,{maxSet,B,Bp,j:m-pc(maxSet),feasible:F[all^S]});
  which[S]=Bp;
 }
 for(let [B,v] of padded){let extra=v.maxSet&~B;for(let J=extra;;J=(J-1)&extra){assert(which[J|B]===B,'bad interval partition');intervalChecks++;if(!J)break}}
 let a=Array(m-2).fill(0),b=Array(m-2).fill(0);for(let v of padded.values()){b[v.j]++;if(v.feasible)a[v.j]++;}
 let mins=[];for(let k=0;k<=m;k++)for(let J of comb(m,k)){let D=mask(J);if(F[D]&&!mins.some(E=>(E&D)===E))mins.push(D)}
 let φ=[],U=new Map;for(let D of mins){let ds=new Map([[D,1]]);for(let [E,c] of U){let I=E|D;ds.set(I,(ds.get(I)||0)-c)}for(let [I,c] of ds){let t=(U.get(I)||0)+c;if(t)U.set(I,t);else U.delete(I)}}
 for(let r=0;r<=m-3;r++){
  let v=[...U].reduce((s,[D,c])=>s+c*Math.max(0,r+1-pc(D)),0);assert(b[r]===(r+2)*(r+1)/2,'regular binomial');assert(v===a[r]-(a[r-1]||0)&&v<=b[r],'Phi coefficient');φ.push(v)
 }
 return {label,m,C:C.map(r=>r.map(fmt)),subsets:all+1,vertices:P.sorted.length,bases:padded.size,intervalChecks,triples:P.triples,trial:P.trial,augmented:P.orig.map(r=>r.map(fmt)),fixed:P.fixed.map(r=>r.map(fmt)),a,b,phi:φ,mins,intervals:[...padded.values()]}
}
let cases=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8')).map(({label,C})=>verify(C.map(r=>r.map(x=>Array.isArray(x)?R(...x):typeof x==='string'&&x.includes('/')?R(...x.split('/').map(BigInt)):R(x))),label));
console.log(JSON.stringify(cases,null,2));
