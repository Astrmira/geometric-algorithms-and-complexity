"use strict";
function ck(x,s=""){if(!x)throw Error(s);}
const absBig=x=>x<0n?-x:x;
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let z=[];for(let k=0;m;m>>>=1,k++)if(m&1)z.push(k);return z}
function sub(m,r){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===r)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
let seed=1762382;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}

function faceCatalog(P,d){
 let n=P.length,N=(1<<n)-1,sg=new Int8Array(N+1),faces=new Set;
 for(let F of sub(N,d+1)){let z=det(ids(F).map(i=>[1,...P[i]]));if(!z)return null;sg[F]=z>0n?1:-1}
 for(let F of sub(N,d)){let sign=0,ok=true;for(let i of ids(N^F)){let s=sg[F|(1<<i)]*(pc(F&~((1<<(i+1))-1))%2?-1:1);if(sign&&s!==sign){ok=false;break}sign=s}if(ok)for(let A=F;A;A=(A-1)&F)faces.add(A)}
 ck(ids(N).every(i=>faces.has(1<<i)),"convex position");
 return {sg,faces};
}
function gale(P,d){
 let n=P.length,ell=n-d-1,H=P.map(row=>[1n,...row.map(BigInt)]),A=H[0].map((_,j)=>H.slice(0,d+1).map(row=>row[j])),D=det(A),Z=Array.from({length:n},()=>Array(ell).fill(0n)),sg=D>0n?1n:-1n;
 for(let j=0;j<ell;j++){for(let i=0;i<=d;i++)Z[i][j]=-sg*det(A.map((row,k)=>row.map((v,c)=>c===i?H[d+1+j][k]:v)));Z[d+1+j][j]=sg*D}
 for(let c=0;c<ell;c++)for(let k=0;k<=d;k++)ck(H.reduce((s,row,i)=>s+row[k]*Z[i][c],0n)===0n,"kernel");
 return Z
}


