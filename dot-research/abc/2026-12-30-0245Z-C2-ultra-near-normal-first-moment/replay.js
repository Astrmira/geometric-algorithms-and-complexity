"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));

function circle(t){let den=q(1).add(t.pow(2));return {rad:t.mul(2).div(den),z:q(1).sub(t.pow(2)).div(den)}}
function U(v0,v1){let d=q(1).add(v0.pow(2)).add(v1.pow(2));return v(q(1).sub(v0.pow(2)).sub(v1.pow(2)).div(d),v0.mul(2).div(d),v1.mul(2).div(d))}
function inv(y){let D=q(1).sub(y[3]);A(D.cmp(0)>0,'nonpole actual sphere site');return y.slice(0,3).map(c=>c.div(D))}
function floor(x){let n=x.a/x.b;if(x.a<0n&&x.a%x.b!==0n)n--;return n}
let tubeChecks=0,tubePatchChecks=0,tubeBanks=[];
for(let L of [4,8,16,32,80,200]){
 let d=dyad(L),w=d.pow(2).mul(2),P=[];for(let j=-8;j<=8;j++){let a=circle(d.mul(q(j,8))),x=v(a.rad,0,0,a.z);A(norm(x).eq(1)&&q(1).sub(x[3]).cmp(w)<=0,'actual sphere site in radius O(sqrt residual) tangent line tube');tubeChecks++;P.push(x);}
 for(let a of P)for(let b of P){A(d2(a,b).cmp(d.pow(2).mul(16))<=0,'tangent line tube patch diameter O(delta^(1/4))');tubePatchChecks++}
 tubeBanks.push({L,n:P.length});
}
let farBanks=[],farSphereChecks=0,farHeightChecks=0,radialIdentityChecks=0,farLipschitzChecks=0,farSecantChecks=0,farSignChecks=0,farActualBallChecks=0,farBoxPairChecks=0,farNonzeroErrorChecks=0;
for(let L of [8,16,24,40,80])for(let mode=0;mode<2;mode++){
 let d=dyad(L),delta=d.pow(4),gamma=delta,lat=mode===0?q(1,2):dyad(L/2),rZ=circle(lat),r0=rZ.rad,z0=rZ.z,x0=v(r0,0,0,z0);
 A(q(1).sub(z0).cmp(d.pow(2).mul(16))>0&&r0.cmp(d.mul(16))>0,'actual far section radius versus patch diameter');
 let alpha=gamma.mul(r0).div(d.pow(2)).div(4),L0=d.mul(32).div(r0),cell=gamma.div(alpha.mul(L0).mul(128)),stock=[];
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=0;k<5;k++){
  let s=d.div(r0).div(4),u0=s.mul(q(i,2).add(q(k-2,4096))),u1=s.mul(q(j,2).add(q((k%3)-1,4096))),v0=U(u0,u1),zS=circle(lat.add(delta.mul(q(k-2,64)))),x=v(v0[0].mul(zS.rad),v0[1].mul(zS.rad),v0[2].mul(zS.rad),zS.z);
  A(norm(x).eq(1),'true rational S3 site on radial graph');farSphereChecks++;
  A(x[3].sub(z0).abs().cmp(delta)<=0&&d2(x,x0).cmp(d.pow(2).mul(4))<=0,'actual small height residual and patch diameter');
  let H=v(x[1],x[2],x[3].sub(z0).div(r0)),g=x[0].sub(r0).add(z0.mul(H[2]));
  A(g.eq(d2(x,x0).div(r0.mul(-2))),'exact radial graph affine tangent residual identity');
  radialIdentityChecks++;farHeightChecks++;stock.push({x,H,g,key:H.map(t=>floor(t.div(cell)).toString()).join('/')});
 }
 for(let i=0;i<stock.length;i++)for(let j=0;j<i;j++){let a=stock[i],b=stock[j];A(a.g.sub(b.g).pow(2).cmp(L0.pow(2).mul(d2(a.H,b.H)))<=0,'actual far-section residual graph Lipschitz bound at chosen scale');farLipschitzChecks++}
 let groups=new Map();for(let a of stock){if(!groups.has(a.key))groups.set(a.key,[]);groups.get(a.key).push(a)}
 let GG=[...groups.values()],pScores=[];
 // Positive inside arbitrary affine S3 scores, horizontal amplitude <=alpha.
 let n=v(alpha.mul(q(3,5)),alpha.mul(q(4,5)),0,q(1,2));A(norm(n).cmp(1)<=0&&norm(n.slice(0,3)).eq(alpha.pow(2)),'normal coefficient and horizontal magnitude correct');
 let vals=stock.map(s=>dot(n,s.x)).sort((a,b)=>a.cmp(b));
 for(let k of [2,7,12,20,30]){let lo=vals[stock.length-k-1],hi=vals[stock.length-k];if(hi.sub(lo).cmp(gamma.mul(2))>=0)pScores.push(lo.add(hi).div(2));}
 for(let i=0;i<GG.length;i++)for(let j=i;j<GG.length;j++){
   let a=GG[i][0],b=GG[j][0],dh=sub(b.H,a.H),den=norm(dh),grad=den.eq(0)?v(0,0,0):scale(dh,b.g.sub(a.g).div(den));A(norm(grad).cmp(L0.pow(2))<=0,'actual pair-box secant gradient bound');farBoxPairChecks++;
   let lists=i===j?GG[i]:[...GG[i],...GG[j]];
   for(let x of lists){let fit=a.g.add(dot(grad,sub(x.H,a.H))),err=fit.sub(x.g);A(err.mul(alpha).abs().cmp(gamma.div(4))<=0,'exact two-box affine interpolation preserves original gamma tests');farSecantChecks++;if(!err.eq(0))farNonzeroErrorChecks++;
    for(let k of pScores){let sc=dot(n,x.x).sub(k),ap=sc.add(err.mul(n[0]));A(sc.abs().cmp(gamma)>=0&&(sc.cmp(0)===ap.cmp(0)),'actual strict cap score preserved by local 3D secant projection');farSignChecks++;
      if(k.sub(n[3]).cmp(0)>0){let denom=k.sub(n[3]),c=scale(n.slice(0,3),q(1).div(denom)),b2=norm(c).sub(k.add(n[3]).div(denom)),p=inv(x.x);let pw=d2(p,c).sub(b2);A(b2.cmp(0)>0&&pw.cmp(0)===-sc.cmp(0),'true ordinary inside-ball sign for far section cap');farActualBallChecks++}
    }
   }
 }
 farBanks.push({L,mode,sites:stock.length,boxes:GG.length,capScores:pScores.length,collapsedRadiusBits:bitlen(r0.b)});
}
function bitlen(x){return abs(x).toString(2).length}
let nearBanks=[],nearSphereChecks=0,nearDropChecks=0,nearMarginChecks=0,nearSignChecks=0,nearNonzeroErrorChecks=0,nearPhysicalPowerChecks=0;
for(let L of [8,16,24,40,80,120]){
 let d=dyad(L),delta=d.pow(4),gamma=delta,lat=d,z0=circle(lat).z,alpha=gamma.div(d).mul(4),stock=[];
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
  let U0=U(q(i,16),q(j,16)),zS=circle(lat.add(delta.mul(q(i+j,128)))),x=v(...scale(U0,zS.rad),zS.z);
  A(norm(x).eq(1)&&x[3].sub(z0).abs().cmp(delta)<=0,'actual near-pole S3 sites height residual');nearSphereChecks++;
  A(norm(x.slice(0,3)).cmp(d.pow(2).mul(9))<=0,'actual horizontal norm <=3 delta^(1/4) on collapsed section');stock.push(x);
 }
 let [co,si]=[q(1).sub(q(1,128).pow(2)).div(q(1).add(q(1,128).pow(2))),q(1,64).div(q(1).add(q(1,128).pow(2)))],e=v(si,co,0,0),a=v(alpha,0,0,0),n=v(alpha,0,0,q(1,2));
 A(norm(e).eq(1)&&norm(n).cmp(1)<=0,'unit near-perpendicular horizontal dropped direction');
 let vals=stock.map(x=>dot(n,x)).sort((a,b)=>a.cmp(b)),ks=[];for(let k of [3,6,12,20,30,40]){let lo=vals[stock.length-k-1],hi=vals[stock.length-k];if(hi.sub(lo).cmp(gamma.mul(2))>=0)ks.push(lo.add(hi).div(2));}
 for(let x of stock){let err=dot(a,e).mul(dot(e,x));A(err.abs().cmp(gamma.div(4))<=0,'actual horizontal coordinate deletion score error');nearDropChecks++;if(!err.eq(0))nearNonzeroErrorChecks++;
  for(let k of ks){let sc=dot(n,x).sub(k);A(sc.abs().cmp(gamma)>=0,'actual strict near-normal cap margin');nearMarginChecks++;A(sc.cmp(0)===sc.sub(err).cmp(0),'real separated cap signs preserved by horizontal drop');nearSignChecks++;
    if(k.sub(n[3]).cmp(0)>0){let denom=k.sub(n[3]),c=scale(n.slice(0,3),q(1).div(denom)),b2=norm(c).sub(k.add(n[3]).div(denom));A(b2.cmp(0)>0&&d2(inv(x),c).sub(b2).cmp(0)===-sc.cmp(0),'actual ordinary ball power');nearPhysicalPowerChecks++}
  }
 }
 nearBanks.push({L,sites:stock.length,actualSeparatedCaps:ks.length});
}
const result={tubeBanks,tubeChecks,tubePatchChecks,farBanks,farSphereChecks,farHeightChecks,radialIdentityChecks,farLipschitzChecks,farSecantChecks,farSignChecks,farActualBallChecks,farBoxPairChecks,farNonzeroErrorChecks,nearBanks,nearSphereChecks,nearDropChecks,nearMarginChecks,nearSignChecks,nearNonzeroErrorChecks,nearPhysicalPowerChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
