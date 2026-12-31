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
function build(bank, R, oldCert){
let D=BigInt(bank.commonDenominator),P=bank.P.map(p=>p.slice(0,3).map(x=>BigInt(x)*(D/BigInt(p[3])))), L=bank.L.map(q=>q.e);
let abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),norm=v=>{let g=v.reduce(gcd,0n)||1n;return v.map(x=>x/g)},scale=(a,t)=>a.map(x=>x*t),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
let checks=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m+" "+checks)},max=(a,b)=>a>b?a:b,ceil=(a,b)=>a>=0n?(a+b-1n)/b:a/b;
let d=norm(R.d.map(BigInt)),l=[d[1],-d[0],0n],e=cross(l,d),dd=dot(d,d),ee=dot(e,e),ll=dot(l,l),vis=R.vis;
ck(vis.length===64,"visibility bank");ck(dot(d,l)===0n&&dot(d,e)===0n&&dot(e,l)===0n,"orthogonality");
let G=1n, V=R.cert.map(({w,a})=>({w,a:a.map(({j,n})=>({j,n:n.map(BigInt)}))}));
for(let {w,a} of V)for(let {j,n} of a){let u=dot(n,d);ck(u>0n,"visible direction");for(let j0 of L[j])if(j0!==w)ck(dot(n,sub(P[w],P[j0]))>0n,"old separator");G=max(G,ceil(abs(dot(n,e)),u)+1n)}
let Q=2n*D*dd*ee,A=P.map(p=>dot(d,p)*ee),B=P.map(p=>dot(e,p)*dd*G),h=P.map(p=>dot(l,p)*2n*dd*ee);
let hmin=null;for(let i=0;i<vis.length;i++)for(let j=i+1;j<vis.length;j++){let g=abs(h[vis[i]]-h[vis[j]]);ck(g>0n,"strict height order");if(hmin===null||g<hmin)hmin=g}
let H=ceil(2n*Q,hmin)+1n, q=[[0n,0n],[1n,0n],[1n,1n],[0n,1n]],E1=q.map((x,t)=>sub(q[(t+1)%4],x)),E2=q.map((x,t)=>sub(q[(t+3)%4],x)), zz=[0n,0n,0n,1n];
function mapN(n,t){let nd=dot(n,d),ne=dot(n,e),nl=dot(n,l);let [x,y]=add(scale(E1[t],(nd*G+ne)*ll),scale(E2[t],(nd*G-ne)*ll));return norm([x,y,nl*G])}
function O(w,t){let [x,y]=add(scale(E1[t],A[w]+B[w]),scale(E2[t],A[w]-B[w]));return [H*x,H*y,H*h[w]+Q*zz[t]]}
function C(t){return [Q*H*q[t][0],Q*H*q[t][1],0n]}
let E=1n;
for(let w=0;w<64;w++)for(let t=0;t<4;t++){let o=O(w,t); E=max(E,ceil(20n*max(abs(o[0]),abs(o[1])),Q*H)+1n)}
for(let {w,a} of V)for(let {j,n} of a)for(let t=0;t<4;t++){let nt=mapN(n,t);for(let s=0;s<4;s++)if(s!==t){let lead=dot(nt,sub(C(s),C(t))),tail=dot(nt,sub(O(w,s),O(w,t)));ck(lead>0n,"cone leading strict");E=max(E,ceil(-tail,lead)+1n)}}
let E0=E; E=1n;while(E<E0)E*=10n;
let Y=Array.from({length:256},(_,i)=>{let t=i%4,w=i>>2;return add(scale(C(t),E),O(w,t))}),Ko=E*Q*H, lines=[];
for(let t=0;t<4;t++)for(let j=0;j<61;j++)lines.push({type:"slice",t,j,e:L[j].map(w=>4*w+t)});
for(let w of vis)lines.push({type:"column",w,e:[0,1,2,3].map(t=>4*w+t)});
let all=new Set();for(let S=1;S<16;S++)for(let w=0;w<256;w++){let ds=[w>>6,(w>>4)&3,(w>>2)&3,w&3];if(ds.some((x,i)=>(S>>i&1)&&x!==0))continue;all.add([0,1,2,3].map(t=>ds.map((x,i)=>(S>>i&1)?t:x).reduce((a,x)=>4*a+x,0)).join(","))}
ck(all.size===369&&lines.length===308&&new Set(lines.map(x=>x.e.join(","))).size===308&&lines.every(x=>all.has(x.e.join(","))),"HJ subset");
for(let i=0;i<256;i++)for(let j=i+1;j<256;j++)ck(sub(Y[i],Y[j]).some(x=>x!==0n),"all distinct");
let volumes=lines.map(x=>String(dot(cross(sub(Y[x.e[1]],Y[x.e[0]]),sub(Y[x.e[2]],Y[x.e[0]])),sub(Y[x.e[3]],Y[x.e[0]]))));ck(volumes.every(x=>x!=="0"),"all tetra full dimension");
let om=new Map(oldCert.map(c=>[c.i+","+c.j,c.n.map(BigInt)])),vm=new Map(V.flatMap(({w,a})=>a.map(({j,n})=>[w+","+j,n])));
let counts={}, disjoint=0,shared=0, pairChecks=0, minByType={}, worstSign=0;
function verify(a,b,n,type){let S=a.e.filter(v=>b.e.includes(v));ck(S.length<=1,"common labels");
let A1=a.e.filter(v=>!S.includes(v)),B1=b.e.filter(v=>!S.includes(v));let m=null;let compare=(i,j)=>{let x=dot(n,sub(Y[i],Y[j]));ck(x>0n,"pair "+type+" "+a.e+" / "+b.e);pairChecks++;if(m===null||x<m)m=x};
if(S.length){shared++;for(let i of A1)compare(i,S[0]);for(let j of B1)compare(S[0],j)}else{disjoint++;for(let i of A1)for(let j of B1)compare(i,j)}
counts[type]=(counts[type]||0)+1;if(minByType[type]===undefined||m<minByType[type])minByType[type]=m
}
for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let a=lines[i],b=lines[j],n,type;
if(a.type==="slice"&&b.type==="slice"&&a.t===b.t){n=mapN(om.get(a.j+","+b.j),a.t);type="sameSlice"}
else if(a.type==="slice"&&b.type==="slice"){let g=sub(q[a.t],q[b.t]),axis=g[0]!==0n?0:1;n=axis===0?[g[0],0n,0n]:[0n,g[1],0n];type="differentSlices"}
else if(a.type==="slice"&&b.type==="column"){n=scale(mapN(vm.get(b.w+","+a.j),a.t),-1n);type="sliceColumn"}
else{n=[0n,0n,h[a.w]>h[b.w]?1n:-1n];type="columnColumn"}
verify(a,b,n,type)
}
ck(disjoint+shared===47278,"full pair count");
return {D:String(D),d:d.map(String),l:l.map(String),e:e.map(String),G:String(G),Q:String(Q),H:String(H),E:String(E),E0:String(E0),den:String(Ko),vis,lines,Y:Y.map(y=>y.map(String)),volumes,counts,disjoint,shared,pairChecks,minByType:Object.fromEntries(Object.entries(minByType).map(([k,v])=>[k,String(v)])),checks};
}
const input=read("input.json"),expected={...read("generated-meta.json"),Y:read("coordinates.json"),volumes:read("volumes.json")},{R,oldCert}=derive(input),V=read("old-volumes.json"),P=input.P.map(p=>p.slice(0,3).map(x=>BigInt(x)*(BigInt(input.commonDenominator)/BigInt(p[3])))),sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vols=input.L.map(l=>{let [a,b,c,d]=l.e.map(i=>P[i]);return String(dot(cross(sub(b,a),sub(c,a)),sub(d,a)))});if(JSON.stringify(vols)!==JSON.stringify(V)||vols.some(v=>v==="0"))throw Error("source volumes");
const actual=build(input,R,oldCert);if(R.vis.length!==64||R.bad.length!==0||Object.keys(actual).length!==Object.keys(expected).length||Object.keys(actual).some(k=>JSON.stringify(actual[k])!==JSON.stringify(expected[k])))throw Error("regenerated bank mismatch");
if(process.argv.includes("--emit-rays"))console.log(JSON.stringify(R));else console.log(JSON.stringify({oldVolumes:vols.length,visibility:R.vis.length,rayCertificates:R.cert.reduce((s,a)=>s+a.a.length,0),rayBad:R.bad,oldCertificates:oldCert.length,...Object.fromEntries(Object.entries(actual).filter(([k])=>!["Y","lines","volumes"].includes(k)))},null,2));
