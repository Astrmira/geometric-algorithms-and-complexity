"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
const A=assert,range=n=>Array.from({length:n},(_,i)=>i),mx=a=>a.map(x=>x.abs()).reduce(max),pk=(a,b)=>a+","+b,mon=d=>{let r=[];for(let a=0;a<=d;a++)for(let b=0;b<=d-a;b++)r.push([a,b]);return r};
function pol(entries){let m=new Map();for(let [a,b,c] of entries){let k=pk(a,b);m.set(k,(m.get(k)??q(0)).add(c))}for(let [k,v]of m)if(v.eq(0))m.delete(k);return m}
function pmul(A0,B0){let rows=[];for(let [k,a]of A0)for(let [l,b]of B0){let i=k.split(",").map(Number),j=l.split(",").map(Number);rows.push([i[0]+j[0],i[1]+j[1],a.mul(b)])}return pol(rows)}
function pplus(A0,B0){let rows=[];for(let M of [A0,B0])for(let [k,c]of M){let [a,b]=k.split(",").map(Number);rows.push([a,b,c])}return pol(rows)}
function pval(P,x,y){let s=q(0);for(let [k,c]of P){let [a,b]=k.split(",").map(Number);s=s.add(c.mul(x.pow(a)).mul(y.pow(b)))}return s}
function pnorm(P){return mx([...P.values()])}
function solve(M,b){let n=b.length,W=M.map((r,i)=>[...r,b[i]]);for(let i=0;i<n;i++){let j=i;while(j<n&&W[j][i].eq(0))j++;A(j<n,"nonsingular fixed interpolation");[W[j],W[i]]=[W[i],W[j]];let z=W[i][i];for(let h=i;h<=n;h++)W[i][h]=W[i][h].div(z);for(let k=0;k<n;k++)if(k!==i){let t=W[k][i];for(let h=i;h<=n;h++)W[k][h]=W[k][h].sub(t.mul(W[i][h]))}}return W.map(r=>r[n])}

