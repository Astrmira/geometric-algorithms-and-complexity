/* Exact failure of the open-semicircle response premise on an unrestricted hemisphere. */
const s=[-2n,0n],t=[2n,0n],a=[-3n,3n],b=[-3n,-3n],c=[-3n,0n],dot=(u,v)=>u[0]*v[0]+u[1]*v[1],norm=u=>1n+dot(u,u),sub=(u,v)=>[u[0]-v[0],u[1]-v[1]],cross=(u,v)=>u[0]*v[1]-u[1]*v[0],assert=x=>{if(!x)throw Error("assert")};
let num=u=>1n+dot(u,t),sq=(u)=>num(u)**2n;
assert(num(s)<0n&&num(a)<0n&&num(b)<0n&&num(c)<0n);
for(let u of [a,b])assert(sq(u)*norm(s)<sq(s)*norm(u)); // negative cosine: smaller magnitude means closer
assert(sq(c)*norm(s)>sq(s)*norm(c));
let v=[sub(t,s),sub(a,s),sub(b,s)],comb=[v[0][0]+2n*v[1][0]+2n*v[2][0],v[0][1]+2n*v[1][1]+2n*v[2][1]];
assert(comb.every(x=>!x));let P=[s,t,a,b];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++)assert(cross(sub(P[j],P[i]),sub(P[k],P[i]))!==0n);
let R={P:P.map(p=>p.map(String)),midpoint:c.map(String),cosineTargetFactorSquares:[s,a,b,c].map(u=>[String(sq(u)),String(norm(u))]),rays:v.map(p=>p.map(String)),positiveZeroCombination:["1","2","2"]};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("A3ObtuseSphereResult",R);text(R)}