function gcd(a,b){a=absBig(a);b=absBig(b);while(b){[a,b]=[b,a%b]}return a}
function rat(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function cmp([a,b],[c,d]){let z=a*d-c*b;return z<0n?-1:z>0n?1:0}
function add([a,b],[c,d]){return rat(a*d+c*b,b*d)}
function mid(a,b){if(a&&b){if(cmp(a,b)>=0)return null;let [c,d]=add(a,b);return rat(c,2n*d)}return a?add(a,[1n,1n]):b?add(b,[-1n,1n]):[0n,1n]}
function scalar(bounds){let lo=null,hi=null;for(let [a,b] of bounds){if(!a){if(b<=0n)return null;continue}let x=rat(-b,a);if(a>0n){if(!lo||cmp(x,lo)>0)lo=x}else if(!hi||cmp(x,hi)<0)hi=x}return mid(lo,hi)}
function feasible(rows){let Z=rows.filter(([a])=>a===0n).map(([,b,c])=>[b,c]),L=rows.filter(([a])=>a>0n),R=rows.filter(([a])=>a<0n);for(let [a,b,c] of L)for(let [d,e,f] of R)Z.push([a*e-d*b,a*f-d*c]);let y=scalar(Z);if(!y)return null;let Y=rows.map(([a,b,c])=>[a*y[1],b*y[0]+c*y[1]]),x=scalar(Y);if(!x)return null;for(let [a,b,c] of rows)ck(a*x[0]*y[1]+b*y[0]*x[1]+c*x[1]*y[1]>0n,"strict FM witness");return [x,y]}
function validFlip(chi,L,n){function ch(S,a,b){let x=S|(1<<a),F=x|(1<<b),p=pc(S&~((1<<(a+1))-1))+pc(x&~((1<<(b+1))-1));return chi.get(F)*(p%2?-1:1)*((F&L)===L?-1:1)}
 for(let S of sub((1<<n)-1,3))for(let T of sub(((1<<n)-1)^S,4)){let [a,b,c,d]=ids(T),x=ch(S,a,b)*ch(S,c,d),y=-ch(S,a,c)*ch(S,b,d),z=ch(S,a,d)*ch(S,b,c);if(x===y&&y===z)return false}
 return true
}
function solve(P,H,L,a,chi,n,res){let kk=ids(L^(1<<a)),rows=[],det0=[];
 for(let K of sub((1<<n)-1,5))if((K&(1<<a))&&(K&L)!==L){let ii=ids(K),s=BigInt(chi.get(K)),D=kk.map(k=>s*det(ii.map(i=>H[i===a?k:i])));rows.push([D[0]-D[2],D[1]-D[2],D[2]]);res.inequalities++}
 let X=feasible(rows);if(!X)return null;let [x,y]=X,Q=x[1]*y[1],s=Array.from({length:5},(_,j)=>x[0]*y[1]*H[kk[0]][j]+y[0]*x[1]*H[kk[1]][j]+(Q-x[0]*y[1]-y[0]*x[1])*H[kk[2]][j]);
 ck(s[0]===Q,"affine coefficients");let eps=2n;
 for(;;eps*=2n){let h=s.map((v,j)=>(eps+1n)*v-Q*H[a][j]),J=H.map((row,i)=>i===a?h:row),ok=true;
  for(let K of sub((1<<n)-1,5)){let z=det(ids(K).map(i=>J[i])),want=chi.get(K)*((K&L)===L?-1:1);if(!z||(z>0n?1:-1)!==want){ok=false;break}}
  if(ok){res.actualFlips++;return {a,coeff:[rat(x[0],x[1]).map(String),rat(y[0],y[1]).map(String)],eps:String(eps)}}
 }
}

function chartOrder(H,L,n,res){
 let ii=ids(L),out=ids(((1<<n)-1)^L),basis=ii.concat(out[0]),D=det(basis.map(i=>H[i])),B=[];
 for(let w of out){let q=basis.map((_,j)=>det(basis.map((i,k)=>H[k===j?w:i]))),last=q.pop();ck(last*D>0n,"positive facet chart");B.push(q.map(x=>rat(x,last)))}
 let perms=ii.map((_,j)=>Array.from({length:out.length},(_,i)=>i).sort((a,b)=>{let s=cmp(B[a][j],B[b][j]);ck(s!==0);return s}));
 const base=perms[0],rev=base.slice().reverse();let good=perms.every(p=>p.every((x,i)=>x===base[i])||p.every((x,i)=>x===rev[i]));
 for(let x=0;x<out.length;x++)for(let y=x+1;y<out.length;y++){let plus=ii.filter((_,j)=>cmp(B[x][j],B[y][j])<0).length;ck(plus===2,"balanced coordinate comparisons");res.orderPairs++}
 let med=true;for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++)for(let k=j+1;k<out.length;k++){let mids=ii.map((_,h)=>[i,j,k].sort((a,b)=>cmp(B[a][h],B[b][h]))[1]);if(!mids.every(x=>x===mids[0]))med=false;res.medianTriples++}
 ck(good===med,"betweenness criterion");if(good)ck(perms.filter(p=>p.every((x,i)=>x===base[i])).length===2,"two directions");return good;
}
const res={orderPairs:0,medianTriples:0,orderFacets:0,banks:[],inequalities:0,actualFlips:0,validOM:0,realizedFacets:0,unrealizedBySingle:0};
function check(P,tag){let n=P.length,N=(1<<n)-1,H=P.map(row=>[1n,...row.map(BigInt)]),fc=faceCatalog(P,4);ck(fc&&sub(N,2).every(E=>fc.faces.has(E)));
 let F=sub(N,4).filter(L=>fc.faces.has(L)),chi=new Map(sub(N,5).map(K=>[K,fc.sg[K]])),row={tag,n,facets:F.length,valid:0,realized:0,bad:[],witnesses:[]};
 for(let L of F){const valid=validFlip(chi,L,n),ordered=chartOrder(H,L,n,res);ck(valid===ordered,"coordinate order criterion");res.orderFacets++;if(!valid)continue;row.valid++;res.validOM++;let W=ids(L).map(a=>solve(P,H,L,a,chi,n,res)).filter(Boolean);
  if(W.length){row.realized++;res.realizedFacets++;row.witnesses.push([ids(L),W])}else{res.unrealizedBySingle++;row.bad.push(ids(L))}
 }
 res.banks.push(row)
}
for(let n=7;n<=10;n++)check(Array.from({length:n},(_,i)=>[i,i*i,i*i*i,i*i*i*i]),"cyclic-"+n);
let Q=[["7634","-2634","-4200","3900","4300"],["5023","23","1700","4700","500"],["4489","511","-3300","2400","1800"],["5889","889","2400","3800","-3700"],["6178","-1178","-500","-4700","3800"],["6822","1822","-1900","-4400","4500"],["4986","14","-3700","2100","2600"],["5110","110","2000","-2900","3700"]].map(row=>row.map(BigInt)),L=Q.reduce((s,row)=>s*row[0],1n);check(Q.map(row=>row.slice(1).map(x=>x*(L/row[0]))),"noncyclic-excess");
check([["8","32","-36","731711232"],["4552","27312","-29588","-9545798912"],["1138","13656","-13087","183573056"],["2276","0","0","0"],["0","2276","0","0"],["0","0","2276","0"],["0","0","0","2276"],["0","0","0","0"]].map(row=>row.map(BigInt)),"noncyclic-sharp");
check([["137606865066","-4724352","9186240","-75488491403154215141376"],["137606865066","-4199424","8136384","-75506960665226061545472"],["68803432533","-2624640","5126250","-37734866497612673974272"],["33554466","-512","976","-18393545303111237632"],["8202","0","0","0"],["0","8202","0","0"],["0","0","8202","0"],["0","0","0","8202"],["0","0","0","0"]].map(row=>row.map(BigInt)),"single-label-negative");

