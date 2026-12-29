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


const ck=assert,Bdeg=4,W=28,U=p2(W),Uglobal=U.mul(4).pow(Bdeg).mul(16),D0=q(4096),Ds=D0.mul(2),Dfar=D0.mul(16**Bdeg);
let C={banks:0,queries:0,physicalPowers:0,factor:0,approx:0,elementary:0,components:0,bandComponents:0,controlledDistance:0,otherScale:0,sideChecks:0,innerFar:0,outerFar:0,subInner:0,subOuter:0,nonfarHits:0,otherAxisWide:0,gapRatioCapped:0,gapScale:0,rankChecks:0,deepActual:0};
const roots=R=>R.map(r=>({s:r[0],h:r[1]||q(0)}));
function fEval(F,x){let v=F.lam;let used=new Set();for(let [j,z] of F.R.entries()){if(used.has(j))continue;if(z.h.sign()===0)v=v.mul(x.sub(z.s));else{let k=F.R.findIndex((a,i)=>i>j&&!used.has(i)&&a.s.eq(z.s)&&a.h.eq(z.h));ck(k>=0,'paired conjugates');used.add(k);v=v.mul(x.sub(z.s).pow(2).add(z.h.pow(2)))}}return F.den?v.div(q(1).add(x.pow(2))):v}
function polyG(R,lam,den){return {R,lam,den}}
function gEval(G,y){return fEval(G,y)}
function profile(G,y){let r=G.R.map((z,i)=>({z,i,d:y.sub(z.s).abs()})).sort((a,b)=>a.d.cmp(b.d)||a.i-b.i)[0];if(!r)return {e:0,B:G.lam.abs(),s:q(0),d:q(1),side:1,id:'constant'};
 let {d,z}=r,s=z.s;if(d.sign()===0)return {column:true};let e=0,B=G.lam.abs(),bits=[];for(let w of G.R){let rho=max(w.s.sub(s).abs(),w.h),m=max(d,rho),actual2=y.sub(w.s).pow(2).add(w.h.pow(2));ck(actual2.cmp(m.pow(2).div(4))>=0&&actual2.cmp(m.pow(2).mul(9))<=0,'root factor');C.factor++;if(d.cmp(rho)>=0){e++;bits.push(1)}else{B=B.mul(rho);bits.push(0)}}let g=gEval(G,y),v=B.mul(d.pow(e));ck(g.abs().cmp(v.div(2**(G.R.length+1)))>=0&&g.abs().cmp(v.mul(3**G.R.length))<=0,'factor product');C.approx++;return {e,B,s,d,side:y.sub(s).sign(),id:[r.i,y.sub(s).sign(),bits.join(''),g.sign()].join('/')}}
function V(y){let D=q(1).add(y.pow(2));return [q(1).sub(y.pow(2)).div(D),y.mul(2).div(D)]}
function physical(G,u){let s=G.R[0].s,t=G.R[1]?.s||null,a,b,c;if(G.R.length===1){a=G.lam.mul(s).neg();b=G.lam;c=q(0)}else if(G.R[0].h.sign()===0){a=G.lam.mul(s).mul(t);b=G.lam.mul(s.add(t)).neg();c=G.lam}else{a=G.lam.mul(s.pow(2).add(G.R[0].h.pow(2)));b=G.lam.mul(s).mul(-2);c=G.lam}
 let H=a.add(c).div(2),v=c.sub(a).div(4),w=b.div(-4),r2=q(1).add(u.pow(2)).add(v.pow(2)).add(w.pow(2)).sub(H);return {u,v,w,r2}}

