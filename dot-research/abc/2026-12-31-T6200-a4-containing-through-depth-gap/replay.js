function inventory(Praw){const P=Praw.map(p=>p.map(BigInt)),n=P.length,det=(a,b,c,d)=>a*d-b*c,sg=x=>x<0n?-1:x>0n?1:0,gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),abs=a=>[a[0]<0n?-a[0]:a[0],a[1]],cp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]);
let M=Array.from({length:n},()=>new Map()),triples=0,checks=0,dep=Array.from({length:n},()=>Array(n).fill(n)),witness=Array.from({length:n},()=>Array(n).fill(null)),exposed=new Set();
function plane(i,j,k){let u=P[j].map((x,l)=>x-P[i][l]),v=P[k].map((x,l)=>x-P[i][l]),d=det(u[0],u[1],v[0],v[1]);if(!d)throw Error("proj collinear");let gx=R(det(u[2],u[1],v[2],v[1]),d),gy=R(det(u[0],u[2],v[0],v[2]),d);return {g:[gx,gy],u,v,d}}
function diff(g,i,l){let v=P[l].map((x,k)=>R(x-P[i][k]));return su(v[2],ad(mu(g[0],v[0]),mu(g[1],v[1])))}
function add(i,j,k){let {g,u,v,d}=plane(i,j,k),sign=[];for(let l=0;l<n;l++)if(l!==i&&l!==j&&l!==k){let x=diff(g,i,l);if(!x[0])throw Error("coplanar");sign.push({l,x})}
for(let a of [-1n,1n])for(let b of [-1n,1n]){let w=[R(det(a,u[1],b,v[1]),d),R(det(u[0],a,v[0],b),d)],eta=R(1);
for(let {l,x} of sign){let v0=diff(w,i,l); // derivative diff in w includes dz; extract minus w dot displacement directly.
let dx=R(P[l][0]-P[i][0]),dy=R(P[l][1]-P[i][1]),dxv=ad(mu(w[0],dx),mu(w[1],dy));if(dxv[0]){let t=dv(abs(x),mu(R(2n),abs(dxv)));if(cp(t,eta)<0)eta=t}}
let h=[ad(g[0],mu(eta,w[0])),ad(g[1],mu(eta,w[1]))],mask=[];for(let l=0;l<n;l++)if(l!==i){let v=diff(h,i,l);if(!v[0])throw Error("non-strict");if(v[0]<0n)mask.push(l);let y=sign.find(q=>q.l===l);if(y&&sg(v[0])!==sg(y.x[0]))throw Error("wrong sector");checks++}
let key=mask.join(",");if(!M[i].has(key))M[i].set(key,{mask,g:h.map(a=>a.map(String))});
let cap=[i,...mask];if(cap.length===1)exposed.add(i);for(let a=0;a<cap.length;a++)for(let b=a+1;b<cap.length;b++){let j=cap[a],k=cap[b];if(cap.length<dep[j][k]){dep[j][k]=dep[k][j]=cap.length;witness[j][k]=witness[k][j]={i,mask,g:h.map(a=>a.map(String))}}}
}}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){triples++;add(i,j,k);add(j,i,k);add(k,i,j)}
let hist=Array(n+1).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)hist[dep[i][j]]++;return {P:Praw,n,triples,checks,hist,exposed:Array.from(exposed).sort((a,b)=>a-b),dep,witness,M:M.map(m=>Array.from(m.values()).filter(t=>t.mask.length<=4))}
}
function throughInventory(Praw){
const P=Praw.map(p=>p.map(BigInt)),n=P.length,sg=x=>x<0n?-1:x>0n?1:0,gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},cmp=(a,b)=>sg(a[0]*b[1]-b[0]*a[1]),add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);
let dep=Array.from({length:n},()=>Array(n).fill(n)),witness=Array.from({length:n},()=>Array(n).fill(null)),hist=Array(n+1).fill(0),checks=0,cells=0;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let d=P[j].map((x,k)=>x-P[i][k]),D=d[0]**2n+d[1]**2n;if(!D)throw Error("coinciding projections");
 let row=[],bounds=[];
 for(let k=0;k<n;k++)if(k!==i&&k!==j){let w=P[k].map((x,l)=>x-P[i][l]),a=w[2]*D-d[2]*(d[0]*w[0]+d[1]*w[1]),b=D*(d[1]*w[0]-d[0]*w[1]);if(!a&&!b)throw Error("pair collinearity");row.push([k,a,b]);if(b)bounds.push(R(-a,b))}
 bounds.sort(cmp);bounds=bounds.filter((x,i)=>!i||cmp(x,bounds[i-1]));
 let test=bounds.length?[add(bounds[0],R(-1n)),...bounds.slice(1).map((t,k)=>mul(add(t,bounds[k]),R(1n,2n))),add(bounds.at(-1),R(1n))]:[R(0n)];
 for(let t of test){cells++;let paid=[];for(let [k,a,b] of row){let x=a*t[1]+b*t[0];if(!x&&b)throw Error("nonopen cell");if(x<=0n)paid.push(k);checks++}
 if(2+paid.length<dep[i][j]||witness[i][j]===null){dep[i][j]=dep[j][i]=2+paid.length;witness[i][j]=witness[j][i]={t:t.map(String),paid};}
 }
 hist[dep[i][j]]++;
}
return {dep,witness,hist,cells,checks};
}
function family(m){
let seed=987654321+m,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%8001},D=1000000;
let P=[[-D,0,0],[0,0,D]],triple=0,quad=0;
let det2=(a,b,c)=>{let u=b.map((x,k)=>BigInt(x-a[k])),v=c.map((x,k)=>BigInt(x-a[k]));return u[0]*v[1]-u[1]*v[0]};
let det3=(a,b,c,d)=>{let [u,v,w]=[b,c,d].map(p=>p.map((x,k)=>BigInt(x-a[k])));return u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0])};
for(let side of [-1,1])for(let count=0;count<m;count++)for(let attempt=0;;attempt++){
 if(attempt>1000)throw Error("generic generation failure");
 let q=[D+rand()*10,side*(900000+rand()*10),rand()*10-40000],ok=true;
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){triple++;if(!det2(P[i],P[j],q))ok=false;for(let k=j+1;k<P.length;k++){quad++;if(!det3(P[i],P[j],P[k],q))ok=false}}
 if(ok){P.push(q);break}
}
let count=(gx,gy,h)=>P.map((p,i)=>[i,BigInt(p[2])-BigInt(gx)*BigInt(p[0])-BigInt(gy)*BigInt(p[1])]).filter(([i,f])=>f<=BigInt(h)).map(([i])=>i);
let contain=count(-2,0,D),through=count(1,4,D);
if(contain.join(",")!=="0,1"||through.length!==m+2)throw Error("bad explicit certificate");
for(let i=2;i<P.length;i++){
 let p=P[i];if(!(p[0]>=D&&p[0]<1.1*D&&Math.abs(p[2])<=.05*D&&Math.abs(p[1])>=.9*D))throw Error("bad box");
}
let T=throughInventory(P);if(T.dep[0][1]!==m+2)throw Error("wrong through optimum");
return {m,P,contain,through,throughDepth:T.dep[0][1],triple,quad,cells:T.cells,checks:T.checks}
}
function main(){
 const P=[[47582604,-5363437,26075595],[-33700976,61538637,37409597],[-58032274,-64011516,76324663],[-36004459,78465977,92701814],[-41562078,4094557,21630559],[-24323677,42542123,22919461],[-59472572,-68550395,78621492],[55039980,-3169753,29828991],[40996028,-6519614,24309082],[-28224832,44174539,26633441],[-35160528,84484491,124741683],[-18497930,40070052,20582975],[-67399944,-70586553,84273469]],I=inventory(P),T=throughInventory(P);
 const gap=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){if(I.dep[i][j]>T.dep[i][j])throw Error("invalid order");if(I.dep[i][j]<T.dep[i][j])gap.push({i,j,contain:I.dep[i][j],through:T.dep[i][j],containWitness:I.witness[i][j],throughWitness:T.witness[i][j]})}
 if(I.hist[2]!==31||I.hist[3]!==27||I.hist[4]!==20||T.hist[2]!==26||T.hist[3]!==32||T.hist[4]!==20||gap.length!==5||I.exposed.join(",")!=="0,1,3,4,5,6,7,8,10,11,12")throw Error("incorrect n13 inventory");
 return {n13:{P,containHist:I.hist,throughHist:T.hist,lowerExposed:I.exposed,containChecks:I.checks,throughCells:T.cells,throughChecks:T.checks,gap},family:[1,2,3,5,8,12].map(family)}
}
console.log(JSON.stringify(main(),null,2));