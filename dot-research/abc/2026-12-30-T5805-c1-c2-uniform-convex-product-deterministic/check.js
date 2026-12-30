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

// Convex C¹ Huber losses, exact piecewise stationary minimizers and face normalizations.
const psi=t=>t.abs().cmp(1)<=0?t.sq():t.abs().mul(2).sub(1);
const clip=t=>t.cmp(-1)<0?f(-1):t.cmp(1)>0?O:t;
class Loss{
 constructor(Q,b,k,terms){this.Q=Q;this.b=b;this.k=k;this.terms=terms;this.d=b.length}
 eval(x){return dot(x,matvec(this.Q,x)).add(dot(this.b,x)).add(this.k).add(sum(this.terms.map(t=>t.w.mul(psi(dot(t.l,x).sub(t.b))))))}
 halfGrad(x){return add(matvec(this.Q,x),this.b.map(t=>t.div(2))).map((v,i)=>v.add(sum(this.terms.map(t=>t.w.mul(clip(dot(t.l,x).sub(t.b))).mul(t.l[i])))))}
 min(){
  if(!this.d)return {c:[],value:this.eval([])};
  for(const states of tuple(this.terms.map(()=>[-1,0,1]))){
   let A=this.Q.map(r=>r.slice()),z=this.b.slice();
   for(let j=0;j<this.terms.length;j++){let t=this.terms[j],s=states[j];
    if(!s){for(let i=0;i<this.d;i++){z[i]=z[i].sub(t.w.mul(2).mul(t.b).mul(t.l[i]));for(let k=0;k<this.d;k++)A[i][k]=A[i][k].add(t.w.mul(t.l[i]).mul(t.l[k]))}}
    else for(let i=0;i<this.d;i++)z[i]=z[i].add(t.w.mul(2*s).mul(t.l[i]));
   }
   let c=solve(A,z.map(v=>v.div(-2))),ok=true;
   for(let j=0;j<this.terms.length;j++){let t=this.terms[j],v=dot(t.l,c).sub(t.b),s=states[j];if(s===0?v.abs().cmp(1)>0:s===1?v.cmp(1)<0:v.cmp(-1)>0)ok=false;}
   stats.stationaryCandidates++;if(ok){assert(this.halfGrad(c).every(v=>v.cmp(0)===0),'true global C1 stationary');return{c,value:this.eval(c)}}
  }
  throw Error('global stationary regime');
 }
 normalize(){let {c,value}=this.min();return {L:new Loss(this.Q,this.b,this.k.sub(value),this.terms),c,min:value}}
 face(i,p){
  const rem=a=>a.filter((_,j)=>j!==i),r=rem(this.Q).map(rem),b=rem(this.b).map((x,j)=>x.add(rem(this.Q[i])[j].mul(p).mul(2)));
  const k=this.k.add(this.b[i].mul(p)).add(this.Q[i][i].mul(p.sq()));
  return new Loss(r,b,k,this.terms.map(t=>({w:t.w,l:rem(t.l),b:t.b.sub(t.l[i].mul(p))})));
 }
}
const stats={roots:0,calls:0,stationaryCandidates:0,deep:0,shallow:0,zero:0,supportPowers:0,tangentChecks:0,descentChecks:0,actualGapChecks:0,faceNormalizationChecks:0,cornerChecks:0,hitMarginCovers:0,massRatioChecks:0,nonlinearOuterRegimes:0,nonlinearInnerRegimes:0,maxPairs:0,multiMargin:0};
const interval=(p,t)=>[p.sub(t),p.add(t)];
const inside=(x,box)=>x.every((v,i)=>v.cmp(box[i][0])>=0&&v.cmp(box[i][1])<=0);
const insert=(a,i,x)=>[...a.slice(0,i),x,...a.slice(i)],remove=(a,i)=>a.filter((_,j)=>j!==i);
function Rplus(H){let R=O;while(R.sq().cmp(H)<0)R=R.mul(2);while(R.div(2).sq().cmp(H)>=0)R=R.div(2);return R}
function cover(L,c,H,S,K){
 stats.calls++;const d=S.length;assert(L.eval(c).cmp(0)===0,'normalized face min');if(d===0){stats.zero++;return[{out:[],inn:[],t:H,eta:O}]}
 let hits=[],min=null,pmin;
 for(const x of tuple(S)){let v=L.eval(x);stats.supportPowers++;if(min===null||v.cmp(min)<0){min=v;pmin=x}if(v.cmp(H)<0)hits.push(x);}
 assert(hits.length>0,'face true hit');let M=H.sub(min),R=Rplus(H),a=new F(1,4*d),c0=a.sq().div(K.mul(4)),eta=p2(-d),pairs=[];
 if(M.cmp(c0.mul(H))>=0){
  stats.deep++;const alpha=c0.div(K.mul(64*d));
  pairs=[{out:pmin.map(x=>interval(x,R.mul(2))),inn:pmin.map(x=>interval(x,R.mul(alpha))),t:M,eta}];
 }else{
  stats.shallow++;let cap=a.mul(R).div(K),W=M.div(a.mul(R)),gap=cap.sub(W),faces=new Map();assert(W.cmp(cap.div(4))<=0,'gap width');
  for(const x of hits){
   let v=L.halfGrad(x),i=v.findIndex(w=>w.abs().cmp(a.mul(R))>=0);assert(i>=0,'large true nonlinear derivative');
   let sg=v[i].cmp(0)>0?-1:1,dist=y=>y.sub(x[i]).mul(sg),p=x[i];
   for(const y of S[i])if(dist(y).cmp(0)>=0&&dist(y).cmp(W)<=0&&dist(y).cmp(dist(p))>0)p=y;
   for(const y of S[i]){assert(!(dist(y).cmp(W)>0&&dist(y).cmp(cap)<=0),'forbidden descent band');const t=y.sub(p).mul(sg);assert(!(t.cmp(0)>0&&t.cmp(gap)<=0),'true marginal gap');stats.actualGapChecks++;}
   let y=insert(remove(x,i),i,p);assert(L.eval(x).sub(L.eval(y)).cmp(a.mul(R).mul(dist(p)))>=0,'actual nonlinear descent');stats.descentChecks++;
   let key=i+','+p;if(!faces.has(key))faces.set(key,{i,p,assigned:[]});faces.get(key).assigned.push(x);
  }
  for(const {i,p,assigned} of faces.values()){
   let z=L.face(i,p).normalize(),H2=H.sub(z.min);assert(H2.cmp(0)>0,'true restricted level');
   for(const x of assigned){assert(L.eval(insert(remove(x,i),i,p)).cmp(z.L.eval(remove(x,i)).add(z.min))===0,'true piecewise function restriction');stats.faceNormalizationChecks++;}
   for(const B of cover(z.L,z.c,H2,remove(S,i),K)){
    let outW=B.t.div(a.mul(R)),inW=B.t.div(R).mul(p2(1-d).div(K.mul(8)));
    let nout=S[i].filter(x=>x.sub(p).abs().cmp(outW)<=0).length,nin=S[i].filter(x=>x.sub(p).abs().cmp(inW)<=0).length,j=0,v=inW;
    while(v.cmp(outW)<0){v=v.mul(2);j++}
    assert(BigInt(nin)*BigInt(S[i].length)**BigInt(j)>=BigInt(nout),'actual marginal ratio');
    pairs.push({out:insert(B.out,i,interval(p,outW)),inn:insert(B.inn,i,interval(p,inW)),t:B.t,eta});
   }
  }
 }
 stats.maxPairs=Math.max(stats.maxPairs,pairs.length);if(new Set(pairs.map(B=>B.t.toString())).size>1)stats.multiMargin++;
 for(const B of pairs){
  let am=1,bm=1;for(let i=0;i<d;i++){am*=S[i].filter(x=>x.cmp(B.out[i][0])>=0&&x.cmp(B.out[i][1])<=0).length;bm*=S[i].filter(x=>x.cmp(B.inn[i][0])>=0&&x.cmp(B.inn[i][1])<=0).length}
  assert(bm>0&&am>=bm,'real paired mass');stats.massRatioChecks++;
  for(const x of tuple(B.inn)){assert(L.eval(x).cmp(H.sub(B.t.mul(B.eta)))<=0,'actual convex nonquad full inner corner');stats.cornerChecks++;}
 }
 for(const x of hits){let depth=H.sub(L.eval(x));assert(pairs.some(B=>inside(x,B.out)&&depth.cmp(B.t)<=0),'actual nonlinear margin cover');stats.hitMarginCovers++;}
 return pairs;
}
function root(S,c,delta,relative){
 let d=S.length,Q=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>f(i===j?1:0))),b=c.map(x=>x.mul(-2)),k=dot(c,c);
 let ls=d===3?[[1,1,0],[2,0,-1],[0,1,1]]:[[1,1],[2,-1]],terms=ls.map((a,j)=>{let l=a.map(f);return{w:f(j+1),l,b:dot(l,c)}});
 let K=O.add(sum(terms.map(t=>t.w.mul(dot(t.l,t.l))))),L=new Loss(Q,b,k,terms);
 assert(L.eval(c).cmp(0)===0,'root min');
 const all=tuple(S);let min=all.map(x=>L.eval(x)).reduce((a,b)=>a.cmp(b)<0?a:b),H=min.add(relative?min.add(1).mul(delta):delta);
 for(let j=0;j<Math.min(40,all.length);j++){
  let x=all[j],y=all[all.length-1-j],u=sub(y,x),rem=L.eval(y).sub(L.eval(x)).sub(dot(L.halfGrad(x),u).mul(2));
  assert(rem.cmp(dot(u,u))>=0&&rem.cmp(K.mul(dot(u,u)))<=0,'exact smooth strong tangent inequalities');stats.tangentChecks++;
  for(const t of terms){if(dot(t.l,x).sub(t.b).abs().cmp(1)>0)stats.nonlinearOuterRegimes++;else stats.nonlinearInnerRegimes++}
 }
 cover(L,c,H,S,K);stats.roots++;
}
const S=[[0,2,6,8,18,20].map(x=>new F(x,9)),[-7,-2,0,4,8].map(x=>new F(x,4)),[-3,0,5].map(x=>new F(x,2))];
for(let j=0;j<8;j++){
 const c=[new F(j-3,2),new F(4-j,3),new F(j%3-1,2)];
 root(S,c,new F(1,j+2),true);root(S,c,p2(-140-j),false);
}
root([[f(-1),O.add(p2(-180))],[f(-1),O.add(p2(-181))]],[Z,Z],p2(-160),false);
// Deterministic actual Cantor quantile CRT stock. Base 3 digital points have rational latent
// coordinates; binary repetition mapped to ternary 0/2 digits gives exact real support points.
const mod=x=>((x%3)+3)%3,p3=n=>3n**BigInt(n);
function binom(n,k){let v=1;for(let j=1;j<=k;j++)v=v*(n-j+1)/j;return v}
function tay(f,a){return f.map((_,r)=>mod(f.reduce((s,x,j)=>j<r?s:s+x*binom(j,r)*a**(j-r),0)))}
function digits(z,n){let a=[];for(let i=0;i<n;i++){a.push(z%3);z=Math.floor(z/3);}return a}
const num=a=>a.reduce((s,x)=>3n*s+BigInt(x),0n);
const qmemo=new Map();
function quant(u){
 if(u.cmp(0)===0)return Z;if(u.cmp(1)===0)return O;
 let key=u.toString();if(qmemo.has(key))return qmemo.get(key);
 let rem=u.n,seen=new Map(),a=[];
 while(rem&&!seen.has(rem.toString())){seen.set(rem.toString(),a.length);rem*=2n;const bit=rem/u.d;rem%=u.d;a.push(2*Number(bit))}
 let len=rem?seen.get(rem.toString()):a.length,pre=num(a.slice(0,len)),tail=a.slice(len),v=new F(pre,p3(len));
 if(tail.length)v=v.add(new F(num(tail),p3(len)*(p3(tail.length)-1n)));
 qmemo.set(key,v);return v;
}
const n=5,N=3**n,bank=[];
for(let k=0;k<N;k++){
 let pol=digits(k,n),words=[0,1,2].map(a=>num(tay(pol,a))),u=words.map(x=>new F(4n*x+1n,4n*p3(n)));
 let p=u.map(quant);bank.push({k,words,u,p});
}
assert(new Set(bank.map(x=>x.p.toString())).size===N,'real Cantor stock distinct');
let nestedBoxChecks=0,physicalBoxCountChecks=0,zeroLengthChecks=0;
for(let m=0;m<=n;m++)for(let i=0;i<=m;i++)for(let j=0;j<=m-i;j++){
 let e=[i,j,m-i-j],seen=new Set();
 for(const x of bank.slice(0,3**m)){
  let key=x.words.map((w,k)=>(w/p3(n-e[k])).toString()).join(',');assert(!seen.has(key),'degree prefix one per actual latent box');seen.add(key);nestedBoxChecks++;
 }
 assert(seen.size===3**m,'all elementary boxes exactly represented by true substock');
}
for(let j=0;j<75;j++){
 let ranges=Array.from({length:3},(_,i)=>{let a=((j*13+i*7)%31),b=Math.min(32,a+((j+i*5)%12));return [new F(a,32),new F(b,32)]});
 let actual=ranges.map(a=>a.map(quant));let volume=ranges.reduce((s,a)=>s.mul(a[1].sub(a[0])),O),cnt=0;
 for(const p of bank){let latent=inside(p.u,ranges),real=inside(p.p,actual);assert(latent===real,'actual Cantor box inverse coordinates');if(real)cnt++;physicalBoxCountChecks++}
 assert(f(cnt).cmp(O.add(volume.mul(N*27)).mul(8))<=0,'deterministic box count upper');
 if(!volume.n){assert(cnt<=1,'zero measure interval at most one latent coordinate');zeroLengthChecks++}
}
console.log(JSON.stringify({nonquadratic:stats,deterministic:{stock:N,nestedBoxChecks,physicalBoxCountChecks,zeroLengthChecks,exactQuantiles:qmemo.size}},null,2));