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
function flog(x){assert(x.sign()>0,'log');let e=x.n.toString(2).length-x.d.toString(2).length;if(x.cmp(p2(e))<0)e--;assert(x.cmp(p2(e))>=0&&x.cmp(p2(e+1))<0,'log cert');return e}
function gridIdx(y,k,g){let n=k>=0?y.n<<BigInt(k):y.n,d=k>=0?y.d:y.d<<BigInt(-k);if(g){n=3n*n-BigInt(k%2===0?1:-1)*d;d*=3n}let t=n/d;return n<0n&&n%d?t-1n:t}
function sameCell(y,s,k,g){return gridIdx(y,k,g)===gridIdx(s,k,g)}

const ck=assert,Bdeg=4,D0=q(64),Dfar=q(64*8**Bdeg);
let C={rootDistance:0,removed:0,ratio:0,factor:0,literal:0,gapScale:0,approx:0,farInner:0,farOuter:0,subInner:0,subOuter:0,near:0,elementary:0,components:0};
const roots=R=>R.map(r=>({s:r[0],h:r[1]||q(0)}));
function fEval(F,x){let v=F.lam;let used=new Set();for(let [j,z] of F.R.entries()){if(used.has(j))continue;if(z.h.sign()===0)v=v.mul(x.sub(z.s));else{let k=F.R.findIndex((a,i)=>i>j&&!used.has(i)&&a.s.eq(z.s)&&a.h.eq(z.h));ck(k>=0,'paired conjugates');used.add(k);v=v.mul(x.sub(z.s).pow(2).add(z.h.pow(2)))}}return F.den?v.div(q(1).add(x.pow(2))):v}
function polyG(R,lam,den){return {R,lam,den}}
function gEval(G,y){return fEval(G,y)}
function profile(G,y){let r=G.R.map((z,i)=>({z,i,d:y.sub(z.s).abs()})).sort((a,b)=>a.d.cmp(b.d)||a.i-b.i)[0];if(!r)return {e:0,B:G.lam.abs(),s:q(0),d:q(1),side:1,id:'constant'};
 let {d,z}=r,s=z.s;if(d.sign()===0)return {column:true};let e=0,B=G.lam.abs(),bits=[];for(let w of G.R){let rho=max(w.s.sub(s).abs(),w.h),m=max(d,rho),actual2=y.sub(w.s).pow(2).add(w.h.pow(2));ck(actual2.cmp(m.pow(2).div(4))>=0&&actual2.cmp(m.pow(2).mul(9))<=0,'root factor');C.factor++;if(d.cmp(rho)>=0){e++;bits.push(1)}else{B=B.mul(rho);bits.push(0)}}let g=gEval(G,y),v=B.mul(d.pow(e));ck(g.abs().cmp(v.div(2**(G.R.length+1)))>=0&&g.abs().cmp(v.mul(3**G.R.length))<=0,'factor product');C.approx++;return {e,B,s,d,side:y.sub(s).sign(),id:[r.i,y.sub(s).sign(),bits.join(''),g.sign()].join('/')}}
