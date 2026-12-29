/* Actual shared-site R3 K3 interacting eight-support lower, exact rational. */
const G=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a};
class Q{constructor(a,b=1n){if(a instanceof Q){this.a=a.a;this.b=a.b;return}a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}if(!b)throw Error("zero");let g=G(a,b);this.a=a/g;this.b=b/g}
add(x){x=new Q(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
sub(x){x=new Q(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
mul(x){x=new Q(x);return new Q(this.a*x.a,this.b*x.b)}
div(x){x=new Q(x);return new Q(this.a*x.b,this.b*x.a)}
neg(){return new Q(-this.a,this.b)}
abs(){return this.a<0n?this.neg():this}
cmp(x){let a=this.sub(x).a;return a<0n?-1:a>0n?1:0}
toString(){return this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),dot=(a,b)=>a.reduce((s,x,i)=>s.add(x.mul(b[i])),q(0)),norm=p=>dot(p,p),mul=(a,s)=>a.map(x=>x.mul(s)),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),assert=x=>{if(!x)throw Error("assert")};
const P0=[[-10,-15,-70],[-97,-113,-70],[-9,-69,-21],[-101,5,-52],[-37,-106,94],[-29,-50,37],[30,-91,-2],[-157,67,-102]];
const weights=[2,3,4,3,5,5,4,7];
const tests=[{"num":["-9","-15","-7"],"den":"957","C":33},{"num":["-15","-15","-13"],"den":"932","C":48},{"num":["-2","-3","-2"],"den":"211","C":49},{"num":["224256574","79705889","-434516917"],"den":"13105","C":50},{"num":["-2","-6","-6"],"den":"491","C":56},{"num":["-15","0","5"],"den":"3","C":65},{"num":["-6","2","0"],"den":"1","C":68},{"num":["-2","-2","0"],"den":"157","C":69},{"num":["-10","20","20"],"den":"3","C":71},{"num":["-256525","-47401","212417"],"den":"14874240","C":77},{"num":["-20","0","-10"],"den":"21","C":80},{"num":["-4","2","0"],"den":"1","C":84},{"num":["-3","-3","-2"],"den":"201","C":96},{"num":["-15","-2","-4"],"den":"389","C":100},{"num":["-10","-5","15"],"den":"12","C":129},{"num":["-5","-3","7"],"den":"107","C":133},{"num":["-4","-15","-4"],"den":"541","C":136},{"num":["5","-4","0"],"den":"1","C":138},{"num":["1","-3","-3"],"den":"1","C":144},{"num":["-2","-13","-9"],"den":"490","C":160},{"num":["-3","-3","1"],"den":"197","C":193},{"num":["-114790","47660","14385"],"den":"9713","C":69},{"num":["344715","-306215","16593"],"den":"343","C":137},{"num":["-124904","33802","-51700"],"den":"1201","C":84}];
const ts=q(1),c=q(1000),d0=8;
const P=P0.map(p=>{let X=q(-p[0]-p[1]-p[2]),D=q(1).add(ts.mul(X));assert(X.a>0n);let B=[ts.mul(X).div(D),q(p[0]).div(c.mul(D)),q(p[1]).div(c.mul(D))];return mul(B,q(1).div(norm(B)))});
for(const {num,den,C} of tests){
 let v=num.map(x=>q(x,den));let miss=0;for(let i=0;i<d0;i++){let sg=sum(v.map((a,j)=>a.mul(P0[i][j]))).cmp(1);assert(sg!==0);if(sg<0)miss|=1<<i}assert(miss===C);
 P.push([q(1).sub(v[2].div(ts)).div(2),c.mul(v[0].sub(v[2])).div(2),c.mul(v[1].sub(v[2])).div(2)]);
}
const n=P.length;assert(P.every(p=>norm(p).a>0n)&&new Set(P.map(p=>p.map(String).join(","))).size===n);
const score=P.map(u=>P.map(t=>dot(u,t).mul(2).sub(norm(u)))),cov=score.map(r=>r.map(x=>x.a>0n)),ties=score.flat().filter(x=>!x.a).length;
const cols=cov.map(r=>r.reduce((m,x,j)=>x?m|(1n<<BigInt(j)):m,0n)),rows=P.map((_,j)=>cov.reduce((m,r,i)=>r[j]?m|(1n<<BigInt(i)):m,0n)),all=(1n<<BigInt(n))-1n;
for(let i=0;i<d0;i++)for(let j=0;j<d0;j++)assert(cov[i][j]);
for(let k=0;k<tests.length;k++){assert((rows[k+d0]&255n)===(255n^BigInt(tests[k].C)));for(let i=0;i<d0;i++)assert(!cov[k+d0][i])}
const misses=[];for(let i=0;i<n;i++)for(let j=i;j<n;j++){let m=all^(cols[i]|cols[j]);assert(m);misses.push({i,j,target:P.findIndex((_,k)=>m&(1n<<BigInt(k)))})}
assert((cols[4]|cols[5]|cols[7])===all);
const X=P.map((_,i)=>i<d0?q(weights[i],20):q(0)),cost=sum(X);assert(cost.cmp(q(33,20))===0);
const primalRows=rows.map(r=>sum(X.filter((_,j)=>r&(1n<<BigInt(j)))));assert(primalRows.every(x=>x.cmp(1)>=0));
// Exact dual simplex, using all actual columns.
const N=2*n+1,T=Array.from({length:n+1},()=>Array(N).fill(q(0))),basis=[];
for(let i=0;i<n;i++){for(let j=0;j<n;j++)T[i][j]=q(cov[i][j]?1:0);T[i][n+i]=q(1);T[i][2*n]=q(1);basis.push(n+i)}
for(let j=0;j<n;j++)T[n][j]=q(-1);let piv=0;
for(;;){let k=T[n].slice(0,2*n).findIndex(x=>x.a<0n);if(k<0)break;
 let l=-1,br=null;for(let i=0;i<n;i++)if(T[i][k].a>0n){let r=T[i][2*n].div(T[i][k]);if(l<0||r.cmp(br)<0||(r.cmp(br)===0&&basis[i]<basis[l])){l=i;br=r}}
 assert(l>=0);let v=T[l][k];T[l]=T[l].map(x=>x.div(v));
 for(let i=0;i<=n;i++)if(i!==l&&T[i][k].a){let w=T[i][k];T[i]=T[i].map((x,j)=>x.sub(w.mul(T[l][j])))}
 basis[l]=k;assert(++piv<10000);
}
const dual=Array(n).fill(q(0));for(let i=0;i<n;i++)if(basis[i]<n)dual[basis[i]]=T[i][2*n];
const Dst=P.map((_,i)=>i===11?q(3,20):i===12?q(2,5):[16,25].includes(i)?q(1,4):[19,21].includes(i)?q(1,10):[23,28].includes(i)?q(1,5):q(0));assert(Dst.every((x,i)=>x.cmp(dual[i])===0));const dualCols=cols.map(r=>sum(Dst.filter((_,j)=>r&(1n<<BigInt(j)))));assert(dual.every(y=>y.a>=0n)&&dualCols.every(y=>y.cmp(1)<=0));
const Xopt=T[n].slice(n,2*n),opt=T[n][2*n];assert(sum(dual).cmp(opt)===0&&sum(Xopt).cmp(opt)===0&&rows.every(r=>sum(Xopt.filter((_,i)=>r&(1n<<BigInt(i)))).cmp(1)>=0));assert(opt.cmp(cost)<=0);
const result={P0,weights,tests,points:P.map(p=>p.map(String)),rows:rows.map(String),cols:cols.map(String),misses,primal:X.map(String),primalRows:primalRows.map(String),dual:dual.map(String),dualColumns:dualCols.map(String),optPrimal:Xopt.map(String),minNonzeroScore:score.flat().filter(x=>x.a).map(x=>x.abs()).reduce((a,b)=>a.cmp(b)<=0?a:b).toString(),ties,
totals:{sites:n,coreSupport:d0,witnesses:tests.length,affineSigns:d0*tests.length,coverageSigns:n*n,pairFailures:misses.length,coreMutual:d0*d0,witnessCoreFailures:d0*tests.length,primalRows:n,dualCols:n,dualSimplexPivots:piv},integer:3,LP:opt.toString(),givenPrimalCost:cost.toString(),gap:q(3).div(opt).toString(),scope:"Actual shared-site rational 3D stock; every target and candidate role included."};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("eightPhysicalResult",result);text({totals:result.totals,dual:result.dual,optPrimal:result.optPrimal,ties:result.ties,W:result.LP,gap:result.gap,minScore:result.minNonzeroScore})}
