const result=(()=>{
'use strict';let stats={asserts:0,banks:0,binaryBanks:0,tangentBanks:0,oldProducts:0,newPairs:0,newOldProducts:0,newNewProducts:0,candidateDirections:0,rejectedStrip:0,rejectedCode:0,areaChecks:0};
function assert(x,m){stats.asserts++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},sqrt=n=>{if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}},range=n=>Array.from({length:n},(_,i)=>i);
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),gt=(a,b)=>a[0]*b[1]>a[1]*b[0],eq=(a,b)=>a[0]*b[1]===a[1]*b[0],ge=(a,b)=>!gt(b,a),sum=A=>A.reduce((s,x)=>add(s,x),R(0)),dot=(A,B)=>sum(A.map((x,i)=>mul(x,B[i]))),arr=A=>A.map(String);
const Q=10n**24n;function rootBounds(a){assert(a[0]>=0n,'nonnegative radical');let L=sqrt(a[0]*Q*Q/a[1]),U=L*L*a[1]===a[0]*Q*Q?L:L+1n;return [R(L,Q),R(U,Q)]}
function radSum(rootA,shift,rootB,sign,H){let a=rootBounds(rootA),b=rootBounds(rootB),lo=add(add(a[0],shift),sign>=0?b[0]:neg(b[1]));assert(gt(lo,H),'exact outward positive cross margin');stats.newProducts++;return lo}
function params(m){let H=R(m,2*m-1),L=R(m-1,2*m-1),A=div(add(R(1),L),R(2)),F=div(R(m-1),mul(R(m),L));return {H,L,A,F}}

let seed=949317;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}const I_dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),I_norm=a=>I_dot(a,a);
assert(3n**19n>2n**30n,'m^0.1 ratio at m3');assert(5n**20n>2n**20n*2n*3n*64n**3n,'explicit area union at D4096');stats.areaChecks+=2;
let banks=[];
for(let [m,r,type,goal] of [[3,64,'binary',128],[4,16,'binary',128],[5,16,'binary',128],[7,8,'binary',128],[9,8,'binary',128],[16,4,'binary',128],[32,4,'binary',128],[64,2,'binary',128],[3,128,'tangent',64],[9,16,'tangent',128],[17,8,'tangent',128],[33,4,'tangent',128],[65,2,'tangent',128]]){
let {H,L,A,F}=params(m),B=div(H,R(2)),C=div(mul(R(m),L),R(m-1)),Hroot=rootBounds(mul(H,A))[0],T=R(m-2,m),n=m*r,Vs=[],N2=[],attempts=0,rejectedStrip=0,rejectedCode=0;
function candidate(){let a=[];if(type==='binary'){for(let j=0;j<r;j++){for(let k=0;k<Math.floor(m/2);k++){let s=rand(2)?1n:-1n;a.push(s,-s)}if(m%2)a.push(0n)}}else{for(let j=0;j<r;j++){let u=range(m).map(()=>BigInt(rand(17)-8)),s=u.reduce((x,y)=>x+y,0n);a.push(...u.map(x=>BigInt(m)*x-s))}}return a}
function strip(a,norm2){let k=a.reduce((s,x)=>abs(x)>s?abs(x):s,0n),q2=div(mul(mul(B,C),R(k*k)),R(norm2)),upper=rootBounds(q2)[1];return gt(sub(Hroot,upper),H)}
function codeOK(a,norm2){for(let i=0;i<Vs.length;i++){let d=I_dot(a,Vs[i]);if(d*d*BigInt(m*m)>=BigInt((m-2)*(m-2))*norm2*N2[i])return false}return true}
while(Vs.length<goal&&attempts<200000){attempts++;let a=candidate(),norm2=I_norm(a);if(!norm2||!strip(a,norm2)){rejectedStrip++;continue}if(!codeOK(a,norm2)){rejectedCode++;continue}Vs.push(a);N2.push(norm2)}
if(Vs.length!==goal)throw Error(JSON.stringify({m,r,type,goal,got:Vs.length,attempts,rejectedStrip,rejectedCode}));stats.candidateDirections+=attempts;stats.rejectedStrip+=rejectedStrip;stats.rejectedCode+=rejectedCode;
for(let i=0;i<n;i++)for(let j=0;j<n;j++){let same=Math.floor(i/m)===Math.floor(j/m),basis=same?R(i%m===j%m?m-1:-1,m):R(0),G=add(H,mul(C,basis)),want=i===j?R(1):same?L:H;assert(eq(G,want),'all actual dominant Gram inner products');stats.oldProducts++}
for(let z=0;z<Vs.length;z++){let a=Vs[z],norm=N2[z];assert(eq(add(A,B),R(1))&&eq(sub(A,B),L),'actual unit new pair with full within margin');stats.newPairs++;
for(let j=0;j<r;j++){assert(a.slice(j*m,(j+1)*m).reduce((s,x)=>s+x,0n)===0n,'actual tangent direct-sum member');for(let k=0;k<m;k++){let v=a[j*m+k],rootB=div(mul(mul(B,C),R(v*v)),R(norm)),bd=rootBounds(rootB),sgn=v>=0n;for(let sign of [1,-1]){let lo=add(Hroot,sgn===(sign>0)?bd[0]:neg(bd[1]));assert(gt(lo,H),'every old-new actual Euclidean dot >H');stats.newOldProducts++}}}
for(let w=0;w<z;w++){let d=I_dot(a,Vs[w]),rad=div(mul(sq(B),R(d*d)),R(norm*N2[w])),bounds=rootBounds(rad);for(let x of [1,-1])for(let y of [1,-1]){let pos=(d>=0n)===(x*y>0),lo=add(A,pos?bounds[0]:neg(bounds[1]));assert(gt(lo,H),'all four actual distinct new-part dots >H');stats.newNewProducts++}}}
stats.banks++;if(type==='binary')stats.binaryBanks++;else stats.tangentBanks++;
banks.push({m,r,type,goal,attempts,rejectedStrip,rejectedCode,margin:arr(R(1,4*m-2)),directions:Vs.map(v=>type==='binary'?v.map(x=>x===1n?'1':x===-1n?'0':'-').join(''):(()=>{let out='';for(let j=0;j<r;j++){let block=v.slice(j*m,(j+1)*m),min=block.reduce((a,b)=>a<b?a:b),raw=block.map(x=>(x-min)/BigInt(m)),sum=raw.reduce((a,b)=>a+b,0n);assert(block.every((x,i)=>x===BigInt(m)*raw[i]-sum&&raw[i]>=0n&&raw[i]<=16n),'compact exact integer tangent code reconstructs raw coordinates');out+=raw.map(x=>'0123456789abcdefg'[Number(x)]).join('')}return out})())})}
return {stats,banks}

})();console.log(JSON.stringify(result));
