"use strict";
// A3 arbitrary-size padding certificate, rational only; base coordinate data from the independent eight-site packet.
const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a};
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero den");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(sub(a,b)),Z=R(0),O=R(1),parse=x=>R(...x.split("/")),str=a=>a.map(String).join("/");
const diff=(a,b)=>a.map((x,i)=>sub(x,b[i])),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),det=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),d2=(a,b)=>dot(diff(a,b),diff(a,b));
const edge=(a,b)=>a<b?a+","+b:b+","+a,decode=e=>e.split(",").map(Number);
function data(P){let n=P.length,D=P.map(p=>P.map(q=>d2(p,q))),F=new Set(),NN=[];for(let t=0;t<n;t++){let q=Array.from({length:n},(_,i)=>i).filter(i=>i!==t).sort((i,j)=>cmp(D[t][i],D[t][j]));if(cmp(D[t][q[0]],D[t][q[1]])>=0)throw Error("NN tie");NN.push(q[0]);F.add(edge(t,q[0]))}return{n,D,F,NN}}
const plane=E=>{E=Array.from(E,decode);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const[a,b]=E[i],[c,d]=E[j];if(a<c&&c<b&&b<d||c<a&&a<d&&d<b)return false}return true}
function pay(A,E){let n=A.n,rows=0;let adj=Array.from({length:n},()=>[]);for(const e of E){let[a,b]=decode(e);adj[a].push(b);adj[b].push(a)}
for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){rows++;if(!adj[s].some(u=>cmp(A.D[u][t],A.D[s][t])<0))throw Error("unpaid "+[s,t])}return rows}
const banks=[{"k":9,"stock":[["-1/1","548908811460119190409942447553/486777830487640090174734030864384"],["-1/512","1/26214400"],["1/512","1/26214400"],["1/128","1/1638400"],["513/512","548908811460119190409942447553/81129638414606681695789005144064"],["1/2","548908811460119190409942447553/633825300114114700748351602688"],["-1/2","548908811460119190409942447553/633825300114114700748351602688"],["-3069/2048","4215070763202255263157948054759487/4867778304876400901747340308643840"]]},{"k":17,"stock":[["-1/1","1124165245870324101959562132590359/255211775190703847597530955573826158592"],["-1/131072","1/1717986918400"],["1/131072","1/1717986918400"],["1/32768","1/107374182400"],["131073/131072","1124165245870324101959562132590359/42535295865117307932921825928971026432"],["1/2","1124165245870324101959562132590359/1298074214633706907132624082305024"],["-1/2","1124165245870324101959562132590359/1298074214633706907132624082305024"],["-786429/524288","2210197682435480940056553958081120432361/2552117751907038475975309555738261585920"]]}];
const result=[];
for(const B of banks){const e=R(1n,1n<<BigInt(B.k)),P=B.stock.map(p=>p.map(parse)),A=data(P),p=P[2],v=[O,mul(e,R(1,50))],w=[Z,O];
if([...A.F].sort().join(";")!==["0,1","0,7","1,2","2,3","3,4","4,5","6,7"].join(";")||A.NN[1]!==2||A.NN[3]!==2)throw Error("base F");
let signs=[];for(let t=0;t<8;t++)if(t!==2){const r=diff(P[t],p),s=sg(dot(r,v));if(!s||sg(det(v,r))<=0||cmp(A.D[s<0?1:3][t],A.D[2][t])>=0)throw Error("support witness");signs.push([t,s,s<0?1:3])}
for(const m of [1,2,3,6,12,24]){const shift=4*B.k+8*Math.ceil(Math.log2(m+1))+20,delta=R(1n,1n<<BigInt(shift));
 const Q=[],proj=[];for(let i=0;i<8;i++)if(i!==2){Q.push(P[i]);proj.push(i)}else for(let j=0;j<m;j++){const t=R(j*(j+1)/2),a=mul(delta,t);Q.push(p.map((x,l)=>add(add(x,mul(a,v[l])),mul(mul(a,a),w[l]))));proj.push(2)}
 const q=data(Q),idx=i=>proj.indexOf(i),last=i=>proj.lastIndexOf(i);const F=new Set([...A.F].filter(e=>!decode(e).includes(2)).map(e=>edge(...decode(e).map(idx))));F.add(edge(idx(1),idx(2)));F.add(edge(last(2),idx(3)));for(let j=idx(2);j<last(2);j++)F.add(edge(j,j+1));
 if([...F].sort().join(";")!==[...q.F].sort().join(";"))throw Error("expanded F mismatch");
 let orient=0,strictTransfers=0,failedTransfers=0;for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)for(let k=j+1;k<Q.length;k++){if(sg(det(diff(Q[j],Q[i]),diff(Q[k],Q[i])))<=0)throw Error("nonconvex");orient++}
 for(let s=0;s<Q.length;s++)if(proj[s]!==2)for(let t=0;t<Q.length;t++)if(t!==s)for(let u=0;u<Q.length;u++)if(u!==s&&cmp(q.D[u][t],q.D[s][t])<0){strictTransfers++;if(cmp(A.D[proj[u]][proj[t]],A.D[proj[s]][proj[t]])>=0)failedTransfers++}
 if(failedTransfers)throw Error("transfer");
 const U=new Set([...F,edge(idx(1),idx(5)),edge(idx(2),idx(6))]),C=new Set([...F,edge(idx(0),idx(6)),edge(idx(3),idx(5)),edge(idx(5),idx(6))]);
 if(!plane(C))throw Error("C not plane");const uRows=pay(q,U),cRows=pay(q,C);
 result.push({k:B.k,m,n:Q.length,deltaShift:shift,orientation:orient,forced:F.size,strictTransfers,uRows,cRows,signs,nearest:q.NN,stock:Q.map(p=>p.map(str))})
}
}
const out={banks:result.length,sites:result.reduce((a,x)=>a+x.n,0),orientations:result.reduce((a,x)=>a+x.orientation,0),strictTransfers:result.reduce((a,x)=>a+x.strictTransfers,0),fullRows:result.reduce((a,x)=>a+x.uRows+x.cRows,0),data:result};
if(typeof process!=="undefined")console.log(JSON.stringify(out));
