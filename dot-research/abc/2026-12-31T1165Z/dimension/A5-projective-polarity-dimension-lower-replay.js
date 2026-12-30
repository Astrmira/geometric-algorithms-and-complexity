/* Exact rational rank lower-bound arithmetic for the audited polarity banks. */
const groups={"generic":[{"q":3,"s":3,"v":13,"r":4,"a":4,"den":40},{"q":5,"s":3,"v":31,"r":6,"a":6,"den":56},{"q":11,"s":3,"v":133,"r":12,"a":12,"den":72},{"q":3,"s":4,"v":40,"r":13,"a":16,"den":56},{"q":5,"s":4,"v":156,"r":31,"a":36,"den":88},{"q":7,"s":4,"v":400,"r":57,"a":64,"den":120},{"q":11,"s":4,"v":1464,"r":133,"a":144,"den":184},{"q":3,"s":5,"v":121,"r":40,"a":40,"den":104},{"q":5,"s":5,"v":781,"r":156,"a":156,"den":200},{"q":3,"s":6,"v":364,"r":121,"a":112,"den":152},{"q":3,"s":7,"v":1093,"r":364,"a":364,"den":264}],"plane":[{"q":2,"s":3,"v":7,"r":3,"a":3,"den":40},{"q":3,"s":3,"v":13,"r":4,"a":4,"den":40},{"q":5,"s":3,"v":31,"r":6,"a":6,"den":56},{"q":7,"s":3,"v":57,"r":8,"a":8,"den":56},{"q":11,"s":3,"v":133,"r":12,"a":12,"den":72},{"q":13,"s":3,"v":183,"r":14,"a":14,"den":72},{"q":17,"s":3,"v":307,"r":18,"a":18,"den":88}]};
const assert=x=>{if(!x)throw Error("assert")};
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d>0n);return [n,d]}
const add=(a,b)=>[a[0]*b[1]+a[1]*b[0],a[1]*b[1]],sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>[a[0]*b[0],a[1]*b[1]],max=(a,b)=>a[0]*b[1]>=b[0]*a[1]?a:b,div=(a,b)=>{assert(b[0]>0n);return [a[0]*b[1],a[1]*b[0]]};
function gcd(a,b){a=a<0n?-a:a;while(b){let r=a%b;a=b;b=r}return a}
function reduce(a){let d=gcd(a[0],a[1]);return [a[0]/d,a[1]/d].map(String)}
function ceil(a){assert(a[0]>=0n);return (a[0]+a[1]-1n)/a[1]}
function run(o){let {q,s,v,r,a}=o,V=BigInt(v),R=BigInt(r),A=BigInt(a),L2=BigInt(q)**BigInt(s-2),L=1n;while(L*L<L2)L++;
let M=V*R-A,C=V*(V-1n)-M,SV=M*(V-R)+C*R,S=rat(SV,V),E0=rat(L*(V*(V-1n)+3n*M)+(A-R)*V,2n*V);
let slope=add(S,rat(L*C,V)),U=div(E0,slope);
function estimate(g){let excess=sub(E0,mul(slope,g));assert(excess[0]>=0n);
let c=max(mul(add(rat(1,2),g),rat(V,R)),mul(add(rat(3,2),g),rat(V,V-R)));
let frob=add(add(rat(V,4),mul(rat(V*(V-1n)),mul(g,g))),mul(c,excess)),rank=div(rat(V*V,4),frob);
return {gamma:reduce(g),excess:reduce(excess),frobUpper:reduce(frob),rankLower:reduce(rank),integerDimensionLower:String(ceil(rank)-1n)}}
return {...o,U:reduce(U),noMargin:estimate(rat(0)),cloneMargin:estimate(rat(1,8n*L+8n)),baseMargin:estimate(rat(1,4n*L+4n))}}
let R=Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,v.map(run)]));
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("PolarityRankResult",R);text(Object.fromEntries(Object.entries(R).map(([k,a])=>[k,a.map(({q,s,noMargin,cloneMargin,baseMargin})=>({q,s,d0:noMargin.integerDimensionLower,dclone:cloneMargin.integerDimensionLower,dbase:baseMargin.integerDimensionLower}))])))}