const badP=[["137606865066","-4724352","9186240","-75488491403154215141376"],["137606865066","-4199424","8136384","-75506960665226061545472"],["68803432533","-2624640","5126250","-37734866497612673974272"],["33554466","-512","976","-18393545303111237632"],["8202","0","0","0"],["0","8202","0","0"],["0","0","8202","0"],["0","0","0","8202"],["0","0","0","0"]].map(row=>row.map(BigInt)),badH=badP.map(row=>[1n,...row]),badChi=faceCatalog(badP,4).sg;
const cert=[{"K":[3,5,6,7,8],"R":["1","1","1"]},{"K":[1,3,4,7,8],"R":["1","5","-5"]},{"K":[2,3,5,6,8],"R":["-33281","-66049","0"]}];let coeff=[];
for(const o of cert){let mask=o.K.reduce((s,i)=>s|(1<<i),0),sg=BigInt(badChi[mask]),D=[0,1,2].map(j=>sg*det(o.K.map(i=>badH[i===3?j:i]))),R=[D[0]-D[2],D[1]-D[2],D[2]],g=R.reduce((s,x)=>gcd(s,x),0n);R=R.map(x=>x/g);ck(R.every((x,j)=>String(x)===o.R[j]),"exact infeasibility inequality");coeff.push(R)}
let weights=[25089n,8192n,1n],sum=coeff[0].map((x,i)=>coeff.reduce((s,row,j)=>s+weights[j]*row[i],0n));ck(sum[0]===0n&&sum[1]===0n&&sum[2]===-15871n,"strict infeasibility positive sum");res.negativeCertificate={coeff:coeff.map(row=>row.map(String)),weights:weights.map(String),sum:sum.map(String)};
console.log(JSON.stringify(res,null,2));
