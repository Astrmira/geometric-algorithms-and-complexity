"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d>0n,'den');let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(v){v=as(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}
 sub(v){v=as(v);return new Q(this.n*v.d-v.n*this.d,this.d*v.d)}
 mul(v){v=as(v);return new Q(this.n*v.n,this.d*v.d)}
 div(v){v=as(v);return new Q(this.n*v.d,this.d*v.n)}
 neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this}
 cmp(v){v=as(v);let a=this.n*v.d-v.n*this.d;return a<0n?-1:a>0n?1:0}
 sign(){return this.n<0n?-1:this.n>0n?1:0} eq(v){return this.cmp(v)===0}
 floor(){let q=this.n/this.d;return this.n<0n&&this.n%this.d?q-1n:q}
 pow(e){return new Q(this.n**BigInt(e),this.d**BigInt(e))}
 str(){return this.n+'/'+this.d}
}
const as=x=>x instanceof Q?x:new Q(x), q=(a,b=1)=>new Q(BigInt(a),BigInt(b)), p2=e=>e>=0?q(1n<<BigInt(e)):q(1n,1n<<BigInt(-e));
const max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y);
function flog(x){assert(x.sign()>0,'log');let e=x.n.toString(2).length-x.d.toString(2).length;if(x.cmp(p2(e))<0)e--;assert(x.cmp(p2(e))>=0&&x.cmp(p2(e+1))<0,'log cert');return e}
function gridIdx(y,k,g){let n=k>=0?y.n<<BigInt(k):y.n,d=k>=0?y.d:y.d<<BigInt(-k);if(g){n=3n*n-BigInt(k%2===0?1:-1)*d;d*=3n}let t=n/d;return n<0n&&n%d?t-1n:t}
function sameCell(y,s,k,g){return gridIdx(y,k,g)===gridIdx(s,k,g)}


