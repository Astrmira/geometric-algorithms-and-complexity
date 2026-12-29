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

const certs=[{"seed":9,"points":[[28,4,-26],[-26,-6,15],[18,14,-13],[31,11,4],[-31,29,-20],[-25,-6,28],[-15,-9,19],[-27,-28,-22],[-18,-14,29],[-3,11,-13],[24,16,-6],[25,2,-19],[-4,-17,-9],[26,7,-29],[-2,-25,-29],[25,0,-4],[29,22,4],[-26,26,-26],[14,2,-13],[23,-1,-28],[-10,30,31],[-11,-1,-22],[-22,14,27],[-25,1,-18]],"independent":{"4":{"tau":11,"numberOptimal":1,"optimalMasks":[3434590]},"8":{"tau":5,"numberOptimal":4,"optimalMasks":[12810,16907,2100304,6324356]}}},{"seed":12,"points":[[4,-21,17],[-30,-13,-21],[15,-27,-2],[-3,25,-14],[-25,-10,19],[4,7,12],[12,18,4],[-2,-31,23],[-30,18,-14],[-12,-7,-15],[-10,-13,-21],[26,5,-16],[-15,-2,31],[18,29,-3],[31,-17,-5],[-29,1,-26],[-28,17,21],[-23,6,16],[1,-2,28],[18,-4,-17],[-6,-30,-2],[0,16,30],[-20,7,15],[8,16,-11]],"independent":{"4":{"tau":11,"numberOptimal":2,"optimalMasks":[4805323,5853771]},"8":{"tau":6,"numberOptimal":447,"optimalMasks":[1393,1396,4700,5209,5212,5457,5460,7104,9521,9524,17776,21034,21048,21080,21560,25392,25904,53800,66649,66897,67627,67875,68177,68512,82488,83000,99409,100897,101024,131629,131756,132141,132185,132201,132268,132297,132433,132449,132545,133163,133673,133800,134185,134312,135756,136265,136513,140329,140577,140833,141857,141984,148009,148024,148136,148521,148536,148648,164945,164961,165057,168516,169025,173089,197705,197953,199201,199233,199328,205889,230465,262748,263257,263260,263505,263508,279128,279640,279888,336390,344600,394284,394313,394316,394561,394564,395785,396297,396300,401926,402945,402948,403969,410121,410122,410136,410248,411144,418306,419328,426564,427073,427076,434692,524660,524784,529344,532788,532912,589867,590115,623137,655403,655913,656425,664097,664193,664224,668161,688169,688209,688225,688321,692289,696353,729601,753697,753729,787032,787280,787544,787792,852504,853016,860688,917515,918025,918040,918152,918537,918540,918552,918664,926209,926224,926336,950281,950337,1050992,1059120,1116449,1116576,1181737,1181864,1378592,1378824,1378880,1387008,1393160,1443880,1444128,1444360,1452544,1458696,1638689,1703977,1900832,1901064,1909248,1966090,1966120,1966344,1966368,1966600,1967112,1974784,1998856,1998912,2097724,2097756,2098236,2098265,2098513,2099737,2114104,2114616,2130516,2229321,2229569,2230793,2238977,2262081,2376216,2621748,2621872,2621977,2752523,2753033,2753281,2753545,2761217,2785289,2785313,2785345,2884120,2884632,3148080,3213600,3278888,3279136,4195417,4195665,4195777,4195780,4196395,4196643,4197280,4197312,4197792,4199745,4199748,4203555,4205073,4211256,4211768,4227780,4228177,4228193,4228289,4228292,4229824,4231748,4232257,4232260,4236321,4244160,4248128,4262560,4262592,4293697,4326473,4326721,4328001,4328128,4334625,4334628,4334657,4336129,4336641,4359233,4465158,4473354,4473368,4481538,4490305,4718635,4718883,4719552,4720064,4726819,4726946,4727313,4751441,4751553,4751556,4751568,4751584,4752064,4752576,4755521,4759569,4759681,4759712,4763649,4858369,4858881,4882497,4890625,4980747,4980874,4981272,4981784,4989456,5245217,5245344,5507360,5507840,5573120,5767457,5767616,5800128,6029322,6029336,6029576,6029600,6029632,6031616,6037760,6062088,6062144,6070272,6094856,6160392,6325313,6326785,6815755,6816003,6848672,7342368,7864577,7864640,7880960,7897152,8126720,8455249,8470578,8471088,8471600,8520785,8520801,8520897,8520928,8524356,8524865,8528929,8529025,8529056,8532993,8586305,8587267,8587777,8588289,8594433,8601603,8602113,8602625,8634369,8716806,8716820,8717332,8733200,8733712,8782860,8782881,8782884,8782913,8782916,8791041,8791044,8848388,9241104,9241616,9635841,9765380,9765440,9767424,9781760,9830976,9831488,9832456,9846792,9897984,10289664,10354696,10420224,10518580,10616839,10617349,10617861,10617889,10617921,10618883,10619393,10619905,10626049,10633219,10633729,10634241,10649605,10665985,10880001,10880004,11141123,11141633,11142145,11173889,12582951,12583078,12583110,12584017,12584995,12585122,12587078,12589059,12592145,12599331,12599346,12599458,12599856,12600368,12603395,12615844,12615876,12636161,12650499,12664835,12715073,12723201,12845063,12845078,12845190,12845574,12845588,12846086,12846100,12847107,12849158,12861443,12861954,12861968,12862480,12877844,12877956,12976134,12977156,13107235,13369347,13369474,13369872,13370384,13632192,13632704,13893638,13895682,13895936,13910018,13910272,13926404,13928448,13942784,14417922,14418176,14450688,14680071,14682115,14696451,15204355]}}}];

