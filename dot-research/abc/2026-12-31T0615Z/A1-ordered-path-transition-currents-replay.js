/* Actual shared-site R3 K3 twenty-one-site eight-support lower, exact rational. */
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

/* Generic recursive signed flat kernels: rational geometric identity control. */
const Qabs=x=>x.abs(),sgn=x=>x.a<0n?-1:x.a>0n?1:0;
function inv(A){let n=A.length,T=A.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>q(i===j?1:0))]);for(let j=0;j<n;j++){let k=j;while(k<n&&!T[k][j].a)k++;if(k===n)return null;[T[j],T[k]]=[T[k],T[j]];let z=T[j][j];T[j]=T[j].map(x=>x.div(z));for(let i=0;i<n;i++)if(i!==j&&T[i][j].a){let a=T[i][j];T[i]=T[i].map((x,l)=>x.sub(a.mul(T[j][l])));}}return T.map(r=>r.slice(n))}
const matvec=(A,x)=>A.map(r=>dot(r,x));let seed=290183;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}function ri(a,b){return a+Math.floor(rnd()*(b-a+1))}
function build(d,planes){let n=planes.length,LN=planes.map(p=>sum(p.n.map(Qabs))).reduce((a,b)=>a.cmp(b)>0?a:b),flats=[],seen=new Map,alpha=Array(d+1).fill(q(1)),incons=null;
 function add(ids){let N=ids.map(i=>planes[i].n),b=ids.map(i=>planes[i].b),Gi=inv(N.map(v=>N.map(w=>dot(v,w))));if(!Gi)return;
  let P=Array.from({length:d},(_,i)=>Gi.map((_,j)=>sum(N.map((v,k)=>v[i].mul(Gi[k][j]))))),bound=sum(P.flat().map(Qabs)).mul(LN);if(bound.cmp(alpha[ids.length])>0)alpha[ids.length]=bound;
  let project=x=>x.map((v,i)=>v.sub(dot(P[i],matvec(N,x).map((z,k)=>z.sub(b[k])))));
  let p0=project(Array(d).fill(q(0))),mask=0;
  for(let j=0;j<n;j++){let m=planes[j].n,resid=planes[j].b;let Co=matvec(Gi,matvec(N,m)),tryN=Array.from({length:d},(_,i)=>sum(N.map((v,k)=>v[i].mul(Co[k]))));if(tryN.every((x,i)=>x.cmp(m[i])===0)){
    let de=dot(Co,b).sub(resid).abs();if(!de.a)mask|=1<<j;else{let lower=de.div(q(1).add(sum(Co.map(Qabs)))).div(LN);if(!incons||lower.cmp(incons)<0)incons=lower}
  }}
  if(!seen.has(mask)){let f={rank:ids.length,mask,project,ids:[...ids],id:flats.length};flats.push(f);seen.set(mask,f)}
 }
 function en(j,L){if(L.length>0)add(L);if(L.length===d)return;for(let k=j;k<n;k++)en(k+1,[...L,k])}en(0,[]);
 for(let f of flats)f.sub=flats.filter(t=>t.rank<f.rank&&(t.mask&f.mask)===t.mask);
 const max=(a,b)=>a.cmp(b)>0?a:b;
 function chain(k,B){let C=q(1),maxD=q(0),maxC=q(1);for(let s=1;s<=k;s++){let D=alpha[s].mul(C);maxD=max(maxD,D);maxC=max(maxC,C);C=max(C,D.mul(2).add(B).add(1))}return{D:maxD,C:max(maxC,C)}}
 let M=Array(d+1).fill(q(0));for(let k=1;k<=d;k++){let B=M.slice(0,k).reduce(max,q(1));M[k]=chain(k,B).D}let Cmax=chain(d,M.reduce(max,q(1))).C;return {planes,flats,M,Cmax,incons};
}
function runBank(d,planes,central,bank){let A=build(d,planes),n=planes.length,all=(1<<n)-1,counts={samples:0,skipped:0,identity:0,kernelChecks:0,nonzero:0,support:0,short:0};
 let labels=Array.from({length:1<<n},(_,i)=>i===0?0:ri(0,3));
 let event=(a,b)=>a!==b;
 const signMask=p=>{let a=0,z=0;for(let i=0;i<n;i++){let s=dot(planes[i].n,p).sub(planes[i].b).a;if(s>0n)a|=1<<i;else if(!s)z|=1<<i}return{a,z}};
 let Cscale=1n<<80n;
 for(let t=0;t<350;t++){
   let f=A.flats[ri(0,A.flats.length-1)],a=Array.from({length:d},()=>q(ri(-15,15),7)),disp=Array.from({length:d},()=>q(ri(-10,10),central?7n:Cscale)),x=f.project(a).map((v,i)=>v.add(q(ri(-14,14),central?9n:Cscale)));
   let y=x.map((v,i)=>v.add(disp[i])),start=signMask(x),end=signMask(y);if(start.z||end.z){counts.skipped++;continue}
   let sa=labels[start.a],sb=labels[end.a];if(t%3===0&&sa!==sb)event=(a,b)=>a===sa&&b===sb;else if(t%3===1&&sa!==sb)event=(a,b)=>a===sb&&b===sa;else event=(a,b)=>a<b;
   let r=sum(disp.map(Qabs));if(A.incons){assert(r.mul(A.Cmax).cmp(A.incons)<0);counts.short++}
   let pro=A.flats.map(f=>{let p=f.project(x);return {p,...signMask(p)}}),memo=new Map;
   function local(F,freeze){let key=F.id+":"+freeze;if(memo.has(key))return memo.get(key);let a=(start.a&F.mask)|freeze,b=(end.a&F.mask)|freeze,s=event(labels[a],labels[b])?1:0;
    for(let T of F.sub){let delta=F.mask^T.mask,P=pro[T.id];if(P.z&delta)continue;s-=local(T,freeze|(P.a&delta))}
    memo.set(key,s);return s;
   }
   let s=0;
   for(let F of A.flats){let P=pro[F.id],not=all^F.mask;if(P.z&not)continue;let v=local(F,P.a&not);counts.kernelChecks++;s+=v;if(v){counts.nonzero++;let dx=x.map((u,j)=>u.sub(P.p[j]));assert(norm(dx).cmp(A.M[F.rank].mul(A.M[F.rank]).mul(r).mul(r))<=0);counts.support++}}
   assert(s===(event(labels[start.a],labels[end.a])?1:0));counts.identity++;counts.samples++;
 }
 return {d,bank,central,planes:planes.map(r=>({n:r.n.map(String),b:String(r.b)})),flats:A.flats.length,rankCounts:Array.from({length:d},(_,i)=>A.flats.filter(f=>f.rank===i+1).length),M:A.M.map(String),Cmax:String(A.Cmax),incons:A.incons?String(A.incons):null,...counts};
}
const banks=[];
for(let d=2;d<=4;d++)for(let b=0;b<5;b++){let central=b<3,shift=Array.from({length:d},()=>q(ri(-4,4),2)),planes=[];for(let i=0;i<d;i++){let n=Array.from({length:d},(_,j)=>q(i===j?1:0));planes.push({n,b:dot(n,shift)})}
 for(let a=0;a<3;a++){let n=Array.from({length:d},()=>q(ri(-2,2)));if(n.every(x=>!x.a)){a--;continue}let beta=dot(n,shift);if(!central&&a===2)beta=beta.add(13);if(planes.some(p=>p.n.every((x,i)=>x.cmp(n[i])===0)&&p.b.cmp(beta)===0)){a--;continue}planes.push({n,b:beta})}
 if(!central){let n=Array.from({length:d},(_,i)=>q(i===0?1:0));planes.push({n,b:dot(n,shift).add(7)})}
 // Remove coincident planes with opposite or scaled normals.
 planes=planes.filter((p,i)=>!planes.slice(0,i).some(v=>{let j=v.n.findIndex(x=>x.a);if(j<0||!p.n[j].a)return false;let a=p.n[j].div(v.n[j]);return p.n.every((x,k)=>x.cmp(v.n[k].mul(a))===0)&&p.b.cmp(v.b.mul(a))===0}));
 banks.push(runBank(d,planes,central,b))
}
const R={banks};R.totals={banks:banks.length,...Object.fromEntries(["flats","samples","skipped","identity","kernelChecks","nonzero","support","short"].map(k=>[k,banks.reduce((s,r)=>s+r[k],0)]))};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("orderedKernelResult",R);text(R.totals)}
