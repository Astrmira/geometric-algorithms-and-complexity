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

const QN=7;
function isqrt(a){assert(a>=0n);if(a<2n)return a;let x=1n<<BigInt(Math.ceil(a.toString(2).length/2));for(;;){let y=(x+a/x)>>1n;if(y>=x)return x;x=y}}
function squareRoot(x){let a=isqrt(x.n),b=isqrt(x.d);assert(a*a===x.n&&b*b===x.d,"replay uses exact-square controls");return q(a,b)}
const mk=(w,kids=[])=>({w,kids});
function dp(root){
 let capacity=0,waterChecks=0;
 function calc(v){
  let bs=v.kids.map(calc),t=bs.map(()=>q(0)),active=bs.map((x,i)=>[x,i]).filter(p=>p[0].sign()).sort((a,b)=>b[0].cmp(a[0]));
  if(active.length<=QN)for(let [b,i]of active)t[i]=q(1);
  else{
   let done=false;
   for(let j=0;j<QN;j++){
    let rem=QN-j,lam=Qsum(active.slice(j).map(([x])=>x.pow(2))).div(rem);
    if(active.slice(0,j).every(([x])=>x.pow(2).cmp(lam)>=0)&&active.slice(j).every(([x])=>x.pow(2).cmp(lam)<=0)){
      for(let k=0;k<active.length;k++){let [x,i]=active[k];t[i]=k<j?q(1):x.pow(2).div(lam);waterChecks++}
      assert(Qsum(t).eq(QN));done=true;break;
    }
   }
   assert(done,"water filling");
  }
  assert(Qsum(t).cmp(QN)<=0&&t.every(x=>x.cmp(0)>=0&&x.cmp(1)<=0));capacity++;
  v.t=t;v.B=squareRoot(v.w).add(Qsum(bs.map((b,i)=>b.mul(squareRoot(t[i])))));return v.B;
 }
 let B=calc(root),nodes=0,profileChecks=0,obj=q(0),margVal=q(0);
 function assign(v,a){
  nodes++;
  if(v.w.sign()){assert(a.sign()>0);v.lambda=squareRoot(v.w.div(a)).div(B);obj=obj.add(v.w.div(v.lambda));margVal=margVal.add(squareRoot(v.w.mul(a)))}else v.lambda=q(0);
  for(let i=0;i<v.kids.length;i++)assign(v.kids[i],a.mul(v.t[i]));
 }
 assign(root,q(1));
 function maxBudget(v){let ch=v.kids.map(maxBudget).sort((a,b)=>b.cmp(a));profileChecks++;return v.lambda.add(Qsum(ch.slice(0,QN)))}
 let mx=maxBudget(root);assert(mx.eq(1)&&obj.eq(B.pow(2))&&margVal.eq(B));
 return {nodes,B:B.str(),objective:obj.str(),maxBudget:mx.str(),capacity,waterChecks,profileChecks};
}
function balanced(n,w){return mk(w,n?Array.from({length:4},()=>balanced(n-1,w.div(4))):[])}
function sat(more){let heavy=Array.from({length:6},()=>mk(q(4,25),more?Array.from({length:4},()=>mk(q(1,25))):[])),small=Array.from({length:4},()=>mk(q(1,100)));return mk(q(1),heavy.concat(small))}
let banks=[{name:"balanced 4-ary depth3",...dp(balanced(3,q(1)))},{name:"actual saturated and fractional children",...dp(sat(false))},{name:"saturated children with internal subtrees",...dp(sat(true))}];
function bigSpine(m){
 let N=1n<<BigInt(2*m),k=1n<<BigInt(2*m/3),R=N/k,b=8n*7n*R,n=N,L=0,rows=[];
 while(n>k/8n){let next=n/4n,leave=n-next,bc=b<leave?b:leave,lo=leave/bc,extra=leave%bc;rows.push({n,next,bc,lo,extra});n=next;L++}
 let B=q(0);for(let r of rows)B=B.add(squareRoot(q(r.n,N)));
 assert(B.cmp(2)<0);
 let active=n;
 for(let j=rows.length-1;j>=0;j--){
   let r=rows[j],top=[active];
   for(let z=0n;z<7n&&z<r.bc;z++)top.push(r.lo+(z<r.extra?1n:0n));
   top.sort((a,b)=>a>b?-1:a<b?1:0);active=sumBig(top.slice(0,7));
 }
 assert(active*2n<=k,"all active leaves mass <= half threshold");
 // Observable exact max subtree budget for spine-only threshold profile.
 let lams=rows.map(r=>squareRoot(q(r.n,N)).div(B));assert(Qsum(lams).eq(1));
 let obj=Qsum(rows.map((r,i)=>q(r.n,N).div(lams[i])));assert(obj.eq(B.pow(2)));
 return {m,N:N.toString(),kMin:k.toString(),Rmax:R.toString(),depth:L,terminalSpineSize:n.toString(),maxActiveLeafMassNumerator:active.toString(),maxActiveLeafMassDenominator:N.toString(),B:B.str(),Phi:obj.str(),minChildren:rows.reduce((a,r)=>a<r.bc?a:r.bc,rows[0].bc).toString(),maxChildren:b.toString(),virtualLeafCount:sumBig(rows.map(r=>r.bc)).toString()};
}
const sumBig=a=>a.reduce((s,v)=>s+v,0n),spines=[bigSpine(12),bigSpine(24),bigSpine(48)];
console.log(JSON.stringify({banks,spines,totals:{explicitNodes:banks.reduce((s,b)=>s+b.nodes,0),capacityChecks:banks.reduce((s,b)=>s+b.capacity,0),waterFillChecks:banks.reduce((s,b)=>s+b.waterChecks,0),profileDP:banks.reduce((s,b)=>s+b.profileChecks,0)}},null,2));