let stocks=[];
for(let [name,exps] of [['dense-x-physical-cylinder',[-20,-800,-200,-1300,-50,-900,-70,-400]],['dense-x-complex-roots',[-1000,-30,-1500,-100,-450,-30,-1300,-60]]]){
 let Y=[q(1,3)];for(let e of exps)Y.push(Y.at(-1).add(p2(e)));
 let X=Array.from({length:13},(_,i)=>q(i+1,16));X.push(q(1,4).add(p2(-91)),q(1,2).sub(p2(-120)),q(3,4).add(p2(-160)));
 let P=[];for(let i=0;i<X.length;i++){for(let ix of [i%Y.length,(i*5+1)%Y.length])P.push({x:X[i],y:Y[ix],ix})}
 stocks.push({name,X,Y,P})
}
function build(S){let X=[...new Map(S.X.map(x=>[x.str(),x])).values()].sort((a,b)=>a.cmp(b)),delta=X[1].sub(X[0]);for(let i=1;i<X.length;i++)delta=min(delta,X[i].sub(X[i-1]));let D=X.at(-1).sub(X[0]).div(delta),Bnd=q(2).mul(q(1).add(D.mul(2)).pow(Bdeg)),U=Bnd,T=q(12800*S.P.length).mul(U),gaps=S.Y.slice(1).map((v,i)=>v.sub(S.Y[i])),distinct=[...new Map(gaps.map(g=>[g.str(),g])).values()].sort((a,b)=>a.cmp(b)),m=new Map(),last=null,z=q(1);for(let g of distinct){if(last)z=z.mul(min(g.div(last),T));m.set(g.str(),z);last=g}let G=gaps.map(g=>m.get(g.str())),sum=G.reduce((a,b)=>a.add(b),q(0));G=G.map(g=>g.div(sum));let yp=[q(0)];for(let g of G)yp.push(yp.at(-1).add(g));return {...S,X,D,Bnd,U,T,gaps,G,yp,P2:S.P.map(p=>({...p,yp:yp[p.ix]}))}}
function sc(S,lo,hi){let R=S.gaps.map((g,i)=>({g,z:S.G[i]})),mid=R.filter(x=>x.g.cmp(lo)>=0&&x.g.cmp(hi)<=0),below=R.filter(x=>x.g.cmp(lo)<0).sort((a,b)=>b.g.cmp(a.g)),above=R.filter(x=>x.g.cmp(hi)>0).sort((a,b)=>a.g.cmp(b.g)),lam=mid.length?mid[0].z.div(mid[0].g):below.length?below[0].z.div(lo):above[0].z.div(hi);for(let x of mid)ck(x.z.eq(x.g.mul(lam)),'relevant');for(let x of below)ck(x.z.cmp(lo.mul(lam))<=0,'small');for(let x of above)ck(x.z.cmp(hi.mul(lam))>=0,'large');C.gapScale++;return lam}
function mapRoot(S,s,lo,hi,lam){let {Y,yp,gaps,G}=S;if(s.cmp(Y[0])<0)return yp[0].add(s.sub(Y[0]).mul(lam));if(s.cmp(Y.at(-1))>0)return yp.at(-1).add(s.sub(Y.at(-1)).mul(lam));let i=Y.findIndex(y=>y.eq(s));if(i>=0)return yp[i];i=Y.findIndex((y,k)=>k<Y.length-1&&s.cmp(y)>0&&s.cmp(Y[k+1])<0);let d=s.sub(Y[i]),e=Y[i+1].sub(s);if(gaps[i].cmp(lo)<0)return yp[i].add(G[i].mul(d.div(gaps[i])));if(gaps[i].cmp(hi)<=0)return yp[i].add(d.mul(lam));if(min(d,e).cmp(hi.div(4))<=0)return d.cmp(e)<=0?yp[i].add(d.mul(lam)):yp[i+1].sub(e.mul(lam));return yp[i].add(G[i].div(2))}
function V(y){let D=q(1).add(y.pow(2));return [q(1).sub(y.pow(2)).div(D),y.mul(2).div(D)]}
function physical(G,u){let s=G.R[0].s,t=G.R[1]?.s||null,a,b,c;if(G.R.length===1){a=G.lam.mul(s).neg();b=G.lam;c=q(0)}else if(G.R[0].h.sign()===0){a=G.lam.mul(s).mul(t);b=G.lam.mul(s.add(t)).neg();c=G.lam}else{a=G.lam.mul(s.pow(2).add(G.R[0].h.pow(2)));b=G.lam.mul(s).mul(-2);c=G.lam}
 let H=a.add(c).div(2),v=c.sub(a).div(4),w=b.div(-4),r2=q(1).add(u.pow(2)).add(v.pow(2)).add(w.pow(2)).sub(H);return {u,v,w,r2}}
function queries(S){let s=S.Y[2],r=S.Y[4],out=[];for(let a of [q(1,8),q(1,4),q(3,8),q(-1,8)])for(let sign of [-1,1])for(let e of [1,2]){let F={R:roots([[q(0)],[a.mul(2)]]),lam:q(1),den:false},G=polyG(e===1?roots([[s]]):roots([[s],[r]]),q(sign),true);let ball=physical(G,a);if(ball.r2.sign()>0)out.push({F,G,ball})}
 for(let f of [ {R:roots([[q(1,4)],[q(1,2),p2(-180)],[q(1,2),p2(-180)],[q(3,4)]]),lam:q(-2),den:false},{R:roots([[q(1,3),p2(-200)],[q(1,3),p2(-200)],[q(2,3)]]),lam:q(3),den:true},{R:roots([[q(1,4)],[q(1,4)],[q(1,2)]]),lam:q(1),den:false}]){
 for(let g of [polyG(roots([[s],[s]]),q(1),true),polyG(roots([[r,p2(-250)],[r,p2(-250)]]),q(-1),true),polyG(roots([[s],[r]]),q(-2),false)])out.push({F:f,G:g})
 }return out}
