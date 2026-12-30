"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


let result={surfaces:[],stockSites:0,queryCount:0,ellipses:0,parabolic:0,hyperbolic:0,linearPerturb:0,actualPowerSigns:0,exactHalfMarginChecks:0,coefficientChecks:0,exactSurfaceChecks:0,centerRadiusTolerance:0,commonInteriorChecks:0,strictHitTests:0,strictMissTests:0};
let P=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)P.push(v(x,y));P.push(v(q(1,7),q(2,5)),v(q(-3,7),q(5,11)),v(q(13,17),q(-8,9)));
const fQ=(Q,p)=>Q.A.mul(p[0].pow(2)).add(Q.B.mul(p[1].pow(2))).add(Q.L.mul(p[0])).add(Q.M.mul(p[1])).add(Q.C);
let tests=[];function addQ(A0,B0,L0,M0,C0){let A1=q(A0),B1=q(B0),L=q(L0),M=q(M0),C=q(C0),Q={A:A1,B:B1,L,M,C};if(P.some(p=>fQ(Q,p).eq(0))){for(let j=1;j<=100;j++){Q.C=C.add(q(j,1009));if(P.every(p=>!fQ(Q,p).eq(0)))break}}assert(P.every(p=>!fQ(Q,p).eq(0)),'strict original');let orig=P.map(p=>fQ(Q,p).cmp(0));if(orig.every(x=>x===orig[0]))return;
 if(B1.eq(0)){Q.B=q(1,1n<<40n);assert(P.every((p,i)=>fQ(Q,p).cmp(0)===orig[i]),'zero coefficient perturb');result.linearPerturb++}
 Q.orig=orig;tests.push(Q);if(A1.cmp(0)>0&&B1.cmp(0)>0)result.ellipses++;else if(A1.cmp(0)<0)result.hyperbolic++;else if(A1.eq(0))result.parabolic++}