const ck=assert,sum=v=>v.reduce((a,b)=>a.add(b),q(0)),dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),add=(a,b)=>a.map((x,i)=>x.add(b[i])),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),scale=(a,t)=>a.map(x=>x.mul(t)),Jv=a=>a.map((x,i)=>i===3?x.neg():x);
let C={cloudSystems:0,activeEqualities:0,independentAffineRows:0,regularSystems:0,singularSystems:0,pointSystems:0,affineSystems:0,polynomialDegreeChecks:0,nonzeroPolynomial:0,lambdaRoots:0,cramerChecks:0,objectiveMinimumChecks:0,forestBanks:0,forestCountChecks:0,maxForestNodes:0,physicalCandidates:0,physicalSphereSigns:0,physicalClosureChecks:0,spineFrontierChecks:0};
function rref(M,n){M=M.map(x=>[...x]);let p=[],j=0;for(let k=0;k<n;k++){let i=j;while(i<M.length&&M[i][k].sign()===0)i++;if(i===M.length)continue;[M[j],M[i]]=[M[i],M[j]];let a=M[j][k];M[j]=M[j].map(x=>x.div(a));for(let v=0;v<M.length;v++)if(v!==j){let a=M[v][k];M[v]=M[v].map((x,b)=>x.sub(a.mul(M[j][b])))}p.push(k);j++}return {M,p}}
function nullbasis(rows,n){let {M,p}=rref(rows,n),out=[];for(let j=0;j<n;j++)if(!p.includes(j)){let v=Array.from({length:n},()=>q(0));v[j]=q(1);for(let i=0;i<p.length;i++)v[p[i]]=M[i][j].neg();out.push(v)}return {B:out,rank:p.length}}
function solve(A,B){let n=B.length,{M,p}=rref(A.map((r,i)=>[...r,B[i]]),n);ck(p.length===n,'invertible metric');return M.slice(0,n).map(r=>r[n])}
function trim(A){while(A.length>1&&A.at(-1).sign()===0)A.pop();return A}
function pa(A,B){return trim(Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||q(0)).add(B[i]||q(0))))}
function ps(A,t){return trim(A.map(x=>x.mul(t)))}
function pm(A,B){let C=Array.from({length:A.length+B.length-1},()=>q(0));for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=C[i+j].add(A[i].mul(B[j]));return trim(C)}
function pd(A){if(A.length===0)return [q(1)];let out=[q(0)];for(let i=0;i<A[0].length;i++){let m=pd(A.slice(1).map(r=>r.filter((_,j)=>j!==i)));out=pa(out,ps(pm(A[0][i],m),i%2?-1:1))}return out}
function pe(A,x){let a=q(0);for(let i=A.length-1;i>=0;i--)a=a.mul(x).add(A[i]);return a}
function Qform(a,delta,outer){ // Q(a,r) = θ^T J θ + l·θ + c
 return {l:[...a.map(x=>x.mul(-2)),delta.mul(outer?-2:2)],c:dot(a,a).sub(delta.pow(2))}
}
function evalQ(Q,x){return dot(x,Jv(x)).add(dot(Q.l,x)).add(Q.c)}
function systemTest(theta,forms,affine=[]){
 C.cloudSystems++;C.activeEqualities+=forms.length+affine.length;for(let Q of forms)ck(evalQ(Q,theta).sign()===0,'actual tangent active quadratic');for(let r of affine)ck(dot(r[0],theta).eq(r[1]),'active affine');
 let rows=affine.map(r=>r[0]);if(forms.length)for(let i=1;i<forms.length;i++)rows.push(sub(forms[i].l,forms[0].l));
 let {B,rank}=nullbasis(rows,4),k=B.length;C.independentAffineRows+=rank;ck(rank<=4,'affine basis dim');if(k===0){C.pointSystems++;return}
 if(!forms.length){C.affineSystems++;return}
 let Q0=forms[0],g0=add(Jv(theta),scale(Q0.l,q(1,2))),A=B.map(u=>B.map(v=>dot(u,Jv(v)))),metric=B.map(u=>B.map(v=>dot(u,v))),bb=B.map(u=>dot(u,g0));
 if(bb.every(x=>x.sign()===0)){C.singularSystems++;return}
 C.regularSystems++;let lambda=q(1,100),u=solve(metric,bb),d=scale(bb,lambda.neg()),theta0=sub(theta,B.reduce((z,v,i)=>add(z,scale(v,lambda.mul(u[i]))),[q(0),q(0),q(0),q(0)]));
 let y0=solve(metric,d),qy0=sum(A.map((r,i)=>dot(r,y0).mul(y0[i]))).add(dot(bb,y0).mul(2));
 ck(qy0.sign()!==0,'generic excluded projected target on quadric');
 let mat=metric.map((r,i)=>r.map((v,j)=>[v,A[i][j].neg()])),den=pd(mat),num=[];
 for(let i=0;i<k;i++)num.push(pd(mat.map((r,j)=>r.map((v,c)=>c===i?[d[j],bb[j]]:v))));
 let pol=[q(0)];for(let i=0;i<k;i++){for(let j=0;j<k;j++)pol=pa(pol,ps(pm(num[i],num[j]),A[i][j]));pol=pa(pol,ps(pm(num[i],den),bb[i].mul(2)))}
 ck(pol.length-1<=2*k,'Lagrange numerator polynomial degree');C.polynomialDegreeChecks++;ck(pol[0].sign()!==0,'nonzero constant Q(project target)');C.nonzeroPolynomial++;
 ck(pe(den,lambda).sign()!==0&&pe(pol,lambda).sign()===0,'regular lambda exact root');C.lambdaRoots++;
 for(let a of num){ck(pe(a,lambda).sign()===0,'Cramer recovers actual tangent sphere');C.cramerChecks++}
 ck(dot(sub(theta,theta0),sub(theta,theta0)).sign()>0,'nondegenerate objective');
 // The optimum is global on the equality quadric: for Q(y)=0 the objective
 // difference is y^T(G-lambda A)y, positive by |A|<=G.
 for(let i=0;i<20;i++){let y=Array.from({length:k},(_,j)=>q((i*7+j*11)%13-6));if(y.every(v=>v.sign()===0))continue;let g=sum(metric.map((r,j)=>dot(r,y).mul(y[j]))),a=sum(A.map((r,j)=>dot(r,y).mul(y[j])));ck(a.abs().cmp(g)<=0&&g.sub(a.mul(lambda)).sign()>0,'metric quadratic bound');C.objectiveMinimumChecks++}
}
let theta=[q(0),q(0),q(0),q(2)],dirs=[[q(1),q(0),q(0)],[q(0),q(1),q(0)],[q(0),q(0),q(1)],[q(-1),q(0),q(0)],[q(3,5),q(4,5),q(0)],[q(0),q(-1),q(0)],[q(0),q(3,5),q(4,5)],[q(0),q(0),q(-1)]];
for(let mixed of [false,true]){let F=dirs.map((v,i)=>{let delta=q(i+1,16),outer=!mixed||i%2===0,a=scale(v,theta[3].add(outer?delta:delta.neg()));return Qform(a,delta,outer)});for(let n=1;n<=F.length;n++)systemTest(theta,F.slice(0,n));systemTest(theta,F.slice(0,3),[[[q(0),q(0),q(0),q(1)],q(2)]])}
systemTest([q(0),q(0),q(0),q(1)],[Qform([q(0),q(0),q(0)],q(1),false)]);
systemTest(theta,[],[[[q(0),q(0),q(0),q(1)],q(2)]]);
// Exact prefix-closed forest count via generating polynomials. Each root
// contributes the empty subtree plus a root times choices at its children.
function ipm(A,B){let C=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]+=A[i]*B[j];return C}
function fpoly(T){let p=[1n];for(let u of T)p=ipm(p,fpoly(u));return [1n,...p]}
function binom(n,k){n=BigInt(n);let v=1n;for(let i=1n;i<=BigInt(k);i++)v=v*(n-i+1n)/i;return v}
let forests=[[[],[],[]],[[[[],[]],[]],[[]],[]],[[[[],[]],[[]]],[[[],[]],[[],[]]],[],[[]]],[[[[],[]],[]],[[],[],[]],[[[]],[],[]]]];
for(let F of forests){C.forestBanks++;let L=F.length,P=[1n];function maxB(T){return Math.max(T.length,...T.map(maxB))}let b=Math.max(...F.map(maxB));for(let T of F)P=ipm(P,fpoly(T));for(let h=1;h<P.length;h++){ck(P[h]<=binom(L+h-1,h)*(1n<<BigInt(b*h)),'prefix forest combinatorial bound');C.forestCountChecks++;C.maxForestNodes=Math.max(C.maxForestNodes,h)}}
// A physical adaptive tree with rational child clouds and spheres specified
// by one/two/four node-center supports. Sphere hits must be prefix closed
// and each actual mass frontier intersects the support spines only once/path.
function norm2(a){return dot(a,a)}
function shellQ(x,c,rr,rad){let d=norm2(sub(x,c)),u=d.add(rr).sub(rad.pow(2));return u.sign()<=0||u.pow(2).cmp(d.mul(rr).mul(4))<=0}
let seed=0x18fd7;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}function int(n){return rnd()%n}
let all=[],leaf=[],id=0,M=64,K=6;function make(sp,parent=null){let d=parent?parent.d+1:0,R=p2(-K*d),a=parent?add(parent.a,[0,1,2].map(()=>parent.R.mul(q(int(M/4+1)-M/8,M)))):[q(0),q(0),q(0)],u={id:id++,d,R,a,parent,kids:[],m:1};all.push(u);if(Array.isArray(sp)){u.kids=sp.map(x=>make(x,u));u.m=u.kids.reduce((a,v)=>a+v.m,0)}else leaf.push(u);return u}
let root=make([[[1,1,1],[1,1],1],[[1,1],[1,1]],[[1,1],1]]);
function front(u,s){return u.m<=s?[u]:u.kids.flatMap(v=>front(v,s))}
for(let z=0;z<160;z++){let k=1+int(4),L=[...new Set(Array.from({length:k},()=>all[int(all.length)]))],c=L[0].a,rr;if(L.length===1)rr=L[0].R.pow(2).div(2);else{let v=L.slice(1).map(u=>sub(u.a,c)),G=v.map(a=>v.map(b=>dot(a,b)));if(rref(G,v.length).p.length!==v.length)continue;let t=solve(G,v.map(v=>norm2(v).div(2)));c=t.reduce((c,a,i)=>add(c,scale(v[i],a)),c);rr=norm2(sub(c,L[0].a))}
 let sp=new Set([root.id]);for(let u of L)for(let v=u;v;v=v.parent)sp.add(v.id);
 let shell=new Set(all.filter(u=>{C.physicalSphereSigns++;return shellQ(u.a,c,rr,u.R)}).map(u=>u.id));C.physicalCandidates++;
 for(let u of all)if(shell.has(u.id)&&u.parent){ck(shell.has(u.parent.id),'cloud sphere hit prefix closed');C.physicalClosureChecks++}
 for(let s=1;s<=root.m;s++){let F=front(root,s),nr=F.filter(u=>sp.has(u.id)).length;ck(nr<=L.length,'mass frontier meets each support path at most once');C.spineFrontierChecks++}
}
ck(C.regularSystems>0&&C.singularSystems>0&&C.pointSystems>0&&C.physicalClosureChecks>0,'nonvacuous support controls');
let result={checks:C};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;