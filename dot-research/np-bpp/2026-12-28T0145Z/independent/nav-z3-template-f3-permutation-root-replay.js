"use strict";
function template(d){
 const rows=[["p","q","z"],["p","q","w"],["z","w","t"]],defs=[];let g=0;
 function sum(x,y,out){if(out==="t"){rows.push([x,y,"z"]);defs.push([out,x,y,null]);return out;}out=out??"u"+g++;const bar="bar_"+out;rows.push([out,bar,"z"],[x,y,bar]);defs.push([out,x,y,bar]);return out;}
 const leaves=Array.from({length:3},(_,a)=>Array.from({length:3},(_,b)=>"W"+a+b)).flat();
 function reduce(xs,isroot=true){if(xs.length===1)return xs[0];const mid=Math.floor(xs.length/2),a=reduce(xs.slice(0,mid),false),b=reduce(xs.slice(mid),false);return sum(a,b,isroot?"t":undefined);}
 reduce(leaves);
 for(const cat of ["A","B","C"])for(let h=0;h<3;h++){const ls=leaves.filter(s=>{const a=+s[1],b=+s[2];return cat==="A"?a===h:cat==="B"?b===h:(a+b+h)%3===d;});sum(sum(ls[0],ls[1]),ls[2],cat+h);}
 const labels=[...new Set(rows.flat())];if(rows.length!==54||labels.length!==64||rows.some(r=>new Set(r).size!==3)||new Set(rows.map(r=>[...r].sort().join())).size!==54)throw Error("template count");
 let wordChecks=0,profiles=[];for(let j=0;j<9;j++)for(let p=0;p<2;p++){const v={p,q:1-p,z:0,w:0,t:1};leaves.forEach((x,k)=>v[x]=+(j===k));for(const [out,a,b,bar] of defs){const z=v[a]+v[b];if(z>1)throw Error("bad sum");if(out==="t"&&v.t!==z)throw Error("root");v[out]=z;if(bar)v[bar]=1-z;}for(const r of rows){if(r.reduce((a,x)=>a+v[x],0)!==1)throw Error("physical");wordChecks++;}const x=["A","B","C"].map(c=>[0,1,2].find(h=>v[c+h]===1));if(x.reduce((a,b)=>a+b,0)%3!==d)throw Error("arithmetic");profiles.push(x);}
 const unique=[...new Set(profiles.map(p=>p.join()))].map(s=>s.split(",").map(Number));if(unique.length!==9)throw Error("menu");
 const ps=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],triplePermChecks=[];
 for(const a of ps)for(const b of ps)for(const c of ps){const p=unique.map(x=>[a[x[0]],b[x[1]],c[x[2]]]),s=new Set(p.map(x=>x.join()));let eq=0;for(let i=1;i<3;i++)for(let j=1;j<3;j++)for(let k=1;k<3;k++)for(let t=0;t<3;t++){const z=[];for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let w=0;w<3;w++)if((i*x+j*y+k*w)%3===t)z.push([x,y,w]);if(z.every(q=>s.has(q.join())))eq++;}if(eq!==2)throw Error("not affine plane");triplePermChecks.push(eq);}
 const supports=[];for(let c=0;c<3;c++)for(let i=0;i<3;i++)supports.push(new Set(unique.map((x,j)=>x[c]===i?j:-1).filter(j=>j>=0)));
 let within=0,cross=0;for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){const k=[...supports[i]].filter(x=>supports[j].has(x)).length;if(Math.floor(i/3)===Math.floor(j/3)){if(k!==0)throw Error("within");within++;}else{if(k!==1)throw Error("cross");cross++;}}
 return {d,rows:rows.length,labels:labels.length,wordChecks,menu:unique.length,permChecks:triplePermChecks.length,within,cross};
}
console.log(JSON.stringify([0,1,2].map(template)));