let outs=[];
for(let S0 of stocks){let S=build(S0),Q=queries(S),o={stock:S.name,labels:S.P2.length,distinctX:S.X.length,queries:Q.length,farInner:0,farOuter:0,subInner:0,subOuter:0,components:0};
 for(let {F,G,ball} of Q){let rem=new Set();for(let z of F.R){let x=S.X.reduce((a,b)=>a.sub(z.s).abs().cmp(b.sub(z.s).abs())<=0?a:b);rem.add(x.str())}
  let retained=S.X.filter(x=>!rem.has(x.str()));for(let x of retained)for(let z of F.R){ck(x.sub(z.s).abs().sign()>0,'nearest real row removes zero');C.rootDistance++}
  let xs=retained.map(x=>fEval(F,x).abs());ck(xs.every(v=>v.sign()>0),'no roots remain');ck(max(...xs).cmp(min(...xs).mul(S.U))<=0,'global actual f ratio');C.ratio++;C.removed+=rem.size;
  let components=new Map(),data=S.P2.map(p=>({p,f:fEval(F,p.x),g:gEval(G,p.y),prof:profile(G,p.y)}));
  for(let d of data){let {p,f,g,prof}=d;if(ball){let v=V(p.y),actual=p.x.sub(ball.u).pow(2).add(v[0].sub(ball.v).pow(2)).add(v[1].sub(ball.w).pow(2)).sub(ball.r2);ck(actual.eq(f.add(g)),'literal sphere');C.literal++}
   if(rem.has(p.x.str())||prof.column||f.sign()===g.sign()||g.sign()===0||prof.e===0){C.elementary++;continue}
   let key=f.sign()+'/'+prof.id;if(!components.has(key))components.set(key,{fsg:f.sign(),prof,labels:[]});components.get(key).labels.push(d)}
  for(let comp of components.values()){let {fsg,prof,labels}=comp,{e,B,s}=prof,fac=fsg<0?D0.mul(B):B.div(D0),widthPowers=labels.map(x=>x.f.abs().div(fac)),wlo=p2(Math.floor(flog(min(...widthPowers))/e)),whi=p2(Math.floor(flog(max(...widthPowers))/e)+1),lo=wlo.div(100*S.P2.length),hi=whi.mul(16),lam=sc(S,lo,hi),sp=mapRoot(S,s,lo,hi,lam);C.components++;o.components++;
   let coef=fsg<0?D0.mul(B).mul(q(2).div(lam).pow(e)):B.div(D0.mul(lam.mul(2).pow(e)));
   for(let {p,f,g,prof} of labels){ck(prof.e===e&&prof.s.eq(s)&&prof.B.eq(B),'one group');ck(p.y.sub(s).sign()===p.yp.sub(sp).sign(),'side');let qi=f.abs().div(B.mul(prof.d.pow(e))),far=fsg<0?qi.cmp(Dfar)>0:qi.cmp(q(1).div(Dfar))<0,hit=f.add(g).sign()<0,compScore=f.add(coef.mul(p.yp.sub(sp).abs().pow(e)).mul(fsg<0?1:-1)),picked=compScore.sign()<0;
    if(far){ck(hit&&picked,'deep far contained');if(fsg<0){C.farInner++;o.farInner++}else{C.farOuter++;o.farOuter++}}else if(hit)C.near++;
    if(picked){ck(hit,'compressed subtrace true');if(fsg<0){C.subInner++;o.subInner++}else{C.subOuter++;o.subOuter++}}
   }
  }
 }
 outs.push(o)
}
ck(C.farInner&&C.farOuter&&C.subInner&&C.subOuter&&C.literal&&C.ratio,'nonvacuous');
let result={checks:C,stocks:outs};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;