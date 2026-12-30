"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const out=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y)));
function sr(M){return M[0].neg().add(M[6]).add(M[12]).add(M[18]).add(M[24])}
function rank(M){M=M.map(r=>r.map(q));let row=0;for(let col=0;col<M[0].length&&row<M.length;col++){let k=row;while(k<M.length&&M[k][col].eq(0))k++;if(k===M.length)continue;[M[k],M[row]]=[M[row],M[k]];let p=M[row][col];for(let j=col;j<M[row].length;j++)M[row][j]=M[row][j].div(p);for(let i=row+1;i<M.length;i++){let a=M[i][col];if(a.eq(0))continue;for(let j=col;j<M[row].length;j++)M[i][j]=M[i][j].sub(a.mul(M[row][j]));}row++}return row}
const E=Array.from({length:5},(_,i)=>v(...Array.from({length:5},(_,j)=>i===j?1:0))),basis=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)basis.push(add(out(E[i],E[j]),out(E[j],E[i])));
for(let j=1;j<5;j++)basis.push(add(out(E[0],E[0]),out(E[j],E[j])));
A(rank(basis)===14&&basis.every(a=>sr(a).eq(0)),'exact basis of sphere symmetric restriction hyperplane');
function comp(M,X){let p=E.map(e=>sub(e,scale(X,dot(e,X).div(norm(X)))));return p.flatMap(u=>p.map(v0=>dot(M,out(u,v0))))}
function liftFrame(p){let D=q(1).add(norm(p)),x=v(...scale(p,q(2).div(D)),q(2).div(D).sub(1)),vs=[];
 for(let j=0;j<3;j++){let u=v(...Array.from({length:3},(_,i)=>i===j?1:0));vs.push(v(...sub(u,scale(p,p[j].mul(2).div(D))),p[j].mul(-2).div(D)))}
 return {x,vs};
}

