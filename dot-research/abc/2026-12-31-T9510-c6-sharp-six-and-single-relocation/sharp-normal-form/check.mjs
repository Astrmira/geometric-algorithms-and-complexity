const pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],classes=new Map,C=Array(6).fill(0);let total=0,both5=0,checks=0,chainCount=0,sumCount=0;function ck(x,m){checks++;if(!x)throw Error(m)}
function evaluate(){total++;let flip=Array.from({length:4},()=>Array(4).fill(0)),R=Array.from({length:3},()=>Array.from({length:4},()=>Array(4).fill(false)));
 for(let [k,[i,j]] of pairs.entries()){let s=C[k];if(!s)continue;let a=(s-1)>>1,b=(s-1)&1,m=1<<a;flip[i][j]=b?7^m:m;flip[j][i]=7^flip[i][j];R[a][b?j:i][b?i:j]=true}
 const counts=[1,2].map(t=>{let c=1;for(let S=1;S<7;S++){let signs=[0,1,2,3].filter(s=>s!==t).map(s=>Math.sign(s-t)*(flip[t][s]===S?-1:1));if(signs.some(x=>x!==signs[0]))c++}return c});if(counts.some(x=>x>5))return;both5++;
 ck(counts[0]===5&&counts[1]===5,"at most two lost directions per middle");
 let chain=null;for(let h=0;h<3;h++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++){if(R[h][i][j]&&R[h][j][k])chain={h,i,j,k,s:1};if(R[h][k][j]&&R[h][j][i])chain={h,i,j,k,s:-1}}
 let neg=[],pos=[];for(let [k,[s,t]] of pairs.entries()){let code=C[k],bad=code?((code-1)&1?1<<((code-1)>>1):7^(1<<((code-1)>>1))):-1;for(let m=0;m<8;m++){let a=Array(12).fill(0);for(let j=0;j<3;j++)a[3*(m>>j&1?t:s)+j]=1;(m===bad?neg:pos).push({s,t,m,a})}}
 let Sums=new Map;for(let i=0;i<pos.length;i++)for(let j=i;j<pos.length;j++){let k=pos[i].a.map((x,r)=>x+pos[j].a[r]).join("");Sums.set(k,[pos[i],pos[j]])}
 let id=null;outer:for(let i=0;i<neg.length;i++)for(let j=i;j<neg.length;j++){let key=neg[i].a.map((x,k)=>x+neg[j].a[k]).join("");if(Sums.has(key)){id={neg:[neg[i],neg[j]].map(x=>[x.s,x.t,x.m]),pos:Sums.get(key).map(x=>[x.s,x.t,x.m])};break outer}}
 ck(chain!==null||id!==null,"every putative two-5 profile contradicts plane-chain or two-sum");if(chain)chainCount++;if(id)sumCount++;
 classes.set(C.join(""),{counts,chain,id})
}
function rec(k){if(k===6){evaluate();return}for(let s=0;s<7;s++){C[k]=s;rec(k+1)}}rec(0);
ck(total===117649&&both5===1050,"complete pair corner table");
const canonical=new Map;for(let [key,val] of classes){let C=key.split("").map(Number),variants=[];for(let p of perms)for(let rev of [false,true]){let out=Array(6).fill(0);for(let [k,[i,j]] of pairs.entries()){let s=C[k];if(!s)continue;let a=(s-1)>>1,b=(s-1)&1,I=rev?3-j:i,J=rev?3-i:j,z=pairs.findIndex(x=>x[0]===I&&x[1]===J);out[z]=1+2*p[a]+(rev?1-b:b)}variants.push(out.join(""))}variants.sort();canonical.set(variants[0],classes.get(variants[0]))}
ck(canonical.size===89,"symmetry class count");
console.log(JSON.stringify({total,both5,chainCount,sumCount,classes:[...canonical.entries()].map(([key,v])=>({key,...v})),checks}));