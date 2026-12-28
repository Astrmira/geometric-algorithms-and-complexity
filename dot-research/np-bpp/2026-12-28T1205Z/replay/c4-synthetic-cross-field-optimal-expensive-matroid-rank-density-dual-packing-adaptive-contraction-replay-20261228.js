// Synthetic represented-matroid rank-density sampler controls; no raw inputs.
const bitcount=x=>{let n=0;while(x){n+=x&1;x>>>=1}return n};
function rank(v,p,d){let a=v.map(x=>x.slice()),k=0;
 for(let j=0;j<d&&k<a.length;j++){let t=k;while(t<a.length&&!a[t][j])t++;if(t===a.length)continue;[a[k],a[t]]=[a[t],a[k]];
 let u=1;while((u*a[k][j])%p!==1)u++;a[k]=a[k].map(x=>x*u%p);
 for(let i=k+1;i<a.length;i++){const c=a[i][j];if(c)a[i]=a[i].map((x,z)=>(x-c*a[k][z]+p*p)%p); }k++;}return k}
const vec=(x,p,d)=>Array.from({length:d},(_,j)=>Math.floor(x/p**j)%p);
function allRanks(vals,p,d){const V=vals.map(x=>vec(x,p,d)),N=1<<V.length;
 return Array.from({length:N},(_,m)=>rank(V.filter((x,i)=>(m>>i)&1),p,d))}
function submasks(s){const a=[];for(let x=s;;x=(x-1)&s){a.push(x);if(!x)break}return a}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function optimum(E,r,h){let a=0,b=1,A=0;for(const X of submasks(E))if(r(X)<h){const c=h-r(X),d=bitcount(E^X);
 if(c*b>a*d){a=c;b=d;A=X}}
 const g=gcd(a,b);return {a:a/g,b:b/g,A}}
function verifySampler(E,r,h,o){let checks=0;for(const H of submasks(E))if(r(H)>=h){
 if(bitcount(H&(E^o.A))*o.b<o.a*bitcount(E^o.A))throw Error("hit failure");checks++}
 return checks}
function packBases(E,r,h,o,m){const B=submasks(E).filter(x=>bitcount(x)===h&&r(x)===h);
 const caps=Array(m).fill(o.a),seen=new Set();
 function rec(t,start){if(t===o.b)return [];
 const key=t+":"+start+":"+caps.join(",");if(seen.has(key))return null;seen.add(key);
 for(let j=start;j<B.length;j++){const x=B[j];let good=true;
 for(let i=0;i<m;i++)if((x>>i)&1&&!caps[i]){good=false;break}
 if(!good)continue;for(let i=0;i<m;i++)if((x>>i)&1)caps[i]--;
 const z=rec(t+1,j);for(let i=0;i<m;i++)if((x>>i)&1)caps[i]++;
 if(z)return [x,...z]}
 return null}
 const out=rec(0,0);if(!out)throw Error("no packing");
 if(out.length!==o.b)throw Error("packing length");
 for(let i=0;i<m;i++)if(out.reduce((z,s)=>z+((s>>i)&1),0)>o.a)throw Error("capacity");
 return out}
