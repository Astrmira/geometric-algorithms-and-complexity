/* Canonical Fano graph, exact normalized integer rank-five transverse Gram and strict unit 10-D incidence. */
const G=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a};
class Q{constructor(a,b=1n){if(a instanceof Q){this.a=a.a;this.b=a.b;return}a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}if(!b)throw Error("zero");let g=G(a,b);this.a=a/g;this.b=b/g}
add(x){x=new Q(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
sub(x){x=new Q(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
mul(x){x=new Q(x);return new Q(this.a*x.a,this.b*x.b)}
div(x){x=new Q(x);return new Q(this.a*x.b,this.b*x.a)}
neg(){return new Q(-this.a,this.b)}
abs(){return this.a<0n?this.neg():this}
cmp(x){let a=this.sub(x).a;return a<0n?-1:a>0n?1:0}
toString(){return this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),dot=(a,b)=>a.reduce((s,x,i)=>s.add(x.mul(b[i])),q(0)),norm=p=>dot(p,p),mul=(a,s)=>a.map(x=>x.mul(s)),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),assert=x=>{if(!x)throw Error("assert")};


const I=(a,b=a)=>[new Q(a),new Q(b)],add=(a,b)=>I(a[0].add(b[0]),a[1].add(b[1])),sub=(a,b)=>I(a[0].sub(b[1]),a[1].sub(b[0]));
function imul(a,b){let z=a.flatMap(x=>b.map(y=>x.mul(y))).sort((a,b)=>a.cmp(b));return I(z[0],z.at(-1))}
function div(a,b){assert(b[0].a>0n);return imul(a,I(q(1).div(b[1]),q(1).div(b[0])))}
const S=1n<<100n;function isqrt(x){if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){let z=(y+x/y)>>1n;if(z>=y)return y;y=z}}
function sqrt(a){return I(q(isqrt(a.a*S*S/a.b),S),q(isqrt(a.a*S*S/a.b)+1n,S))}

const lines=[[0,1,3],[0,2,5],[0,4,6],[1,2,6],[1,4,5],[2,3,4],[3,5,6]],flags=[];for(let L=0;L<7;L++)for(let c of lines[L])flags.push({L,c,pair:lines[L].filter(x=>x!==c)});
const sm=Array.from({length:7},(_,i)=>i),lg=Array.from({length:21},(_,i)=>i+7),N=28,pairs=flags.map(e=>e.pair);assert(pairs.every(p=>p.length===2)&&new Set(pairs.map(p=>p.join(","))).size===21);
for(let i=0;i<7;i++){assert(lines.filter(L=>L.includes(i)).length===3);for(let j=i+1;j<7;j++)assert(lines.filter(L=>L.includes(i)&&L.includes(j)).length===1);for(let j=i+1;j<7;j++)assert(lines[i].filter(x=>lines[j].includes(x)).length===1)}
function miss(i,j){if(i===j||i<7&&j<7)return false;if(i<7)return flags[j-7].pair.includes(i);if(j<7)return flags[i-7].pair.includes(j);let e=flags[i-7],f=flags[j-7];return e.L===f.L||e.c===f.c}
const M=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>miss(i,j)?1n:0n)),adj=M.map(r=>r.map((x,i)=>x?i:-1).filter(i=>i>=0));assert(adj.every((r,i)=>r.length===6&&!r.includes(i)&&r.every(j=>adj[j].includes(i))));
const V5=[[332639,-682686,-595432,-260754,27545],[-400607,37832,373177,519031,-655308],[-49663,683776,203744,-526764,459338],[-320161,17778,441487,186720,-816949],[620645,697713,-152318,139394,292172],[-441835,-605560,-442567,47936,489812],[-444550,542511,-109920,79010,699809],[36319,-398577,-322719,-815231,-266586],[497418,-339619,626026,494894,-20135],[772518,-33632,-616807,-6144,-146953],[-592495,-468882,78901,545930,353319],[-341372,380811,343708,-746426,-251320],[-517096,-240038,89277,-538126,614364],[-506356,256783,-210596,640284,-472602],[916666,139679,209715,203774,233901],[-112922,-208016,31400,-895307,-376054],[-386605,162390,-602614,615522,-286628],[216680,157036,581160,146895,754363],[211489,-781122,503538,202248,225091],[-400746,331995,278866,-549899,-590785],[-108186,87522,-915630,357542,120088]].map(v=>v.map(x=>q(x))),Q5=V5.map(norm);
function rank(A){let B=A.map(r=>[...r]),r=0;for(let j=0;j<B[0].length;j++){let p=r;while(p<B.length&&!B[p][j].a)p++;if(p===B.length)continue;[B[p],B[r]]=[B[r],B[p]];let z=B[r][j];B[r]=B[r].map(x=>x.div(z));for(let i=r+1;i<B.length;i++){let y=B[i][j];if(y.a)B[i]=B[i].map((x,k)=>x.sub(y.mul(B[r][k])))}r++}return r}
assert(rank(V5)===5);
const WG=V5.map((a,i)=>V5.map((b,j)=>div(I(dot(a,b)),sqrt(Q5[i].mul(Q5[j])))));let Wchecks=0;
const threshold=q(1,2).sub(q(593,736).mul(q(593,736))).div(q(1).sub(q(593,736).mul(q(593,736))));
for(let i=0;i<21;i++)for(let j=i+1;j<21;j++){if(M[lg[i]][lg[j]])assert(WG[i][j][1].cmp(threshold)<0);else assert(WG[i][j][0].cmp(threshold)>0);Wchecks++}
// Rational trig samples (raw norms sqrt(2)); form unit small labels using factor 1/sqrt(2).
const raw=sm.map((_,i)=>{let t=q(i,100),den=q(1).add(t.mul(t)),c=q(1).sub(t.mul(t)).div(den),s=t.mul(2).div(den);return [c,s,c.mul(c).sub(s.mul(s)),c.mul(s).mul(2)]});
assert(raw.every(x=>norm(x).cmp(2)===0));
const gamma=q(368,593),sigma0=q(465,593),alpha=q(593,736),eps=q(1,10000);assert(gamma.mul(alpha).cmp(q(1,2))===0&&gamma.mul(gamma).add(sigma0.mul(sigma0)).cmp(1)===0);
let params=[],crossChecks=0,smallChecks=0,largeChecks=0,minCross=null,minSmall=null,minLarge=null;
const mn=(a,b)=>a===null||b.cmp(a)<0?b:a;
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){let g=gamma.mul(gamma).add(sigma0.mul(sigma0).mul(dot(raw[i],raw[j]).div(2)));assert(g.cmp(q(1,2))>0);minSmall=mn(minSmall,g.sub(q(1,2)));smallChecks++}
for(let [i,j] of pairs){let u=raw[i],v=raw[j];let values=raw.map(x=>q(1).sub(dot(x.slice(0,2),u.slice(0,2))).mul(q(1).sub(dot(x.slice(0,2),v.slice(0,2)))));assert(!values[i].a&&!values[j].a);let eta=values.filter((_,k)=>k!==i&&k!==j).reduce((a,b)=>a.cmp(b)<=0?a:b).div(2);assert(eta.a>0n);
 let c0=q(1).add(dot(u.slice(0,2),v.slice(0,2)).div(2)).sub(eta),z=[u[0].add(v[0]).neg(),u[1].add(v[1]).neg(),u[0].mul(v[0]).sub(u[1].mul(v[1])).div(2),u[0].mul(v[1]).add(u[1].mul(v[0])).div(2)];
 let B=c0.div(gamma),a=alpha.add(eps.mul(B)),b2=q(1).sub(a.mul(a)).sub(q(2).mul(eps.mul(eps)).mul(norm(z)).div(sigma0.mul(sigma0)));assert(b2.a>0n);
 for(let k=0;k<7;k++){let f=dot(raw[k],z).add(c0);assert(f.cmp(values[k].sub(eta))===0&&f.a!==0n&&(f.a<0n)===(k===i||k===j));minCross=mn(minCross,eps.mul(f.abs()));crossChecks++}
 params.push({i,j,eta,c0,z,a,b2});
}
const sqI=x=>sqrt(x);
for(let i=0;i<21;i++)for(let j=i+1;j<21;j++){let a=params[i],b=params[j],g=add(I(a.a.mul(b.a).add(q(2).mul(eps.mul(eps)).mul(dot(a.z,b.z)).div(sigma0.mul(sigma0)))),imul(WG[i][j],imul(sqI(a.b2),sqI(b.b2))));let miss=M[lg[i]][lg[j]]===1n;assert(g[1].cmp(1)<0);
 if(miss){assert(g[1].cmp(q(1,2))<0);minLarge=mn(minLarge,q(1,2).sub(g[1]))}else{assert(g[0].cmp(q(1,2))>0);minLarge=mn(minLarge,g[0].sub(q(1,2)))}largeChecks++}
