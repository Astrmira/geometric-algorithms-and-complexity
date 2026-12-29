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

const Qsum=a=>a.reduce((s,x)=>s.add(x),q(0)),dot=(a,b)=>Qsum(a.map((x,i)=>x.mul(b[i]))),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),l1=a=>Qsum(a.map(x=>x.abs())),norm2=a=>dot(a,a);
const scale=(a,c)=>a.map(x=>x.mul(c)),add=(a,b)=>a.map((x,i)=>x.add(b[i]));
function solve(A,b){
  const n=A.length,T=A.map((r,i)=>[...r,b[i]]);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    assert(i<n,"singular rational solve");
    [T[k],T[i]]=[T[i],T[k]];let z=T[k][k];T[k]=T[k].map(v=>v.div(z));
    for(let j=0;j<n;j++)if(j!==k){let v=T[j][k];if(v.sign())T[j]=T[j].map((x,l)=>x.sub(v.mul(T[k][l])))}
  }
  return T.map(r=>r[n]);
}
function det(A){
  const n=A.length,T=A.map(r=>r.slice());let d=q(1);
  for(let k=0;k<n;k++){
    let i=k;while(i<n&&!T[i][k].sign())i++;
    if(i===n)return q(0);
    if(i!==k){[T[i],T[k]]=[T[k],T[i]];d=d.neg()}
    const p=T[k][k];d=d.mul(p);
    for(let j=k+1;j<n;j++)if(T[j][k].sign()){
      let v=T[j][k].div(p);
      for(let l=k+1;l<n;l++)T[j][l]=T[j][l].sub(v.mul(T[k][l]));
      T[j][k]=q(0);
    }
  }return d;
}
const gram=(A)=>A.map(x=>A.map(y=>dot(x,y)));
function ev(x){
  const [a,b,c,d]=x;
  return [q(1),a,b,c,d,a.mul(a),b.mul(b),c.mul(c),a.mul(b),a.mul(c),a.mul(d),b.mul(c),b.mul(d),c.mul(d)];
}
const unit=(i,s=1)=>Array.from({length:4},(_,j)=>q(i===j?s:0));
function rot(a,b,t){
  assert(dot(a,b).eq(0)&&norm2(a).eq(1)&&norm2(b).eq(1));
  let den=q(1).add(t.pow(2));
  return add(scale(a,q(1).sub(t.pow(2)).div(den)),scale(b,t.mul(2).div(den)));
}
function affDist2(x,A){
  if(A.length===1)return norm2(sub(x,A[0]));
  const W=A.slice(1).map(a=>sub(a,A[0])),v=sub(x,A[0]),c=solve(gram(W),W.map(a=>dot(a,v)));
  return norm2(sub(v,W.reduce((s,a,i)=>add(s,scale(a,c[i])),Array(4).fill(q(0)))));
}
function comb(n,r,cb){let ar=[];function f(j){if(ar.length===r){cb(ar.slice());return}for(let i=j;i<=n-(r-ar.length);i++){ar.push(i);f(i+1);ar.pop()}}f(0)}




