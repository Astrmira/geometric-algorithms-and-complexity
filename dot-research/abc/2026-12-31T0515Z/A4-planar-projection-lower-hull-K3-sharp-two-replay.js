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

/* Exact parametric three-cluster A4 R3 construction. */
const centers=[[0,0],[1,0],[0,1]],Qbase=[[1,-1],[1,2],[-2,-1]];
function lcm(a,b){return a/G(a,b)*b}
function intPt(p){let d=p.reduce((x,y)=>lcm(x,y.b),1n);return {v:p.map(x=>x.a*(d/x.b)),d}}
function idot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function sign(u,v){return 2n*u.d*idot(u.v,v.v)-v.d*idot(u.v,u.v)}
function check(m){let C=[],V=[],affine=[],p0=[],meta=[];
 let h=q(1,100*m);
 for(let i=0;i<3;i++){let Q=Qbase[i].map(x=>q(x)),E=[Q[1].neg(),Q[0]],B=centers[i].map(x=>q(x)),L=norm(Q);
 for(let j=0;j<m;j++){
 let t=h.mul(j),p=B.map((b,k)=>b.add(t.mul(E[k])).add(t.mul(t).mul(Q[k]))),n=Q.map((v,k)=>v.sub(t.mul(2).mul(E[k]))),beta=dot(n,B).sub(L.mul(t).mul(t)).add(L.mul(h).mul(h).div(2));
 let d=q(1).add(norm(p).div(10000));
 let y=p.map(x=>x.div(100)),H=q(2).add(h.mul(h).mul(norm(y)));let U=[H.div(d),H.mul(y[0]).div(d),H.mul(y[1]).div(d)],W=[q(2).sub(beta).div(2),n[0].mul(50),n[1].mul(50)];
 p0.push(p);affine.push({n,beta});C.push(U);V.push(W);meta.push({i,j,p:p.map(String),n:n.map(String),beta:String(beta)});
 }}
 let lowerChecks=0;for(let i=0;i<C.length;i++){let B=mul(C[i],q(1).div(norm(C[i]))),y=[B[1].div(B[0]),B[2].div(B[0])],H=q(1).div(B[0]);assert(H.cmp(q(2).add(h.mul(h).mul(norm(y))))===0);for(let j=0;j<C.length;j++)if(i!==j){let D=mul(C[j],q(1).div(norm(C[j]))),z=[D[1].div(D[0]),D[2].div(D[0])],G=q(1).div(D[0]);assert(G.sub(H).sub(h.mul(h).mul(dot(y,z.map((x,k)=>x.sub(y[k])))).mul(2)).cmp(0)>0);lowerChecks++}}
 let k=C.length,P=C.concat(V).map(intPt),N=P.length,cm=Array(N).fill(0n),rm=Array(N).fill(0n),min=null,maxBits=0,pairFailures=0;
 assert(new Set(P.map(p=>p.v.join(",")+"/"+p.d)).size===N);
 for(let r=0;r<k;r++)for(let s=0;s<k;s++){let R=Math.floor(r/m),S=Math.floor(s/m),expect=!(S===(R+2)%3||s===r),score=dot(affine[r].n,p0[s]).sub(affine[r].beta);assert(score.a!==0n&&(score.a>0n)===expect)}
 let types=[0,0,0,0],counts=[0,0,0,0];
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   let s=sign(P[i],P[j]),a=i<k,b=j<k,expected;
   if(a&&b)expected=true;
   else if(a&&!b){let S=Math.floor(i/m),R=Math.floor((j-k)/m);expected=!(S===(R+2)%3||i===j-k)}
   else if(!a&&b)expected=false;
   else expected=Math.floor((i-k)/m)===Math.floor((j-k)/m);
   assert(s!==0n&&(s>0n)===expected);let typ=(a?0:2)+(b?0:1);types[typ]++;
   if(s>0n){counts[typ]++;cm[i]|=1n<<BigInt(j);rm[j]|=1n<<BigInt(i)}
 }
 const all=(1n<<BigInt(N))-1n,miss=[];
 assert((cm[0]|cm[m]|cm[2*m])===all);
 for(let i=0;i<N;i++)for(let j=i;j<N;j++){let f=all^(cm[i]|cm[j]);assert(f);pairFailures++;if(m<=4){let z=0;while(!(f>>BigInt(z)&1n))z++;miss.push([i,j,z])}}
 const coreMask=(1n<<BigInt(k))-1n;function pop(m){let k=0;while(m){m&=m-1n;k++}return k}
 let primal=rm.map(r=>pop(r&coreMask)),dual=cm.map(c=>pop(c>>BigInt(k)));
 assert(primal.every(v=>v>=2*m-1)&&dual.every(v=>v<=2*m-1));
 assert(primal.slice(0,k).every(v=>v===3*m)&&primal.slice(k).every(v=>v===2*m-1));
 assert(dual.slice(0,k).every(v=>v===2*m-1)&&dual.slice(k).every(v=>v===m));
 return {m,sites:N,lowerChecks,affineSigns:k*k,signTypes:types,positiveTypes:counts,exactCoverageSigns:N*N,pairFailures,primalRows:N,dualColumns:N,K:3,W:String(q(3*m,2*m-1)),gap:String(q(2*m-1,m)),small:m<=4?{meta,core:C.map(p=>p.map(String)),outer:V.map(p=>p.map(String)),rows:rm.map(String),cols:cm.map(String),miss}:undefined};
}
const result={banks:[1,2,3,4,5,8,16,32,64,100].map(check)};result.totals={banks:result.banks.length,sites:result.banks.reduce((s,r)=>s+r.sites,0),lowerChecks:result.banks.reduce((s,r)=>s+r.lowerChecks,0),affineSigns:result.banks.reduce((s,r)=>s+r.affineSigns,0),exactCoverageSigns:result.banks.reduce((s,r)=>s+r.exactCoverageSigns,0),pairFailures:result.banks.reduce((s,r)=>s+r.pairFailures,0),primalRows:result.banks.reduce((s,r)=>s+r.primalRows,0),dualColumns:result.banks.reduce((s,r)=>s+r.dualColumns,0)};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("lowerHullClusterResult",result);text(result.totals)}
