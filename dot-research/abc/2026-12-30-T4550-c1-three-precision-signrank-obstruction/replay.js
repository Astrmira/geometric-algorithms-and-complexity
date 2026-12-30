'use strict';
const C={
  "k": 16,
  "m": 8,
  "a": 32,
  "b": 24,
  "J": [
    0,
    4,
    8
  ],
  "labels": [
    {
      "i": 2,
      "u": "637960256",
      "w": "768"
    },
    {
      "i": 5,
      "u": "637960192",
      "w": "2048"
    },
    {
      "i": 16,
      "u": "637960192",
      "w": "5358080"
    },
    {
      "i": 8,
      "u": "637960192",
      "w": "6144"
    },
    {
      "i": 16,
      "u": "637960192",
      "w": "5350912"
    },
    {
      "i": 1,
      "u": "637960192",
      "w": "0"
    },
    {
      "i": 16,
      "u": "637960192",
      "w": "5341696"
    }
  ],
  "queries": [
    {
      "mask": 64,
      "j": 0,
      "s": "637960320",
      "t": "33280"
    },
    {
      "mask": 66,
      "j": 4,
      "s": "637960704",
      "t": "98816"
    },
    {
      "mask": 67,
      "j": 4,
      "s": "637960448",
      "t": "98816"
    },
    {
      "mask": 58,
      "j": 0,
      "s": "637960192",
      "t": "42496"
    },
    {
      "mask": 72,
      "j": 0,
      "s": "637960208",
      "t": "33280"
    },
    {
      "mask": 73,
      "j": 0,
      "s": "637960256",
      "t": "33280"
    },
    {
      "mask": 74,
      "j": 0,
      "s": "637960193",
      "t": "33280"
    },
    {
      "mask": 51,
      "j": 4,
      "s": "637960192",
      "t": "108032"
    },
    {
      "mask": 48,
      "j": 8,
      "s": "637927424",
      "t": "5350912"
    },
    {
      "mask": 46,
      "j": 0,
      "s": "637960192",
      "t": "49664"
    },
    {
      "mask": 43,
      "j": 4,
      "s": "637960192",
      "t": "2048"
    },
    {
      "mask": 42,
      "j": 0,
      "s": "637960192",
      "t": "256"
    },
    {
      "mask": 40,
      "j": 8,
      "s": "637927424",
      "t": "6144"
    },
    {
      "mask": 39,
      "j": 4,
      "s": "637960192",
      "t": "115200"
    },
    {
      "mask": 36,
      "j": 8,
      "s": "637927424",
      "t": "5358080"
    },
    {
      "mask": 35,
      "j": 4,
      "s": "637960192",
      "t": "3584"
    },
    {
      "mask": 34,
      "j": 0,
      "s": "637960192",
      "t": "32"
    },
    {
      "mask": 33,
      "j": 4,
      "s": "637960192",
      "t": "64"
    },
    {
      "mask": 32,
      "j": 0,
      "s": "637960192",
      "t": "2"
    },
    {
      "mask": 96,
      "j": 8,
      "s": "637927424",
      "t": "5341696"
    },
    {
      "mask": 99,
      "j": 4,
      "s": "637960192",
      "t": "98816"
    },
    {
      "mask": 26,
      "j": 0,
      "s": "637960193",
      "t": "42496"
    },
    {
      "mask": 25,
      "j": 0,
      "s": "637960256",
      "t": "42496"
    },
    {
      "mask": 24,
      "j": 0,
      "s": "637960208",
      "t": "42496"
    },
    {
      "mask": 106,
      "j": 0,
      "s": "637960192",
      "t": "33280"
    },
    {
      "mask": 19,
      "j": 4,
      "s": "637960448",
      "t": "108032"
    },
    {
      "mask": 18,
      "j": 4,
      "s": "637960704",
      "t": "108032"
    },
    {
      "mask": 16,
      "j": 0,
      "s": "637960320",
      "t": "42496"
    },
    {
      "mask": 14,
      "j": 0,
      "s": "637960193",
      "t": "49664"
    },
    {
      "mask": 13,
      "j": 0,
      "s": "637960256",
      "t": "49664"
    },
    {
      "mask": 12,
      "j": 0,
      "s": "637960208",
      "t": "49664"
    },
    {
      "mask": 11,
      "j": 4,
      "s": "637960448",
      "t": "2048"
    },
    {
      "mask": 10,
      "j": 0,
      "s": "637960193",
      "t": "256"
    },
    {
      "mask": 9,
      "j": 0,
      "s": "637960256",
      "t": "256"
    },
    {
      "mask": 8,
      "j": 0,
      "s": "637960208",
      "t": "256"
    },
    {
      "mask": 7,
      "j": 4,
      "s": "637960448",
      "t": "115200"
    },
    {
      "mask": 6,
      "j": 4,
      "s": "637960704",
      "t": "115200"
    },
    {
      "mask": 4,
      "j": 0,
      "s": "637960320",
      "t": "49664"
    },
    {
      "mask": 3,
      "j": 4,
      "s": "637960448",
      "t": "3584"
    },
    {
      "mask": 2,
      "j": 0,
      "s": "637960193",
      "t": "32"
    },
    {
      "mask": 1,
      "j": 0,
      "s": "637960256",
      "t": "4"
    },
    {
      "mask": 0,
      "j": 0,
      "s": "147",
      "t": "0"
    }
  ]
};
const assert=(x,m)=>{if(!x)throw Error(m||'assert')},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){if(d===0n)throw Error('zero');if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(b){return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}sub(b){return this.add(new Q(-b.n,b.d))}mul(b){return new Q(this.n*b.n,this.d*b.d)}div(b){return new Q(this.n*b.d,this.d*b.n)}sq(){return this.mul(this)}cmp(b){let c=this.n*b.d-b.n*this.d;return c<0n?-1:c>0n?1:0;}abs(){return new Q(abs(this.n),this.d)}}
const q=x=>new Q(BigInt(x)),p8=e=>e>=0?new Q(8n**BigInt(e)):new Q(1n,8n**BigInt(-e)),zero=q(0),one=q(1),two=q(2),four=q(4);
const sum=v=>v.reduce((a,b)=>a.add(b),zero),norm=v=>sum(v.map(x=>x.sq())),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),ones=n=>(1n<<BigInt(n))-1n,bit=(x,r)=>(x>>BigInt(r-1))&1n;
const X=(u,a)=>sum(Array.from({length:a},(_,j)=>bit(u,j+1)?p8(j+1):zero)),Y=(w,b)=>sum(Array.from({length:b},(_,j)=>bit(w,j+1)?p8(-j-1):zero));
const L=64,delta=p8(-2*L),D=p8(L+1),{k,m,a,b}=C;
assert(k<=L/4&&k+m<=L);
const labels=C.labels.map(x=>({...x,u:BigInt(x.u),w:BigInt(x.w)}));
let res={k,m,labels:labels.length,queries:C.queries.length,pairedBits:0,missingBitChecks:0,signChecks:0,sheetCoveredClasses:0,baseCoveredClasses:0,missingSheetSize:0,startComponentSize:0,fiveDimensionalPowers:0,powerIdentities:0,strictPowerGaps:0,tetrahedronChecks:0,strictTetraOutside:0,strictTetraInside:0};
for(const x of labels){assert(x.i>=1&&x.i<=k&&x.u<1n<<BigInt(a)&&x.w<1n<<BigInt(b));assert((x.u&ones(x.i-1))===0n&&x.w>>BigInt(x.i+m)===0n);res.missingBitChecks+=2;for(let h=0;h<=m;h++){assert(bit(x.u,x.i+2*h)===bit(x.w,x.i+h),'legal pairing');res.pairedBits++;}}
const keys=new Set(),baseKeys=new Set();
for(const test of C.queries){
 assert(C.J.includes(test.j)&&test.j>=0&&test.j<=m);const s=BigInt(test.s),t=BigInt(test.t);assert(s<1n<<BigInt(a)&&t<1n<<BigInt(b));let mask=0;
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
 assert(mask===test.mask,'certified mask');const key=mask>=64?mask:127-mask;assert(!keys.has(key),'canonical class duplicate');keys.add(key);const bmask=mask&63;baseKeys.add(Math.min(bmask,63-bmask));
}
assert(keys.size===42&&baseKeys.size===31&&!baseKeys.has(22),'sheet and base counts');res.sheetCoveredClasses=keys.size;res.baseCoveredClasses=baseKeys.size;const missing=new Set(Array.from({length:64},(_,i)=>64+i).filter(x=>!keys.has(x))),start=64+22,goal=64+41;assert(missing.has(start)&&missing.has(goal));const visit=new Set([start]),queue=[start];for(let i=0;i<queue.length;i++)for(let h=0;h<6;h++){let z=queue[i]^(1<<h);if(missing.has(z)&&!visit.has(z)){visit.add(z);queue.push(z);}}assert(!visit.has(goal),'disconnected sheet endpoints');res.missingSheetSize=missing.size;res.startComponentSize=visit.size;res.missingSheet=[...missing];res.startComponent=[...visit].sort((a,b)=>a-b);
console.log(JSON.stringify(res,null,2));