function pop(x){let s=0;while(x){x&=x-1;s++}return s;}
function detB(A){let T=A.map(x=>x.slice()),d=1n,sgn=1n,n=T.length;for(let i=0;i<n-1;i++){let j=i;while(j<n&&T[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[T[i],T[j]]=[T[j],T[i]];sgn=-sgn}let p=T[i][i];for(let r=i+1;r<n;r++)for(let c=i+1;c<n;c++)T[r][c]=(T[r][c]*p-T[r][i]*T[i][c])/d;for(let r=i+1;r<n;r++)T[r][i]=0n;d=p}return sgn*T[n-1][n-1]}
function null4(A){return Array.from({length:5},(_,i)=>detB(A.map(r=>r.filter((_,j)=>j!==i)))*(i%2?-1n:1n))}
function combB(n,r,f){let a=[];function g(i){if(a.length===r){f(a.slice());return}for(let j=i;j<=n-(r-a.length);j++){a.push(j);g(j+1);a.pop()}}g(0)}
function dotB(a,b){return a.reduce((s,v,i)=>s+v*b[i],0n)}
function scores(P,w){let pos=0,zero=0;for(let i=0;i<P.length;i++){let z=dotB(P[i],w);if(z>0n)pos|=1<<i;if(z===0n)zero|=1<<i}return {pos,zero,w}}
function candidates(X){const P=X.map(p=>[...p.map(BigInt),1n,p.reduce((s,v)=>s+BigInt(v)**2n,0n)]),O=[];
 combB(P.length,4,I=>{let w=null4(I.map(i=>P[i]));assert(w[4]!==0n);if(w[4]>0n)w=w.map(x=>-x);let g=scores(P,w);assert(pop(g.zero)===4);O.push(g)});
 combB(P.length,3,I=>{let w=null4(I.map(i=>P[i]).concat([[0n,0n,0n,0n,1n]]));assert(w.some(x=>x!==0n)&&w[4]===0n);let g=scores(P,w);assert(pop(g.zero)===3);O.push(g,scores(P,w.map(x=>-x)))});
 return O;
}


const certs=[{"seed":9,"points":[[28,4,-26],[-26,-6,15],[18,14,-13],[31,11,4],[-31,29,-20],[-25,-6,28],[-15,-9,19],[-27,-28,-22],[-18,-14,29],[-3,11,-13],[24,16,-6],[25,2,-19],[-4,-17,-9],[26,7,-29],[-2,-25,-29],[25,0,-4],[29,22,4],[-26,26,-26],[14,2,-13],[23,-1,-28],[-10,30,31],[-11,-1,-22],[-22,14,27],[-25,1,-18]]},{"seed":12,"points":[[4,-21,17],[-30,-13,-21],[15,-27,-2],[-3,25,-14],[-25,-10,19],[4,7,12],[12,18,4],[-2,-31,23],[-30,18,-14],[-12,-7,-15],[-10,-13,-21],[26,5,-16],[-15,-2,31],[18,29,-3],[31,-17,-5],[-29,1,-26],[-28,17,21],[-23,6,16],[1,-2,28],[18,-4,-17],[-6,-30,-2],[0,16,30],[-20,7,15],[8,16,-11]]}];

const Ls={9:15174696,12:5090208},rs={9:281,12:285},ALL=(1<<24)-1;
function traces(X){let C=candidates(X),H=new Set();for(let c of C){if(c.w[4]===0n)continue;for(let z=c.zero;;z=(z-1)&c.zero){H.add((c.pos|z)>>>0);if(!z)break}}return [...H]}
const PIlo=q(314159,100000),M=128,ZERO=q(0);
const fact=n=>{let a=1n;for(let i=1;i<=n;i++)a*=BigInt(i);return a};
const cosU=Array.from({length:M+1},(_,j)=>{if(j===0)return q(1);if(j===M)return q(-1);const x=PIlo.mul(q(j,M));let z=ZERO;for(let k=0;k<=10;k++)z=z.add(x.pow(2*k).mul(q(k%2?-1:1,fact(2*k))));return z;});
for(let j=1;j<=M;j++)assert(cosU[j].cmp(cosU[j-1])<0,"monotone rational upper cos bounds");
function geCos(d,U,c){
 const ds=d>0n?1:d<0n?-1:0,cs=c.sign();if(ds>=0&&cs<=0)return true;if(ds<=0&&cs>=0)return ds===0&&cs===0;
 const left=d*d*c.d*c.d,right=c.n*c.n*U;
 return ds>0?left>=right:left<=right;
}
function angUnits(u,v){let d=u.reduce((s,x,i)=>s+x*v[i],0n),U=u.reduce((s,x)=>s+x*x,0n)*v.reduce((s,x)=>s+x*x,0n);assert(U>0n);let lo=0,hi=M;while(lo<hi){let j=Math.floor((lo+hi)/2);if(geCos(d,U,cosU[j]))hi=j;else lo=j+1}assert(geCos(d,U,cosU[lo]));return M-lo;}
function lowerA2(X,H,i,j){let z=0,checks=0;for(let k=0;k<X.length;k++)if((H>>k&1)&&k!==i&&k!==j){let u=X[k].map((x,l)=>BigInt(x-X[i][l])),v=X[k].map((x,l)=>BigInt(x-X[j][l]));z+=angUnits(u,v);checks++;}return {z,checks};}
const out=[];
for(let c of certs){let L=Ls[c.seed],H=ALL^L,T=traces(c.points).filter(t=>25*pop(t&H)+pop(t&L)>=rs[c.seed]),arr=[],checks=0;
 for(let i=0;i<24;i++)for(let j=i+1;j<24;j++){let m=(1<<i)|(1<<j);if(T.every(x=>x&m)){let a=lowerA2(c.points,H,i,j);arr.push({i,j,u:a.z});checks+=a.checks;}}
 arr.sort((a,b)=>a.u-b.u);let A=arr[0].u,penalty=Math.max(13*M-A,13*M/2);
 out.push({seed:c.seed,validNets:arr.length,angleChecks:checks,min:arr[0],lowerA:A+"/"+M,C:penalty+"/"+M,slopeNumerator:13*M+penalty,slopeDenominator:11*M+penalty,intercept:11*M,all:arr});}
console.log(JSON.stringify(out));
