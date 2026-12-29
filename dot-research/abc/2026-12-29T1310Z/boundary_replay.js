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
const C={literal:0,dominant:0,factor:0,strict:0,hit:0,far:0,uncertain:0,constantRows:0,rootColumn:0,exceptionX:0,exceptionY:0,high:0,low:0,lowCell:0,highTel:0,lowTel:0,commonPair:0,commonMark:0,privatePair:0,privateSwitch:0,rootDistances:0,triangleChecks:0};
const Bgrid=3,Bmark=14,KL=1,ratio=64,dom=16;
let stocks=[];
function stock(name,rs,rows,make){let P=[];for(let i=1;i<=rows;i++){let exp=-40*i,x=p2(exp);let ys=make(i,x,rs);for(let y of ys){assert(y.cmp(0)>0&&y.cmp(1)<0,'chart');let D=q(1).add(y.pow(2));P.push({id:P.length,x,exp,y,cos:q(1).sub(y.pow(2)).div(D),sin:y.mul(2).div(D)})}}stocks.push({name,rs,P})}
const crossX=p2(-180),crossL=q(3,2).sub(crossX).div(q(3,4).sub(crossX));
function crossY(x,s){let a=x.mul(q(3,4).sub(x)),b=x.mul(q(3,2).sub(x)).div(crossL),m=a.add(b).div(2),d=m.mul(q(1).add(s.pow(2)));d=m.mul(q(1).add(s.add(d).pow(2)));let y=s.add(d),score=d.div(q(1).add(y.pow(2)));assert(score.cmp(min(a,b))>0&&score.cmp(max(a,b))<0,'crossing fixture exact');return y}
stock('centered-mixed-lacunarity',[q(1,3),q(1,3).add(p2(-87)),q(2,3)],8,(i,x,r)=>[r[0],r[0].add(x),r[0].sub(x),r[0].add(x.pow(2).mul(2)),r[0].sub(x.pow(2).mul(2)),r[0].add(x.mul(q(3,2))),r[1].add(x.pow(2)),crossY(x,r[0])]);
stock('no-root-mass-high-loss',[q(2,5),q(2,5).add(p2(-117)),q(3,5)],9,(i,x,r)=>[r[0].add(x.mul(3)),r[0].sub(x.mul(2)),r[0].add(p2(-20*i)),r[0].sub(p2(-20*i)),r[0].add(x.pow(2).mul(2)),r[1].sub(p2(-17*i))]);
stock('scrambled-dense-angular-order',[q(1,5),q(1,2),q(7,10)],8,(i,x,r)=>[r[(i+1)%3].add(p2(-40*(9-i))),r[i%3].sub(x),r[0].add(p2(-800-i)),r[1].add(x.pow(2)),r[1],r[2].sub(p2(-20*(9-i)))]);
stock('two-root-and-conjugate-control',[q(3,8),q(3,8).add(p2(-81)),q(5,8)],8,(i,x,r)=>[r[0].add(p2(-20*i)),r[0].sub(p2(-20*i)),r[0].add(x),r[0],r[1].add(x.pow(2)),r[1].sub(x),r[2]]);
function poly(ty,s,t,h,lambda){
 if(ty===0)return {A:lambda.mul(s).neg(),B:lambda,D:q(0),roots:[{s,h:q(0)}],lambda};
 if(ty===1)return {A:lambda.mul(s).mul(t),B:lambda.mul(s.add(t)).neg(),D:lambda,roots:[{s,h:q(0)},{s:t,h:q(0)}],lambda};
 if(ty===2)return {A:lambda.mul(s.pow(2).add(h.pow(2))),B:lambda.mul(s).mul(-2),D:lambda,roots:[{s,h},{s,h}],lambda};
 return {A:lambda,B:q(0),D:q(0),roots:[],lambda};
}
function makeQuery(G,u,tag){let H=G.A.add(G.D).div(2),v=G.D.sub(G.A).div(4),w=G.B.div(-4),r2=q(1).add(u.pow(2)).add(v.pow(2)).add(w.pow(2)).sub(H);if(r2.sign()<=0)return null;return {...G,u,v,w,r2,tag}}
function genQueries(rs){let L=[];let add=(ty,s,t,h,l,u,tag)=>{let z=makeQuery(poly(ty,s,t,h,l),u,tag);if(z)L.push(z)};
 for(let [si,s] of rs.entries()){for(let sg of [-1,1])for(let le of [0,18])for(let u of [q(0),q(1,4),q(-1,4)]){
 add(0,s,s,q(0),p2(le).mul(sg),u,'linear');}
 for(let v of [rs[(si+1)%rs.length],s.add(p2(-82))])for(let sg of [-1,1])for(let u of [q(0),q(1,4),q(-1,4)])add(1,s,v,q(0),q(sg),u,'real pair');
 for(let h of [p2(-41),p2(-162)])for(let sg of [-1,1])for(let u of [q(0),q(1,4),q(-1,4)])add(2,s,s,h,q(sg),u,'conjugate');
 }
 add(0,rs[0],rs[0],q(0),q(1),q(3,8),'exact crossing A');add(0,rs[0],rs[0],q(0),crossL,q(3,4),'exact crossing B');for(let sg of [-1,1])add(3,rs[0],rs[0],q(0),q(sg,3),q(1,4),'constant');
 return L}
