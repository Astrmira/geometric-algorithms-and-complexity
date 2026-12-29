const q=7;
function perms(a){if(a.length===0)return [[]];let out=[];for(let i=0;i<a.length;i++)for(let p of perms([...a.slice(0,i),...a.slice(i+1)]))out.push([a[i],...p]);return out}
function pairs(p,s){let out=[];for(let i=0;i<q;i++)for(let j=i+1;j<q;j++)if((i<s)===(j<s))out.push([p[i],p[j]]);return out}
let As=perms([2,3,4,5,6]).map(p=>pairs([0,1,...p],7)),Bs=[];
for(let p of perms([1,2,3,4,5,6]))for(let s=4;s<=q;s++)Bs.push(pairs([0,...p],s));
const mask=127;
function acyclic(m,D){while(m){let n=m;for(let i=0;i<q;i++)if((m>>i&1)&&!(D[i]&m))n^=1<<i;if(n===m)return false;m=n}return true}
function allows(D){const M=new Uint8Array(q);for(let x=0;x<q;x++)for(let y=x+1;y<q;y++)if((D[x]>>y&1)&&(D[y]>>x&1)){M[x]|=1<<y;M[y]|=1<<x}
 for(let x=0;x<q;x++)for(let y=x+1;y<q;y++)if((M[x]>>y&1)&&(M[x]&M[y]))return false;
 for(let m=1;m<=mask;m+=2)if(acyclic(m,D)&&acyclic(mask^m,D))return true;
 return false;
}
function match(M,offset){let own=new Int8Array(q).fill(-1);
 function dfs(i){let v=M[offset+i]&~seen;while(v){let b=v&-v;v^=b;let j=31-Math.clz32(b);if(seen&b)continue;seen|=b;if(own[j]<0||dfs(own[j])){own[j]=i;return true}}return false}
 let ans=0,seen=0;for(let i=0;i<q;i++){seen=0;if(dfs(i))ans++}return ans}

function tops(mask,D){
 let arr=[];
 function go(m,p){if(!m){arr.push(p);return}
  for(let i=0;i<q;i++)if(m>>i&1){let ok=true;for(let j=0;j<q;j++)if((m>>j&1)&&(D[j]>>i&1)){ok=false;break}if(ok)go(m^(1<<i),[...p,i])}
 }
 go(mask,[]);return arr
}
function cover2(E){
 function sub(a,b,r){
   let edge=E.find(([i,j])=>i!==a&&j!==a&&i!==b&&j!==b);
   if(!edge)return [a,b];if(r===0)return null;
   for(let x of edge){let v=sub(a===-1?x:a,a===-1?b:x,r-1);if(v)return v}
   return null
 }
 return sub(-1,-1,2)
}
let layouts=0,partitionCt=0,orderCt=0,checked=0,found=null;
let M=new Uint8Array(q*q*q);let D=Array.from({length:3},()=>new Uint8Array(q));
let E=[];
outer:for(let ai=0;ai<As.length;ai++)for(let bi=0;bi<Bs.length;bi++){
 let A=As[ai],B=Bs[bi];M.fill(0);E=[];
 for(let [i,k]of A)for(let [j,l]of B){let x=(i+j)%q,y=(k+l)%q;if(x!==y){M[(x*q+y)*q+i]|=1<<k;E.push([i*q+j,k*q+l,x,y])}}
 for(let d of D)d.fill(0);
 for(let x=0;x<q;x++)for(let y=0;y<q;y++)if(x!==y){let m=match(M,(x*q+y)*q);for(let r=0;r<Math.min(3,m);r++)D[r][x]|=1<<y}
 if(!allows(D[2]))continue;layouts++;
 for(let m=1;m<=mask;m+=2){
   if(!acyclic(m,D[2])||!acyclic(mask^m,D[2]))continue;
   partitionCt++;
   let X=tops(m,D[2]),Y=tops(mask^m,D[2]);
   for(let p of X)for(let z of Y){orderCt++;let rank=new Int8Array(q);for(let i=0;i<p.length;i++)rank[p[i]]=i;for(let i=0;i<z.length;i++)rank[z[i]]=i;
    let bad=E.filter(e=>((m>>e[2]&1)===(m>>e[3]&1))&&rank[e[2]]>rank[e[3]]).map(e=>e.slice(0,2));
    checked++;let w=cover2(bad);if(w){found={ai,bi,A,B,p,z,remove:w,violations:bad.length};break outer}
   }
 }
}
console.log(JSON.stringify({layouts,partitionCt,orderCt,checked,found}));