const out={queries:0,actualSigns:0,maxMiss:0,tailHits:0,ddChecks:0,forcedRightChecks:0,shallowPairs:0,rankChecks:0,farPairs:0,smallWindows:0,derivativeChecks:0,stripChecks:0,stripEx:0,ties:0,banks:[]};
const min=(a,b)=>a.cmp(b)<=0?a:b;
const f=(p,x)=>p.reduce((a,c,i)=>a.add(c.mul(x.pow(i))),q(0));
function fd(p,x,m){let z=q(0);for(let i=m;i<p.length;i++){let c=1;for(let k=0;k<m;k++)c*=i-k;z=z.add(p[i].mul(c).mul(x.pow(i-m)))}return z}
function fact(i){let z=1;for(let j=2;j<=i;j++)z*=j;return z}
function dd(p,ts){if(ts.length===1)return f(p,ts[0]);if(ts[0].eq(ts.at(-1)))return fd(p,ts[0],ts.length-1).div(fact(ts.length-1));return dd(p,ts.slice(1)).sub(dd(p,ts.slice(0,-1))).div(ts.at(-1).sub(ts[0]))}
function fl(x){return x.a>=0n?x.a/x.b:(x.a-x.b+1n)/x.b}
let seed=123456;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
function bank(P,pol,noise,w,force=false){
 let eps=w.pow(3),vals=P.map((t,i)=>f(pol,t).add(noise[i].mul(eps))),hit=vals.map(x=>x.cmp(0)>0);if(vals.some(z=>z.eq(0)))return false;
 let maxhit=hit.at(-1),tail=P.at(-1).sub(w.mul(20));out.queries++;out.actualSigns+=P.length;
 if(!maxhit)out.maxMiss++;
 for(let i=0;i<P.length;i++)if(hit[i]&&!maxhit&&P[i].cmp(tail)>=0)out.tailHits++;
 let hs=range(P.length).filter(i=>hit[i]);
 for(let rep=0;rep<150;rep++){
  if(hs.length<2)break;let i=hs[rand(hs.length)],j=hs[rand(hs.length)];if(i>j)[i,j]=[j,i];if(j<=i+1)continue;let k=i+1+rand(j-i-1);
  if(hit[k]||P[k].sub(P[i]).cmp(w.mul(20))<0||P[j].sub(P[k]).cmp(w.mul(20))<0)continue;
  let [a,t,b]=[P[i],P[k],P[j]],x=t.sub(a),y=b.sub(t),D2=dd(pol,[a,t,b]),D3=dd(pol,[a,t,b,b]),D3b=dd(pol,[t,b,b,b]),Z=dd(pol,[t,b,b]);
  A(D2.cmp(eps.mul(-2).div(x).div(y))>=0&&D3.cmp(q(1,6))>=0&&D3b.cmp(q(1,6))>=0&&Z.eq(D2.add(b.sub(a).mul(D3))));
  A(fd(pol,b,1).eq(dd(pol,[t,b]).add(y.mul(Z)))&&fd(pol,b,2).div(2).eq(Z.add(y.mul(D3b))));
  A(fd(pol,b,1).cmp(0)>0&&fd(pol,b,2).cmp(0)>0);out.ddChecks++;if(P[j].cmp(tail)<0){A(maxhit);out.forcedRightChecks++}
 }
 if(maxhit)return true;
 let outside=range(P.length).filter(i=>P[i].cmp(tail)<0);
 for(let rep=0;rep<4;rep++){
  let R=outside.filter(i=>rep===0||rand(rep+2)>0),hh=R.filter(i=>hit[i]),L=5+rep;if(hh.length>L)continue;
  let bins=new Map;for(let i of R){let key=fl(P[i].div(w));if(!bins.has(key))bins.set(key,[]);bins.get(key).push(i)}
  let K=[...bins.keys()].sort((a,b)=>a<b?-1:a>b?1:0),rk=new Map(K.map((z,i)=>[z,i]));
  for(let r=0;r<hh.length;r++)for(let s=r+1;s<hh.length;s++){
   let i=hh[r],j=hh[s],a=fl(P[i].div(w)),b=fl(P[j].div(w)),X=bins.get(a),Y=bins.get(b),dist=rk.get(b)-rk.get(a);out.shallowPairs++;
   A(dist<=L+46);out.rankChecks++;
   if(a===b||P[Y.at(-1)].sub(P[X[0]]).cmp(w.mul(1000000))<=0)continue;
   out.farPairs++;if(X.length<=L||Y.length<=L){out.smallWindows++;continue}
   let gap=P[Y[0]].sub(P[X.at(-1)]),d=gap.pow(2).div(100000),chosen=null;
   for(let [id,B] of [[i,X],[j,Y]]){let x=P[B[0]],y=P[B.at(-1)],loss=max(fd(pol,x,2).abs(),fd(pol,y,2).abs()).add(y.sub(x).mul(100)).mul(y.sub(x)),der=fd(pol,P[id],1);if(der.abs().sub(loss).cmp(d)>=0){chosen={id,B,der};break}}
   A(chosen!==null,"persistent derivative on actual far bins with >L labels");out.derivativeChecks++;
   let {id,B,der}=chosen,sg=der.cmp(0),ix=B.indexOf(id);if(sg>0?ix>=B.length-L:ix<L){out.stripEx++;continue}
   let anchor=P[sg>0?B[B.length-L-1]:B[L]],z=sg>0?anchor.sub(P[id]):P[id].sub(anchor);A(z.cmp(eps.mul(4).div(d))<=0,"actual rank narrow strip");out.stripChecks++;
  }
 }
 return true
}
for(let keybits of [26,50]){
 let w=dyad(keybits),eps=w.pow(3),P=[],ctr=v(-2,-1,0,1,2);for(let t of ctr)for(let i=0;i<8;i++)P.push(t.add(w.mul(q((i%4)-2,8))));P.sort((a,b)=>a.cmp(b));out.ties+=P.length-new Set(P.map(p=>p.str())).size;
 let cnt=0;for(let it=0;it<36;it++){
  let roots=range(3).map(()=>ctr[rand(5)].add(w.mul(q(rand(7)-3,8)))),p=[q(1)];for(let t of roots){let Q=range(p.length+1).map(()=>q(0));for(let i=0;i<p.length;i++){Q[i]=Q[i].sub(p[i].mul(t));Q[i+1]=Q[i+1].add(p[i])}p=Q}p.push(eps.mul(q(rand(3)-1,100)));p[0]=p[0].add(eps.mul(q(rand(7)-3,8)));
  if(bank(P,p,P.map(()=>q(rand(13)-6,8)),w))cnt++;
 }
 out.banks.push({keybits,labels:P.length,queries:cnt});
 let P2=[],g=[];for(let t of [-1,1])for(let i=0;i<16;i++){P2.push(q(t));g.push(i===7?q(1,4):q(-1,4))}P2.push(q(2));g.push(q(-1,4));bank(P2,v(3,-1,-3,1,0),g,w);
 // Explicit positive derivative right-tail forced by intermediate miss.
 let P3=v(-2,-1,0,1,2),p3=v(0,-4,0,1,0);bank(P3,p3,P3.map(()=>q(1,2)),w);
}
console.log(JSON.stringify(out,null,2));