let masks=adj.map(a=>a.reduce((s,x)=>s|(1n<<BigInt(x)),0n)),pairChecks=0,triple=null;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){assert(masks[i]&masks[j]);pairChecks++;for(let k=j+1;k<N;k++)if(!triple&&!(masks[i]&masks[j]&masks[k]))triple=[i,j,k]}
assert(triple&&pairChecks===378);let W=q(28,22);assert(W.cmp(q(14,11))===0);
const R={lines,flags,adj,smallLabels:sm,largeLabels:lg,pairs,transverseRank:5,dimension:10,largeRaw5:V5.map(p=>p.map(String)),largeThreshold:String(threshold),Wchecks,crossChecks,smallChecks,largeChecks,pairChecks,triple,W:String(W),gap:String(q(3).div(W)),minStrictMargins:[minCross,minSmall,minLarge].map(String),alpha:String(alpha),gamma:String(gamma),sigma0:String(sigma0),epsilon:String(eps),raw:raw.map(p=>p.map(String)),params:params.map(p=>({i:p.i,j:p.j,eta:String(p.eta),c0:String(p.c0),z:p.z.map(String),a:String(p.a),b2:String(p.b2)}))};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("FanoStock28D10Result",R);text({dimension:R.dimension,transverseRank:R.transverseRank,Wchecks,crossChecks,smallChecks,largeChecks,pairChecks,triple,gap:R.gap,minStrictMargins:R.minStrictMargins})}