function build(A,N){let T=q(3200*N).mul(Uglobal),gaps=A.slice(1).map((v,i)=>v.sub(A[i])),distinct=[...new Map(gaps.map(g=>[g.str(),g])).values()].sort((a,b)=>a.cmp(b)),m=new Map(),last=null,z=q(1);for(let g of distinct){if(last){let rat=g.div(last);if(rat.cmp(T)>0)C.gapRatioCapped++;z=z.mul(min(rat,T))}m.set(g.str(),z);last=g}let G=gaps.map(g=>m.get(g.str())),sum=G.reduce((a,b)=>a.add(b),q(0));G=G.map(g=>g.div(sum));let Ap=[q(0)];for(let g of G)Ap.push(Ap.at(-1).add(g));return {A,Ap,gaps,G,T,N}}
function sc(S,lo,hi){let R=S.gaps.map((g,i)=>({g,z:S.G[i]})),mid=R.filter(x=>x.g.cmp(lo)>=0&&x.g.cmp(hi)<=0),below=R.filter(x=>x.g.cmp(lo)<0).sort((a,b)=>b.g.cmp(a.g)),above=R.filter(x=>x.g.cmp(hi)>0).sort((a,b)=>a.g.cmp(b.g)),lam=mid.length?mid[0].z.div(mid[0].g):below.length?below[0].z.div(lo):above[0].z.div(hi);for(let x of mid)ck(x.z.eq(x.g.mul(lam)),'relevant');for(let x of below)ck(x.z.cmp(lo.mul(lam))<=0,'small');for(let x of above)ck(x.z.cmp(hi.mul(lam))>=0,'large');C.gapScale++;return lam}
function mapRoot(S,s,lo,hi,lam){let {A,Ap,gaps,G}=S;if(s.cmp(A[0])<0)return Ap[0].add(s.sub(A[0]).mul(lam));if(s.cmp(A.at(-1))>0)return Ap.at(-1).add(s.sub(A.at(-1)).mul(lam));let i=A.findIndex(y=>y.eq(s));if(i>=0)return Ap[i];i=A.findIndex((y,k)=>k<A.length-1&&s.cmp(y)>0&&s.cmp(A[k+1])<0);let d=s.sub(A[i]),e=A[i+1].sub(s);if(gaps[i].cmp(lo)<0)return Ap[i].add(G[i].mul(d.div(gaps[i])));if(gaps[i].cmp(hi)<=0)return Ap[i].add(d.mul(lam));if(min(d,e).cmp(hi.div(4))<=0)return d.cmp(e)<=0?Ap[i].add(d.mul(lam)):Ap[i+1].sub(e.mul(lam));return Ap[i].add(G[i].div(2))}
function rootMap(S,s,a,b){let lo=a.div(100*S.N),hi=b.mul(16),lam=sc(S,lo,hi),sp=mapRoot(S,s,lo,hi,lam);return {lam,sp}}
function seq(base,exps){let A=[base];for(let e of exps)A.push(A.at(-1).add(p2(e)));return A}
let stocks=[
 {name:'both-excessive-spread',X:seq(q(1,8),[-20,-440,-21,-1000,-90,-20,-700]),Y:seq(q(1,9),[-1100,-34,-180,-33,-600,-34,-720])},
 {name:'angular-axial-root-mixed',X:seq(q(0),[-700,-18,-300,-19,-850,-120,-19]),Y:seq(q(0),[-16,-900,-17,-170,-16,-510,-120])}
];
function queries(S){let out=[],s=S.Y[2],r=S.Y[5];for(let a of [S.X[2].div(2),q(1,3)])for(let sign of [-1,1])for(let e of [1,2]){
 let F={R:roots([[q(0)],[a.mul(2)]]),lam:q(1),den:false},G=polyG(e===1?roots([[s]]):roots([[s],[r]]),q(sign).mul(p2(e===1?45:70)),true),ball=physical(G,a);if(ball.r2.sign()>0)out.push({F,G,ball})
 }
 for(let side of [-1,1]){let F=polyG(roots([[S.X[2],p2(-380)],[S.X[2],p2(-380)],[S.X[6]]]),q(side),true),G=polyG(roots([[S.Y[2]],[S.Y[5]]]),q(-side).mul(p2(60)),true);out.push({F,G})}
 return out
}
let summaries=[];
for(let S of stocks){let N=S.X.length*S.Y.length,X=build(S.X,N),Y=build(S.Y,N),P=[];for(let i=0;i<X.A.length;i++)for(let j=0;j<Y.A.length;j++)P.push({x:X.A[i],xp:X.Ap[i],y:Y.A[j],yp:Y.Ap[j],i,j});C.banks++;
 let info={name:S.name,labels:P.length,queries:0,innerFar:0,outerFar:0,subInner:0,subOuter:0,widerOther:0,directions:[0,0]};
 for(let {F,G,ball} of queries(S)){C.queries++;info.queries++;let DX=X.A.map(x=>({f:fEval(F,x),ax:profile(F,x)})),DY=Y.A.map(y=>({g:gEval(G,y),ay:profile(G,y)})),data=P.map(p=>({p,...DX[p.i],...DY[p.j],hit:DX[p.i].f.add(DY[p.j].g).sign()<0}));
  for(let {p,f,g} of data){if(ball&&(p.i+p.j)%3===0){let v=V(p.y),actual=p.x.sub(ball.u).pow(2).add(v[0].sub(ball.v).pow(2)).add(v[1].sub(ball.w).pow(2)).sub(ball.r2);ck(actual.eq(f.add(g)),'literal sphere both precision');C.physicalPowers++;}}
  for(let swap of [false,true]){
   let Uax=swap?Y:X,Uay=swap?X:Y,groups=new Map();
   for(let a of data){let {p}=a,f=swap?a.g:a.f,g=swap?a.f:a.g,ax=swap?a.ay:a.ax,ay=swap?a.ax:a.ay;if(ax.column||ay.column||ax.e===0||ay.e===0||f.sign()*g.sign()!==-1){C.elementary++;continue}
    let key=ax.id+'|'+ay.id;let item={p,f,g,ax,ay,hit:a.hit,x:swap?p.y:p.x,xp:swap?p.yp:p.xp,y:swap?p.x:p.y,yp:swap?p.xp:p.yp,i:swap?p.j:p.i,j:swap?p.i:p.j};if(!groups.has(key))groups.set(key,[]);groups.get(key).push(item)
   }
   for(let comp of groups.values()){C.components++;let bands=new Map();for(let a of comp){let k=Math.floor(flog(a.ax.d)/W);if(!bands.has(k))bands.set(k,[]);bands.get(k).push(a)}
    for(let L of bands.values()){
     C.bandComponents++;info.directions[swap?1:0]++;let {ax,ay}=L[0],fs=L[0].f.sign(),a=min(...L.map(v=>v.ax.d)),b=max(...L.map(v=>v.ax.d));ck(b.cmp(a.mul(U))<=0,'controlled distance band ratio');
     let cmin=min(...L.map(v=>v.ay.d)),cmax=max(...L.map(v=>v.ay.d));if(cmax.cmp(cmin.mul(U))>0){C.otherAxisWide++;info.widerOther++}
     let is=new Set(L.map(v=>v.i)),js=new Set(L.map(v=>v.j));let [il,ih]=[Math.min(...is),Math.max(...is)],[jl,jh]=[Math.min(...js),Math.max(...js)];ck(L.length===(ih-il+1)*(jh-jl+1)&&is.size===ih-il+1&&js.size===jh-jl+1,'literal product rank interval');C.rankChecks+=L.length;
     let mx=rootMap(Uax,ax.s,a,b),bars=[];
     for(let v of L){let d=v.xp.sub(mx.sp).abs().div(mx.lam);ck(d.sub(v.ax.d).abs().cmp(a.div(100))<=0,'controlled root distance additive');ck(v.x.sub(ax.s).sign()===v.xp.sub(mx.sp).sign(),'controlled side exact');C.sideChecks++;C.controlledDistance++;bars.push(d)}
     let fac=fs<0?Ds.mul(ay.B):ay.B.div(Ds),power=bars.map(d=>ax.B.mul(d.pow(ax.e)).div(fac)),wlo=p2(Math.floor(flog(min(...power))/ay.e)),whi=p2(Math.floor(flog(max(...power))/ay.e)+1);ck(whi.cmp(wlo.mul(Uglobal))<=0,'dyadic width bound');let my=rootMap(Uay,ay.s,wlo,whi);C.otherScale++;
     for(let k=0;k<L.length;k++){let v=L[k],bar=bars[k],dY=v.yp.sub(my.sp).abs().div(my.lam),ori=ax.B.mul(v.ax.d.pow(ax.e)).div(ay.B.mul(v.ay.d.pow(ay.e))),
       far=fs<0?ori.cmp(Dfar)>0:ori.cmp(q(1).div(Dfar))<0,ww=power[k],pick=fs<0?dY.pow(ay.e).cmp(ww.div(2**ay.e))<0:dY.pow(ay.e).cmp(ww.mul(2**ay.e))>0,hit=v.hit;
      ck(v.y.sub(ay.s).sign()===v.yp.sub(my.sp).sign(),'other side exact');C.sideChecks++;
      if(far){ck(hit&&pick,'controlled distance far true and retained');C.deepActual++;if(fs<0){C.innerFar++;info.innerFar++}else{C.outerFar++;info.outerFar++}}else if(hit)C.nonfarHits++;
      if(pick){ck(hit,'simultaneous compressed contained subtrace');if(fs<0){C.subInner++;info.subInner++}else{C.subOuter++;info.subOuter++}}
     }
    }
   }
  }
 }
 summaries.push(info)
}
ck(C.innerFar>0&&C.outerFar>0&&C.otherAxisWide>0&&C.gapRatioCapped>0&&C.physicalPowers>0,'nonvacuous double precision bands');
let result={checks:C,stocks:summaries,bandWidthBinary:W};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;