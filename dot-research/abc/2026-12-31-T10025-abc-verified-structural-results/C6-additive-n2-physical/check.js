const fs=require("fs"),path=require("path"),B=JSON.parse(fs.readFileSync(path.join(process.argv[2]||__dirname,"bank.json"),"utf8")),A=B.A.map(p=>p.map(BigInt)),C=B.B.map(p=>p.map(BigInt)),P=A.flatMap(a=>C.map(b=>a.map((x,i)=>x+b[i]))),L=[...Array.from({length:4},(_,i)=>[i*4,i*4+1,i*4+2,i*4+3]),...Array.from({length:4},(_,i)=>[i,i+4,i+8,i+12]),[0,5,10,15]];
let checks=0;const ck=x=>{checks++;if(!x)throw Error(checks)},gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a,norm=v=>{let g=v.reduce(gcd,0n)||1n;return v.map(x=>x/g)},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c));
ck(JSON.stringify(L)===JSON.stringify(B.L));ck(JSON.stringify(P.map(x=>x.map(String)))===JSON.stringify(B.P));ck(new Set(P.map(x=>x.join(","))).size===16);
let vol=L.map((l,i)=>[i,String(det(...l.slice(1).map(j=>sub(P[j],P[l[0]]))))]);ck(vol.every(v=>v[1]!=="0"));ck(JSON.stringify(vol)===JSON.stringify(B.vol));
let M=new Map(B.cert.map(c=>[c.i+","+c.j,c]));ck(M.size===36);let proper=0,shared=0,disjoint=0,directions=0;
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){
 let a=L[i],b=L[j],s=a.filter(x=>b.includes(x));ck(s.length<=1);let G=s.length?[...a.filter(x=>x!==s[0]).map(x=>norm(sub(P[x],P[s[0]]))),...b.filter(x=>x!==s[0]).map(x=>norm(sub(P[s[0]],P[x])))]:a.flatMap(x=>b.map(y=>norm(sub(P[x],P[y]))));let c=M.get(i+","+j),n=c.n.map(BigInt),v=G.map(g=>dot(g,n));for(let z of v){ck(z>0n);directions++}ck(String(v.reduce((a,b)=>a<b?a:b))===c.min);proper++;if(s.length)shared++;else disjoint++;
}
console.log(JSON.stringify({points:P.length,volumes:vol.length,proper,shared,disjoint,directions,checks},null,2));
