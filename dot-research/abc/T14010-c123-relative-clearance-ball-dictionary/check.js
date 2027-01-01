// Packet 267 exact local reflection physical lift mixtures.
let assertions=0,containChecks=0,roundBanks=0,actualCenters=0,singleContain=0,outerCover=0,lowerChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const z=R(0),one=R(1),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vs=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),norm2=a=>dot(a,a);
function contains(a,y,eta){
 const rr=norm2(a),D2=norm2(y); // assumes ||y||=1 in this lower-control function
 ok(cmp(D2,one)===0,"unit query center lower control");
 if(cmp(rr,sq(eta))<0)return false;
 const g=add(sub(mul(R(2),dot(a,y)),one),sq(eta));
 return cmp(g,z)>=0&&cmp(sq(g),mul(R(4),mul(rr,sq(eta))))>=0;
}
for(let de of [R(1,2),R(1,4),R(1,16),R(1,256),R(1,4096)]){
 const eta=sub(one,de),tau=div(de,R(4)),cs=div(sub(one,sq(tau)),add(one,sq(tau))),sn=div(mul(R(2),tau),add(one,sq(tau)));
 for(let ratio of [sub(one,div(sq(de),R(32))),one,R(2),R(1000),R(2n**40n)]){
  for(let D of [R(1n,2n**30n),one,R(2n**30n)]){
   const rad=mul(ratio,D),a=scale([cs,sn],rad),y=[D,z],r=mul(eta,D);
   ok(cmp(norm2(a),sq(rad))===0,"actual center radius");
   ok(cmp(rad,r)>0&&cmp(sq(sub(rad,r)),norm2(vs(a,y)))>0,"exact strict shrunk ball containment");
   containChecks++;
  }
 }
}
function circle(m){
 let Q=[];
 for(let i=0;i<m;i++){
  const t=R(i,m),x=div(sub(one,sq(t)),add(one,sq(t))),y=div(mul(R(2),t),add(one,sq(t)));
  Q.push([x,y]);
 }
 return [...Q,...Q.map(([x,y])=>[neg(y),x]),...Q.map(([x,y])=>[neg(x),neg(y)]),...Q.map(([x,y])=>[y,neg(x)])];
}
for(let [delta,m] of [[R(1,4),16],[R(1,16),32],[R(1,64),64]]){
 const eta=sub(one,delta),U=circle(m),Y=circle(2*m),bound=add(one,div(delta,R(16)));
 for(let p of U)ok(cmp(norm2(p),one)===0,"unit neighbor directions");
 for(let i=0;i<U.length;i++){
  const u=U[i],v=U[(i+1)%U.length],det=sub(mul(u[0],v[1]),mul(u[1],v[0]));
  ok(cmp(det,z)>0,"positive consecutive orientation");
  const a=[div(sub(v[1],u[1]),det),div(sub(u[0],v[0]),det)],rr=norm2(a);
  ok(cmp(dot(a,u),one)===0&&cmp(dot(a,v),one)===0,"actual Voronoi vertex");
  ok(cmp(rr,sq(bound))<=0,"near-round actual center bound");
  for(let q of U)ok(cmp(dot(a,q),one)<=0,"actual p-centered empty tangent ball");
  // Adjacent edge of conv(2U) lies on a·x=2.
  ok(cmp(R(4),mul(rr,sq(sub(R(2),delta))))>0,"shrunk balls all in hull");
  actualCenters++;
  let c1=0,c2=0;
  const threshold1=sub(one,mul(R(9,16),sq(delta))),threshold2=sub(one,mul(R(9,16),delta));
  for(let y of Y){
   const ay=dot(a,y);
   if(contains(a,y,eta)){
    ok(cmp(ay,z)>0&&cmp(sq(ay),mul(rr,sq(threshold1)))>=0,"single-ball angular bound");
    singleContain++;
   }
   // Outermost radial point z=(1+eta)y of the query closure.
   if(cmp(mul(R(2),ay),add(one,eta))>=0){
    ok(cmp(ay,z)>0&&cmp(sq(ay),mul(rr,sq(threshold2)))>=0,"union outer angular bound");
    outerCover++;
   }
   lowerChecks++;
  }
 }
 roundBanks++;
}
console.log(JSON.stringify({scope:"277 exact rational shrunk-ball inclusion and near-round actual Voronoi lower geometry",containChecks,roundBanks,actualCenters,singleContain,outerCover,lowerChecks,assertions}));
