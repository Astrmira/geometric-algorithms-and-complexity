
"use strict";
function assert(x,msg="assert"){if(!x)throw Error(msg)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x,sig=x=>x>0n?1:x<0n?-1:0;
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function comb(n,k){let S=[];function go(i,a){if(a.length===k){S.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1,a);a.pop()}}go(0,[]);return S}
function det(M){if(!M.length)return 1n;let A=M.map(x=>x.slice()),n=A.length,sign=1n,old=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let z=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*z-A[i][k]*A[k][j];assert(t%old===0n);A[i][j]=t/old}for(let i=k+1;i<n;i++)A[i][k]=0n;old=z}return sign*A[n-1][n-1]}
function kerRows(A){return A.map((_,i)=>(i%2?-1n:1n)*det(A.filter((_,j)=>j!==i)))}
function support(A){let n=A[0].length;return Array.from({length:n},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))))}
function key(a){return a.join(",")}
function Pset(n,m){let parts=[];function go(A,blocks){if(!A.length){parts.push(blocks.slice());return}for(let I of comb(A.length-1,m-1)){let S=[A[0],...I.map(i=>A[i+1])];blocks.push(S);go(A.filter(a=>!S.includes(a)),blocks);blocks.pop()}}go(Array.from({length:n},(_,i)=>i),[]);return parts}
function arrangement(r,n){
 // Scaled grid in R^r. ℓ_a(x) = A_a·x - B_a with integer A,B.
 // Coordinates of chosen sample p have denominator D0=2(r+1).
 const D0=B(2*(r+1));let ns=[],bs=[],coords=[];
 for(let i=0;i<r;i++){let jj=[];for(let j=0;j<=n;j++){jj.push(ns.length);ns.push(Array.from({length:r},(_,a)=>a===i?1n:0n));bs.push(D0*B(j))}coords.push(jj)}
 let sums=[];for(let s=0;s<=r*(n-1);s++){sums.push(ns.length);ns.push(Array(r).fill(1n));bs.push(D0*B(s)+D0/2n)}
 let p=[],S=[];function go(a){if(a.length===r){p.push(a.map(x=>B(x)*D0+1n));S.push([...a.map((x,i)=>coords[i][x]),sums[a.reduce((t,x)=>t+x,0)]]);return}for(let j=0;j<n;j++)go([...a,j])}go([]);
 // Represent scaled coordinates p (scaled Euclidean variable, all integer).
 return {r,n,ns,bs,p,S,D0,example:"grid-simplex-chambers"}
}
function gpLines(){
 // Nine generic lines y=t x + t². A=(t,-1), B=-t² after scaling by 6.
 // Triangle interior witness is centroid of its three intersection points.
 let r=2,ns=[],bs=[],t=Array.from({length:9},(_,i)=>B(i+1)),D0=6n,p=[],S=[];
 for(let a of t){ns.push([a,-1n]);bs.push(-D0*a*a)}
 let seen=new Set();
 for(let I of comb(t.length,r+1)){let A=I.map(i=>t[i]); // pair intersection x=-(a+b), y=-ab; scaled by 6 then avg.
 let x=0n,y=0n;for(let z of comb(A.length,2)){x+=(-A[z[0]]-A[z[1]])*2n;y+=(-A[z[0]]*A[z[1]])*2n}
 let q=[x,y];if(!seen.has(key(q))){seen.add(key(q));p.push(q);S.push(I)}}
 // Some triangle centroids can lie on other lines. Perturb within own simplex by small rational perturb. Easier filter; distinct witnesses interior own.
 let good=[];for(let i=0;i<p.length;i++)if(ns.every((a,j)=>dot(a,p[i])!==bs[j]))good.push(i);
 return {r,n:9,ns,bs,p:good.map(i=>p[i]),S:good.map(i=>S[i]),D0,example:"generic-lines-positive-density"}
}
function generate(A){let {r,n,ns,bs,p,S,D0,example}=A,m=r+1,d=ns.length;
 let h=p.length,Z=[],v=[],L=[],families=[],cBank=[],sumC=0n;
 for(let i=0;i<h;i++){let l=ns.map((a,j)=>dot(a,p[i])-bs[j]);assert(l.every(x=>x!==0n));L.push(l);Z.push(ns.map((a,j)=>a.map(x=>x*l[j])));v.push(l.map(x=>1n+x*x));let F=[],c=[];
 for(let I of comb(d,m)){let u=kerRows(I.map(a=>Z[i][a]));if(u.every(x=>x>0n)||u.every(x=>x<0n)){if(u[0]<0n)u=u.map(x=>-x);assert(u.every(x=>x>0n));for(let j=0;j<r;j++)assert(I.reduce((s,a,k)=>s+u[k]*Z[i][a][j],0n)===0n);F.push(I);c.push(u)}}families.push(F);cBank.push(c);assert(F.some(I=>key(I)===key(S[i])),"own required")}
 let cross=0, minMargin=null, maxPert=Z.flat(2).reduce((s,x)=>s>abs(x)?s:abs(x),1n);
 for(let i=0;i<h;i++)for(let b=0;b<families[i].length;b++){let I=families[i][b],c=cBank[i][b];
 for(let j=0;j<h;j++)if(j!==i){let margin=I.reduce((s,a,k)=>s+c[k]*(v[j][a]-v[i][a]),0n),q=p[j].map((x,k)=>x-p[i][k]),sq=I.reduce((s,a,k)=>{let t=dot(ns[a],q);return s+c[k]*t*t},0n);assert(margin===sq&&margin>0n,"gradient strict");if(minMargin===null||margin<minMargin)minMargin=margin;
 for(let t=0;t<r;t++){let er=abs(I.reduce((s,a,k)=>s+c[k]*Z[j][a][t],0n));if(er>maxPert)maxPert=er}cross++}}
 const D=2n*maxPert+1n;
 let rows=[];for(let a=0;a<d;a++)rows.push(Array.from({length:d+1},(_,k)=>k===a?1n:0n));
 for(let i=0;i<h;i++)for(let t=-1;t<r;t++)rows.push([...v[i].map((x,a)=>D*x+(t<0?0n:Z[i][a][t])),D]);
 assert(rows.every(x=>x.slice(0,d).reduce((a,b)=>a+b,0n)>0n));let trueChecks=0,nonSupport=0,total=0,allUnion=new Set(), partitions=0,matchUnion=new Set(),types=new Set();
 // Direct support coefficients verify every selected marked facet on every own, core, peer label.
 // Also prove every nonpositive candidate lacks a positive rank circuit by exact minors, hence cannot be a strict simplex facet.
 for(let i=0;i<h;i++){let F=families[i],C=cBank[i];for(let b=0;b<F.length;b++){let I=F[b],c=C[b],form=Array(d+1).fill(0n);for(let k=0;k<m;k++)form[I[k]]=c[k];form[d]=-I.reduce((s,a,k)=>s+c[k]*v[i][a],0n);let ids=Array.from({length:d},(_,a)=>a).filter(a=>!I.includes(a)).concat(Array.from({length:m},(_,t)=>d+i*m+t));
 for(let a=0;a<rows.length;a++){let val=dot(form,rows[a]);assert(ids.includes(a)?val===0n:val>0n);trueChecks++}assert(kerRows(I.map(a=>Z[i][a])).every(x=>x!==0n));allUnion.add(key(I));total++}
 for(let I of comb(d,m)){let cs=kerRows(I.map(a=>Z[i][a]));let yn=cs.every(x=>x>0n)||cs.every(x=>x<0n);assert(yn===F.some(J=>key(J)===key(I)));if(!yn)nonSupport++}
 if(d%m===0 && d<=12){let f=new Set(F.map(key));for(let P of Pset(d,m))if(P.every(I=>f.has(key(I)))){partitions++;types.add(P.map(key).join(";"));for(let I of P)matchUnion.add(key(I))}}
 }
 let partitionFormula=null;if(example==="moment-balanced"){let k=d/m,fac=1;for(let a=1;a<=k;a++)fac*=a;partitionFormula=fac**(m-1);assert(types.size===partitionFormula&&matchUnion.size===k**m)}
 return {example,r,d,m,h,partitionFormula,scale:String(D0),pertDen:String(D),minStrictMargin:String(minMargin),cross,selected:total,allUnion:allUnion.size,nonSupport,trueChecks,partitionIncidences:partitions,partitionTypes:types.size,matchableUnion:matchUnion.size,hyperplanes:ns.map((a,i)=>[...a,bs[i]].map(String)),parameters:p.map(a=>a.map(String)),required:S,rows:rows.map(r=>r.map(String)),families};
}

