/* Actual shared-site R3 K3 thirty-three-site twelve-support lower, exact rational. */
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
const P0=[[-116,-76,-79],[-160,-114,-113],[-27,-38,-46],[-83,23,-71],[-54,-63,-19],[-27,-67,19],[91,-135,-84],[-129,55,-126],[-48,-77,35],[-54,-163,117],[61,-107,-76],[96,-20,-144]];
const weights=[2,2,4,15,2,4,9,6,10,7,9,1];
const tests=[{"num":[-14,7,13],"den":1,"C":3142},{"num":[13,-2,-17],"den":16,"C":817},{"num":[1,-1,0],"den":1,"C":139},{"num":[5,13,-20],"den":7,"C":818},{"num":[-53,32,42],"den":50,"C":3156},{"num":[-54,14,53],"den":1024,"C":3141},{"num":[-5,-2,-4],"den":200,"C":2656},{"num":[-20,-18,-17],"den":2000,"C":3360},{"num":[77,-104,-124],"den":2,"C":896},{"num":[-3,-4,-5],"den":500,"C":804},{"num":[11,-16,-5],"den":512,"C":153},{"num":[-4,0,-3],"den":4,"C":1600},{"num":[1,-3,0],"den":100,"C":140},{"num":[5,-9,-10],"den":100,"C":520},{"num":[1,-4,-4],"den":128,"C":264},{"num":[-1,-8,-4],"den":500,"C":168},{"num":[-7,-8,-1],"den":512,"C":3080},{"num":[-25,-19,-20],"den":2000,"C":2400},{"num":[-225,-251,41],"den":10000,"C":2120},{"num":[-22,-9,19],"den":2,"C":3264},{"num":[-186,-203,-128],"den":20000,"C":2092}];
const ts=q(1),c=q(10000),d0=12;
const P=P0.map(p=>{let X=q(-9*p[0]-12*p[1]-10*p[2]),Y=q(p[0],17),Z=q(17*p[1]+19*p[0],17),D=q(1).add(ts.mul(X));assert(X.a>0n);let B=[ts.mul(X).div(D),Y.div(c.mul(D)),Z.div(c.mul(D))];return mul(B,q(1).div(norm(B)))});
for(const {num,den,C} of tests){
 let v=num.map(x=>q(x,den));let miss=0;for(let i=0;i<d0;i++){let sg=sum(v.map((a,j)=>a.mul(P0[i][j]))).cmp(1);assert(sg!==0);if(sg<0)miss|=1<<i}assert(miss===C);
 let x=v[0].sub(v[2].mul(q(9,10))),y=v[1].sub(v[2].mul(q(12,10)));P.push([q(1).sub(v[2].div(ts.mul(10))).div(2),c.mul(x.mul(17).sub(y.mul(19))).div(2),c.mul(y).div(2)]);
}
const n=P.length;assert(P.every(p=>norm(p).a>0n)&&new Set(P.map(p=>p.map(String).join(","))).size===n);
const score=P.map(u=>P.map(t=>dot(u,t).mul(2).sub(norm(u)))),cov=score.map(r=>r.map(x=>x.a>0n)),ties=score.flat().filter(x=>!x.a).length;
const cols=cov.map(r=>r.reduce((m,x,j)=>x?m|(1n<<BigInt(j)):m,0n)),rows=P.map((_,j)=>cov.reduce((m,r,i)=>r[j]?m|(1n<<BigInt(i)):m,0n)),all=(1n<<BigInt(n))-1n;
for(let i=0;i<d0;i++)for(let j=0;j<d0;j++)assert(cov[i][j]);
for(let k=0;k<tests.length;k++){assert((rows[k+d0]&4095n)===(4095n^BigInt(tests[k].C)));for(let i=0;i<d0;i++)assert(!cov[k+d0][i])}
const misses=[];for(let i=0;i<n;i++)for(let j=i;j<n;j++){let m=all^(cols[i]|cols[j]);assert(m);misses.push({i,j,target:P.findIndex((_,k)=>m&(1n<<BigInt(k)))})}
assert((cols[3]|cols[8]|cols[10])===all);
const X=P.map((_,i)=>i<d0?q(weights[i],46):q(0)),cost=sum(X);assert(cost.cmp(q(71,46))===0);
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
const dualCols=cols.map(r=>sum(dual.filter((_,j)=>r&(1n<<BigInt(j)))));assert(dual.every(y=>y.a>=0n)&&dualCols.every(y=>y.cmp(1)<=0));
const Xopt=T[n].slice(n,2*n),opt=T[n][2*n];assert(sum(dual).cmp(opt)===0&&sum(Xopt).cmp(opt)===0&&rows.every(r=>sum(Xopt.filter((_,i)=>r&(1n<<BigInt(i)))).cmp(1)>=0));assert(opt.cmp(cost)<=0);
const result={P0,weights,tests,points:P.map(p=>p.map(String)),rows:rows.map(String),cols:cols.map(String),misses,primal:X.map(String),primalRows:primalRows.map(String),dual:dual.map(String),dualColumns:dualCols.map(String),optPrimal:Xopt.map(String),minNonzeroScore:score.flat().filter(x=>x.a).map(x=>x.abs()).reduce((a,b)=>a.cmp(b)<=0?a:b).toString(),ties,
totals:{sites:n,coreSupport:d0,witnesses:tests.length,affineSigns:d0*tests.length,coverageSigns:n*n,pairFailures:misses.length,coreMutual:d0*d0,witnessCoreFailures:d0*tests.length,primalRows:n,dualCols:n,dualSimplexPivots:piv},integer:3,LP:opt.toString(),givenPrimalCost:cost.toString(),gap:q(3).div(opt).toString(),scope:"Actual shared-site rational 3D stock; every target and candidate role included."};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("large12PhysicalResult",result);text({totals:result.totals,dual:result.dual,optPrimal:result.optPrimal,ties:result.ties,W:result.LP,gap:result.gap,minScore:result.minNonzeroScore})}
