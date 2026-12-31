const m=4,N=16,E=8,pairs=[];for(let i=0;i<E;i++)for(let j=i+1;j<E;j++)pairs.push([i,j]);
function badPattern(v){let L=v.length;if(L<5)return false;for(let a=0;a<L-4;a++)for(let b=a+1;b<L-3;b++)for(let c=b+1;c<L-2;c++)for(let d=c+1;d<L-1;d++)for(let e=d+1;e<L;e++){
 if((v[a]&1)&&(v[b]&2)&&(v[c]&1)&&(v[d]&2)&&(v[e]&1))return true;
 if((v[a]&2)&&(v[b]&1)&&(v[c]&2)&&(v[d]&1)&&(v[e]&2))return true
 }return false
}
let bad=new Uint8Array(65536),patCount=0,badCount=0;
for(let j=1;j<65536;j++){let a=[],z=j,ok=true;while(z){let v=z&3;if(!v){ok=false;break}a.push(v);z>>=2}if(!ok)continue;patCount++;if(badPattern(a)){bad[j]=1;badCount++}}
let perms=[];function perm(a){if(a.length===4){perms.push(a);return}for(let c=0;c<4;c++)if(!a.includes(c))perm([...a,c])}perm([]);
let grid=Array.from({length:N},(_,x)=>{let r=Math.floor(x/4),c=4+x%4;return pairs.map(([a,b],i)=>[i,((a===r||a===c)?1:0)|((b===r||b===c)?2:0)]).filter(e=>e[1])});
let gs=Array.from({length:N+1},()=>new Uint16Array(pairs.length)),L=[],visits=0,moves=0,pruned=0,terminals=0,matchingChecks=0,compatible=0,firstGrid=null,firstHJ=null,failHist=Array(E).fill(0),minFail=9,minWitness=null;
function checkPerm(p){let fails=[];for(let j=0;j<E;j++){
 let v=[];for(let x of L){let r=Math.floor(x/4),c=x%4,z=(j===r||j===c+4?1:0)|(p[r]===c?2:0);if(z)v.push(z)}
 if(badPattern(v)){failHist[j]++;fails.push(j)}
 }if(fails.length<minFail){minFail=fails.length;minWitness={w:L.slice(),p:p.slice(),fails}}return !fails.length}
function rec(mask,rmax,cmax){visits++;let d=L.length;if(d===N){terminals++;if(!firstGrid)firstGrid=L.slice();for(let p of perms){matchingChecks++;if(checkPerm(p)){compatible++;if(!firstHJ)firstHJ={w:L.slice(),p}}}return}
 let g0=gs[d],g1=gs[d+1];for(let r=0;r<=Math.min(m-1,rmax+1);r++)for(let c=0;c<=Math.min(m-1,cmax+1);c++){
  if(d===1&&r>c)continue;let x=r*m+c;if(mask>>x&1)continue;moves++;g1.set(g0);let ok=true;
  for(let [j,z] of grid[x]){let v=(g0[j]<<2)|z;g1[j]=v;if(bad[v]){ok=false;break}}
  if(!ok){pruned++;continue}L.push(x);rec(mask|(1<<x),Math.max(rmax,r),Math.max(cmax,c));L.pop()
 }
}
rec(0,-1,-1);console.log(JSON.stringify({patCount,badCount,visits,moves,pruned,terminals,matchingChecks,compatible,firstGrid,firstHJ,failHist,minFail,minWitness}))
