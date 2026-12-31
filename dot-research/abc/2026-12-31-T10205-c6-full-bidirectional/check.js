const fs=require("fs"),path=require("path"),base=process.argv[2]||__dirname,read=f=>JSON.parse(fs.readFileSync(path.join(base,f),"utf8"));
function derive(bank){
let D=BigInt(bank.commonDenominator),P=bank.P.map(p=>p.slice(0,3).map(x=>BigInt(x)*(D/BigInt(p[3])))),L=bank.L.map(q=>q.e);
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),norm=v=>{let g=v.reduce(gcd,0n)||1n;return v.map(x=>x/g)},scale=(a,t)=>a.map(x=>x*t),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function sep(G){let n=[0n,0n,0n];for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){let w=norm(cross(G[i],G[j]));if(w.every(x=>x===0n))continue;for(let e of [1n,-1n]){let z=scale(w,e);if(G.every(g=>dot(z,g)>=0n))n=add(n,z)}}n=norm(n);return G.every(g=>dot(n,g)>0n)?n:null}
let oldCert=[];for(let i=0;i<61;i++)for(let j=i+1;j<61;j++){let a=L[i],b=L[j],s=a.filter(w=>b.includes(w));if(s.length>1)throw Error("old repeated labels");let G=s.length?[...a.filter(w=>w!==s[0]).map(w=>norm(sub(P[w],P[s[0]]))),...b.filter(w=>w!==s[0]).map(w=>norm(sub(P[s[0]],P[w])))]:a.flatMap(x=>b.map(y=>norm(sub(P[x],P[y]))));let n=sep(G);if(!n)throw Error("old invalid "+i+" "+j);oldCert.push({i,j,n:n.map(String)})}
let d=[8n,11n,-21n],vis=[],cert=[],bad=[];
for(let w=0;w<64;w++){let a=[],F=[];for(let j=0;j<61;j++){let G=[d,...L[j].filter(v=>v!==w).map(v=>norm(sub(P[w],P[v])))],n=sep(G);if(n)a.push({j,n:n.map(String)});else F.push(j)}
if(!F.length){vis.push(w);cert.push({w,a})}else bad.push({w,F})}
return {R:{d:d.map(String),vis,cert,bad},oldCert};
}
function deriveNegative(bank){
let D=BigInt(bank.commonDenominator),P=bank.P.map(p=>p.slice(0,3).map(x=>BigInt(x)*(D/BigInt(p[3])))),L=bank.L.map(q=>q.e);
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),norm=v=>{let g=v.reduce(gcd,0n)||1n;return v.map(x=>x/g)},scale=(a,t)=>a.map(x=>x*t),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function sep(G){let n=[0n,0n,0n];for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){let w=norm(cross(G[i],G[j]));if(w.every(x=>x===0n))continue;for(let e of [1n,-1n]){let z=scale(w,e);if(G.every(g=>dot(z,g)>=0n))n=add(n,z)}}n=norm(n);return G.every(g=>dot(n,g)>0n)?n:null}
let oldCert=[];for(let i=0;i<61;i++)for(let j=i+1;j<61;j++){let a=L[i],b=L[j],s=a.filter(w=>b.includes(w));if(s.length>1)throw Error("old repeated labels");let G=s.length?[...a.filter(w=>w!==s[0]).map(w=>norm(sub(P[w],P[s[0]]))),...b.filter(w=>w!==s[0]).map(w=>norm(sub(P[s[0]],P[w])))]:a.flatMap(x=>b.map(y=>norm(sub(P[x],P[y]))));let n=sep(G);if(!n)throw Error("old invalid "+i+" "+j);oldCert.push({i,j,n:n.map(String)})}
let d=[-8n,-11n,21n],vis=[],cert=[],bad=[];
for(let w=0;w<64;w++){let a=[],F=[];for(let j=0;j<61;j++){let G=[d,...L[j].filter(v=>v!==w).map(v=>norm(sub(P[w],P[v])))],n=sep(G);if(n)a.push({j,n:n.map(String)});else F.push(j)}
if(!F.length){vis.push(w);cert.push({w,a})}else bad.push({w,F})}
return {R:{d:d.map(String),vis,cert,bad},oldCert};
}
const B=read("bank.json"),D=BigInt(B.commonDenominator),P=B.P.map(p=>p.slice(0,3).map(x=>BigInt(x)*(D/BigInt(p[3])))),L=B.L.map(l=>l.e),pos=derive(B),neg=deriveNegative(B);
let checks=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m+" "+checks)},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(cross(a,b),c);
let words=Array.from({length:64},(_,w)=>[w>>4,(w>>2)&3,w&3]),L0=[];for(let S=1;S<8;S++)for(let a of words){if(a.some((x,i)=>(S>>i&1)&&x!==0))continue;L0.push([0,1,2,3].map(t=>a.map((x,i)=>(S>>i&1)?t:x).reduce((s,x)=>4*s+x,0)))}
ck(JSON.stringify(L)===JSON.stringify(L0)&&P.length===64&&new Set(P.map(v=>v.join(","))).size===64,"actual labels and lines");
let vols=L.map(T=>String(det(...T.slice(1).map(w=>sub(P[w],P[T[0]])))));ck(vols.every(v=>v!=="0")&&JSON.stringify(vols)===JSON.stringify(read("volumes.json")),"exact 61 volumes");
let pairSigns=0;for(let {i,j,n} of pos.oldCert){let A=L[i],C=L[j],s=A.filter(w=>C.includes(w)),N=n.map(BigInt);ck(s.length<=1,"shared labels");if(s.length){for(let v of A)if(v!==s[0]){ck(dot(N,sub(P[v],P[s[0]]))>0n,"pair positive");pairSigns++}for(let v of C)if(v!==s[0]){ck(dot(N,sub(P[s[0]],P[v]))>0n,"pair negative");pairSigns++}}else for(let a of A)for(let b of C){ck(dot(N,sub(P[a],P[b]))>0n,"pair disjoint");pairSigns++}}
ck(pos.oldCert.length===1830,"all original proper pairs");let raySigns=0;for(let {R} of [pos,neg]){ck(R.vis.length===64&&R.bad.length===0&&R.cert.length===64,"all ray labels");let d=R.d.map(BigInt);for(let {w,a} of R.cert){ck(a.length===61,"all ray cells");for(let {j,n} of a){let N=n.map(BigInt);ck(dot(N,d)>0n,"direction strict");raySigns++;for(let v of L[j])if(v!==w){ck(dot(N,sub(P[w],P[v]))>0n,"all exclusive vertex strict");raySigns++}}}}
let l=[11n,-8n,0n],e=[168n,231n,185n],d=[8n,11n,-21n];ck(dot(l,d)===0n&&dot(e,d)===0n&&cross(l,e).some(x=>x!==0n),"projection coordinates");
let Q=P.map(p=>[dot(l,p),dot(e,p)]),turn=(a,b,c)=>{let u=sub(Q[b],Q[a]),v=sub(Q[c],Q[a]);return u[0]*v[1]-u[1]*v[0]};ck(new Set(Q.map(x=>x.join(","))).size===64,"distinct projection labels");
function hull(A){let H=[];for(let w of A){while(H.length>=2&&turn(H.at(-2),H.at(-1),w)<=0n)H.pop();H.push(w)}return H}
let quads=[],exclusions=0;for(let T of L){let A=T.slice().sort((a,b)=>Q[a][0]<Q[b][0]?-1:Q[a][0]>Q[b][0]?1:Q[a][1]<Q[b][1]?-1:1),H=[...hull(A).slice(0,-1),...hull(A.slice().reverse()).slice(0,-1)];ck(H.length===4&&new Set(H).size===4,"strict projected convex quad");quads.push(H);for(let w=0;w<64;w++)if(!T.includes(w)){ck(H.some((v,i)=>turn(v,H[(i+1)%4],w)<0n),"no outside projection label in closed quad");exclusions++}}
let result={points:64,lines:61,nonzeroVolumes:vols.length,properPairs:pos.oldCert.length,pairSigns,rayCertificates:7808,raySigns,strictEmptyProjectedQuads:quads.length,projectedExclusions:exclusions,checks};
if(process.argv.includes("--emit-rays"))console.log(JSON.stringify({positive:pos.R,negative:neg.R}));else console.log(JSON.stringify(result,null,2));