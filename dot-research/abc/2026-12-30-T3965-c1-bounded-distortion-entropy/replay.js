"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;



const A=assert,range=n=>Array.from({length:n},(_,i)=>i),ceilq=x=>x.a>=0n?(x.a+x.b-1n)/x.b:x.a/x.b,floorq=x=>-ceilq(x.neg()),pow2=k=>k>=0?q(1n<<B(k)):dyad(-k),floorLog2=x=>{A(x.cmp(0)>0,'positive log');let a=x.a.toString(2).length-x.b.toString(2).length;while(pow2(a).cmp(x)>0)a--;while(pow2(a+1).cmp(x)<=0)a++;return a},ceilLog2=x=>-floorLog2(q(1).div(x));
const fKey=(h,exp)=>floorq(h.div(pow2(exp))).toString(),mult=ns=>ns.reduce((a,n)=>n? a*B(n)**B(n):a,1n),min=(a,b)=>a.cmp(b)<=0?a:b,maxq=(a,b)=>a.cmp(b)>=0?a:b;
let R={banks:[],actualBalls:0,actualSigns:0,heightSpan:0,mixedLifts:0,mixedSigns:0,goodBlocks:0,nestedWindows:0,tailInequalities:0,leafEntropy:0,distortion:0,overlap:0};
function block(t,l,w){let r=l+w-1,L=t[r].sub(t[l]),G=l>0&&r<t.length-1?t[l].sub(t[l-1]).add(t[r+1].sub(t[r])).div(2):null;return {l,r,L,G}}
function partition(h,a,b,H){let F=new Map(),C=new Map();for(let v0 of h){let fk=fKey(v0,a),ck=fKey(v0,b);if(!F.has(fk))F.set(fk,0);F.set(fk,F.get(fk)+1);if(!C.has(ck))C.set(ck,new Map());let c=C.get(ck);c.set(fk,(c.get(fk)||0)+1);}
 let nc=[...C.values()].map(m=>[...m.values()].reduce((a,b)=>a+b,0)),tail=[...C.values()].reduce((s,c)=>s+[...c.values()].sort((a,b)=>b-a).slice(H).reduce((a,b)=>a+b,0),0),num=mult(nc),den=mult([...F.values()]);
 A(num>=den*B(H)**B(tail),'exact conditional entropy >= tail ln H');R.tailInequalities++;return {num,den,tail};}
let seed=419,rnd=k=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)%k};

