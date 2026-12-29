/* Actual 3D support-six K3 sharp construction, exact rational replay. */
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
const P0=[[-9,3,-26],[70,43,65],[114,3,-37],[-97,-6,-65],[112,29,-90],[-41,12,104]];
// Normal and twice threshold, and exact missed-core bitmask.
const tests=[
 [[0,-2,-1],51,35],[[-1,5,0],57,5],[[1,0,0],70,41],[[1,0,1],85,25],
 [[-2,5,-1],21,6],[[1,0,-1],22,42],[[0,-3,-1],20,50],[[-1,7,1],1,12],
 [[-1,2,0],15,20],[[-1,4,-1],37,36],[[1,10,-6],410,35],[[-1,6,-2],58,36]
];
const ts=q(1000),c=q(1000);
const P=P0.map(p=>{let X=q(9*p[1]-p[2]),D=q(1).add(ts.mul(X));assert(X.a>0n);let B=[ts.mul(X).div(D),q(p[0]).div(c.mul(D)),q(p[2]).div(c.mul(D))];return mul(B,q(1).div(norm(B)))});
for(const [[a,b,z],cut2,C] of tests){
 let beta=q(cut2,2);
 let miss=0;for(let i=0;i<6;i++){let p=P0[i],sg=q(a*p[0]+b*p[1]+z*p[2]).cmp(beta);assert(sg!==0);if(sg<0)miss|=1<<i}
 assert(miss===C);
 P.push([q(1).add(q(b,9).div(beta.mul(ts))).div(2),c.mul(a).div(beta.mul(2)),c.mul(q(z).add(q(b,9))).div(beta.mul(2))]);
}
const n=P.length;assert(P.every(p=>norm(p).a>0n)&&new Set(P.map(p=>p.map(String).join(","))).size===n);const all=(1<<n)-1,score=P.map(u=>P.map(t=>dot(u,t).mul(2).sub(norm(u))));
assert(score.every(row=>row.every(x=>x.a!==0n)));
const cols=score.map(r=>r.reduce((m,x,j)=>x.a>0n?m|(1<<j):m,0)),rows=P.map((_,j)=>score.reduce((m,r,i)=>r[j].a>0n?m|(1<<i):m,0));
for(let i=0;i<6;i++)for(let j=0;j<6;j++)assert(score[i][j].a>0n);
for(let k=0;k<tests.length;k++){let C=tests[k][2];assert((rows[k+6]&63)===(63^C));for(let i=0;i<6;i++)assert(score[k+6][i].a<0n)}
const misses=[];for(let i=0;i<n;i++)for(let j=i;j<n;j++){let m=all^(all&(cols[i]|cols[j]));assert(m);misses.push({i,j,target:P.findIndex((_,k)=>m&(1<<k))})}
assert((cols[2]|cols[0]|cols[1])===all);
const X=P.map((_,i)=>i===2?q(1,2):i<6?q(1,4):q(0)),cost=sum(X);assert(cost.cmp(q(7,4))===0);
const primalRows=rows.map(r=>sum(X.filter((_,j)=>r&(1<<j))));assert(primalRows.every(x=>x.cmp(1)>=0));
// Exact dual simplex, max 1^T y subject to A^T y<=1, y>=0.
const N=2*n+1,T=Array.from({length:n+1},()=>Array(N).fill(q(0))),basis=[];
for(let i=0;i<n;i++){for(let j=0;j<n;j++)T[i][j]=q((cols[i]>>>j)&1);T[i][n+i]=q(1);T[i][2*n]=q(1);basis.push(n+i)}
for(let j=0;j<n;j++)T[n][j]=q(-1);let piv=0;
for(;;){let k=T[n].slice(0,2*n).findIndex(x=>x.a<0n);if(k<0)break;
 let l=-1,br=null;for(let i=0;i<n;i++)if(T[i][k].a>0n){let r=T[i][2*n].div(T[i][k]);if(l<0||r.cmp(br)<0||(r.cmp(br)===0&&basis[i]<basis[l])){l=i;br=r}}
 assert(l>=0);let v=T[l][k];T[l]=T[l].map(x=>x.div(v));
 for(let i=0;i<=n;i++)if(i!==l&&T[i][k].a){let w=T[i][k];T[i]=T[i].map((x,j)=>x.sub(w.mul(T[l][j])))}
 basis[l]=k;assert(++piv<10000);
}
const dual=Array(n).fill(q(0));for(let i=0;i<n;i++)if(basis[i]<n)dual[basis[i]]=T[i][2*n];
const stated=P.map((_,i)=>i===12?q(1,2):[7,8,9,10,13].includes(i)?q(1,4):q(0));assert(stated.every((x,i)=>x.cmp(dual[i])===0));const dualCols=cols.map(r=>sum(stated.filter((_,j)=>r&(1<<j))));assert(dual.every(y=>y.a>=0n)&&dualCols.every(y=>y.cmp(1)<=0));assert(sum(dual).cmp(cost)===0&&T[n][2*n].cmp(cost)===0);
const result={P0,tests,points:P.map(p=>p.map(String)),rows,cols,misses,primal:X.map(String),primalRows:primalRows.map(String),dual:dual.map(String),dualColumns:dualCols.map(String),minAbsoluteScore:score.flat().map(x=>x.abs()).reduce((a,b)=>a.cmp(b)<=0?a:b).toString(),
totals:{sites:n,coreSupport:6,witnesses:12,planarAffineSigns:72,strictCoverageSigns:n*n,pairFailures:misses.length,coreMutual:36,witnessCoreFailures:72,primalRows:n,dualCols:n,dualSimplexPivots:piv},integer:3,LP:cost.toString(),gap:q(3).div(cost).toString(),scope:"Actual shared-site rational 3D stock; every target and candidate role included. Six positive primal labels and exact dual optimum."};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("sixPhysicalResult",result);text({totals:result.totals,dual:result.dual,minScore:result.minAbsoluteScore,W:result.LP})}
