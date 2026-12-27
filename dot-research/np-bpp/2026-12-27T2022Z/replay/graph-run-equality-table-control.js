// Independent equality-run clone local optimum across all endpoint orders.
function run(){
function perm(a){return a.length===0?[[]]:a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[v,...p]))}const P=perm([0,1,2,3]);
const bit=(x,i)=>(x>>i)&1,dis=(a,b)=>a!==b?1:0;const cost=(x,p)=>dis(bit(x,p[0]),bit(x,p[1]))+dis(bit(x,p[1]),bit(x,p[2]))+dis(bit(x,p[2]),bit(x,p[3]));
const base=Array.from({length:16},()=>Array(16).fill(99));
for(let u=0;u<16;u++)for(let v=0;v<16;v++)for(let w=0;w<16;w++){let d=dis(bit(w,0),bit(w,1))+dis(bit(w,2),bit(w,3));for(let i=0;i<4;i++)if(bit(u,i)===(i<2?1:0)&&bit(v,i)===(i<2?0:1)&&bit(w,i)!==(i%2===0?1:0))d++;base[u][v]=Math.min(base[u][v],d)}
let checks=0;
for(const p of P)for(const q of P){const min=Array(16).fill(99);for(let u=0;u<16;u++)for(let v=0;v<16;v++){let a=bit(u,p[0]),b=bit(u,p[3]),c=bit(v,q[0]),d=bit(v,q[3]),k=a+2*b+4*c+8*d;min[k]=Math.min(min[k],base[u][v]+cost(u,p)+cost(v,q))}
for(let k=0;k<16;k++){let a=bit(k,0),b=bit(k,1),c=bit(k,2),d=bit(k,3),expected=dis(a,b)+dis(c,d)+(a===b&&c===d&&a!==c?1:0);if(min[k]!==expected)throw Error("local table");checks++}}
return {orderPairs:P.length**2,endpointChecks:checks,localCloneAssignments:16**3,scope:"actual local equality-run reduced guard cost, not full physical compiler replay"}
}
run()