for(let A of [-7,-2,0,q(1,4),1,4,32,1048576])for(let B of [0,q(1,8),1,7])for(let k=0;k<3;k++)addQ(A,B,q(k-1,5),q(1+k,3),q(-1-k,2));
for(let A of [q(1,2),q(1),q(3)])for(let B of [q(1,2),q(1),q(3)])addQ(q(1).div(A.pow(2)),q(1).div(B.pow(2)),q(-2).div(A),q(-2).div(B),q(1));
function graph(k1,k2,x,y){return [x,y,k1.mul(x.pow(2)).add(k2.mul(y.pow(2))).div(2).add(x.pow(3).mul(q(1,7))).sub(x.pow(2).mul(y).div(11)).add(y.pow(4).div(13))]}
function graphF(k1,k2){return {name:'graph_'+k1.str()+'_'+k2.str(),k1,k2,point:(x,y)=>graph(k1,k2,x,y),check:(p)=>p[2].eq(graph(k1,k2,p[0],p[1])[2])}}
function cyl(a){return {name:'cylinder_'+a.str(),k1:q(1).div(a),k2:q(0),point:(X,Y)=>{let s=X.div(a.mul(2)),d=q(1).add(s.pow(2));return [a.mul(2).mul(s).div(d),Y,a.mul(2).mul(s.pow(2)).div(d)]},check:p=>p[0].pow(2).add(p[2].sub(a).pow(2)).eq(a.pow(2))}}
function ell(a,b,c){return {name:'ellipsoid_'+a.str()+'_'+b.str()+'_'+c.str(),k1:c.div(a.pow(2)),k2:c.div(b.pow(2)),point:(X,Y)=>{let s=X.div(a.mul(2)),t=Y.div(b.mul(2)),st=s.pow(2).add(t.pow(2)),d=q(1).add(st);return [a.mul(2).mul(s).div(d),b.mul(2).mul(t).div(d),c.mul(2).mul(st).div(d)]},check:p=>p[0].div(a).pow(2).add(p[1].div(b).pow(2)).add(p[2].sub(c).div(c).pow(2)).eq(1)}}
function run(S,tol){let {k1,k2}=S,T0=q(1).div(k1),d0=tol.cmp(T0.div(8))<0?tol.div(4):T0.div(32),alpha=q(1),Ts;
 for(let i=0;i<512;i++){Ts=tests.map(Q=>{let r=Q.A.div(Q.B),d=alpha.pow(2).mul(k1).sub(r.mul(k2));return d.eq(0)?null:alpha.pow(2).sub(r).div(d)});if(Ts.every(T=>T!==null&&T.cmp(0)>0&&T.sub(T0).abs().cmp(d0)<0&&q(1).sub(T.mul(k2)).cmp(0)>0))break;alpha=alpha.mul(2)}
 assert(Ts.every(T=>T!==null&&T.sub(T0).abs().cmp(d0)<0),'focal parameters');let Z=Ts.map((T,i)=>q(1).sub(T.mul(k2)).div(tests[i].B));for(let j=0;j<tests.length;j++){assert(alpha.pow(2).mul(q(1).sub(Ts[j].mul(k1))).eq(Z[j].mul(tests[j].A)));assert(q(1).sub(Ts[j].mul(k2)).eq(Z[j].mul(tests[j].B)));assert(Z[j].cmp(0)>0);result.coefficientChecks+=3}
 let eps=q(1),bits=0,ps,cs,Rs;const c0=v(0,0,T0);
 for(let attempt=0;attempt<256;attempt++,eps=eps.div(256),bits+=8){ps=P.map(p=>S.point(eps.mul(alpha).mul(p[0]),eps.mul(p[1])));cs=tests.map((Q,j)=>v(eps.mul(Z[j]).mul(Q.L).neg().div(alpha.mul(2)),eps.mul(Z[j]).mul(Q.M).neg().div(2),Ts[j]));Rs=cs.map((c,j)=>norm(c).sub(eps.pow(2).mul(Z[j]).mul(tests[j].C)));if(ps.some(p=>norm(p).cmp(tol.pow(2))>=0))continue;
 if(cs.some((c,j)=>d2(c,c0).cmp(tol.pow(2))>=0||Rs[j].cmp(0)<=0||Rs[j].cmp(T0.sub(tol).pow(2))<=0||Rs[j].cmp(T0.add(tol).pow(2))>=0||d2(c,c0).cmp(Rs[j])>=0))continue;
 let good=true;for(let j=0;j<tests.length&&good;j++)for(let i=0;i<P.length;i++){let g=d2(ps[i],cs[j]).sub(Rs[j]).div(eps.pow(2)),m=Z[j].mul(fQ(tests[j],P[i]));if(g.sub(m).abs().mul(2).cmp(m.abs())>=0){good=false;break}}if(good)break}
 assert(bits<2048,'finite exact convergence');assert(ps.every(p=>norm(p).cmp(tol.pow(2))<0),'tiny patch');for(let p of ps){assert(S.check(p),'exact prescribed surface');result.exactSurfaceChecks++}
 for(let j=0;j<tests.length;j++){let Q=tests[j],c=cs[j],R2=Rs[j];assert(d2(c,c0).cmp(tol.pow(2))<0&&R2.cmp(T0.sub(tol).pow(2))>0&&R2.cmp(T0.add(tol).pow(2))<0,'focal tolerance');result.centerRadiusTolerance++;assert(d2(c,c0).cmp(R2)<0,'common focal point strict');result.commonInteriorChecks++;
 for(let i=0;i<P.length;i++){let g=d2(ps[i],c).sub(R2),m=Z[j].mul(fQ(Q,P[i]));assert(g.cmp(0)===Q.orig[i],'actual strict ball trace');assert(g.div(eps.pow(2)).sub(m).abs().mul(2).cmp(m.abs())<0,'half margin');result.actualPowerSigns++;result.exactHalfMarginChecks++;if(g.cmp(0)<0)result.strictHitTests++;else result.strictMissTests++}}
 result.stockSites+=P.length;result.queryCount+=tests.length;result.surfaces.push({name:S.name,tolerance:tol.str(),alphaPower2:alpha.a.toString(2).length-1,epsilonPower2:bits,actualLabels:ps.length,queries:tests.length});
}
run(graphF(q(2),q(0)),q(1,1000));run(graphF(q(2),q(-3)),q(1,1n<<50n));run(graphF(q(1),q(1).sub(q(1,1n<<80n))),q(1,1n<<20n));run(cyl(q(1,2)),q(1,1000));run(ell(q(1),q(2),q(3)),q(1,1000));run(ell(q(1),q(1).add(q(1,1n<<80n)),q(1)),q(1,1n<<40n));
assert(result.strictHitTests>0&&result.strictMissTests>0&&result.hyperbolic>0&&result.parabolic>0&&result.ellipses>0);
console.log(JSON.stringify(result,null,2));
