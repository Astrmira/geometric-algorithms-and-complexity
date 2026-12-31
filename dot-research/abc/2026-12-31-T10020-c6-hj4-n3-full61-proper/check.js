const fs=require("fs"),path=require("path"),base=process.argv[2]||__dirname,read=f=>JSON.parse(fs.readFileSync(path.join(base,f),"utf8"));
const B=read("bank.json"),P=B.P.map(p=>p.map(BigInt)),Z=BigInt,abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),norm=v=>{let g=v.reduce(gcd,0n)||1n;return v.map(x=>x/g)},scale=(a,t)=>a.map(x=>x*t),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(cross(a,b),c),dir=(p,q)=>norm(sub(scale(q.slice(0,3),p[3]),scale(p.slice(0,3),q[3]))),fmt=v=>v.map(String);
let checks=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m+" "+checks)};
let words=Array.from({length:64},(_,i)=>[i>>4,(i>>2)&3,i&3]),L=[];for(let S=1;S<8;S++)for(let w of words){if(w.some((x,i)=>(S>>i&1)&&x!==0))continue;L.push({S,e:Array.from({length:4},(_,t)=>w.map((x,i)=>(S>>i&1)?t:x)).map(([a,b,c])=>16*a+4*b+c)})}
ck(JSON.stringify(L)===JSON.stringify(B.L)&&L.length===61,"line enumeration");ck(P.length===64&&P.every(p=>p[3]>0n&&Z(B.commonDenominator)%p[3]===0n),"homogeneous coordinates");
for(let i=0;i<64;i++)for(let j=i+1;j<64;j++)ck(dir(P[i],P[j]).some(x=>x!==0n),"distinct points");
let vols=L.map((l,i)=>[i,String(det(...l.e.slice(1).map(j=>dir(P[l.e[0]],P[j]))))]);ck(vols.every(v=>v[1]!=="0")&&JSON.stringify(vols)===JSON.stringify(B.volume),"all volumes");
let C=B.certificateFiles.flatMap(read),map=new Map(C.map(c=>[c.i+","+c.j,c]));ck(C.length===1830&&map.size===1830,"certificate inventory");
function geom(i,j){let a=L[i].e,b=L[j].e,s=a.filter(x=>b.includes(x)),G=[];ck(s.length<=1,"no repeated pair labels");if(s.length){let p=s[0];for(let q of a.filter(q=>q!==p))G.push(dir(P[p],P[q]));for(let q of b.filter(q=>q!==p))G.push(dir(P[q],P[p]))}else G=b.flatMap(y=>a.map(x=>dir(P[y],P[x])));return {G,s}}
function sep(G){let n=[0n,0n,0n],rays=0;for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){let w=norm(cross(G[i],G[j]));if(w.every(x=>x===0n))continue;for(let e of [1n,-1n]){let z=scale(w,e);if(G.every(g=>dot(z,g)>=0n)){n=add(n,z);rays++}}}n=norm(n);if(!G.every(g=>dot(n,g)>0n))return null;return {n,margin:G.reduce((s,g)=>{let d=dot(n,g);return s===null||d<s?d:s},null),rays}}
let positive=0,disjoint=0,shared=0,directionChecks=0;
for(let i=0;i<61;i++)for(let j=i+1;j<61;j++){
 let {G,s}=geom(i,j),c=map.get(i+","+j);ck(!!c,"pair certificate present");ck(JSON.stringify(c.common)===JSON.stringify(s),"shared labels");
 let n=c.n.map(Z),m=null;for(let g of G){let d=dot(n,g);ck(d>0n,"strict separating normal");if(m===null||d<m)m=d;directionChecks++}
 ck(String(m)===c.margin,"exact supplied margin");let a=sep(G);ck(!!a,"independent normal");
 ck(JSON.stringify({n:fmt(a.n),margin:String(a.margin),rays:a.rays})===JSON.stringify({n:c.n,margin:c.margin,rays:c.rays}),"deterministic normal replay");positive++;if(s.length)shared++;else disjoint++;
}
ck(positive===1830&&disjoint===1458&&shared===372,"all61 proper");
console.log(JSON.stringify({points:P.length,lines:L.length,nonzeroVolumes:vols.length,pairs:1830,positive,disjoint,shared,directionChecks,failures:0,checks},null,2));