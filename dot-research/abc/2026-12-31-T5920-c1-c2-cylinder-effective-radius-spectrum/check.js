// Exact rational recursive product inner boxes for actual affine-image spheres.
const assert=(x,m)=>{if(!x)throw Error(m||"assert")};
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
class F{
 constructor(n,d=1){n=BigInt(n);d=BigInt(d);assert(d!==0n,'division');if(d<0){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(b){b=f(b);return new F(this.n*b.d+b.n*this.d,this.d*b.d)}
 sub(b){b=f(b);return new F(this.n*b.d-b.n*this.d,this.d*b.d)}
 mul(b){b=f(b);return new F(this.n*b.n,this.d*b.d)}
 div(b){b=f(b);return new F(this.n*b.d,this.d*b.n)}
 neg(){return new F(-this.n,this.d)}
 abs(){return this.n<0n?this.neg():this}
 cmp(b){b=f(b);let z=this.n*b.d-b.n*this.d;return z<0n?-1:z>0n?1:0}
 sq(){return this.mul(this)}
 toString(){return this.n.toString()+(this.d===1n?'':'/'+this.d.toString())}
}
const f=x=>x instanceof F?x:new F(x),Z=f(0),O=f(1);
const sum=a=>a.reduce((s,x)=>s.add(x),Z);
const dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i])));
const sub=(a,b)=>a.map((x,i)=>x.sub(b[i]));
const add=(a,b)=>a.map((x,i)=>x.add(b[i]));
const matvec=(A,x)=>A.map(r=>dot(r,x));
const qform=(Q,x,c)=>{let y=sub(x,c);return dot(y,matvec(Q,y))};
const trans=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const prod=(A,B)=>{let T=trans(B);return A.map(r=>T.map(c=>dot(r,c)))};
const norm2=x=>dot(x,x);
const p2=n=>n>=0?new F(1n<<BigInt(n)):new F(1n,1n<<BigInt(-n));
const tuple=S=>S.reduce((a,s)=>a.flatMap(x=>s.map(y=>[...x,y])),[[]]);
function solve(A,b){
 const n=b.length,M=A.map((r,i)=>[...r,b[i]]);
 for(let c=0;c<n;c++){
  let k=c;while(k<n&&!M[k][c].n)k++;assert(k<n,'SPD solve');[M[c],M[k]]=[M[k],M[c]];
  let v=M[c][c];for(let j=c;j<=n;j++)M[c][j]=M[c][j].div(v);
  for(let i=0;i<n;i++)if(i!==c){let v=M[i][c];for(let j=c;j<=n;j++)M[i][j]=M[i][j].sub(v.mul(M[c][j]));}
 }
 return M.map(r=>r[n]);
}
function metric(A){
 const d=A.length,AI=trans(Array.from({length:d},(_,i)=>solve(A,Array.from({length:d},(_,j)=>f(i===j?1:0)))));
 const sc=sum(AI.flat().map(x=>x.sq())),K=sc.mul(sum(A.flat().map(x=>x.sq()))),Q=prod(trans(A),A).map(r=>r.map(x=>x.mul(sc)));
 assert(K.cmp(1)>=0,'condition bound');
 return{Q,K,sc};
}

