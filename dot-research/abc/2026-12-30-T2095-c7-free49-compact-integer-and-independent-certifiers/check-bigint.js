#!/usr/bin/env node
// Independent integer homogeneous certificate checker; no floating margin.
"use strict";
const fs=require("fs"),path=require("path");
const data=JSON.parse(fs.readFileSync(process.argv[2]||path.join(__dirname,"cert.json"),"utf8"));
function ok(c,s){if(!c)throw Error(s||"certificate check");}
function abs(x){return x<0n?-x:x;}
function gcd(a,b){a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r;}return a;}
function lcm(a,b){return a/gcd(a,b)*b;}
function rat(s){const a=s.split("/");ok(a.length<=2);let n=BigInt(a[0]),d=a.length===2?BigInt(a[1]):1n;ok(d>0n);let g=gcd(n,d);return [n/g,d/g];}
function homogeneous(xs,n){ok(xs.length===n);let q=xs.map(rat),d=q.reduce((d,x)=>lcm(d,x[1]),1n),v=q.map(x=>x[0]*(d/x[1]));let g=v.reduce((g,x)=>gcd(g,x),d);return {d:d/g,v:v.map(x=>x/g)};}
function ip(a,b){ok(a.length===b.length);return a.reduce((s,x,i)=>s+x*b[i],0n);}
function canonical(x){return [x.d,...x.v].map(String).join("/");}
function minrat(a,b){if(a===null)return b;return a[0]*b[1]<b[0]*a[1]?a:b;}
function reduce([n,d]){let g=gcd(n,d);return [n/g,d/g];}
function text([n,d]){let q=reduce([n,d]);return q[1]===1n?String(q[0]):q.map(String).join("/");}
const S=data.sphere.map(x=>homogeneous(x,4)),p=homogeneous(data.pole,4),X=data.physical.map(x=>homogeneous(x,3));
ok(S.length===21&&X.length===21);ok(new Set([...S,p].map(canonical)).size===22);ok(new Set(X.map(canonical)).size===21);
for(const h of [...S,p])ok(ip(h.v,h.v)===h.d*h.d,"unit sphere");
ok(data.caps.length===49&&data.balls.length===49);
let keys=new Set(),caps=new Map();for(const t of data.caps){let key=7*t.i+t.j;ok(!caps.has(key));caps.set(key,t);}
let capSigns=0,poleSigns=0,inside=0,outside=0,minC=null,minP=null,minW=null,minR=null;
for(const B of data.balls){
 const i=B.i,j=B.j;ok(Number.isInteger(i)&&i>=0&&i<7&&Number.isInteger(j)&&j>=0&&j<7);
 const key=7*i+j;ok(!keys.has(key));keys.add(key);const T=caps.get(key);ok(T&&T.i===i&&T.j===j);
 const I=[i,7+j,14+(4*(i+j))%7];ok(B.labels.join(",")===I.join(",")&&T.labels.join(",")===I.join(","));
 const ball=homogeneous(B.center,3),radius=rat(B.radius2);ok(radius[0]>0n);minR=minrat(minR,radius);
 // Rational cap normal and threshold combined into one homogeneous integer row.
 const cap=homogeneous([...T.n,T.c],5),a=cap.v.slice(0,4),c=cap.v[4];
 const poleSlack=c*p.d-ip(a,p.v);ok(poleSlack>0n);poleSigns++;minP=minrat(minP,[poleSlack,cap.d*p.d]);
 for(let k=0;k<21;k++){
  const h=S[k],x=X[k],inT=I.includes(k);
  const cs=ip(a,h.v)-c*h.d;
  ok(inT?cs>0n:cs<0n,"cap sign");capSigns++;minC=minrat(minC,[abs(cs),cap.d*h.d]);
  // Direct ordinary ball test: signed power numerator with positive denominator.
  const delta=x.v.map((z,l)=>z*ball.d-ball.v[l]*x.d);
  const denom=x.d*ball.d;
  const pw=ip(delta,delta)*radius[1]-radius[0]*denom*denom;
  ok(inT?pw<0n:pw>0n,"strict ordinary ball power");
  if(pw<0n)inside++;else outside++;
  minW=minrat(minW,[abs(pw),radius[1]*denom*denom]);
 }
}
ok(keys.size===49&&inside===147&&outside===882&&capSigns===1029&&poleSigns===49);
console.log(JSON.stringify({sphere_sites_plus_pole:22,sites:21,balls:49,cap_signs:capSigns,pole_signs:poleSigns,
 negative_powers:inside,positive_powers:outside,min_cap_slack:text(minC),min_pole_slack:text(minP),
 min_power_slack:text(minW),min_radius2:text(minR)},null,2));
