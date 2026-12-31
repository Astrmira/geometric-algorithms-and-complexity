import fs from "node:fs";
const data=JSON.parse(fs.readFileSync(process.argv[2]||"data.json","utf8"));
const Z=BigInt,sg=x=>x>0n?1:x<0n?-1:0,sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(a,s)=>a.map(x=>x*s);
function det(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function vol(T){let [a,b,c,d]=T;return det(sub(b,a),sub(c,a),sub(d,a))}
let checks=0;function ck(z,m){checks++;if(!z)throw Error(m)}
const P=data.points.map(p=>p.map(Z)),base=data.base.map(p=>p.map(Z)),v=data.v.map(Z),d=Z(data.baseD),S=10000000000n;
const P0=Array.from({length:64},(_,i)=>add(sc(base[i%16],S),sc(v,Z(20*Math.floor(i/16))*d)));
let F=[...Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>4*i+j)),...Array.from({length:4},(_,j)=>Array.from({length:4},(_,i)=>4*i+j)),data.P.map((j,i)=>4*i+j)];
let codes=Array.from({length:256},(_,i)=>[i&3,(i>>2)&3,(i>>4)&3,(i>>6)&3]);
const key=a=>a.reduce((z,x,i)=>z+(x<<(2*i)),0);
function weights(a,b){let D=a.map((x,i)=>x-b[i]),s=D.reduce((a,b)=>a+b,0);
 if(!D.some(x=>x>0)||!D.some(x=>x<0))return null;
 let w=[1,1,1,1];if(s!==0){let j=D.findIndex(x=>x*s<0),m=Math.abs(D[j]);w=w.map(()=>m);w[j]+=Math.abs(s)}
 ck(w.every(x=>x>0)&&D.reduce((s,x,i)=>s+x*w[i],0)===0,"positive common-limit weights");return w.map(Z)
}
let testedTetra=0,conflicts=0,baseLimitNonzero=0,namedWitness=[],details=[];
for(let l=0;l<9;l++){
 let f=F[l],B=Array.from({length:16},(_,i)=>P[16*(i&3)+f[i>>2]]),B0=Array.from({length:16},(_,i)=>P0[16*(i&3)+f[i>>2]]);
 let T=codes.map(a=>B.filter((_,i)=>(i&3)===a[i>>2])),T0=codes.map(a=>B0.filter((_,i)=>(i&3)===a[i>>2]));
 let vs=T.map(x=>vol(x)),vs0=T0.map(x=>vol(x));
 for(let i=0;i<256;i++){ck(vs[i]!==0n,"actual tetra full");ck(vs0[i]!==0n,"zero perturbation tetra full");testedTetra++;baseLimitNonzero++}
 // for each target tetra, all 16 possible points' barycentric numerator determinants.
 let N=T.map((t,i)=>Array.from({length:4},(_,j)=>B.map(p=>vol(t.map((w,k)=>j===k?p:w)))));
 let before=conflicts;
 function test(a,b,w,record=false){let A=codes[a],B=codes[b],sign=sg(vs[b]),bary=[];
  let den=w.reduce((a,b)=>a+b,0n);for(let j=0;j<4;j++){
   let m=0n;for(let i=0;i<4;i++)m+=w[i]*N[b][j][4*i+A[i]];
   ck(sg(m)===sign,"strict interior in target tetra");
   bary.push(m)
  }
  ck(bary.reduce((a,b)=>a+b,0n)===den*vs[b],"exact bary sum");
  if(record)return {l,a:A,b:B,weights:w.map(String),targetBary:bary.map(String),targetDen:String(vs[b]*den)}
 }
 for(let a=0;a<256;a++)for(let b=a+1;b<256;b++){let w=weights(codes[a],codes[b]);if(!w)continue;test(a,b,w);conflicts++}
 details.push({l,conflicts:conflicts-before});
 // actual HJ missing synchronized lines, in these physical labels:
 // rows vary original column t, whose physical column is permutation P[t].
 // columns vary row t. diagonal F sorted by row t.
 let aa=l<4?f.map(x=>data.P.indexOf(x%4)):[0,1,2,3];let a=key(aa);
 for(let k of [1,2]){let b=key([k,k,k,k]),w=weights(aa,codes[b]);ck(!!w,"mixed line vs middle copy incomparable");namedWitness.push(test(a,b,w,true))}
}
console.log(JSON.stringify({testedTetra,baseLimitNonzero,conflicts,details,checks,namedWitness}))
