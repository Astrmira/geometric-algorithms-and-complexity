function endpoints(w){let f=[],l=[];for(let i=0;i<w.length;i++){let x=w[i];if(f[x]===undefined)f[x]=i;l[x]=i;}return {f,l};}
function handoffs(w){let {f,l}=endpoints(w),a=[];for(let i=0;i+1<w.length;i++)if(l[w[i]]===i&&f[w[i+1]]===i+1)a.push(i);return a;}
function doubles(w){let {f,l}=endpoints(w),a=[];for(let i=0;i+3<w.length;i++)if(w[i]===w[i+2]&&w[i+1]===w[i+3]&&f[w[i+1]]===i+1&&l[w[i]]===i+2)a.push(i);return a;}
function expand(w,choose){let V=new Set(choose),a=[];for(let i=0;i<w.length;i++){a.push(w[i]);if(V.has(i))a.push(w[i+1],w[i]);}return a;}
function contract(w){let D=doubles(w),del=new Set();for(let i of D){if(del.has(i+1)||del.has(i+2))throw Error('overlap');del.add(i+1);del.add(i+2);}let s=[],map=Array(w.length).fill(-1);
 for(let i=0;i<w.length;i++)if(!del.has(i)){map[i]=s.length;s.push(w[i]);}
 let chosen=D.map(i=>map[i]);for(let i of D)if(map[i]<0||map[i+3]!==map[i]+1)throw Error('retained');
 return{s,chosen,map,del,D};
}
function legal(w){if(!w.length)return true;let n=Math.max(...w)+1,next=0,seen=new Set();for(let i=0;i<w.length;i++){if(i&&w[i]===w[i-1])return false;if(!seen.has(w[i])){seen.add(w[i]);if(w[i]!==next++)return false;}}
 for(let x=0;x<n;x++)for(let y=0;y<x;y++){let k=0,z=-1;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k>4)return false;}return true;}
function loss(w,S){let out=[];for(let x of w)if(!S.includes(x)&&x!==out.at(-1))out.push(x);return w.length-out.length;}
function signature(w,map=null,del=null){
 let pr=Array(w.length).fill(-1),nx=Array(w.length).fill(-1),last=new Map();for(let i=0;i<w.length;i++){let p=last.get(w[i]);if(p!==undefined){pr[i]=p;nx[p]=i;}last.set(w[i],i);}
 let a=[],e=[];let enc=x=>map?map[x]:x;
 for(let i=0;i<w.length;i++)if(nx[i]>=0&&(!del||!del.has(i)&&!del.has(nx[i]))){a.push([enc(i),enc(nx[i]),nx[i]===i+2]);}
 for(let i=1;i<w.length;i++)if(pr[i]>=0&&nx[i-1]>=0&&(!del||![pr[i],i,i-1,nx[i-1]].some(x=>del.has(x))))e.push([enc(pr[i]),enc(i),enc(i-1),enc(nx[i-1])]);
 return JSON.stringify([a,e]);
}
function run(n,maxLen){
 const w=[],direct=new Set(),skels=[],counts=Array.from({length:n+1},()=>Array(maxLen+1).fill(0)),gc=counts.map(a=>a.map(()=>0));let words=0,ds=0,hs=0,wrap=0,lossTests=0,maxh=0,generated=0,expansionBeyond=0,skelH=0,signatureTests=0,multi=0;
 const lam=[0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163];
 function key(a){return a.join('');}
 function check(used){
  if(!w.length)return;words++;let K=key(w);if(direct.has(K))throw Error('direct repeated');direct.add(K);counts[used][w.length]++;
  let H=handoffs(w),C=contract(w),G=handoffs(C.s);hs+=H.length;ds+=C.D.length;maxh=Math.max(maxh,H.length);if(C.D.length>1)multi++;
  if(!legal(C.s)||doubles(C.s).length||G.length!==H.length+C.D.length||key(expand(C.s,C.chosen))!==K)throw Error('contraction');
  if(C.chosen.some(i=>!G.includes(i)))throw Error('choose');
  if(signature(w,C.map,C.del)!==signature(C.s))throw Error('other graph changed');signatureTests++;
  let all=expand(w,H);if(!legal(all)||all.length!==w.length+2*H.length||handoffs(all).length||doubles(all).length!==C.D.length+H.length||all.length>lam[used])throw Error('all expansion');
  if(all.length>maxLen)expansionBeyond++;
  if(!C.D.length){skels.push(w.slice());skelH+=H.length;}
  for(let i of C.D){let A=w[i],B=w[i+1],z=i>0&&i+4<w.length&&w[i-1]===w[i+4]?1:0;
   if(loss(w,[A,B])!==loss(w,[A])+loss(w,[B])-2+z)throw Error('pair deletion identity');lossTests++;wrap+=z;
  }
 }
 function rec(used){check(used);if(w.length===maxLen)return;for(let x=0;x<Math.min(n,used+1);x++){if(w.at(-1)===x)continue;let ok=true;for(let y=0;y<used;y++)if(y!==x){let last=-1,r=0;for(let a of w)if((a===x||a===y)&&a!==last){r++;last=a;}if(r+(last!==x)>4){ok=false;break;}}if(ok){w.push(x);rec(Math.max(used,x+1));w.pop();}}}
 rec(0);
 let seen=new Set();for(let S of skels){let H=handoffs(S);for(let b=0;b<2**H.length;b++){let C=H.filter((_,i)=>b>>i&1),a=expand(S,C);if(a.length>maxLen)continue;let K=key(a);if(seen.has(K)||!direct.has(K)||!legal(a))throw Error('expansion census');seen.add(K);generated++;gc[Math.max(...a)+1][a.length]++;}}
 if(seen.size!==direct.size||JSON.stringify(gc)!==JSON.stringify(counts))throw Error('census');
 return {n,maxLen,words,skels:skels.length,skelH,generated,ds,hs,maxh,wrap,lossTests,expansionBeyond,signatureTests,multi,counts:counts.map(a=>a.reduce((x,y)=>x+y,0)),maxByN:counts.map(a=>a.findLastIndex(x=>x>0))};
}
console.log(JSON.stringify([run(4,12),run(5,17),run(6,14)],null,2));