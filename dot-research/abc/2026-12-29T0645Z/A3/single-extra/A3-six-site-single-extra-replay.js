// node 18+, exact asymptotic comparison at e -> 0+ in Z[sqrt(3)][e].
// Coordinates are multiplied by six; orientation and distance comparisons unchanged.
const A=(p,q)=>[p[0]+q[0],p[1]+q[1]], M=(p,q)=>[p[0]*q[0]+3n*p[1]*q[1],p[0]*q[1]+p[1]*q[0]];
const Z=[0n,0n],P=(...xs)=>xs.map(x=>[BigInt(x[0]),BigInt(x[1]||0)]),add=(p,q)=>Array.from({length:Math.max(p.length,q.length)},(_,i)=>A(p[i]||Z,q[i]||Z)),neg=p=>p.map(([a,b])=>[-a,-b]),sub=(p,q)=>add(p,neg(q)),mul=(p,q)=>{let r=Array.from({length:p.length+q.length-1},()=>Z);p.forEach((a,i)=>q.forEach((b,j)=>r[i+j]=A(r[i+j],M(a,b))));return r},sg=x=>x>0n?1:x<0n?-1:0,sign=p=>{for(let [a,b] of p){if(!a&&!b)continue;if(sg(a)*sg(b)<0)return sg(a*a-3n*b*b)*sg(a);return sg(a)||sg(b)}return 0};
const norm=v=>add(mul(v[0],v[0]),mul(v[1],v[1])),diff=(a,b)=>a.map((w,j)=>sub(w,b[j])),det=(u,v)=>sub(mul(u[0],v[1]),mul(u[1],v[0])),X=(x)=>P([x]);
function geom(r){let p=[[P([0,-4],[-6,8],[-6*r]),P([0,2],[-12,-4])],[X(-6),X(0)],[P([0],[6]),P([0,-2],[0,4])],[X(6),X(-3)],[X(6),X(0)],[P([0],[-6]),P([0,2],[0,-4])]];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)if(sign(det(diff(p[b],p[a]),diff(p[c],p[a])))!==1)throw Error("nonconvex");
 return p.map(pt=>p.map(q=>norm(diff(pt,q))))}
function solve(r){let d=geom(r),ed=[],id=Array.from({length:6},()=>[]);for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){id[j][i]=id[i][j]=ed.length;ed.push([i,j])}
 let names=m=>ed.filter((_,i)=>m>>i&1).map(([a,b])=>''+a+b),rows=[],F=0,order=[];for(let t=0;t<6;t++){let groups=[];for(let i of [...Array(6).keys()].sort((a,b)=>sign(sub(d[t][a],d[t][b])))){let G=groups.at(-1);if(!G||sign(sub(d[t][i],d[t][G[0]])))groups.push([i]);else G.push(i)}order.push(groups.map(v=>v.join('')).join('<'));for(let s=0;s<6;s++)if(s!==t){let m=0;for(let j=0;j<6;j++)if(sign(sub(d[t][j],d[t][s]))<0)m|=1<<id[s][j];rows.push([s,t,m]);if((m&-m)===m)F|=m}}
 let R=rows.filter(([s,t,m])=>!(F&m)),A=[...new Set(R.map(x=>x[2]))];return {order,F:names(F),R:R.map(([s,t,m])=>[s,t,names(m)]),A:A.map(names)}}

const known=[["0<1<5<2<4<3","1<0<5<2<4<3","2<3<5<4<1<0","3<4<2<5<1<0","4<3<2<5<1<0","5<02<1<4<3"],["0<1<5<2<4<3","1<0<5<2<4<3","2<3<5<4<1<0","3<4<2<5<1<0","4<3<2<5<1<0","5<2<0<1<4<3"]];
function check(b,s){if(!b)throw Error(s)}
// Independent fixed rational (integer after scaling) banks: construct all 32768 actual graphs without help from the symbolic solver.
const isqrt=n=>{let a=0n,b=n+1n;while(a+1n<b){let m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a};
function exactshift(r){let h=5770, a=10000, d=1, p=[[-d-2*h-r,h-2*d],[-a,0],[d,-h],[a,-5000],[a,0],[-d,h]];
 let D=p.map(([x,y])=>p.map(([u,v])=>(x-u)**2+(y-v)**2)),E=[],S=10n**12n;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
 let L=E.map(([a,b])=>isqrt(BigInt(D[a][b])*S*S)),cross=([a,b],[c,d])=>a<c&&c<b&&b<d||c<a&&a<d&&d<b,exc=E.map(edge=>E.reduce((m,v,i)=>m|(cross(edge,v)?1<<i:0),0));
 let all=[],plane=[],F=32767,dem=0;for(let m=0;m<32768;m++){let nb=Array.from({length:6},()=>[]),c=0n,k=0,pl=true;for(let j=0;j<15;j++)if((m>>j)&1){let [a,b]=E[j];nb[a].push(b);nb[b].push(a);c+=L[j];k++;if(m&exc[j])pl=false}let good=true;for(let t=0;t<6&&good;t++)for(let s=0;s<6&&good;s++)if(s!==t)good=nb[s].some(j=>D[t][j]<D[t][s]);if(!good)continue;
 F&=m;let row=[c,c+BigInt(k),m];all.push(row);if(pl)plane.push(row)}
 function report(rows){rows.sort((r,s)=>r[0]<s[0]?-1:r[0]>s[0]?1:0);check(rows[0][1]<rows[1][0],"unique strict optimality not certified");return [rows.length,rows[0][2],String(rows[0][0]),String(rows[0][1])]}
 let U=report(all),C=report(plane);check(F===(r?6657:6673)&&U[1]===(6673|128)&&C[1]===(6673|1280),"integer bank");return {q:p,universallyMandatoryMask:F,U,C}}
let out={};for(let r of [0,1]){let a=solve(r);check(JSON.stringify(a.order)===JSON.stringify(known[r]),"order");check(JSON.stringify(a.F)===JSON.stringify(r?["01","23","25","34"]:["01","05","23","25","34"]),"F");let rows=r?[["04","14","24","45"],["05","15"],["12","13","14","15"],["02","05"]]:[["04","14","24","45"],["12","13","14","15"]];check(JSON.stringify(a.A)===JSON.stringify(rows),"residual rows");out[r]={order:a.order,distinctResidual:a.A,integralControl:exactshift(r)}}
console.log(JSON.stringify(out,null,2));