function typeF(Z,p){let t1=p.x.mul(Z.u).mul(-2),t2=p.x.pow(2),a1=t1.abs(),a2=t2.abs(),f=t1.add(t2);
 if(t1.sign()!==0&&max(a1,a2).cmp(min(a1,a2).mul(dom))<0){return {exception:true,f}}
 let a=a1.cmp(a2)>0?1:2,A=a===1?Z.u.mul(-2):q(1),D=A.abs().mul(p.x.pow(a));assert(f.sign()===A.sign()&&f.abs().cmp(D.div(2))>=0&&f.abs().cmp(D.mul(2))<=0,'f dominant');C.dominant++;return {a,A:A.abs(),f,fs:f.sign(),id:[a,f.sign(),p.x.sub(Z.u).sign()].join(',')}}
function typeG(Z,p){let t=p.y,den=q(1).add(t.pow(2)),g=Z.A.add(Z.B.mul(t)).add(Z.D.mul(t.pow(2))).div(den);
 if(!Z.roots.length){return {constant:true,g,e:0,B:g.abs(),d:q(1),id:'constant',si:-1,gs:g.sign()}}
 let root=Z.roots.map((R,i)=>({R,i,d:t.sub(R.s).abs()})).sort((a,b)=>a.d.cmp(b.d)||a.i-b.i)[0],s=root.R.s,d=root.d;
 if(d.sign()===0)return {rootColumn:true,g,s};
 let e=0,B=Z.lambda.abs(),bits=[];
 for(let R of Z.roots){let rho=max(s.sub(R.s).abs(),R.h);if(d.cmp(rho)>=0){e++;bits.push(1)}else{B=B.mul(rho);bits.push(0)}
  let dr=t.sub(R.s).abs(),m=max(d,rho),true2=dr.pow(2).add(R.h.pow(2));assert(true2.cmp(m.pow(2).div(4))>=0&&true2.cmp(m.pow(2).mul(9))<=0,'factor geometry');C.factor++}
 let app=B.mul(d.pow(e));assert(g.abs().cmp(app.div(8))>=0&&g.abs().cmp(app.mul(9))<=0,'g approx');
 let deriv=Z.B.add(Z.D.sub(Z.A).mul(t).mul(2)).sub(Z.B.mul(t.pow(2)));
 let vertexSide=Z.B.sign()===0?0:t.sub(Z.D.sub(Z.A).div(Z.B)).sign();
 if(deriv.sign()===0)return {exception:true,g,s};
 let side=t.sub(s).sign(),orient=deriv.sign();
 return {g,s,d,e,B,side,orient,id:[root.i,side,bits.join(''),g.sign(),orient,vertexSide].join(','),gs:g.sign()}}
function power(Z,p){let h=Z.A.add(Z.B.mul(p.y)).add(Z.D.mul(p.y.pow(2))).div(q(1).add(p.y.pow(2))),f=p.x.pow(2).sub(Z.u.mul(p.x).mul(2)),P=f.add(h);
 let actual=p.x.sub(Z.u).pow(2).add(p.cos.sub(Z.v).pow(2)).add(p.sin.sub(Z.w).pow(2)).sub(Z.r2);assert(P.eq(actual),'literal sphere');C.literal++;return actual}
