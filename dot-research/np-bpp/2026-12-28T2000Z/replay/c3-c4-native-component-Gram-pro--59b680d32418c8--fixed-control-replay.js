// Product-metric Gram weighted/pinned controls and arbitrary large opposite-pair NAE components.
const result=(function(){
const ok=(b,m)=>{if(!b)throw Error(m)},bad=(k)=>k===0||k===3;
function makeMajor(g){let rows=[];for(let i=0;i<g;i++){let a=4*i;rows.push([a,a+1,a+2],[a,a+1,a+3],[a,a+2,a+3])}let ext=Array.from({length:g},(_,j)=>[4*j+1,4*((j+1)%g)+2,4*((j+2)%g)+3]);return{rows:rows.concat(ext),ext,g,N:4*g}}
let checks=0,reports=[],singular=0,zero=0;let G=makeMajor(3);
for(let kind=0;kind<3;kind++)for(let [t,d]of [[0n,1n],[1n,2n],[1n,1n]]){let W=Array.from({length:G.N},()=>[1n,1n]);for(let i=0;i<G.g;i++)for(let j=1;j<=3;j++){let v=4*i+j;if(kind===0)W[v]=[1n,BigInt(2+v)];if(kind===1)W[v]=j===1?[1n,0n]:j===2?[0n,1n]:[1n,7n];if(kind===2)W[v]=[1n,0n]}
 let base=1n;for(let row of G.ext){let z=0n;for(let x=0;x<8;x++){let k=0,u=1n;for(let j=0;j<3;j++){let b=x>>j&1;k+=b;u*=W[row[j]][b]**2n}z+=u*(bad(k)?t*t:d*d)}base*=z}
 let norm=0n;for(let x=0;x<1<<G.N;x++){let b=G.rows.filter(row=>bad(row.reduce((s,v)=>s+(x>>v&1),0))).length,w=1n;for(let i=0;i<G.N;i++)w*=W[i][x>>i&1]**2n;norm+=w*t**BigInt(2*b)*d**BigInt(2*(G.N-b));checks++}
 let lo=base*(d**6n+t**6n)**BigInt(G.g),hi=base*(d**6n+t*t*d**4n)**BigInt(G.g);ok(lo<=norm&&norm<=hi,'product comparator true norm bounds');
 if(!t)ok(norm===base,'hard exact product baseline');
 let s=W.filter(q=>!q[0]||!q[1]).length;if(s)singular++;if(!base){zero++;ok(!norm,'zero baseline exact')};
 reports.push({kind,tau:String(t)+'/'+String(d),norm:String(norm),den:String(d**BigInt(2*G.N)),lo:String(lo),hi:String(hi),pinCount:s});}
// Complex transpose connector identity on triangle quotient A,B selected, C unselected.
const Z=[0n,0n],O=[1n,0n],I=[0n,1n],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],conj=a=>[a[0],-a[1]],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let sd=62709;function rand(n){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;sd>>>=0;return sd%n}
function psd(n,k){let v=Array.from({length:k},()=>Array.from({length:n},()=>[BigInt(rand(3)-1),BigInt(rand(3)-1)]));return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>v.reduce((z,b)=>add(z,mul(b[i],conj(b[j]))),Z)))}
let connectorChecks=0,nonzero=0;for(let k=0;k<80;k++){let A=psd(2,1+rand(2)),B=psd(2,1+rand(2)),P=psd(2,1+rand(2)),Q=psd(2,1+rand(2)),C=psd(4,1+rand(3)),first=Z,second=Z,z=Z;
 if(k===0){A=[[O,Z],[Z,Z]];B=[[Z,Z],[Z,O]]}
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)first=add(first,mul(A[i][j],B[i][j]));
 for(let u=0;u<4;u++)for(let v=0;v<4;v++)second=add(second,mul(C[u][v],mul(P[u&1][v&1],Q[u>>1][v>>1])));
 for(let y=0;y<8;y++)for(let yp=0;yp<8;yp++){let a=y&1,b=y>>1&1,c=y>>2,aa=yp&1,bb=yp>>1&1,cc=yp>>2;z=add(z,mul(mul(mul(A[a][aa],B[a][aa]),mul(P[b][bb],Q[c][cc])),C[b+2*c][bb+2*cc]))}
 ok(eq(z,mul(first,second))&&!z[1]&&z[0]>=0n,'complex Hermitian transpose connector');connectorChecks++;if(z[0])nonzero++;}
// Opposite-pair internal graph K is cube graph; b=6 boundary vars each wraps two of 12 edge-rows.
function cube(){let E=[];for(let i=0;i<8;i++)for(let j=0;j<3;j++)if(!(i>>j&1))E.push([i,i^(1<<j)]);return E}
let E=cube(),A=E.map((e,i)=>e.concat(8+Math.floor(i/2))),hmin=Infinity,hmax=0,hsoftmin=null,hsoftmax=0n,extChecks=0,sign=Array.from({length:14},(_,i)=>i<8?((i.toString(2).split('1').length-1)%2?1:-1):0);
for(let row of A)ok(row.reduce((s,i)=>s+sign[i],0)===0,'literal kernel witness');
for(let z=0;z<64;z++){let h=0,hs=0n;for(let x=0;x<256;x++){let b=0;for(let r of A){let k=(x>>r[0]&1)+(x>>r[1]&1)+(z>>(r[2]-8)&1);if(bad(k))b++;}h+=Number(!b);hs+=2n**BigInt(2*(12-b));extChecks++}
 ok(h>=2&&h<=256&&hs>=2n*2n**24n&&hs<=256n*2n**24n,'full boundary extension local Gram bound');hmin=Math.min(hmin,h);hmax=Math.max(hmax,h);if(hsoftmin===null||hs<hsoftmin)hsoftmin=hs;if(hs>hsoftmax)hsoftmax=hs;}
let g=3,source=[];for(let i=0;i<g;i++)source.push(...A.map(r=>r.map(v=>14*i+v)));for(let j=0;j<g;j++)for(let k=0;k<2;k++)source.push([14*j+8+3*k,14*((j+1)%g)+9+3*k,14*((j+2)%g)+10+3*k]);
let deg=Array(14*g).fill(0),adj=Array.from({length:28*g},()=>[]);for(let [r,row]of source.entries())for(let v of row){deg[v]++;adj[r].push(14*g+v);adj[14*g+v].push(r)}ok(source.length===14*g&&deg.every(x=>x===3),'proper cubic larger pair source');let q=[0],seen=new Set(q);for(let v of q)for(let u of adj[v])if(!seen.has(u)){seen.add(u);q.push(u)}ok(seen.size===28*g,'connected pair source');
for(let row of source)ok(row.reduce((s,i)=>s+sign[i%14],0)===0,'global autarky real kernel');
return {checks,reports,singular,zero,connectorChecks,nonzero,oppositePair:{localRows:A.length,boundary:6,internal:8,extensionChecks:extChecks,hmin,hmax,hsoftmin:String(hsoftmin),hsoftmax:String(hsoftmax),softDen:String(2n**24n),N:14*g,removedVars:8*g,remainingRows:2*g}};})();text(result);store("product_gram_result",result);