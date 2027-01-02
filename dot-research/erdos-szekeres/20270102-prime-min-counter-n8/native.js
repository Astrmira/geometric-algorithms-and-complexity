function all(n){
let c=Array(n).fill(0),d=Array(n).fill(0),used=Array(n).fill(0),cnt={cPerm:0,cEligible:0,states:0,gFilter:0,Fwidth:0,connected:0,heightRobust:0,allNonloop:0,rainbow:0,bicoloredCutPass:0,Jbelow:0},bad=[];
function H(P,r,aa=-Infinity,cc=Infinity,skip=-1){let Q=P.map((p,i)=>({p,i})).filter(({p,i})=>i!=skip&&p[r]>=aa&&p[(r+1)%3]<=cc).sort((x,y)=>x.p[r]-y.p[r]),d=[],m=0;for(let i=0;i<Q.length;i++){let v=1;for(let j=0;j<i;j++)if(Q[j].p[(r+1)%3]<Q[i].p[(r+1)%3])v=Math.max(v,d[j]+1);d.push(v);m=Math.max(m,v)}return m}
function bank(P,r){let A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let h=H(P,r,A[i-1],C[j-1]),e=h-T[i-1][j]-T[i][j-1]+T[i-1][j-1];T[i][j]=h;if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed')}return B}
function chains(P,r,rev=false,skip=-1){let Q=Array(n).fill(0);for(let i=0;i<n;i++)Q[P[i][r]]=i;let T=Array(n).fill(0),m=0;
for(let i=0;i<n;i++)if(Q[i]!==skip){let v=1;for(let j=0;j<i;j++)if(Q[j]!==skip&&((P[Q[j]][(r+1)%3]<P[Q[i]][(r+1)%3])!==rev))v=Math.max(v,T[j]+1);T[i]=v;m=Math.max(m,v)}return m}
function conn(P,r){let Q=Array(n).fill(0);for(let i=0;i<n;i++)Q[P[i][r]]=P[i][(r+1)%3];let m=-1;for(let i=0;i<n-1;i++){m=Math.max(m,Q[i]);if(m===i)return false}return true}
function rainbow(P){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let C=[];for(let [a,b]of [[i,j],[j,k],[i,k]]){let s=-1;for(let r=0;r<3;r++)if((P[a][r]<P[b][r])===(P[a][(r+1)%3]<P[b][(r+1)%3])){s=r;break}C.push(s)}if(new Set(C).size===3)return true}return false}
function bicoloredCut(P){ // any nontrivial common-interval partition with missing cross role; sufficient split via all common intervals of F-rank aligned blocks
for(let r=0;r<3;r++){let A=Array(n);for(let i=0;i<n;i++)A[P[i][r]]=P[i]; // if partition into common intervals and all cross F, then c range reverse across cuts
let cuts=[];for(let i=1;i<n;i++){let L=A.slice(0,i),R=A.slice(i);if(Math.min(...L.map(p=>p[(r+1)%3]))>Math.max(...R.map(p=>p[(r+1)%3])))cuts.push(i)}
if(!cuts.length)continue;let all=[0,...cuts,n]; // finest F-separated blocks
let B=Array.from({length:all.length-1},(_,j)=>A.slice(all[j],all[j+1]));let min=B.map(Q=>Math.min(...Q.map(p=>p[(r+2)%3]))),max=B.map(Q=>Math.max(...Q.map(p=>p[(r+2)%3])));
 // some adjacent blocks whose d intervals overlap cannot be separated; merge until all pairwise disjoint intervals or one block (can also force merge across intervening blocks)
let changed=true;while(changed&&B.length>1){changed=false;outer:for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++)if(!(max[i]<min[j]||max[j]<min[i])){let Z=B.slice(i,j+1).flat();B.splice(i,j+1-i,Z);min.splice(i,j+1-i,Math.min(...Z.map(p=>p[(r+2)%3])));max.splice(i,j+1-i,Math.max(...Z.map(p=>p[(r+2)%3])));changed=true;break outer;}}
if(B.length>1)return true;
}return false}
function test(P){cnt.states++;
let g=[chains(P,0),chains(P,1),chains(P,2)];if(g.some(x=>x<g[0]||x<2)||g.reduce((a,b)=>a+b,0)>n-1)return;cnt.gFilter++;
if([0,1,2].some(r=>chains(P,r,true)<4))return;cnt.Fwidth++;
if([0,1,2].some(r=>!conn(P,r)))return;cnt.connected++;
for(let r=0;r<3;r++)for(let i=0;i<n;i++)if(chains(P,r,false,i)<g[r])return;cnt.heightRobust++;
let F=[0,1,2].map(r=>bank(P,r));if(F.some((B,r)=>B.every(([u,v])=>P.some(p=>p[r]===u&&p[(r+1)%3]===v))))return;cnt.allNonloop++;
if(!rainbow(P))return;cnt.rainbow++;
if(bicoloredCut(P))return;cnt.bicoloredCutPass++;
let J=0;for(let a of F[0])for(let b of F[1])for(let c of F[2]){let u=[a[0],b[0],c[0]],l=[c[1],a[1],b[1]];if(l.some((v,r)=>v>u[r]))continue;if(P.some(p=>p.every((v,r)=>v>=l[r]))&&P.some(p=>p.every((v,r)=>v<=u[r])))J++}
if(J<n){cnt.Jbelow++;bad.push({P,g,F,J})}}
function finish(){cnt.cPerm++;let P=c.map((v,i)=>[i,v,0]),g=chains(P,0);if(g<2||g>Math.floor((n-1)/3)||chains(P,0,true)<4||!conn(P,0))return;cnt.cEligible++;let pred=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(c[i]<c[j])pred[i]|=1<<j;
function ext(mask,k){if(k===n){test(c.map((v,i)=>[i,v,d[i]]));return}for(let i=0;i<n;i++)if(!(mask>>i&1)&&!(pred[i]&~mask)){d[i]=k;ext(mask|1<<i,k+1)}}ext(0,0)}
function rec(i){if(i===n){finish();return}for(let v=0;v<n;v++)if(!used[v]){used[v]=1;c[i]=v;rec(i+1);used[v]=0}}rec(0);return {n,cnt,bad}}

console.log(JSON.stringify([all(7),all(8)],null,2));