function testStock(S){let {P,rs}=S,Qbank=genQueries(rs),ns=P.length;let cache=new Map(),lowEvents=new Map(),highEvents=new Map(),compMap=new Map(),out={name:S.name,labels:ns,queries:Qbank.length,groups:0,pairs:0,maxSwitch:0,highEvents:0,lowEvents:0};
 function count(y,k,g){let idx=gridIdx(y,k,g).toString(),key=[k,g,idx].join('/');if(!cache.has(key))cache.set(key,P.filter(p=>gridIdx(p.y,k,g).toString()===idx).length);return cache.get(key)}
 for(let [qi,Z] of Qbank.entries()){Z.powers=P.map(p=>power(Z,p).sign());Z.trace=Z.powers.map(v=>v<0);let pieces=new Map(),high=new Map();
 for(let p of P){let tr=Z.trace[p.id],f=typeF(Z,p),g=typeG(Z,p);if(tr)C.hit++;if(Z.powers[p.id]!==0)C.strict++;
 if(f.exception){C.exceptionX++;continue}if(g.rootColumn){C.rootColumn++;continue}if(g.exception){C.exceptionY++;continue}
 if(f.fs===g.gs||g.gs===0){assert(tr===(f.fs<0&&g.gs<=0||f.fs<=0&&g.gs<0),'equal sign');continue}
 let F=f.A.mul(p.x.pow(f.a)),G=g.B.mul(g.d.pow(g.e)),v=F.div(G);
 if(v.cmp(ratio)>0||v.cmp(q(1,ratio))<0){assert(tr===(v.cmp(ratio)>0?f.fs<0:g.gs<0),'far sign');C.far++;C.triangleChecks++;continue}
 if(!tr)continue;C.uncertain++;if(g.e===0){C.constantRows++;continue}
 let j=flog(q(1).div(g.d)),gd=[0,1].find(a=>sameCell(g.s,p.y,j-Bgrid,a));assert(gd!==undefined,'two grids cover');assert(!sameCell(g.s,p.y,j+Bgrid,gd),'fine distinct');
 let nc=count(g.s,j-Bgrid,gd),nd=count(g.s,j+Bgrid,gd),ny=count(p.y,j+Bgrid,gd);assert(nc>=1&&nd+ny<=nc,'coarse population');
 let key=[g.s.str(),gd];if(nd*(2**KL)<nc){C.high++;let k=qi+'|'+key.join('/');if(!highEvents.has(k))highEvents.set(k,new Map());highEvents.get(k).set(j,{nc,nd});continue}
 C.low++;assert(ny*(2**KL)<=nc*(2**KL-1),'point drop');
 let kE=p.id+'|'+gd;if(!lowEvents.has(kE))lowEvents.set(kE,new Map());lowEvents.get(kE).set(j,{nc,ny});
 let ell=Math.floor(flog(f.A.div(g.B))/g.e),nu=f.a/g.e,k=Math.floor(-ell-nu*p.exp)+Bmark,dist=g.d.mul(p2(k));assert(dist.cmp(16)>=0&&dist.cmp(p2(22))<=0,'root cell scale');assert(!sameCell(g.s,p.y,k,gd),'root occurrence separated');C.lowCell++;
 assert(Math.abs(j+ell+nu*p.exp)<=8,'constant shift candidates');
 let group=[nu,ell,gd,g.side,g.orient].join('/'),component=[group,f.id,g.id].join('|');if(!pieces.has(component))pieces.set(component,{qi,Z,group,s:g.s,marks:[],gd});let obj=pieces.get(component);assert(obj.s.eq(g.s),'one root per piece');obj.marks.push({p,k,gd,idx:gridIdx(g.s,k,gd),d:g.d});
 }
 for(let obj of pieces.values())if(obj.marks.length){if(!compMap.has(obj.group))compMap.set(obj.group,[]);compMap.get(obj.group).push(obj)}
 }
 for(let ev of highEvents.values()){out.highEvents+=ev.size;for(let rem=0;rem<2*Bgrid;rem++){let a=[...ev].filter(([j])=>((j%(2*Bgrid))+(2*Bgrid))%(2*Bgrid)===rem).sort((a,b)=>a[0]-b[0]);let prev=ns;for(let [j,x] of a){assert(x.nc<=prev&&x.nd*(2**KL)<x.nc,'high telescope');prev=x.nd;C.highTel++}assert(a.length<=Math.ceil(Math.log2(ns)/KL)+1,'high count')}}
 for(let ev of lowEvents.values()){out.lowEvents+=ev.size;for(let rem=0;rem<2*Bgrid;rem++){let a=[...ev].filter(([j])=>((j%(2*Bgrid))+(2*Bgrid))%(2*Bgrid)===rem).sort((a,b)=>a[0]-b[0]);let prev=ns;for(let [j,x] of a){assert(x.nc<=prev&&x.ny*(2**KL)<=x.nc*(2**KL-1),'low telescope');prev=x.ny;C.lowTel++}assert(a.length<=Math.ceil(Math.log(ns)/(-Math.log(1-2**(-KL))))+1,'low count')}}
 out.groups=compMap.size;
 for(let arr of compMap.values())for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++){let a=arr[i],b=arr[j];if(a.qi===b.qi)continue;C.commonPair++;out.pairs++;let W=[];
  for(let [first,other,tag] of [[a,b,0],[b,a,1]])for(let m of first.marks){if(gridIdx(other.s,m.k,m.gd)!==m.idx)continue;C.commonMark++;let dist=m.p.y.sub(other.s).abs().mul(p2(m.k));assert(dist.cmp(15)>=0&&dist.cmp(p2(23))<=0,'other root scale');C.rootDistances++;if(!other.Z.trace[m.p.id])W.push({k:m.k,p:m.p,tag})}
  W.sort((a,b)=>a.k-b.k||a.p.y.cmp(b.p.y)||a.p.id-b.p.id);let changes=0;for(let h=1;h<W.length;h++)if(W[h].tag!==W[h-1].tag)changes++;if(W.some(w=>w.tag===0)&&W.some(w=>w.tag===1))C.privatePair++;C.privateSwitch+=changes;out.maxSwitch=Math.max(out.maxSwitch,changes);assert(changes<=64,'private alternation control')
 }
 return out;
}
let O=stocks.map(testStock);let result={checks:C,stocks:O};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;