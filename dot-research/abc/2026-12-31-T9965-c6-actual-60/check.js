const fs=require("fs"),path=require("path"),base=process.argv[2]||__dirname,read=f=>JSON.parse(fs.readFileSync(path.join(base,f),"utf8"));
const bank=read("bank.json"),P=bank.P.map(p=>p.map(BigInt)), Z=BigInt,abs=x=>x<0n?-x:x, dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,t)=>a.map(x=>x*t),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(cross(a,b),c),gcd=(a,b)=>b?gcd(b,a%b):abs(a),norm=a=>{let g=a.reduce(gcd,0n)||1n;return a.map(x=>x/g)},fmt=a=>a.map(String);
let checks=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m+" #"+checks)};
const words=Array.from({length:64},(_,i)=>[i>>4,(i>>2)&3,i&3]),L=[];for(let S=1;S<8;S++)for(let w of words){if(w.some((x,i)=>(S>>i&1)&&x!==0))continue;L.push({S,e:Array.from({length:4},(_,t)=>w.map((x,i)=>(S>>i&1)?t:x)).map(([a,b,c])=>16*a+4*b+c)})}
ck(JSON.stringify(L)===JSON.stringify(bank.L),"line enumeration");ck(P.length===64&&P.every(p=>p[3]>0n),"homogeneous coordinates");
const dir=(p,q)=>norm(sub(scale(q.slice(0,3),p[3]),scale(p.slice(0,3),q[3])));
for(let i=0;i<64;i++)for(let j=i+1;j<64;j++)ck(dir(P[i],P[j]).some(x=>x!==0n),"distinct labels");
function geom(i,j){let a=L[i].e,b=L[j].e,common=a.filter(q=>b.includes(q)),G=[],labels=[];if(common.length){ck(common.length===1,"shared at most one");let p=common[0];for(let q of a.filter(q=>q!==p)){G.push(dir(P[p],P[q]));labels.push([1,q])}for(let q of b.filter(q=>q!==p)){G.push(dir(P[q],P[p]));labels.push([-1,q])}}else for(let p of b)for(let q of a)G.push(dir(P[p],P[q]));return {G,common,labels}}
function sep(G){let n=[0n,0n,0n],rays=0;for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){let w=norm(cross(G[i],G[j]));if(w.every(x=>x===0n))continue;for(let e of [1n,-1n]){let z=scale(w,e);if(G.every(g=>dot(z,g)>=0n)){n=add(n,z);rays++}}}n=norm(n);if(!G.every(g=>dot(n,g)>0n))return null;return {n,margin:G.reduce((s,g)=>{let d=dot(n,g);return s===null||d<s?d:s},null),rays}}
const supply=bank.certificateFiles.flatMap(read),map=new Map(supply.map(c=>[c.i+","+c.j,c]));ck(map.size===1829&&supply.length===1829,"certificate inventory");
let volumes=[],positive=0,properDisjoint=0,properShared=0,selPositive=0,selDisjoint=0,selShared=0,fail=[];
for(let i=0;i<61;i++){let e=L[i].e,v=det(...e.slice(1).map(j=>dir(P[e[0]],P[j])));ck(v!==0n,"nonzero tetra volume");volumes.push([i,String(v)]);}
ck(JSON.stringify(volumes)===JSON.stringify(bank.full61.nonzeroVolumes),"volume values");
for(let i=0;i<61;i++)for(let j=i+1;j<61;j++){
 let {G,common}=geom(i,j),s=sep(G),c=map.get(i+","+j);
 if(!s){ck(!c,"unexpected failure");fail.push(["pair",i,j,common]);continue}
 ck(!!c,"missing positive");ck(JSON.stringify(c.common)===JSON.stringify(common),"shared label");
 let n=c.n.map(Z),vals=G.map(g=>dot(n,g)),mn=vals.reduce((s,x)=>s===null||x<s?x:s,null);ck(vals.every(x=>x>0n),"supplied positive certificate");ck(String(mn)===c.margin,"supplied exact margin");
 ck(JSON.stringify({n:fmt(s.n),margin:String(s.margin),rays:s.rays})===JSON.stringify({n:c.n,margin:c.margin,rays:c.rays}),"deterministic normal replay");
 positive++;if(common.length)properShared++;else properDisjoint++;
 if(i!==9&&j!==9){selPositive++;if(common.length)selShared++;else selDisjoint++}
}
ck(JSON.stringify(fail)===JSON.stringify(bank.full61.residual),"unique failure");ck(positive===1829&&properDisjoint===1458&&properShared===371,"all61 stats");ck(selPositive===1770&&selDisjoint===1408&&selShared===362,"selected60 stats");ck(bank.selected60.selected.length===60&&bank.selected60.selected.every(i=>i!==9),"selected labels");
const B=geom(9,25);let negChecks=0;
for(let w of bank.negative){let vectors=w.ids.map(i=>B.G[i]),weights=w.weights.map(Z);
 ck(JSON.stringify(vectors.map(fmt))===JSON.stringify(w.rays),"negative vectors");ck(JSON.stringify(w.ids.map(i=>B.labels[i]))===JSON.stringify(w.labels),"negative labels");ck(weights.every(x=>x>0n),"negative weights");ck(vectors.reduce((s,v,i)=>add(s,scale(v,weights[i])),[0n,0n,0n]).every(x=>x===0n),"positive dependence");ck(w.labels.some(x=>x[0]===1)&&w.labels.some(x=>x[0]===-1),"both sides");negChecks++;
}
const sel=read("selected60.json");ck(JSON.stringify(sel.P)===JSON.stringify(bank.P)&&sel.L.length===60&&sel.L.every(l=>l.i!==9&&JSON.stringify({S:l.S,e:l.e})===JSON.stringify(L[l.i])),"selected60 bank");
console.log(JSON.stringify({points:P.length,full61:{nonzeroVolumes:61,pairs:1830,positive,disjoint:properDisjoint,shared:properShared,fail,negativeCircuits:negChecks},selected60:{lines:60,pairs:1770,positive:selPositive,disjoint:selDisjoint,shared:selShared},checks},null,2));