// Effective radius bins on a fixed rationally parameterized circular cylinder.
const minn=(a,b)=>a.cmp(b)<=0?a:b,maxx=(a,b)=>a.cmp(b)>=0?a:b;
const checks={profileCases:0,heavyProfiles:0,stripProfiles:0,squareProfiles:0,lowerProfiles:0,upperProfiles:0,binProfileRounding:0,extremeProfileRounding:0};
function shape(r,rho,eps){
 const H=r.sq().sub(O.sub(rho).sq());checks.profileCases++;
 if(H.cmp(0)<=0||rho.cmp(0)<=0)return;
 const aa=minn(O,H),bb=minn(O,H.div(rho));
 if(aa.mul(bb).cmp(eps.sq().div(64))<0)return; // cap width product >= eps/8
 checks.heavyProfiles++;
 const c2=new F(1,4096),c4=c2.sq();
 if(rho.cmp(new F(1,2))<=0){
   if(r.cmp(1)>=0){assert(aa.cmp(c2.mul(eps.sq()))>=0&&bb.cmp(c2)>=0,'strip width');checks.stripProfiles++}
   else{
     const t=O.sub(r),z=t.add(eps.sq());
     assert(aa.sq().cmp(c4.mul(eps.sq()).mul(z))>=0&&bb.sq().mul(z).cmp(c4.mul(eps.sq()))>=0,'lower-side effective shape widths');checks.lowerProfiles++;
   }
 }else if(r.cmp(3)<=0||rho.cmp(r.add(1).div(2))<=0){
   assert(aa.cmp(c2.mul(eps))>=0&&bb.cmp(c2.mul(eps))>=0,'square shape widths');checks.squareProfiles++;
 }else{
   const P=r.add(1);
   if(eps.sq().mul(P).cmp(1)>=0)assert(aa.cmp(c2)>=0&&bb.cmp(c2.mul(eps.sq()))>=0,'upper saturation');
   else assert(aa.sq().cmp(c4.mul(eps.sq()).mul(P))>=0&&bb.sq().mul(P).cmp(c4.mul(eps.sq()))>=0,'upper unsaturated widths');
   checks.upperProfiles++;
 }
}
for(let e of [4,8,16,40,80,160,240]){
 const eps=p2(-e);
 for(let j of [2,4,8,16,35,60,100,160,240]){
  const t=p2(-j),r=O.sub(t);
  for(let k of [2,4,8,16,35,60,100,160,240])shape(r,t.add(p2(-k)),eps);
 }
 for(let j of [2,4,8,16,35,60,100,160,240]){
  const r=p2(j),P=r.add(1);
  for(let k of [0,2,4,8,16,35,60,100,160,240])shape(r,P.sub(p2(-k)),eps);
  for(let k of [2,3,4,5])shape(r,r.div(k),eps);
 }
 for(let j=1;j<=20;j++)for(let k=1;k<=20;k++)shape(new F(j,5),new F(k,7),eps);
}
function roundedIndex(A4,m){let l=0;while(p2(-4*l).cmp(A4)>0)l++;return Math.min(m,l)}
for(let m of [8,20,50,100,200]){
 let eps=p2(-m);
 for(let l=0;l<=m;l++){
  let T=p2(2*m-4*l-4); // actual uniform-theta A²/B² with axial span 1/4
  if(T.mul(16).cmp(new F(1,4))<=0)for(let k of [1,2,7,15]){
    let t=T.mul(k),A4=eps.sq().mul(t.add(eps.sq())),idx=roundedIndex(A4,m);
    assert(Math.abs(idx-l)<=3,'low gap bin maps to constant rounded shape indices');checks.binProfileRounding++;
  }
  if(T.cmp(4)>=0)for(let k of [1,2,7,15]){
    let P=T.mul(k),A4=minn(O,eps.sq().mul(P)),idx=roundedIndex(A4,m);
    assert(Math.abs(idx-l)<=3,'large radius bin maps to constant rounded shape indices');checks.binProfileRounding++;
  }
 }
 for(let k of [1,2,10,100]){
  let t=p2(-2*m-k);assert(roundedIndex(eps.sq().mul(t.add(eps.sq())),m)>=m-1,'tiny gap saturation');
  let P=p2(2*m+k);assert(roundedIndex(minn(O,eps.sq().mul(P)),m)===0,'large radius saturation');checks.extremeProfileRounding+=2;
 }
}
const V=t=>{let q=O.add(t.sq());return[O.sub(t.sq()).div(q),t.mul(2).div(q)]};
const chord=(t,b)=>t.sub(b).sq().mul(4).div(O.add(t.sq()).mul(O.add(b.sq())));
const phys=(x,t)=>[x,...V(t)];
const p3=n=>1n<<BigInt(n);
let seed=717111;const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>3)%n};
const sparseBanks=[];
function bank(m,layers,h,bits){
 const L=1<<m,N=L*h,Dn=1<<bits,D=BigInt(Dn),sets=[];let queries=0,upper=0,low=0,strictCorners=0,commonChecks=0,exactRadiusBins=0,powers=0,independentPowers=0;
 for(let l of layers){
   let k=m-l,A=new F(1,8n*p3(l)),B=new F(1,4n*p3(k)),T=A.div(B).sq(),rho=T.mul(2),H=A.sq().div(8),r2=O.sub(rho).sq().add(H);
   if(T.mul(16).cmp(new F(1,4))<=0){
      assert(r2.cmp(O.sub(T).sq())<=0&&r2.cmp(O.sub(T.mul(16)).sq())>0,'actual prescribed lower radius bin');low++;
   }else{
      assert(T.cmp(4)>=0,'true sparse upper eligible bin');assert(r2.cmp(T.sub(1).sq())>=0&&r2.cmp(T.mul(16).sub(1).sq())<0,'actual prescribed upper radius bin');upper++;
   }
   exactRadiusBins++;
   const list=[];
   for(let i=0;i<(1<<l);i++)for(let j=0;j<(1<<k);j++){
    let a=new F(2*i+1,8n*p3(l)),b=new F(2*j+1-(1<<k),4n*p3(k)),center=[a,...V(b).map(z=>z.mul(rho))];
    for(let sx of [-1,1])for(let st of [-1,1]){
      let x=a.add(A.mul(sx).div(32)),t=b.add(B.mul(st).div(32));
      assert(norm2(sub(phys(x,t),center)).cmp(r2)<0,'entire strict inner corner');strictCorners++;
    }
    if(T.mul(16).cmp(new F(1,4))<=0){assert(norm2(sub([new F(1,8),Z,Z],center)).cmp(r2)<0,'common point for the small-radius subset');commonChecks++;}
    list.push({a,b,center,r2});queries++;
   }
   sets.push({l,k,list,count:new Uint32Array(L)});
 }
 let labels=new Set();
 for(let i=0;i<N;i++){
   const x=rng(Dn-2)+1,y=rng(Dn-2)+1,key=x+','+y;if(labels.has(key)){i--;continue}labels.add(key);
   let tn=BigInt(2*y-Dn),td=4n*D,p1=tn*tn+td*td;
   for(const s of sets){
    let ix=Math.floor(x/(1<<(bits-s.l))),iy=Math.floor(y/(1<<(bits-s.k))),idx=ix*(1<<s.k)+iy;
    let X=BigInt((1<<(s.l+1))*x-(2*ix+1)*Dn),Y=BigInt((1<<(s.k+1))*y-(2*iy+1)*Dn),bn=BigInt(2*iy+1-(1<<s.k)),bd=4n*p3(s.k);
    let pnum=p1*(bn*bn+bd*bd),pden=td*td*bd*bd;
    // rho=2T, H=A²/8: normalized score (X² Pnum+8Y²Pden)/(D² Pnum) < 1/8.
    let hit=8n*(X*X*pnum+8n*Y*Y*pden)<D*D*pnum;powers++;
    if(hit)s.count[idx]++;
    if(i<8){let p=phys(new F(x,4n*D),new F(tn,td)),q=s.list[idx];assert((norm2(sub(p,q.center)).cmp(q.r2)<0)===hit,'independent full sphere sign');independentPowers++}
   }
 }
 return{m,layers,N,queries,lowerRadiusLayers:low,upperRadiusLayers:upper,exactRadiusBins,strictCorners,commonChecks,integerPowers:powers,independentPowers,minActualHits:Math.min(...sets.map(s=>Math.min(...s.count))),maxActualHits:Math.max(...sets.map(s=>Math.max(...s.count)))};
}
sparseBanks.push(bank(6,[0,4,6],1000,20));sparseBanks.push(bank(8,[0,2,5,8],800,23));
// Exact sparse-level butterfly control: skip all middle levels, only require chosen endpoints.
let sparsePaths=[];
for(let t of [4,5]){
 let m=2,L=4,yes=0,tot=0,ps=[];
 function rec(){if(ps.length===t){tot++;let mask0=0,mask2=0;for(const [x,y] of ps){mask0|=1<<y;mask2|=1<<x;}if(mask0===15&&mask2===15)yes++;return}
  for(let j=0;j<16;j++){ps.push([j>>2,j&3]);rec();ps.pop();}}
 rec();let a=Math.floor(t/2),b=t-a,upper=(2**a-2)*(2**b-2),den=2**t;
 assert(BigInt(yes)*BigInt(den)<=BigInt(tot)*BigInt(upper),'skip-layer final-bit bound');sparsePaths.push({m,t,orderedSamples:tot,endpointCovers:yes});
}
console.log(JSON.stringify({checks,sparseBanks,sparsePaths},null,2));