const stocks=[
 {pc:2,dc:3,pe:3,de:3,C:[1,2,3,4,5,6,7],F:[1,3,4,9,10,12,13]},
 {pc:2,dc:3,pe:3,de:3,C:[0,1,2,3,4,5,6,7],F:[0,1,2,1,3,6,9,18]},
 {pc:2,dc:3,pe:3,de:3,C:[1,1,2,3,0,4,5,6],F:[1,2,1,2,3,6,9,0]},
 {pc:3,dc:2,pe:2,de:4,C:[1,2,3,4,5,6,7,8],F:[1,2,4,8,3,5,9,15]},
 {pc:2,dc:4,pe:3,de:3,C:[1,2,4,8,3,5,9,15],F:[1,3,9,1,1,1,1,1]},
 {pc:3,dc:3,pe:2,de:3,C:[1,2,3,6,9,18],F:[1,1,1,1,1,1]},
 {pc:2,dc:4,pe:3,de:3,C:[1,2,3,4,5,6,8],F:[1,1,1,3,3,9,9]},
 {pc:3,dc:3,pe:2,de:4,C:[0,1,3,9,4,10,12,13],F:[0,1,2,4,8,3,5,7]}
];
let summary={stocks:stocks.length,hTests:0,thresholdChecks:0,hitChecks:0,packedBases:0,contractedStates:0,adaptiveMonotonicity:0,compatibleChecks:0,examples:[]};
for(const S of stocks){
 const m=S.C.length,E=(1<<m)-1,rc=allRanks(S.C,S.pc,S.dc),re=allRanks(S.F,S.pe,S.de);
 const rankE=x=>re[x], opts={};
 for(let h=1;h<=re[E];h++){
 const o=opts[h]=optimum(E,rankE,h),B=packBases(E,rankE,h,o,m);
 for(let a=0;a<=h;a++)for(let b=1;b<=m;b++){
 const minimum=Math.min(...submasks(E).map(A=>b*re[A]+a*bitcount(E^A)));
 // Direct exact threshold and all partial copy subsets reduce to this A condition.
 if((minimum>=b*h)!==(a*o.b>=b*o.a))throw Error("threshold predicate");
 summary.thresholdChecks++;
 }
 summary.hTests++;summary.hitChecks+=verifySampler(E,rankE,h,o);summary.packedBases+=B.length;
 }
 const seen=new Set(),closures=[];for(let J=0;J<=E;J++){let W=0;for(let i=0;i<m;i++)if(rc[J|1<<i]===rc[J])W|=1<<i;
 if(!seen.has(W)){seen.add(W);closures.push(W)}}
 for(let R=1;R<=re[E];R++){const h0=Math.ceil(R/2),o0=opts[h0];
 for(const W of closures){const s=re[W];if(s>=h0)continue;
 const F=E^W,r=X=>re[X|W]-s,h=R-s,o=optimum(F,r,h);
 if(o.a*o0.b<o0.a*o.b)throw Error("dynamic weaker");
 summary.adaptiveMonotonicity++;summary.contractedStates++;summary.hitChecks+=verifySampler(F,r,h,o);
 for(let H=0;H<=E;H++)if(re[H]>=R&&rc[W|H]===rc[H]){
 const K=H&F;
 if(r(K)<h)throw Error("hidden residual rank");
 if(bitcount(K&(F^o.A))*o.b<o.a*bitcount(F^o.A))throw Error("compatible bound");
 summary.compatibleChecks++}
 }}
 summary.examples.push({m,rank:re[E],thetas:Object.keys(opts).map(h=>[h,opts[h].a+"/"+opts[h].b]),closures:closures.length});
}
console.log(JSON.stringify(summary));
// Verified output:
// {"stocks":8,"hTests":24,"thresholdChecks":578,"hitChecks":8917,"packedBases":125,"contractedStates":84,"adaptiveMonotonicity":84,"compatibleChecks":8803,"examples":[{"m":7,"rank":3,"thetas":[["1","1/7"],["2","2/7"],["3","3/7"]],"closures":16},{"m":8,"rank":3,"thetas":[["1","1/7"],["2","2/7"],["3","1/2"]],"closures":16},{"m":8,"rank":3,"thetas":[["1","1/7"],["2","1/3"],["3","1/1"]],"closures":15},{"m":8,"rank":4,"thetas":[["1","1/8"],["2","1/4"],["3","3/8"],["4","1/2"]],"closures":6},{"m":8,"rank":3,"thetas":[["1","1/8"],["2","1/2"],["3","1/1"]],"closures":46},{"m":6,"rank":1,"thetas":[["1","1/6"]],"closures":8},{"m":7,"rank":3,"thetas":[["1","1/7"],["2","2/7"],["3","1/2"]],"closures":30},{"m":8,"rank":4,"thetas":[["1","1/7"],["2","2/7"],["3","3/7"],["4","1/1"]],"closures":18}]}
