"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

const bitlen=x=>abs(x).toString(2).length,mn=(x,y)=>x.cmp(y)<=0?x:y;
let rnd=78412432;const rng=n=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return (rnd>>>5)%n};
function* comb(n,k,s=0,a=[]){if(k===0){yield a.slice();return}for(let i=s;i<=n-k;i++){a.push(i);yield* comb(n,k-1,i+1,a);a.pop()}}
let exactDetChecks=0,nestedInclusionChecks=0,nestedCoverageChecks=0;
function det(M){let a=M.map(r=>r.slice()),n=a.length,s=1n,d=1n;if(n===0)return 1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&a[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[a[i],a[k]]=[a[k],a[i]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let z=a[i][j]*p-a[i][k]*a[k][j];A(z%d===0n,'exact Bareiss divisor');a[i][j]=z/d}a[i][k]=0n;}d=p;}return s*a[n-1][n-1]}
function rows(cent){let D=1n;for(let a of cent)for(let x of a)if(x.b>D)D=x.b;let U=[];for(let a of cent){let z=a.map(x=>{A(D%x.b===0n,'common dyadic denominator');return x.a*(D/x.b)});U.push([D*D,z[0]*D,z[1]*D,z[2]*D,z.reduce((s,x)=>s+x*x,0n)])}return {U,D};}
function generic(cent){let {U}=rows(cent);for(let ix of comb(U.length,4)){exactDetChecks++;if(det(ix.map(i=>U[i].slice(0,4)))===0n)return false}for(let ix of comb(U.length,5)){exactDetChecks++;if(det(ix.map(i=>U[i]))===0n)return false}return true}
function bitCount(x){let c=0;while(x){x&=x-1;c++}return c}

