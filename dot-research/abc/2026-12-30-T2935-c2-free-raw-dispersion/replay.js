"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
let result={banks:[],actualPowerChecks:0,areaChecks:0,distanceChecks:0};
for(let bits of [60,180,300]){
 let a=dyad(bits),P=[],hits=[];
 for(let i=1;i<=12;i++){let p=[a.mul(i),a.mul(i*i),q(0)];hits.push(P.length);P.push(p);P.push(add(p,[q(0),q(0),a.pow(2)]));}
 P.push([a.mul(1000),q(0),q(0)]);let R=a.mul(200),R2=R.pow(2);for(let i=0;i<P.length;i++){assert(norm(P[i]).cmp(R2)!==0&&(norm(P[i]).cmp(R2)<0)===(i<P.length-1));result.actualPowerChecks++}
 let G=hits.map(i=>P[i]),D2=q(0),min=q(1),cnt=0;for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){D2=max(D2,norm(sub(G[i],G[j])));for(let k=j+1;k<G.length;k++){let z=norm(cross(sub(G[j],G[i]),sub(G[k],G[i]))).div(4);if(!cnt||z.cmp(min)<0)min=z;cnt++;result.areaChecks++}}
 let w=dyad(20);assert(min.cmp(w.pow(6).mul(D2.pow(2)))>0,"all distinct raw triples dispersed");
 for(let id of hits){let mate=P[id+1];assert(norm(sub(mate,P[id])).eq(a.pow(4))&&norm(mate).cmp(R2)<0,"tiny bank hit, not uncharged");result.distanceChecks++;}
 result.banks.push({kind:"tiny planar dispersed actual hits, deliberately charged nearest bank",bits,N:P.length,chosen:G.length,triangleChecks:cnt,minAreaToD4:min.div(D2.pow(2)).str()});
}
{
 let e=dyad(200),P=Array.from({length:20},(_,i)=>[q(i),e.mul(i*i%17),e.mul(i*i*i%23)]),R2=q(10000),D2=q(0),maxA=q(0),cnt=0,w=dyad(20);
 for(let i=0;i<P.length;i++){assert(norm(P[i]).cmp(R2)<0);result.actualPowerChecks++;for(let j=i+1;j<P.length;j++){D2=max(D2,norm(sub(P[i],P[j])));for(let k=j+1;k<P.length;k++){maxA=max(maxA,norm(cross(sub(P[j],P[i]),sub(P[k],P[i]))).div(4));cnt++;result.areaChecks++;}}}
 assert(maxA.cmp(w.pow(6).mul(D2.pow(2)))<0,"thin triple");
 let x=sub(P.at(-1),P[0]),l2=norm(x);assert(l2.cmp(w.pow(2).mul(D2))>=0);
 for(let p of P){let h=norm(cross(x,sub(p,P[0]))).div(l2);assert(h.cmp(w.pow(4).mul(D2).mul(4))<=0);result.distanceChecks++}
 result.banks.push({kind:"actual thin-line sphere hits",N:P.length,triangleChecks:cnt,allInCertifiedLineTube:true})
}
{
 let P=Array.from({length:16},(_,i)=>[q(1n<<B(20*i)),q(0),q(0)]),R2=q(1n<<B(604)),D=sub(P.at(-1),P[0])[0],w=dyad(10),near=0;
 for(let p of P){assert(norm(p).cmp(R2)<0);result.actualPowerChecks++;if(norm(sub(p,P[0])).cmp(w.mul(D).pow(2))<0)near++;result.distanceChecks++;}
 assert(near===15);result.banks.push({kind:"actual lacunary sphere hits",N:P.length,nearCluster:near});
}
console.log(JSON.stringify(result,null,2));