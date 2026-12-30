#!/usr/bin/env node
// Independently direct mode-based search for <=6 missing; no cover antichain.
"use strict";
const k=7,bit=Array.from({length:49},(_,i)=>1n<<BigInt(i));
let perms=[];function go(a,i=0){if(i===k){perms.push(a.slice());return;}for(let j=i;j<k;j++){[a[i],a[j]]=[a[j],a[i]];go(a,i+1);[a[i],a[j]]=[a[j],a[i]];}}go(Array.from({length:k},(_,i)=>i));
function code(p){let z=0;for(let i=0;i<7;i++)z|=p[i]<<(3*i);return z;}
function cnt(x){let n=0;while(x){x&=x-1n;n++;}return n;}
const rsets=[];for(let sg=0;sg<2;sg++)for(let p=0;p<=7;p++){const A=[];for(let i=0;i<7;i++){let a=[];for(let j=0;j<7;j++)if(j!==i&&(i<p)===(j<p)&&((j>i)===(sg===0?(i<p):(i>=p))))a.push(j);A.push(a);}rsets.push(A);}
const R=[];for(let a=0;a<16;a++)for(let b=0;b<16;b++)if(a<8||b<8){let v=[];for(let i=0;i<7;i++)for(let j=0;j<7;j++){let x=0n;for(let u of rsets[a][i])for(let w of rsets[b][j])x|=bit[7*u+w];v.push(x);}R.push(v);}
const U=new Map();for(const pi of perms){let sm=pi.reduce((z,j,i)=>z|bit[7*i+j],0n),a=new Set();for(const F of R){let x=0n;for(let i=0;i<7;i++)x|=F[7*i+pi[i]];x&=~sm;if(cnt(x)<=6)a.add(x.toString(16));}U.set(code(pi),[...a].map(x=>BigInt("0x"+x)));}
const As=perms.filter(p=>p[0]===0&&p[1]===1),Bs=perms.filter(p=>p[0]===0);
const cache=new Map();function modes(p){let c=code(p);if(cache.has(c))return cache.get(c);let src=p.map((j,i)=>bit[7*i+j]),sm=src.reduce((a,b)=>a|b,0n);
let a=[],sx=new Set();for(const F of R){let k=p.map((j,i)=>F[7*i+j]&~sm);let key=k.map(x=>x.toString(16)).join(",");if(!sx.has(key)){sx.add(key);a.push(k);}}let z={src,sm,a};cache.set(c,z);return z;}
let orders=0,seeds=0,states=0,compat=0,modeExt=0,ans=[],passingOrders=0,maxdepth=0,branches=0;
for(const A of As)for(const B of Bs){orders++;let inv=[];B.forEach((x,i)=>inv[x]=i);const ps=[];for(let k=0;k<7;k++)ps.push(A.map(a=>inv[(2*k-a+7)%7]));let u=ps.map(p=>U.get(code(p)));if(!u.some(x=>x.length))continue;
let ms=ps.map(modes);let pass=null;
function run(seed,M0){
 let visited=new Set(),fixed=ms[seed].sm;
 function dfs(M,dep){
 let sk=M.toString(16);if(visited.has(sk))return null;visited.add(sk);states++;maxdepth=Math.max(maxdepth,dep);
 let rem=6-cnt(M),bad=-1;
 for(let k=0;k<7;k++){if(k===seed)continue;let ok=false,{src,a}=ms[k];for(const rs of a){compat++;let yes=true;for(let i=0;i<7;i++)if(!(M&src[i])&&(rs[i]&~M)){yes=false;break;}if(yes){ok=true;break;}}if(!ok){bad=k;break;}}
 if(bad<0)return M;
 if(rem<=0)return null;
 let {src,a}=ms[bad],ex=new Set();
 for(const rs of a){modeExt++;let need=[];for(let i=0;i<7;i++)if(!(M&src[i])){let z=rs[i]&~M;if(z)need.push([src[i],z]);}
 function gen(j,newm){
   if(cnt(newm)>rem)return;
   if(j===need.length){ex.add(newm.toString(16));return;}
   let [s,z]=need[j];
   if((newm&s)||!(z&~newm)){gen(j+1,newm);return;}
   gen(j+1,newm|s);
   if(!(z&fixed))gen(j+1,newm|z);
 }
 gen(0,0n);
 }
 let opts=[...ex].map(z=>BigInt("0x"+z)).sort((a,b)=>cnt(a)-cnt(b));let minimal=[];
 for(const x of opts){if(!x||minimal.some(y=>(x&y)===y))continue;minimal.push(x);}
 branches+=minimal.length;
 for(const x of minimal){let z=dfs(M|x,dep+1);if(z!==null)return z;}
 return null;
 }
 return dfs(M0,0);
}
for(let k=0;k<7&&!pass;k++)for(const m of u[k]){seeds++;let z=run(k,m);if(z!==null){pass={A,B,seed:k,mask:z.toString(16),missing:cnt(z)};break;}}
if(pass){passingOrders++;if(ans.length<10)ans.push(pass);}
if(orders%10000===0)console.log("PROGRESS",JSON.stringify({orders,seeds,states,passingOrders,maxdepth}));
}
console.log(JSON.stringify({orders,seeds,states,compat,modeExt,branches,maxdepth,passingOrders,ans},null,2));