function* partitions(n,lo=1,a=[]){if(!n){yield a.slice();return}for(let k=lo;k<=n;k++){a.push(k);yield* partitions(n-k,k,a);a.pop()}}
function Ival(x){return [1n,...x,x.reduce((s,z)=>s+z*z,0n)]}
function Ider(x,w){return [0n,...w,2n*x.reduce((s,z,i)=>s+z*w[i],0n)]}
const result={hermitePatterns:[],banks:[],limitingDetChecks:0,finiteContrastRowChecks:0,actualContainmentChecks:0,certifiedInverseChecks:0,physicalWitnessPowers:0,physicalWitnessQueries:0,physicalDistinctChecks:0};
for(let d=2;d<=5;d++){let count=0;const E=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?1n:0n)),Z=Array(d).fill(0n);
 for(let P of partitions(d+2)){let g=P.length;if(g<2)continue;let centers=g===2?[Z,E[d-1]]:[Z,...E.slice(d+2-g),E[d+2-g].map(z=>2n*z)],rows=[],k=0;
 for(let j=0;j<g;j++){rows.push(Ival(centers[j]));for(let h=1;h<P[j];h++)rows.push(Ider(centers[j],E[k++]));}
 A(rows.length===d+2&&det(rows)!==0n,'all general dimension Hermite partition matrices are exactly independent');count++;
 }result.hermitePatterns.push({d,count});
}
function size(x){return typeof x==='number'?x:x.reduce((s,a)=>s+size(a),0)}
function mk(spec,par=null,all=[]){let node={id:all.length,S:size(spec),par,depth:par?par.depth+1:0,children:[],desc:[]};all.push(node);if(typeof spec==='number'&&spec>1)spec=Array.from({length:spec},()=>1);if(Array.isArray(spec)){for(let x of spec)node.children.push(mk(x,node,all));node.desc=node.children.flatMap(c=>c.desc)}else node.desc=[node];return node}
function anc(a,b){for(let v=b;v;v=v.par)if(v===a)return true;return false}
function lca(xs){let a=xs[0];while(!xs.every(x=>anc(a,x)))a=a.par;return a}
function groups(u,xs){return u.children.map(c=>({c,xs:xs.filter(x=>anc(c,x))})).filter(g=>g.xs.length)}
function contrasts(u,xs,top,out0){if(xs.length<=1)return;let gs=groups(u,xs);A(gs.length>0,'all incomparable selected nodes descend from contrast branching');if(gs.length>=2){let g0=gs[0];for(let g of gs.slice(1))out0.push({u,top,i:g.xs[0],j:g0.xs[0],ci:g.c,cj:g0.c})}for(let g of gs)contrasts(g.c,g.xs,top,out0)}
function model(xs){let w=lca(xs),gs=groups(w,xs),rows=[];for(let g of gs){rows.push({top:g.c,i:g.xs[0]});contrasts(g.c,g.xs,g.c,rows);}A(rows.length===5&&gs.length>=2,'five mixed-depth contrast rows');return {xs,w,rows,partition:gs.map(g=>g.xs.length).sort((a,b)=>a-b).join('+')}}
const specs=[
 [[[[2,2],[2,1]],2],[[2,2],[1,[2,2]]], [3,[2,2]], [2,[1,2]], [2,2]],
 [[[2,2],[2,2]], [[1,2],3], [[2,[2,1]],[1,2]], [2,[2,2]]]
];
for(let spec of specs){
 let all=[],root=mk(spec,null,all),leaves=root.desc,intern=all.filter(n=>n.children.length>0&&n!==root),sets=[];
 for(let ix of comb(intern.length,5)){let xs=ix.map(i=>intern[i]);if(xs.some((x,i)=>xs.some((y,j)=>i!==j&&anc(x,y))))continue;sets.push(model(xs));}
 A(sets.length>0,'physical mixed-depth incomparable node inventory exists');let M=1n,tries=0,valid=false;
 function limitRows(m){return m.rows.map(r=>r.u?Ider(r.top.b,r.ci.b.map((x,i)=>x-r.cj.b[i])):Ival(r.top.b))}
 for(;tries<8;tries++){
   M=1n;for(let n of all)if(n.par){let j=n.par.children.indexOf(n);n.b=[BigInt(j)*1000000000n+BigInt(rng(2000001)-1000000),BigInt(rng(2000001)-1000000),BigInt(rng(2000001)-1000000)];for(let x of n.b)if(abs(x)>M)M=abs(x)}
   valid=true;for(let m of sets){let rows=limitRows(m),D=det(rows);if(D===0n){valid=false;break}}
   if(valid)break;
 }
 A(valid,'one rational edge offset bank satisfies every mixed-depth Hermite determinant');
 let counts={},mixed=0;for(let m of sets){let L=limitRows(m);A(det(L)!==0n,'every limiting antichain Hermite determinant nonzero');result.limitingDetChecks++;counts[m.partition]=(counts[m.partition]||0)+1;if(new Set(m.xs.map(x=>x.depth)).size>1)mixed++;}
 const eps=dyad(512),MAX=q(M),Vin=12n*M*M,IB=120n*Vin**4n,lip=q(3n*(1n+4n*M)),err=eps.mul(q(100n*M*M)),partial=eps.mul(MAX).mul(lip).mul(4);
 A(err.mul(q(IB)).cmp(q(1,2))<0&&partial.mul(q(2n*IB)).cmp(1)<0,'uniform explicit inverse perturbation and partial error contradiction at actual epsilon');result.certifiedInverseChecks++;
 for(let n of all){n.pos=n.par?add(n.par.pos,scale(n.b.map(z=>q(z)),eps.pow(n.depth))):v(0,0,0)}
 // Precompute dyadic coordinates in every ancestor chart, avoiding subtraction of nearly equal absolute sites.
 const charts=new Map();
 function chart(w,n){let key=w.id+':'+n.id;if(charts.has(key))return charts.get(key);let x;if(w===n)x=v(0,0,0);else{A(anc(w,n),'chart ancestor');x=add(chart(w,n.par),scale(n.b.map(z=>q(z)),eps.pow(n.depth-w.depth-1)))}charts.set(key,x);return x}
 function Uq(x){return v(1,...x,norm(x))}
 for(let m of sets){let L=limitRows(m);for(let i=0;i<5;i++){let row=m.rows[i],x=chart(m.w,row.i),actual=row.u?scale(sub(Uq(x),Uq(chart(m.w,row.j))),q(1).div(eps.pow(row.u.depth-m.w.depth))):Uq(x),diff=sub(actual,L[i].map(z=>q(z)));let sum=diff.reduce((s,z)=>s.add(z.abs()),q(0));A(sum.cmp(err)<=0,'exact finite physical scaled contrast row convergence within safe bound');result.finiteContrastRowChecks++;}
  // actual descendant coordinate diameter in each selected cloud, as seen in the LCA chart
  for(let n of m.xs){let c=chart(m.w,n),bound=MAX.mul(2).mul(eps.pow(n.depth-m.w.depth));for(let a of n.desc){let dif=sub(chart(m.w,a),c);A(dif.every(x=>x.abs().cmp(bound)<=0),'actual descendant lies inside conservative mixed-depth cloud radius');result.actualContainmentChecks++;}}
 }
 for(let i=0;i<leaves.length;i++)for(let j=0;j<i;j++){A(!vecEq(leaves[i].pos,leaves[j].pos),'actual distinct leaf labels');result.physicalDistinctChecks++}
 // Each adjacent pair and singleton is a true strict local ball bank in the same actual final geometry.
 for(let u of all)if(u.children.length){
  for(let k of [1,2])for(let j=0;j+k<=u.children.length;j++){
   let a=u.children[j],b0=u.children[j+k-1],c=scale(add(a.b.map(z=>q(z)),b0.b.map(z=>q(z))),q(1,2)),rad=q(k===1?200000000n:600000000n),pc=add(u.pos,scale(c,eps.pow(u.depth+1))),pr2=rad.pow(2).mul(eps.pow(2*(u.depth+1)));
   for(let leaf of leaves){let hit=u.children.slice(j,j+k).some(c0=>anc(c0,leaf)),pow=d2(leaf.pos,pc).sub(pr2);A(pow.cmp(0)!==0&&(pow.cmp(0)<0)===hit,'actual strict local witness includes exact chosen descendant clouds and excludes all others');result.physicalWitnessPowers++;}
   result.physicalWitnessQueries++;
  }
 }
 result.banks.push({leaves:leaves.length,nodes:all.length,internal:intern.length,mixedDepthSets:mixed,incomparableSets:sets.length,patterns:counts,tries:tries+1,epsilonBits:512,M:String(M),maxDepth:Math.max(...all.map(n=>n.depth))});
}
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