const e=Array.from({length:4},(_,i)=>v(...Array.from({length:4},(_,j)=>i===j?1:0))),[one,t,y,z]=e,Z=v(0,0,0,0),pairs=[[1,1],[1,2],[1,3],[2,2],[2,3],[3,3]];
const tables=[
 {name:'four simple',P:[t,Z,Z,y,Z,z],roots:[[[0,0,0],1,3],[[1,0,0],1,3],[[0,1,0],1,3],[[0,0,1],1,3]]},
 {name:'one double two simple',P:[Z,Z,Z,y,Z,z],roots:[[[0,0,0],2,2],[[0,1,0],1,3],[[0,0,1],1,3]]},
 {name:'two double',P:[t,z,z,Z,Z,Z],roots:[[[0,0,0],2,2],[[1,0,0],2,2]]},
 {name:'one triple one simple',P:[y,Z,Z,Z,Z,z],roots:[[[0,0,0],3,2],[[0,0,1],1,3]]},
 {name:'curvilinear length four',P:[y,z,Z,Z,Z,Z],roots:[[[0,0,0],4,2]]},
 {name:'square-zero kernel two plus simple',P:[Z,Z,Z,Z,Z,z],roots:[[[0,0,0],3,1],[[0,0,1],1,3]]},
 {name:'rank one quadratic image',P:[z,Z,Z,Z,Z,Z],roots:[[[0,0,0],4,1]],M:[1,0,0]},
 {name:'positive definite quadratic image',P:[z,Z,Z,z,Z,Z],roots:[[[0,0,0],4,1]],M:[1,0,1]},
 {name:'indefinite quadratic image',P:[z,Z,Z,scale(z,q(-1)),Z,Z],roots:[[[0,0,0],4,1]],M:[1,0,-1]},
 {name:'mixed quadratic image',P:[Z,z,Z,Z,Z,Z],roots:[[[0,0,0],4,1]],M:[0,1,0]},
 {name:'all three square zero',P:[Z,Z,Z,Z,Z,Z],roots:[[[0,0,0],4,0]]},
 {name:'nonassociative closure',P:[y,t,Z,Z,Z,z],roots:[[[0,0,0],1,3],[[0,0,1],1,3]]},
 {name:'inconsistent extra affine row',P:[t,Z,Z,y,Z,z],extra:[one],roots:[]},
];
function rank0(M){return M.length===0?0:rank(M)}
function powM(M,k){let cols=Array.from({length:4},(_,i)=>e[i]);for(let j=0;j<k;j++)cols=cols.map(c=>M.reduce((a,x,i)=>add(a,scale(x,c[i])),Z));return cols}
const result={examples:[],rawAssociatorChecks:0,closureProductChecks:0,rootChecks:0,rankChecks:0,localLengthChecks:0,quadraticDirectionChecks:0,localProductChecks:0,physicalRealizationChecks:0};
let X0=v(1,0,0,0,1),N=v(0,0,0,0,1),U=[E[1],E[2],E[3]],V0=out(X0,X0),DV=u=>add(out(X0,u),out(u,X0)),J=[V0,...U.map(DV)];
function graphLift(C){let tr=q(0);for(let i=1;i<=3;i++)tr=tr.add(C[i*5+i]);let M=add(C,DV(scale(N,tr.mul(q(-1,2)))));return sub(M,J.reduce((s,b)=>add(s,scale(b,dot(b,M).div(4))),Array(25).fill(q(0))))}
for(let tb of tables){
 let P=tb.P;
 function mult(a,b){let r=Z;for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(a[i].eq(0)||b[j].eq(0))continue;let prod=i===0?e[j]:j===0?e[i]:P[pairs.findIndex(([k,l])=>i===k&&j===l||i===l&&j===k)];r=add(r,scale(prod,a[i].mul(b[j])))}return r}
 let I=[],append=x=>{if(rank0([...I,x])>I.length){I.push(x);return true}return false};
 for(let a of e)for(let b of e)for(let c of e){append(sub(mult(mult(a,b),c),mult(a,mult(b,c))));result.rawAssociatorChecks++}
 for(let row of tb.extra||[])append(row);
 for(let i=0;i<I.length;i++)for(let a of e)append(mult(I[i],a));
 for(let f of I)for(let a of e){A(rank0([...I,mult(f,a)])===I.length,'closed product ideal');result.closureProductChecks++}
 let dim=4-I.length,sum=0,L=v(0,1,3,9);
 for(let [coord,len,rk] of tb.roots){let vv=v(...coord),X=v(1,...coord);A(pairs.every(([i,j],k)=>X[i].mul(X[j]).eq(dot(P[k],X)))&&(tb.extra||[]).every(a=>dot(a,X).eq(0)),'actual exact matrix root');result.rootChecks++;
 let dF=pairs.map(([i,j],k)=>[1,2,3].map(l=>q(i===l?1:0).mul(X[j]).add(q(j===l?1:0).mul(X[i])).sub(P[k][l])));dF.push(...(tb.extra||[]).map(a=>a.slice(1)));A(rank0(dF)===rk,'actual root Jacobian rank');result.rankChecks++;
 let val=dot(L,X),M=e.map(a=>mult(sub(L,scale(one,val)),a)),M4=powM(M,4),local=4-rank0([...I,...M4]);A(local===len,'generalized eigenspace local multiplicity in quotient');result.localLengthChecks++;sum+=local;
 }
 A(sum===dim,'all listed roots consume full computed quotient dimension');
 if(tb.M){
   let [a,b,c]=tb.M.map(a=>q(a));A(vecEq(mult(t,t),scale(z,a))&&vecEq(mult(t,y),scale(z,b))&&vecEq(mult(y,y),scale(z,c))&&[t,y,z].every(r=>norm(mult(r,z)).eq(0)),'exact local multiplication table with all cubic products zero');result.localProductChecks++;
   for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){if(!i&&!j)continue;let M=v(a,b,c),R=v(i*i,i*j,j*j);let deg=rank([M,R])===1;A(deg===(tb.name==='rank one quadratic image'&&j===0),'real rank-one directional cancellation exactly for exceptional kernel line');result.quadraticDirectionChecks++;}
 }
 // The tangent principal block of every table is lifted into an actual nearby sphere firstjet graph.
 if(!tb.extra){
 let B0=[],Bs=[];for(let l=0;l<4;l++){let M=Array(25).fill(q(0));for(let k=0;k<pairs.length;k++){let [i,j]=pairs[k];M[i*5+j]=M[j*5+i]=P[k][l]}if(l===0)B0=M;else Bs.push(M)}
 let s=dyad(60),W=[add(J[0],scale(graphLift(B0),s.pow(2))),...Bs.map((M,i)=>add(J[i+1],scale(graphLift(M),s)))];
 A(W.every(M=>sr(M).eq(0))&&rank(W)===4,'actual physical graph W in sphere evaluation hyperplane');
 for(let V of [v(0,0,0),v(1,0,0),v(q(1,2),q(-1,3),q(2,5))]){
 let u=scale(V,s),hh=q(1).div(q(1).add(norm(u).div(4))),x=v(...scale(u,hh),hh.mul(2).sub(1)),X=v(1,...x),S=out(X,X),coef=[hh.pow(2),...x.slice(0,3).map(a=>a.mul(hh))],Match=W.reduce((o,M,i)=>add(o,scale(M,coef[i])),Array(25).fill(q(0))),C0=comp(sub(S,Match),X0).map(a=>a.div(hh.pow(2).mul(s.pow(2))));
 let vv=v(1,...V);A(norm(x).eq(1)&&pairs.every(([i,j],k)=>C0[i*5+j].eq(V[i-1].mul(V[j-1]).sub(dot(P[k],vv)))),'actual normalized physical tangent principal block realizes exact polynomial table');result.physicalRealizationChecks++;
 }
 }
 result.examples.push({name:tb.name,idealDimension:I.length,quotientDimension:dim,roots:tb.roots.map(([x,l,r])=>({x,length:l,rank:r}))});
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