for(let [K,widths,mode] of [[64,[2,8,32],"lacunary"],[128,[2,8,32,128],"irregular"],[256,[2,8,32,128],"lacunary"]]){
 let t=[q(0)];for(let j=1;j<K;j++){let v=0,n=j;while(n%2===0){n/=2;v++}let g=mode==="lacunary"?q(16n**B(v)):q(2+rnd(9));t.push(t[j-1].add(g));}
 let M=64,offset=range(M).map(i=>pow2(rnd(28)-5).mul(q(rnd(17)-8,8)).add(q(i,512))),lambda=range(M).map(i=>q(16+(i%9),16)),alpha=range(M).map(i=>q(i%5,16)),H=(i,j)=>offset[i].add(lambda[i].mul(t[j])).add(alpha[i].mul(t[j].div(q(1).add(t[j])))),Hcap=8,levels=[];
 for(let i=0;i<M;i++)for(let j=1;j<K;j++){let d=H(i,j).sub(H(i,j-1)),e=t[j].sub(t[j-1]);A(d.cmp(e)>=0&&d.cmp(e.mul(2))<=0,'actual monotone bounded-distortion adjacent gap');R.distortion++}
 for(let li=0;li<widths.length-1;li++){let w=widths[li],p=widths[li+1],rows=[];
 for(let l=0;l<K;l+=w){let J=block(t,l,w),pl=Math.floor(l/p)*p,P=block(t,pl,p),good=l>pl&&J.r<P.r;if(!good)continue;
 R.goodBlocks++;let a=floorLog2(J.L),b=Math.max(a,ceilLog2(J.L.add(J.G.mul(2)).mul(4))),pa=floorLog2(P.L);A(b<=pa+3,'constant exponent overlap to parent');R.nestedWindows++;rows.push({l,r:J.r,a,b});}
 levels.push(rows);
 }
 for(let leaf=0;leaf<K;leaf++){
 let heights=range(M).map(i=>H(i,leaf)),num=1n,den=1n,windows=[];
 for(let rows of levels){let J=rows.find(x=>x.l<=leaf&&leaf<=x.r);if(!J||J.b-J.a<=6)continue;let pe=partition(heights,J.a,J.b,Hcap);num*=pe.num;den*=pe.den;windows.push(J);}
 for(let J of windows)for(let k=J.a;k<J.b;k++){let mult0=windows.filter(W=>W.a<=k&&k<W.b).length;A(mult0<=2,'long windows overlap at most twice');R.overlap++}
 A(num<=B(M)**B(2*M)*den,'integer leaf entropy <=2lnM');R.leafEntropy++;
 }
 // Actual nonlinear fibres: H_i=h_i+t+alpha_i t/(1+t), adjacent distortion in [1,2].
 let far=t[K-1].mul(16).add(100),spread=mode==="lacunary"?q(1):q(1,64),mac=range(8).map(i=>v(i<4?q(0):far,q(i%4,64),spread.mul(q(i%4-1,4)))),HH=(i,j)=>mac[i][2].add(t[j]).add(spread.mul(q(i%3,8)).mul(t[j].div(q(1).add(t[j])))),point=(i,j)=>v(mac[i][0],mac[i][1],HH(i,j));
 for(let w of widths){if(w===K)continue;for(let l=w;l+w<K;l+=w){let J=block(t,l,w);
 for(let side of [0,1]){let ids=range(8).filter(i=>(i<4?0:1)===side),lo=ids.map(i=>HH(i,l)).reduce(min),hi=ids.map(i=>HH(i,J.r)).reduce(maxq),c=v(side?far:q(0),q(1,32),lo.add(hi).div(2)),radius=hi.sub(lo).div(2).add(q(1,8)).pow(2).add(q(1,16));
 for(let i=0;i<8;i++)for(let j=0;j<K;j++){let power=radius.sub(norm(sub(point(i,j),c))),hit=(i<4?0:1)===side&&l<=j&&j<=J.r;A(power.cmp(0)!==0&&(power.cmp(0)>0)===hit,'literal nonlinear full-block ball sign');R.actualSigns++;}
 R.actualBalls++;
 for(let ref of [l,Math.floor((l+J.r)/2),J.r]){
 let hs=ids.map(i=>HH(i,ref));A(hs.reduce(maxq).sub(hs.reduce(min)).cmp(J.L.add(J.G.mul(2)).mul(4))<0,'actual reference leaf coarse span bound');R.heightSpan++;
 let a=floorLog2(J.L),groups=new Map();for(let i=0;i<8;i++){let k=fKey(HH(i,ref),a);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i)}
 for(let inds of groups.values()){let H0=inds.map(i=>HH(i,l)).reduce(maxq);
 for(let i of inds){let p=point(i,l),q0=point(i,J.r),lambda0=H0.sub(p[2]).div(q0[2].sub(p[2])),lift=x=>v(...x,norm(x));A(lambda0.cmp(0)>=0&&lambda0.cmp(1)<=0,'bounded-distortion common height exists for each reference');
 let V=add(scale(lift(p),q(1).sub(lambda0)),scale(lift(q0),lambda0)),power=radius.sub(norm(c)).add(dot(scale(c,q(2)),V.slice(0,3))).sub(V[3]);A(V[2].eq(H0),'exact mixed common height');R.mixedLifts++;A((power.cmp(0)>0)===((i<4?0:1)===side)&&power.cmp(0)!==0,'nonlinear preserved full-block sign');R.mixedSigns++;
 }
 }
 }
 }}}
 R.banks.push({K,widths,mode,macroEntropyLabels:M,physicalMacroLabels:8});
}
if(typeof console!=="undefined")console.log(JSON.stringify(R,null,2));else text(JSON.stringify(R,null,2));