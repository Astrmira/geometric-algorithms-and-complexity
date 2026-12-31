import fs from "node:fs";
const data=JSON.parse(fs.readFileSync(process.argv[2]||"data.json","utf8"));
const Z=BigInt,abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function Q(a,b=1n){a=Z(a);b=Z(b);if(!b)throw Error("zero denom");let g=gcd(a,b);if(b<0n)g=-g;return {a:a/g,b:b/g}}
const add=(x,y)=>Q(x.a*y.b+y.a*x.b,x.b*y.b),neg=x=>Q(-x.a,x.b),sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>Q(x.a*y.a,x.b*y.b),div=(x,y)=>Q(x.a*y.b,x.b*y.a),eq=(x,y)=>x.a===y.a&&x.b===y.b,lt=(x,y)=>x.a*y.b<y.a*x.b;
const sum=L=>L.reduce(add,Q(0)),sq=x=>mul(x,x);
let checks=0;function ck(z,m){checks++;if(!z)throw Error(m)}
function det(M){M=M.map(r=>r.slice());let n=M.length,p=1n,sg=1n;for(let i=0;i<n-1;i++){let r=M.findIndex((row,k)=>k>=i&&row[i]!==0n);if(r<0)return 0n;if(r!==i){[M[r],M[i]]=[M[i],M[r]];sg=-sg}let a=M[i][i];for(let z=i+1;z<n;z++)for(let j=i+1;j<n;j++){let v=M[z][j]*a-M[z][i]*M[i][j];ck(v%p===0n,"Bareiss exact");M[z][j]=v/p}for(let z=i+1;z<n;z++)M[z][i]=0n;p=a}return sg*M[n-1][n-1]}
function allSubsets(n,k,fn){let s=[];function r(lo){if(s.length===k){fn(s.slice());return}for(let i=lo;i<=n-k+s.length;i++){s.push(i);r(i+1);s.pop()}}r(0)}
function common(V){let d=V.flat().reduce((d,x)=>d/gcd(d,x.b)*x.b,1n);return {d,I:V.map(r=>r.map(x=>x.a*(d/x.b)))}}
function aff(I,T){return det(T.slice(1).map(i=>I[i].map((x,j)=>x-I[T[0]][j])))}
const V=data.V.map(row=>row.map(([a,b])=>Q(a,b))),R=Q(897,500),T=Q(257,500),P=[2,3,0,1],S=[-1,-1,1,1],pole=Array(4).fill(Q(-897,1000));
const rows=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>4*i+j)),cols=Array.from({length:4},(_,j)=>Array.from({length:4},(_,i)=>4*i+j)),Dg=P.map((j,i)=>4*i+j),named=[...rows,...cols,Dg];
for(let i=0;i<16;i++){
 let x=V[i],r=Math.floor(i/4),c=i%4;
 ck(eq(sum(x.map(sq)),sq(R)),"common rational sphere");
 for(let j=0;j<4;j++){let f=(j%2?1:0),y=x[f];ck(j===r?eq(y,Q(S[j])):lt(mul(Q(S[j]),y),Q(1)),"strict row support");
  let z=x[2+f];ck(j===c?eq(z,Q(S[j])):lt(mul(Q(S[j]),z),Q(1)),"strict column support")}
 ck(Dg.includes(i)?eq(sum(x),T):lt(sum(x),T),"exact diagonal support");
}
ck(eq(sum(pole.map(sq)),sq(R)),"pole on sphere");for(let x of pole)ck(lt(Q(-1),x)&&lt(x,Q(1)),"pole coordinate inside support");ck(lt(sum(pole),T),"pole diagonal inside");
let B4=common(V),I4=B4.I,det5=0,cache=new Map();
allSubsets(16,5,U=>{let v=aff(I4,U);ck(v!==0n,"4D general position");cache.set(U.join(),v>0n?1:-1);det5++});
let Facets=[];
allSubsets(16,4,U=>{let s=0,yes=true;for(let q=0;q<16;q++)if(!U.includes(q)){let B=[...U,q],inv=U.filter(i=>i>q).length;B.sort((a,b)=>a-b);let z=cache.get(B.join())*(inv%2?-1:1);if(!s)s=z;else if(s!==z){yes=false;break}}if(yes)Facets.push(U)});
for(let F of named)ck(Facets.some(U=>U.join()===F.slice().sort((a,b)=>a-b).join()),"named exact facet in full hull");
let alpha=0,alphaWitness=null,masks=Facets.map(F=>F.reduce((s,x)=>s|(1<<x),0));
for(let m=0;m<65536;m++){let c=m.toString(2).replace(/0/g,"").length;if(c<=alpha)continue;if(masks.every(e=>(e&m)!==e)){alpha=c;alphaWitness=Array.from({length:16},(_,i)=>i).filter(i=>m>>i&1)}}
// Rational orthogonal transform, first coordinate along (1,1,1,1).
let H=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]];
function trans(x){return H.map(r=>div(sum(r.map((a,j)=>mul(Q(a),x[j]))),Q(2)))}
let q0=trans(pole);ck(eq(q0[0],neg(R))&&q0.slice(1).every(x=>x.a===0n),"rational pole axis");
let Y=V.map(trans),proj=Y.map(y=>y.slice(1).map(x=>mul(div(R,add(R,y[0])),x))),B3=common(proj),I=B3.I,Z4=0;
allSubsets(16,4,U=>{if(aff(I,U)===0n)Z4++});
let L=I.map(v=>[...v,v.reduce((s,x)=>s+x*x,0n)]),noFive=0;
allSubsets(16,5,U=>{ck(aff(L,U)!==0n,"no five cospherical / lifted general position");noFive++});
function sphere(U){let q=U.map(i=>I[i]),norm=q.map(v=>v.reduce((s,x)=>s+x*x,0n)),M=q.slice(1).map(v=>v.map((x,j)=>x-q[0][j])),rhs=norm.slice(1).map(x=>x-norm[0]),dt=det(M);
 if(!dt)return null;let C=Array.from({length:3},(_,i)=>det(M.map((r,j)=>r.map((x,k)=>k===i?rhs[j]:x))));
 let out=[];for(let j=0;j<16;j++){let x=I[j],pow=dt*(L[j][3]-norm[0])-C.reduce((s,c,k)=>s+c*(x[k]-q[0][k]),0n);out.push(dt>0n?pow:-pow)}return {dt,C,out}}
