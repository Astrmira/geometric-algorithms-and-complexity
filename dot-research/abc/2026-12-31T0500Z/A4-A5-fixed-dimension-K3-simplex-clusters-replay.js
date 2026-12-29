/* Actual shared-site R3 K3 twenty-one-site eight-support lower, exact rational. */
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

/* Fixed-dimension A4 K3 family, exact rational Euclidean coordinates. */
function intPt(p){let D=p.reduce((x,y)=>x/G(x,y.b)*y.b,1n);return {v:p.map(x=>x.a*(D/x.b)),d:D}}
function idot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function sign(u,v){return 2n*u.d*idot(u.v,v.v)-v.d*idot(u.v,u.v)}
function kernel(M,d){let A=M.map(row=>[...row]),r=0,pc=[];for(let j=0;j<d&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j].a)k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let a=A[r][j];A[r]=A[r].map(x=>x.div(a));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j].a){let z=A[i][j];A[i]=A[i].map((x,l)=>x.sub(z.mul(A[r][l])))}pc.push(j);r++}let j=Array.from({length:d},(_,i)=>i).find(i=>!pc.includes(i));assert(j!==undefined);let x=Array(d).fill(q(0));x[j]=q(1);for(let i=0;i<r;i++)x[pc[i]]=A[i][j].neg();return x}
function check(d,m){let D=d,g=d+1,J=Array(d).fill(q(1)),v=Array.from({length:d},(_,i)=>J.map((x,k)=>q(k===i?1:0).sub(q(1,d)))),H=q(10),eps=q(1,1000*d*d),eta=eps.div(100*d*d),h=eta.div(m),c=q(1000*d);
 let B=v.map(p=>p.map(x=>x.add(H)));B.push(J.map(x=>q(9)));
 const proto=(i,j)=>[Math.min(i,j),Math.max(i,j)].join(":");
 const pnorm=(i,j)=>v[i].map((x,k)=>x.add(v[j][k]).mul(q(-d,d-2)));
 const delta=(i,j)=>v[i].map((x,k)=>x.sub(v[j][k]));
 const edges=[];
 function edge(a,b,i,j,scale,sg,dual){let q0=pnorm(i,j),N=q0.map((x,k)=>x.mul(scale).sub(delta(i,j)[k].mul(sg).mul(eps)).add(q(1,d)));edges.push({a,b,q0,N,proto:proto(i,j),dual})}
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){let a=i,b=j;if(i===0&&j===d-1){a=j;b=i}edge(a,b,a,b,q(1).add(eps.mul(2)),q(1),b===a+1)}
 for(let i=0;i<d;i++){let j=(i+1)%d;if(i===d-1)edge(i,D,i,j,q(1),q(1),true);else edge(D,i,i,j,q(1).sub(eps.mul(2)),q(1),i===0)}
 for(let r of edges){let beta=dot(r.N,B[r.b]);assert(beta.cmp(q(8))>0&&beta.cmp(10)<0);for(let i=0;i<g;i++)if(i!==r.b){let s=dot(r.N,B[i]).sub(beta);assert(s.a!==0n&&(s.a<0n)===(i===r.a))}
  assert(dot(r.N,J).cmp(1)===0);r.baseBeta=beta;r.baseQ=r.N.map(x=>x.sub(q(1,d)).div(beta));}
 let classControls=0;for(let r of edges)for(let s of edges)if(r.proto!==s.proto){assert(dot(r.baseQ,s.baseQ).mul(2).sub(norm(r.baseQ)).cmp(q(-1,25*d))<0);classControls++}
 let dir=B.map((_,i)=>{let M=edges.filter(r=>r.b===i).map(r=>r.N);assert(M.length>0&&M.length<=d-1);let e=kernel(M,d),z=e.map(x=>x.abs()).reduce((a,b)=>a.cmp(b)>0?a:b);e=mul(e,q(1).div(z));let w=J.map((x,k)=>x.sub(e[k].mul(dot(J,e)).div(norm(e))));assert(dot(e,w).a===0n&&M.every(n=>dot(n,e).a===0n&&dot(n,w).cmp(1)===0));return{e,w}});
 let C=[],V=[],P0=[],tests=[],k0=g*m;
 for(let i=0;i<g;i++)for(let j=0;j<m;j++){let {e,w}=dir[i],t=h.mul(j),p=B[i].map((x,k)=>x.add(e[k].mul(t)).add(w[k].mul(t).mul(t))),X=dot(p,J).div(d),y=p.map(x=>x.sub(X)),L=p.map((_,k)=>X.add(y[k].div(c)).div(q(1).add(X)));P0.push(p);C.push(mul(L,q(1).div(norm(L))))}
 for(let r of edges)for(let j=0;j<m;j++){let {e,w}=dir[r.b],t=h.mul(j),n=r.N.map((x,k)=>x.sub(e[k].mul(t).mul(2).div(norm(e)))),beta=dot(n,B[r.b]).sub(t.mul(t)).add(h.mul(h).div(2));assert(beta.cmp(8)>0&&beta.cmp(10)<0);let a=dot(n,J).div(beta),tangent=n.map(x=>x.div(beta).sub(a.div(d))),W=tangent.map(x=>q(1).add(a).div(2*d).add(x.mul(c).div(2)));V.push(W);tests.push({r,j,n,beta})}
 let k=C.length,P=C.concat(V).map(intPt),N=P.length,cm=Array(N).fill(0n),rm=Array(N).fill(0n),pairFailures=0,ties=0;
 assert(new Set(P.map(p=>p.v.join(",")+"/"+p.d)).size===N);
 for(let r=0;r<tests.length;r++)for(let s=0;s<k;s++){let R=tests[r],S=Math.floor(s/m),expect=!(S===R.r.a||(S===R.r.b&&s%m===R.j)),v=dot(R.n,P0[s]).sub(R.beta);assert(v.a!==0n&&(v.a>0n)===expect)}
 let types=[0,0,0,0],cnt=[0,0,0,0],sameProto=0;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   let s=sign(P[i],P[j]),a=i<k,b=j<k,exp=null;
   if(a&&b)exp=true;else if(a&&!b){let S=Math.floor(i/m),R=tests[j-k];exp=!(S===R.r.a||(S===R.r.b&&i%m===R.j))}else if(!a&&b)exp=false;else if(tests[i-k].r.proto!==tests[j-k].r.proto)exp=false;else sameProto++;
   if(exp!==null)assert(s!==0n&&(s>0n)===exp);if(!s)ties++;
   let typ=(a?0:2)+(b?0:1);types[typ]++;if(s>0n){cnt[typ]++;cm[i]|=1n<<BigInt(j);rm[j]|=1n<<BigInt(i)}
 }
 const all=(1n<<BigInt(N))-1n;assert((cm[0]|cm[m]|cm[2*m])===all);const miss=[];
 for(let i=0;i<N;i++)for(let j=i;j<N;j++){let f=all^(cm[i]|cm[j]);assert(f);pairFailures++;if(d<=4&&m<=2){let z=0;while(!(f>>BigInt(z)&1n))z++;miss.push([i,j,z])}}
 const coreMask=(1n<<BigInt(k))-1n;let dualMask=0n;for(let i=0;i<tests.length;i++)if(tests[i].r.dual)dualMask|=1n<<BigInt(i+k);function pop(m){let k=0;while(m){m&=m-1n;k++}return k}
 let primal=rm.map(r=>pop(r&coreMask)),dual=cm.map(c=>pop(c&dualMask));assert(primal.every(v=>v>=d*m-1)&&dual.every(v=>v<=d*m-1));
 assert(primal.slice(0,k).every(v=>v===g*m)&&primal.slice(k).every(v=>v===d*m-1));assert(dual.slice(0,k).every(v=>v===d*m-1)&&pop(dualMask)===g*m);
 return {d,m,sites:N,baseCrossPrototype:classControls,affineSigns:k*tests.length,physicalSigns:N*N,scoreTypes:types,positiveTypes:cnt,sameProto,ties,pairFailures,primalRows:N,dualCols:N,K:3,W:String(q(g*m,d*m-1)),gap:String(q(3*(d*m-1),g*m)),small:d<=4&&m<=2?{core:C.map(x=>x.map(String)),outer:V.map(x=>x.map(String)),rows:rm.map(String),cols:cm.map(String),miss}:undefined};
}
const cases=[];for(let d=3;d<=10;d++)for(let m of [1,2,5,12])cases.push([d,m]);const R={cases:cases.map(([d,m])=>check(d,m))};R.totals={banks:R.cases.length,...Object.fromEntries(["sites","baseCrossPrototype","affineSigns","physicalSigns","sameProto","ties","pairFailures","primalRows","dualCols"].map(k=>[k,R.cases.reduce((s,r)=>s+r[k],0)]))};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("dimClusterResult",R);text(R.totals)}
