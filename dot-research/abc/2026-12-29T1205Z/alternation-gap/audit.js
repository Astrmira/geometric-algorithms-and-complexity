"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)};
function comb(n,k){let A=[];function f(s,a){if(a.length===k){A.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return A;}
function det(R){if(R.length===1)return R[0][0];return R[0].reduce((z,x,j)=>z+(j&1?-1n:1n)*x*det(R.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
const mask=I=>I.reduce((a,b)=>a|1<<b,0),sgn=x=>x>0n?1:-1;
function sharp(n){
 const P=Array.from({length:n},(_,i)=>{let t=BigInt(i+1);return [28n*t+(i===1?5n:0n),28n*t*t,28n*t**4n]}),X=P.map(p=>[1n,...p]),D4=new Map,neg=[],Q=mask([1,2,3,4]);
 for(let I of comb(n,4)){let m=mask(I),d=det(I.map(i=>X[i]));ok(d!==0n,"zero four-volume");D4.set(m,d);if(d<0n)neg.push(m);}
 ok(neg.length===1&&neg[0]===Q,"exact sole flipped orientation");
 const h=X.map(p=>63518n*p[0]-1568n*p[1]+298n*p[2]-3n*p[3]);
 ok(h.every((v,i)=>i<5?(v>0n)===(i%2===0):v<0n),"common strict separator");
 let six=0,missing=0,supports=0;for(let I of comb(n,6)){
  let yes=false;for(let j=0;j<6;j++){let J=I.filter((_,k)=>k!==j),m=mask(J),signs=J.map((i,k)=>((k+I.indexOf(i))&1?-1:1)*sgn(D4.get(m^(1<<i))));if(signs.every(v=>v===signs[0])){yes=true;supports++;}}
  let shouldMiss=I.slice(0,5).every((x,i)=>x===i);ok(yes===!shouldMiss,"complete alternating inventory");
  if(!yes){missing++;ok(I.every((i,j)=>h[i]*(j&1?-1n:1n)>0n),"strict six-set separator");}
  six++;
 }
 ok(missing===n-5,"sharp lower bound");
 return {n,orientations:D4.size,six,compatibleCircuits:supports,missing,planeSigns:h.map(x=>x>0n?"+":"-").join("")};
}
function spherical(S){
 const D=BigInt(S.D),Q=S.uv.map(p=>p.map(BigInt)).map(([u,v])=>({a:[2n*u*D,2n*v*D,D*D-u*u-v*v],den:D*D+u*u+v*v}));
 let norm=0,dots=0,best=null;for(let i=0;i<Q.length;i++){
  ok(Q[i].a.reduce((z,x)=>z+x*x,0n)===Q[i].den**2n,"unit norm");norm++;
  for(let j=i+1;j<Q.length;j++){let a=Q[i].a.reduce((z,x,k)=>z+x*Q[j].a[k],0n),d=Q[i].den*Q[j].den;ok(3n*a<2n*d,"angular margin");dots++;if(!best||a*best.d>best.a*d)best={i,j,a,d};}
 }
 const x=88n,d=105n,den=720n*d**6n,num=den-360n*x*x*d**4n+30n*x**4n*d*d-x**6n;
 ok(3n*num>2n*den,"Taylor angular comparison");
 return {norm,dots,worst:{i:best.i,j:best.j,num:String(best.a),den:String(best.d)},Taylor:{num:String(num),den:String(den),comparison:String(3n*num-2n*den)}};
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),S=JSON.parse(fs.readFileSync(process.argv[2]||"sphere16.json","utf8"));console.log(JSON.stringify({sharp:[6,8,12,16,20,24].map(sharp),spherical:spherical(S)},null,2));}