function gd(w,p,d){return w[0]*BigInt(d[0])+w[1]*BigInt(d[1])+w[2]*BigInt(d[2])+2n*w[4]*(BigInt(p[0])*BigInt(d[0])+BigInt(p[1])*BigInt(d[1])+BigInt(p[2])*BigInt(d[2]))}
function chooseDirections(C,X){let ds=[];for(let j=0;j<X.length;j++){let N=C.filter(x=>x.zero>>j&1),a=1;while(N.some(x=>gd(x.w,X[j],[1,a,a*a])===0n))a++;ds.push([1,a,a*a]);}return ds}
function danger(C,S,k){let ct=0,by=[0,0,0,0,0],first=null,pc=0;for(let w of C){if(w.pos&S)continue;let g=pop((w.pos|w.zero)&~S),b=pop(w.zero&S);assert(g<=k-1,"source net membership exact");if(g===k-1&&b>=3){ct++;by[b]++;if(w.w[4]===0n)pc++;if(!first)first=w;}}return {S,ct,by,pc,first};}
function makeWitness(X,S,k,C,ds,m){
 const eps=p2(-120),t=2*m+1,w=C.w,B=[];for(let j=0;j<X.length;j++)if(C.zero>>j&1)B.push(j);
 let e=0n;for(let j of B){let u=gd(w,X[j],ds[j]);if(u<0n)u=-u;if(u>e)e=u;assert(u!==0n)}
 const big=q(BigInt(2*m)*e+9n),cnew=w[4]===0n?eps.pow(2).neg():q(w[4]);
 const dc=cnew.sub(q(w[4])),A=B.map(j=>[...X[j].map(x=>q(x)),q(1)]),Y=B.map(j=>{
     let sq=X[j].reduce((s,x)=>s+BigInt(x)**2n,0n),target=(S>>j&1)?eps.pow(2).neg():big.mul(eps);
     return target.sub(dc.mul(q(sq)));
 });
 let cols=null;combB(4,B.length,I=>{if(!cols&&det(A.map(r=>I.map(i=>r[i]))).sign())cols=I});
 assert(cols,"boundary affine independent");
 const u=solve(A.map(r=>cols.map(j=>r[j])),Y),v=Array.from({length:4},(_,i)=>q(w[i]));
 cols.forEach((c,i)=>v[c]=v[c].add(u[i]));
 const score=p=>dot(v,[...p,q(1)]).add(cnew.mul(norm2(p)));
 let hits=0,selectedCenters=0,full=0,half=0,labels=0,maskHits=[];
 for(let j=0;j<X.length;j++){let h=0;for(let i=-m;i<=m;i++){
    let p=X[j].map((v,k)=>q(v).add(eps.mul(i).mul(ds[j][k]))),s=score(p);labels++;
    if(i===0&&S>>j&1){selectedCenters++;assert(s.sign()<0,"selected center misses")}
    if(s.sign()>0){hits++;h++}
 }if(h===t)full++;if(h===m)half++;maskHits.push(h)}
 const g=pop((C.pos|C.zero)&~S),b=pop(C.zero&S);
 assert(hits===g*t+b*m&&hits>=k*t,"actual true missed heavy ball");
 assert(cnew.sign()<0,"physical finite ball");
 return {m,labels,hits,threshold:k*t,full,half,selectedCenters,maskHits,sourceSphere:C.w.map(String),sourcePos:C.pos,sourceZero:C.zero,newScore:[...v,cnew].map(x=>x.str())};
}
const out=[];
for(let c of certs){let C=candidates(c.points),ds=chooseDirections(C,c.points),result={seed:c.seed,candidates:C.length,directions:ds,nets:{},witnesses:[]};for(let k of [4,8]){
  let A=c.independent[k].optimalMasks.map(S=>danger(C,S,k));result.nets[k]={safe:A.filter(x=>!x.ct).map(x=>x.S),counts:A.map(x=>({S:x.S,ct:x.ct,by:x.by,planes:x.pc}))};
  for(let R of A.filter(x=>x.ct).slice(0,k===4?8:4)){
    const W=[3,5,9].map(t=>makeWitness(c.points,R.S,k,R.first,ds,(t-1)/2));
    result.witnesses.push({k,S:R.S,checks:W});
  }
}
out.push(result)}
for(let q of out)for(let w of q.witnesses)for(let z of w.checks){delete z.maskHits;if(!(w.k===4&&z.m===1))delete z.newScore;}
console.log(JSON.stringify(out));
