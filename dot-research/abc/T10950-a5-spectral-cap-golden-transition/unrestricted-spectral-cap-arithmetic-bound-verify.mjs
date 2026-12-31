
let assertions=0,banks=0,feasible=0;function ok(x){assertions++;if(!x)throw Error('assert '+assertions)}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a||1n}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g]}
const add=(x,y)=>q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>add(x,[-y[0],y[1]]),mul=(x,y)=>q(x[0]*y[0],x[1]*y[1]),le=(x,y)=>x[0]*y[1]<=y[0]*x[1],sq=x=>mul(x,x),min=(x,y)=>le(x,y)?x:y,one=q(1);
function f(m){let i=m[0]/m[1],r=sub(m,q(i));return add(q(i),sq(r));}
for(let d=2;d<=45;d++)for(let p=1;p<d;p++){let z=q(p,d),x=sq(z),e=add(q(1),x),minw=min(mul(x,sub(one,x)),sub(z,x));
 let wE=sub(e,min(f(e),e)),t=add(q(1),z),wT=sub(t,min(f(t),e));ok(le(minw,wE)&&le(minw,wT));ok(le(min(wE,wT),minw));
 for(let j=0;j<=48;j++){let m=add(e,q(j,48)),w=sub(m,min(f(m),e));ok(le(minw,w));}banks++;
 for(let j=1;j<=19;j++){let a=q(j,20);if(le(add(x,minw),a)){let branch1=le(sub(one,a),sq(sub(one,x))),branch2=le(x,sq(a));ok(branch1||branch2);feasible++;}}
}
console.log(JSON.stringify({assertions,banks,feasible}));