function main(){
const Z=[0,0],O=[1,0],S=[0,1];const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[0],-x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>[x[0]*y[0]+2*x[1]*y[1],x[0]*y[1]+x[1]*y[0]],zero=x=>x[0]===0&&x[1]===0,dot=(x,y)=>x.reduce((s,a,i)=>add(s,mul(a,y[i])),Z),cross=(x,y)=>[sub(mul(x[1],y[2]),mul(x[2],y[1])),sub(mul(x[2],y[0]),mul(x[0],y[2])),sub(mul(x[0],y[1]),mul(x[1],y[0]))];
function perms(xs){if(!xs.length)return [[]];return xs.flatMap((x,i)=>perms(xs.filter((_,j)=>j!==i)).map(y=>[x,...y]))}
const M=new Map;for(let f of [[O,Z,Z],[O,O,Z],[O,S,Z],[O,O,S]])for(let p of perms(f))for(let m=0;m<8;m++){let r=p.map((a,i)=>m>>i&1?neg(a):a),first=r.find(x=>!zero(x));if(first[0]<0||first[1]<0)r=r.map(neg);M.set(JSON.stringify(r),r)}
let rays=[...M.values()],n=rays.length,pairs=[],tri=[],covered=new Set;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(zero(dot(rays[i],rays[j])))pairs.push([i,j]);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(zero(dot(rays[i],rays[j]))&&zero(dot(rays[i],rays[k]))&&zero(dot(rays[j],rays[k]))){tri.push([i,j,k]);covered.add(i+":"+j);covered.add(i+":"+k);covered.add(j+":"+k)}
let R=tri.slice(),added=0;for(let [i,j] of pairs)if(!covered.has(i+":"+j)){let c=cross(rays[i],rays[j]);if(c.every(zero))throw Error("zero cross");R.push([i,j,rays.length]);rays.push(c);added++}
let dup=0;for(let i=0;i<rays.length;i++)for(let j=i+1;j<rays.length;j++)if(cross(rays[i],rays[j]).every(zero))dup++;
for(let [i,j,k] of R){if(!zero(dot(rays[i],rays[j]))||!zero(dot(rays[i],rays[k]))||!zero(dot(rays[j],rays[k])))throw Error("not ortho")}
let nodes=0,leaves=0,forces=0;function search(a){nodes++;a=a.slice();let change=true;while(change){change=false;for(let r of R){let one=r.filter(i=>a[i]===1).length,free=r.filter(i=>a[i]===-1);if(one>1||(!one&&!free.length)){leaves++;return false}if(one===1){for(let i of free){a[i]=0;forces++;change=true}}else if(free.length===1){a[free[0]]=1;forces++;change=true}}}let best=R.map(r=>r.filter(i=>a[i]===-1)).filter(r=>r.length).sort((a,b)=>a.length-b.length)[0];if(!best)return true;let i=best[0];a[i]=0;if(search(a))return true;a[i]=1;return search(a)}
let sat=search(Array(rays.length).fill(-1));if(sat||n!==33||pairs.length!==72||tri.length!==16||added!==24||dup)throw Error("wrong");return {original:n,orthogonalPairs:pairs.length,triads:tri.length,added,uniqueGeometricRays:rays.length,contexts:R.length,orthoChecks:3*R.length,sat,nodes,leaves,forces}
}
console.log(JSON.stringify(main(),null,2));
