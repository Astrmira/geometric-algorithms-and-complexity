'use strict';
const C={
  "k": 12,
  "m": 4,
  "a": 20,
  "b": 16,
  "labels": [
    {
      "i": 4,
      "u": "93824",
      "w": "227"
    },
    {
      "i": 11,
      "u": "93184",
      "w": "13603"
    },
    {
      "i": 12,
      "u": "92160",
      "w": "7459"
    },
    {
      "i": 1,
      "u": "93741",
      "w": "3"
    },
    {
      "i": 7,
      "u": "93184",
      "w": "1315"
    },
    {
      "i": 1,
      "u": "93861",
      "w": "3"
    }
  ],
  "queries": [
    {
      "mask": 0,
      "j": 0,
      "s": "72",
      "t": "0"
    },
    {
      "mask": 1,
      "j": 0,
      "s": "93824",
      "t": "19"
    },
    {
      "mask": 2,
      "j": 0,
      "s": "93248",
      "t": "1315"
    },
    {
      "mask": 3,
      "j": 0,
      "s": "93824",
      "t": "1315"
    },
    {
      "mask": 4,
      "j": 0,
      "s": "92160",
      "t": "3363"
    },
    {
      "mask": 5,
      "j": 1,
      "s": "93824",
      "t": "7459"
    },
    {
      "mask": 6,
      "j": 0,
      "s": "93248",
      "t": "3363"
    },
    {
      "mask": 7,
      "j": 0,
      "s": "93824",
      "t": "3363"
    },
    {
      "mask": 8,
      "j": 0,
      "s": "93741",
      "t": "1"
    },
    {
      "mask": 9,
      "j": 3,
      "s": "93696",
      "t": "99"
    },
    {
      "mask": 10,
      "j": 0,
      "s": "93741",
      "t": "1315"
    },
    {
      "mask": 52,
      "j": 3,
      "s": "93824",
      "t": "7459"
    },
    {
      "mask": 12,
      "j": 1,
      "s": "93740",
      "t": "7459"
    },
    {
      "mask": 50,
      "j": 3,
      "s": "93824",
      "t": "13603"
    },
    {
      "mask": 14,
      "j": 0,
      "s": "93741",
      "t": "3363"
    },
    {
      "mask": 48,
      "j": 3,
      "s": "93824",
      "t": "291"
    },
    {
      "mask": 16,
      "j": 0,
      "s": "93184",
      "t": "163"
    },
    {
      "mask": 17,
      "j": 2,
      "s": "93840",
      "t": "803"
    },
    {
      "mask": 18,
      "j": 0,
      "s": "93184",
      "t": "1315"
    },
    {
      "mask": 19,
      "j": 2,
      "s": "93840",
      "t": "5411"
    },
    {
      "mask": 20,
      "j": 1,
      "s": "93184",
      "t": "7459"
    },
    {
      "mask": 21,
      "j": 2,
      "s": "93840",
      "t": "7459"
    },
    {
      "mask": 22,
      "j": 0,
      "s": "93184",
      "t": "3363"
    },
    {
      "mask": 40,
      "j": 4,
      "s": "93696",
      "t": "3"
    },
    {
      "mask": 24,
      "j": 2,
      "s": "93728",
      "t": "803"
    },
    {
      "mask": 38,
      "j": 0,
      "s": "93861",
      "t": "3363"
    },
    {
      "mask": 26,
      "j": 2,
      "s": "93728",
      "t": "5411"
    },
    {
      "mask": 36,
      "j": 1,
      "s": "93860",
      "t": "7459"
    },
    {
      "mask": 28,
      "j": 2,
      "s": "93728",
      "t": "7459"
    },
    {
      "mask": 34,
      "j": 0,
      "s": "93861",
      "t": "1315"
    },
    {
      "mask": 33,
      "j": 2,
      "s": "93856",
      "t": "99"
    },
    {
      "mask": 32,
      "j": 0,
      "s": "93861",
      "t": "1"
    }
  ]
};
const assert=(x,m)=>{if(!x)throw Error(m||'assert')},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){if(d===0n)throw Error('zero');if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(b){return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}sub(b){return this.add(new Q(-b.n,b.d))}mul(b){return new Q(this.n*b.n,this.d*b.d)}div(b){return new Q(this.n*b.d,this.d*b.n)}sq(){return this.mul(this)}cmp(b){let c=this.n*b.d-b.n*this.d;return c<0n?-1:c>0n?1:0;}abs(){return new Q(abs(this.n),this.d)}}
const q=x=>new Q(BigInt(x)),p8=e=>e>=0?new Q(8n**BigInt(e)):new Q(1n,8n**BigInt(-e)),zero=q(0),one=q(1),two=q(2),four=q(4);
const sum=v=>v.reduce((a,b)=>a.add(b),zero),norm=v=>sum(v.map(x=>x.sq())),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),ones=n=>(1n<<BigInt(n))-1n,bit=(x,r)=>(x>>BigInt(r-1))&1n;
const X=(u,a)=>sum(Array.from({length:a},(_,j)=>bit(u,j+1)?p8(j+1):zero)),Y=(w,b)=>sum(Array.from({length:b},(_,j)=>bit(w,j+1)?p8(-j-1):zero));
const L=48,delta=p8(-2*L),D=p8(L+1),{k,m,a,b}=C;
assert(k<=L/4&&k+m<=L);
const labels=C.labels.map(x=>({...x,u:BigInt(x.u),w:BigInt(x.w)}));
let res={k,m,labels:labels.length,queries:C.queries.length,pairedBits:0,missingBitChecks:0,signChecks:0,antipodalClasses:0,fiveDimensionalPowers:0,powerIdentities:0,strictPowerGaps:0,tetrahedronChecks:0,strictTetraOutside:0,strictTetraInside:0};
for(const x of labels){assert(x.i>=1&&x.i<=k&&x.u<1n<<BigInt(a)&&x.w<1n<<BigInt(b));assert((x.u&ones(x.i-1))===0n&&x.w>>BigInt(x.i+m)===0n);res.missingBitChecks+=2;for(let h=0;h<=m;h++){assert(bit(x.u,x.i+2*h)===bit(x.w,x.i+h),'legal pairing');res.pairedBits++;}}
const keys=new Set();
for(const test of C.queries){
 assert(test.j>=0&&test.j<=m);const s=BigInt(test.s),t=BigInt(test.t);assert(s<1n<<BigInt(a)&&t<1n<<BigInt(b));let mask=0;
 const xs=X(s,a),yt=Y(t,b),j=test.j,z=[p8(4*j).div(four),p8(6*j).mul(yt.sq()).mul(q(-1)),two.mul(p8(6*j)).mul(yt),p8(6*j).mul(q(-1))].map(x=>x.div(two.mul(delta))),center=[xs,...z],R2=norm(z);
 for(let h=0;h<labels.length;h++){
  const p=labels[h],i=p.i,hit=(p.u>>BigInt(i+2*j-1))===(s>>BigInt(i+2*j-1))&&(p.w&ones(i+j))===(t&ones(i+j));if(hit)mask|=1<<h;res.signChecks++;
  const xu=X(p.u,a),yw=Y(p.w,b),v=[p8(2*i),p8(4*i),p8(4*i).mul(yw),p8(4*i).mul(yw.sq())],point=[xu,...v.map(x=>x.mul(delta))];
  let actual=R2.sub(norm(sub(point,center))),formula=p8(2*i+4*j).mul(one.div(four).sub(xs.sub(xu).sq().div(p8(2*(i+2*j)))).sub(p8(2*(i+j)).mul(yt.sub(yw).sq()))).sub(delta.sq().mul(norm(v)));
  assert(actual.cmp(formula)===0,'formula 7');res.powerIdentities++;assert((actual.cmp(zero)>0)===hit);res.fiveDimensionalPowers++;assert(actual.abs().cmp(one)>0,'unit power gap');res.strictPowerGaps++;
  const Z=p8(i),Yp=Z.mul(yw),hbound=p8(2*j).mul(Z).div(two),vbound=p8(-j).mul(one.sub(Z.div(D))).div(two),hd=xu.sub(xs).abs(),vd=Yp.sub(yt.mul(Z)).abs();
  assert((hd.cmp(hbound)<0&&vd.cmp(vbound)<0)===hit,'tetrahedron');
  if(hit){assert(hd.cmp(hbound)<0&&vd.cmp(vbound)<0);res.strictTetraInside++;}else{assert(hd.cmp(hbound)>0||vd.cmp(vbound)>0,'strict tetra outside');res.strictTetraOutside++;}res.tetrahedronChecks++;
 }
 assert(mask===test.mask,'certified mask');const key=Math.min(mask,63-mask);assert(!keys.has(key),'canonical class duplicate');keys.add(key);
}
assert(keys.size===32&&Array.from({length:32},(_,i)=>keys.has(i)).every(Boolean),'all antipodal classes');res.antipodalClasses=keys.size;
console.log(JSON.stringify(res,null,2));