function perturbGrid(r,n){let A=arrangement(r,n),d=A.ns.length,D=10n**B(8+r);const ns=A.ns.map((a,i)=>a.map((x,j)=>D*x+B(i+1)**B(j))),bs=A.bs.map((x,i)=>D*x+B(i+1)**B(r));let gp=0,vertexTests=0;for(let I of comb(d,r)){assert(det(I.map(i=>ns[i]))!==0n);gp++}for(let I of comb(d,r+1)){assert(det(I.map(i=>[...ns[i],bs[i]]))!==0n);gp++}
 for(let i=0;i<A.p.length;i++){let S=A.S[i],p=A.p[i],s=ns.map((a,j)=>sig(dot(a,p)-bs[j]));assert(s.every(x=>x!==0));for(let a of S){let I=S.filter(x=>x!==a),M=I.map(x=>ns[x]),den=det(M),num=Array.from({length:r},(_,k)=>det(M.map((row,j)=>row.map((x,l)=>l===k?bs[I[j]]:x))));
 for(let b=0;b<d;b++){let value=dot(ns[b],num)-bs[b]*den;let v=sig(value)*sig(den);if(I.includes(b))assert(v===0);else assert(v===s[b],"outsider plane crosses simplex");vertexTests++}}}
 let g=generate({...A,ns,bs,example:"generic-perturbed-grid"});
 return {...g,arrangementGPChecks:gp,emptySimplexChamberVertexSigns:vertexTests,gridPerturbDen:String(D)}
}
function momentBalanced(m,k){let r=m-1,d=m*k,ns=[],bs=[],t=Array.from({length:d},(_,i)=>B(i+1)),D0=2n**B(r);let poly=[1n];for(let j=1;j<=r;j++){let u=B(2*j*k+1),q=Array(poly.length+1).fill(0n);for(let z=0;z<poly.length;z++){q[z]-=u*poly[z];q[z+1]+=2n*poly[z]}poly=q}
 for(let a of t){ns.push(Array.from({length:r},(_,j)=>a**B(j)));bs.push(-poly[r]*a**B(r))}
 let p=[poly.slice(0,r)],S=[Array.from({length:m},(_,j)=>j*k)];
 return generate({r,n:d,ns,bs,p,S,D0,example:"moment-balanced"})
}
let result=[generate(arrangement(2,2)),generate(arrangement(2,3)),generate(arrangement(3,2)),perturbGrid(2,2),perturbGrid(3,2),generate(gpLines()),momentBalanced(3,4),momentBalanced(4,3),momentBalanced(5,2)];
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));