let namedMargins=[];
for(let U of named){let s=sphere(U);ck(s!==null,"named noncoplanar projected tetra");let mn=null;for(let j=0;j<16;j++){if(U.includes(j))ck(s.out[j]===0n,"sphere boundary");else{ck(s.out[j]>0n,"strict empty sphere");if(mn===null||s.out[j]<mn)mn=s.out[j]}}
 namedMargins.push({U,minPowerNumerator:String(mn),denominator:String(abs(s.dt)*B3.d**2n)})}
let Delaunay=[];
allSubsets(16,4,U=>{let s=sphere(U);if(s&&s.out.every(x=>x>=0n))Delaunay.push(U)});
for(let U of named)ck(Delaunay.some(F=>F.join()===U.slice().sort((a,b)=>a-b).join()),"named tetra in full Delaunay");
let amasks=Delaunay.map(F=>F.reduce((s,x)=>s|(1<<x),0)),dAlpha=0,dWitness=null;
for(let m=0;m<65536;m++){let c=m.toString(2).replace(/0/g,"").length;if(c<=dAlpha)continue;if(amasks.every(e=>(e&m)!==e)){dAlpha=c;dWitness=Array.from({length:16},(_,i)=>i).filter(i=>m>>i&1)}}
console.log(JSON.stringify({checks,det5,facets:Facets.length,allFacets:Facets,alpha,alphaWitness,projectedFourZero:Z4,noFive,Delaunay:Delaunay.length,allDelaunay:Delaunay,dAlpha,dWitness,proj:proj.map(v=>v.map(q=>[String(q.a),String(q.b)])),namedMargins}))
