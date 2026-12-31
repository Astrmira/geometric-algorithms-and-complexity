const m=4,N=16,E=8,pairs=[];for(let i=0;i<E;i++)for(let j=i+1;j<E;j++)pairs.push([i,j]);
let perms=[];function perm(a){if(a.length===m){perms.push(a);return}for(let c=0;c<m;c++)if(!a.includes(c))perm([...a,c])}perm([]);
function tr(z,k){let a=z>>3,b=z&7;let A=k&1?Math.max(a,b+1):a,B=k&2?Math.max(b,a+1):b;return A>4||B>4?255:(A<<3)|B}
let TT=Array.from({length:4},(_,k)=>Uint8Array.from({length:64},(_,z)=>tr(z,k)));
let grid=Array.from({length:N},(_,x)=>{let r=Math.floor(x/m),c=m+x%m;return pairs.map(([a,b],i)=>[i,((a===r||a===c)?1:0)|((b===r||b===c)?2:0)]).filter(e=>e[1])});
let D=Array.from({length:N},(_,x)=>perms.map(p=>{let r=Math.floor(x/m),c=x%m,hit=p[r]===c;return [r,c,hit]}));
let gs=Array.from({length:N+1},()=>new Uint8Array(pairs.length)),ds=Array.from({length:N+1},()=>new Uint8Array(perms.length*E)),L=[],ans=null,am=null;
let visits=0,moves=0,gridPrunes=0,diagPrunes=0,maxDepth=0,terminal=0,limit=1e8;
function rec(mask,rmax,cmax,poss){
 visits++;let d=L.length;maxDepth=Math.max(maxDepth,d);if(visits>limit)return false;
 if(d===N){terminal++;ans=L.slice();am=perms.filter((_,i)=>poss>>i&1);return true}
 let g0=gs[d],g1=gs[d+1],s0=ds[d],s1=ds[d+1];
 for(let r=0;r<=Math.min(m-1,rmax+1);r++)for(let c=0;c<=Math.min(m-1,cmax+1);c++){
  if(d===1&&r>c)continue; // transpose symmetry
  let x=r*m+c;if(mask>>x&1)continue;moves++;g1.set(g0);let ok=true;
  for(let [j,z] of grid[x]){let v=TT[z][g0[j]];if(v===255){ok=false;break}g1[j]=v}
  if(!ok){gridPrunes++;continue}
  let op=poss,newp=0;while(op){let z=op&-op,p=31-Math.clz32(z);op^=z;let [r,c,hit]=D[x][p],i=p*E;
   if(hit){let ok=true;for(let j=0;j<E;j++){let v=TT[(j===r||j===c+m)?3:2][s0[i+j]];if(v===255){ok=false;break}s1[i+j]=v}if(ok)newp|=z}
   else{let v=TT[1][s0[i+r]],w=TT[1][s0[i+c+m]];if(v===255||w===255)continue;
    for(let j=0;j<E;j++)s1[i+j]=s0[i+j];s1[i+r]=v;s1[i+c+m]=w;newp|=z
   }
  }
  if(!newp){diagPrunes++;continue}
  L.push(x);if(rec(mask|(1<<x),Math.max(rmax,r),Math.max(cmax,c),newp))return true;L.pop();if(visits>limit)return false;
 }
 return false
}
rec(0,-1,-1,(1<<perms.length)-1);console.log(JSON.stringify({visits,moves,gridPrunes,diagPrunes,maxDepth,terminal,ans,am,complete:visits<=limit}))
