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

const ck=assert,kap=q(1,16);
function V(t){let D=q(1).add(t.pow(2));return [q(1).sub(t.pow(2)).div(D),t.mul(2).div(D)]}
let C={gap:0,proportional:0,smallGap:0,largeGap:0,noRelevant:0,rootSmall:0,rootRelevant:0,rootHugeNear:0,rootHugeMid:0,rootOutside:0,rootExact:0,distClose:0,distFar:0,intDeep:0,intSubset:0,extDeep:0,extSubset:0,clip:0,literal:0,ballDeep:0,ballSubset:0};
let stocks=[];
for(let [tag,exps] of [['giant-mixed-gaps',[-30,-1400,-300,-5000,-80,-2100,-400,-5000,-16,-1200]],['giant-reversed-and-repeated',[-4000,-20,-4000,-240,-1400,-80,-1600,-200,-3000,-45]],['no-relevant-scale-fixture',[-20,-20,-3500,-3500,-20,-3500,-20,-3500]]]){
 let y=q(1,7),Y=[y];for(let e of exps){y=y.add(p2(e));Y.push(y)}
 let P=Y.map((y,i)=>({y,u:p2(-24*((i*7)%Y.length)),ix:i}));
 for(let i=0;i<3;i++)P.push({y:Y[2],u:p2(-48*i),ix:2});
 stocks.push({tag,P,Y,gaps:exps.map(p2)});
}
function makeCompressed(S){let {P,Y,gaps}=S,m=P.reduce((a,p)=>min(a,p.u),q(1)),n=P.length,T=q(3200*n).div(m);
 let distinct=[...new Map(gaps.map(g=>[g.str(),g])).values()].sort((a,b)=>a.cmp(b)),map=new Map(),prev=null,w=q(1);
 for(let g of distinct){if(prev)w=w.mul(min(g.div(prev),T));map.set(g.str(),w);prev=g;C.gap++}
 let G=gaps.map(g=>map.get(g.str())),total=G.reduce((a,b)=>a.add(b),q(0));G=G.map(g=>g.div(total));let yp=[q(0)];for(let g of G)yp.push(yp.at(-1).add(g));let P2=P.map(p=>({...p,yp:yp[p.ix],x:p.u.pow(2),vp:V(yp[p.ix].div(4))}));return {...S,P2,m,n,T,G,yp};
}
function chooseScale(S,c){let {gaps,G,m,n}=S,lo=c.mul(m).div(100*n),hi=c.mul(16),inside=gaps.map((g,i)=>({g,i,gp:G[i]})).filter(x=>x.g.cmp(lo)>=0&&x.g.cmp(hi)<=0),below=gaps.map((g,i)=>({g,i,gp:G[i]})).filter(x=>x.g.cmp(lo)<0).sort((a,b)=>b.g.cmp(a.g)),above=gaps.map((g,i)=>({g,i,gp:G[i]})).filter(x=>x.g.cmp(hi)>0).sort((a,b)=>a.g.cmp(b.g));let lam;
 if(inside.length)lam=inside[0].gp.div(inside[0].g);else{C.noRelevant++;lam=below.length?below[0].gp.div(lo):above.length?above[0].gp.div(hi):q(1);if(above.length)ck(lam.cmp(above[0].gp.div(hi))<=0,'scale feasible')}
 for(let x of inside){ck(x.gp.eq(x.g.mul(lam)),'proportional relevant gaps');C.proportional++}
 for(let x of below){ck(x.gp.cmp(lo.mul(lam))<=0,'small gap bound');C.smallGap++}
 for(let x of above){ck(x.gp.cmp(hi.mul(lam))>=0,'big gap bound');C.largeGap++}
 return {lo,hi,lam}
}
function mapRoot(S,s,c,sc){let {Y,yp,gaps,G}=S,{lo,hi,lam}=sc;
 if(s.cmp(Y[0])<0){C.rootOutside++;return yp[0].add(s.sub(Y[0]).mul(lam))}
 if(s.cmp(Y.at(-1))>0){C.rootOutside++;return yp.at(-1).add(s.sub(Y.at(-1)).mul(lam))}
 let k=Y.findIndex(y=>y.eq(s));if(k>=0){C.rootExact++;return yp[k]}
 k=Y.findIndex((y,i)=>i<Y.length-1&&s.cmp(y)>0&&s.cmp(Y[i+1])<0);ck(k>=0,'root gap');
 let g=gaps[k],gp=G[k],d=s.sub(Y[k]),e=Y[k+1].sub(s);
 if(g.cmp(lo)<0){C.rootSmall++;return yp[k].add(gp.mul(d.div(g)))}
 if(g.cmp(hi)<=0){C.rootRelevant++;return yp[k].add(d.mul(lam))}
 if(min(d,e).cmp(c.mul(4))<=0){C.rootHugeNear++;return d.cmp(e)<=0?yp[k].add(d.mul(lam)):yp[k+1].sub(e.mul(lam))}
 C.rootHugeMid++;return yp[k].add(gp.div(2));
}
let out=[];
for(let S0 of stocks){let S=makeCompressed(S0),{Y,gaps,P2,m,G}=S,local={tag:S.tag,labels:S.n,queries:0,deep:0,ball:0,compressedLogSpread:flog(max(...G).div(min(...G)))};
 for(let c of [p2(-5200),p2(-4100),p2(-1700),p2(-800),p2(-230),p2(-45),q(1),p2(80)]){
   let sc=chooseScale(S,c),{lam}=sc,centers=[Y[0],Y.at(-1),Y[3],Y[2].add(gaps[2].div(2)),Y[2].add(c.div(16)),Y[0].sub(c.div(16)),Y[1].add(gaps[1].div(2))];
   for(let s of centers){local.queries++;let sp=mapRoot(S,s,c,sc),A=q(1).div(2),cs=c.mul(lam),ts=sp.div(4),rho=q(1).add(ts.pow(2)).div(kap.pow(2).mul(cs.pow(2)).mul(4)),R2=A.pow(2).add(q(1).sub(rho).pow(2)),sv=V(ts);
    for(let p of P2){let d=p.y.sub(s).abs(),dp=p.yp.sub(sp).abs().div(lam),w=c.mul(p.u),err=c.mul(m).div(100);
      ck(p.y.sub(s).sign()===p.yp.sub(sp).sign(),'angular side retained');
      if(d.cmp(c.mul(4))>=0&&dp.cmp(c.mul(4))>=0)C.distFar++;else{ck(d.sub(dp).abs().cmp(err)<=0,'distance additive error');C.distClose++}
      if(d.cmp(w.div(8))<=0){ck(dp.cmp(w.div(2))<0,'deep interior preserved');C.intDeep++}
      if(dp.cmp(w.div(2))<0){ck(d.cmp(w)<0,'interior subtrace');C.intSubset++}
      if(d.cmp(w.mul(4))>=0){ck(dp.cmp(w.mul(2))>0,'far exterior preserved');C.extDeep++}
      if(dp.cmp(w.mul(2))>0){ck(d.cmp(w)>0,'exterior subtrace');C.extSubset++}
      for(let [l,r] of [[0,2],[1,6],[4,Y.length-1]]){let o=p.y.cmp(Y[l])>=0&&p.y.cmp(Y[r])<=0,t=p.yp.cmp(S.yp[l])>=0&&p.yp.cmp(S.yp[r])<=0;ck(o===t,'angular cutoff retained');C.clip++}
      // use a=1 for the dynamic-ball subtrace; exact direct powers are sampled across all slopes
      let pow=p.x.pow(2).sub(p.x).add(q(1).sub(p.vp[0].mul(sv[0]).add(p.vp[1].mul(sv[1]))).mul(rho).mul(2));
      if((local.queries+p.ix)%13===0){let literal=p.x.sub(A).pow(2).add(p.vp[0].sub(rho.mul(sv[0])).pow(2)).add(p.vp[1].sub(rho.mul(sv[1])).pow(2)).sub(R2);ck(literal.eq(pow),'compressed actual ball');C.literal++}
      if(pow.sign()<0){ck(d.cmp(w)<0&&p.u.cmp(1)<0,'ball contained in dynamic query');C.ballSubset++;local.ball++}
      if(p.u.cmp(q(1,2))<=0&&d.cmp(w.div(8))<=0){ck(pow.sign()<0,'ball contains deep mark');C.ballDeep++;local.deep++}
    }
   }
 }out.push(local)
}
ck(C.noRelevant&&C.rootHugeNear&&C.rootHugeMid&&C.rootSmall&&C.distFar&&C.ballDeep&&C.ballSubset&&C.extDeep,'nonvacuous every regime');
let result={checks:C,stocks:out};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;