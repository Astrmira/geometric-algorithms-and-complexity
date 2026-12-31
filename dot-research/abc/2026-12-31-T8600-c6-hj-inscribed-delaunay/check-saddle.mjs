const DU=1000000n,EE=100n,D=(EE*DU)**2n,FACTOR=D/DU,P=[1,0,3,2];let seed=7163829;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
let stock=[];
for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 let U=BigInt(rng()%5)-2n,V=BigInt(rng()%5)-2n,W=BigInt(rng()%9)-4n;
 if(i===0&&j===P[i])U=5n;if(i===3&&j===P[i])U=-5n;if(j===0&&i===1)V=5n;if(j===3&&i===2)V=-5n;
 let u=BigInt(i)*DU+U,v=BigInt(j)*DU+V,x=EE*u+v,y=EE*v-u;
 stock.push({i,j,u,v,W,p:[x*EE*DU,y*EE*DU,x*y+W*FACTOR]})
}
const sub=(a,b)=>a.map((x,i)=>x-b[i]), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
let asserts=0;function ck(x,m){asserts++;if(!x)throw Error(m)}
let row=i=>Array.from({length:4},(_,j)=>i*4+j),col=j=>Array.from({length:4},(_,i)=>i*4+j),diag=P.map((j,i)=>i*4+j),E=[...Array.from({length:4},(_,i)=>row(i)),...Array.from({length:4},(_,i)=>col(i)),diag];
let determinants=[];
for(let l=0;l<9;l++){let [a,b,c,d]=E[l].map(i=>stock[i].p),det=dot(sub(b,a),cross(sub(c,a),sub(d,a)));ck(det!==0n,"full tetra");determinants.push(String(det))}
let certs=[];
function sep(A,B,fun,label,shared=null){
 let f=A.map(k=>[k,fun(k)]),g=B.map(k=>[k,fun(k)]);
 for(let [k,v] of f)ck(k===shared?v===0n:v>0n,"first strict: "+label);for(let [k,v] of g)ck(k===shared?v===0n:v<0n,"second strict: "+label);
 certs.push({label,A,B,shared,first:f.map(([k,v])=>String(v)),second:g.map(([k,v])=>String(v))})
}
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 sep(row(i),row(j),k=>BigInt(i+j)*DU-2n*stock[k].u,"rows "+i+","+j);
 sep(col(i),col(j),k=>BigInt(i+j)*DU-2n*stock[k].v,"cols "+i+","+j)
}
function zeta(o,k){let a=stock[o].p,b=stock[k].p;return (b[2]-a[2])*D-a[1]*(b[0]-a[0])-a[0]*(b[1]-a[1])}
for(let i=0;i<4;i++)for(let j=0;j<4;j++){let o=i*4+j;sep(row(i),col(j),k=>zeta(o,k),"row-col "+i+","+j,o)}
let F=D*D/DU;
for(let i of [0,3]){
 let j=P[i],o=4*i+j,s=i===0?1n:-1n;
 sep(diag,row(i),k=>s*(stock[k].u-stock[o].u),"D-row extreme "+i,o);
 let lam=i===0?3n:-3n;
 sep(diag,col(j),k=>zeta(o,k)-lam*(stock[k].v-stock[o].v)*F/2n,"D-col inner "+i,o)
}
for(let i of [1,2]){
 let j=P[i],o=4*i+j,s=j===0?1n:-1n;
 sep(diag,col(j),k=>s*(stock[k].v-stock[o].v),"D-col extreme "+i,o);
 let lam=i===1?3n:-3n,t=i===1?-1n:1n;
 sep(diag,row(i),k=>zeta(o,k)-lam*(stock[k].u-stock[o].u)*F/2n+t*(stock[k].v-stock[o].v)*F/25n,"D-row inner "+i,o)
}
ck(certs.length===36,"all unordered edge pairs");
let independentPairs=0,minRaw=null;
for(let s of certs){for(let v of [...s.first,...s.second]){v=BigInt(v);if(v<0n)v=-v;if(v&&(!minRaw||v<minRaw))minRaw=v}
 let x=s.A.filter(a=>s.B.includes(a));ck(x.length===(s.shared===null?0:1),"shared point inventory");independentPairs++}
console.log(JSON.stringify({D:String(D),DU:String(DU),P,stock:stock.map(s=>({i:s.i,j:s.j,u:String(s.u),v:String(s.v),W:String(s.W),p:s.p.map(String)})),determinants,certs,independentPairs,minRaw:String(minRaw),asserts}))
