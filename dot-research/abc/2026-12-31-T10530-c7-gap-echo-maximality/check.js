const U=[0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163];
function legal(w){let n=Math.max(-1,...w)+1;for(let i=1;i<w.length;i++)if(w[i]===w[i-1])return false;for(let x=0;x<n;x++)for(let y=0;y<x;y++){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k>4)return false;}return true;}
function insert(w,i,x){return [...w.slice(0,i),x,...w.slice(i)];}
function run(n,maxLen){let words=0,full=0,gaps=0,front=0,rear=0,birthChain=0,deathChain=0,high=0,simultaneous=0,repairs=0,handoffs=0,simulMax=0;
 const w=[];
 function check(used){if(!w.length)return;words++;let P=Array.from({length:used},()=>[]);w.forEach((x,i)=>P[x].push(i));let f=P.map(a=>a[0]),l=P.map(a=>a.at(-1)),max=w.length===U[used];if(max)full++;
  for(let x=0;x<used;x++)for(let j=0;j+1<P[x].length;j++){let a=P[x][j],b=P[x][j+1];if(b===a+2)continue;gaps++;let first=w[a+1],last=w[b-1],v=w.slice(a+1,b);
   if(v.filter(y=>y===first).length===1){front++;if(max||!legal(insert(w,a+2,x)))throw Error('front');}
   if(v.filter(y=>y===last).length===1){rear++;if(max||!legal(insert(w,b-1,x)))throw Error('rear');}
  }
  for(let i=0;i+1<w.length;i++){let a=w[i],b=w[i+1];if(f[a]===i&&f[b]===i+1&&l[a]>l[b]){birthChain++;if(max||!legal(insert(w,i,b)))throw Error('birth chain');}
   if(l[a]===i&&l[b]===i+1&&f[a]>f[b]){deathChain++;if(max||!legal(insert(w,i+2,a)))throw Error('death chain');}
  }
  if(!P.every(a=>a.length>=2))return;high++;let H=new Set(),R=new Map();
  for(let i=0;i+1<w.length;i++)if(l[w[i]]===i&&f[w[i+1]]===i+1)H.add(i);
  for(let i=1;i+1<w.length;i++){let x=w[i],p=w[i-1],q=w[i+1];if(l[x]===i&&p!==q&&l[p]>i&&!H.has(i)){if(R.has(i))throw Error('repair overlap');R.set(i,p);}if(f[x]===i&&p!==q&&f[q]<i&&!H.has(i-1)){if(R.has(i-1))throw Error('repair overlap');R.set(i-1,q);}}
  let a=[];for(let i=0;i<w.length;i++){a.push(w[i]);if(H.has(i))a.push(w[i+1],w[i]);if(R.has(i))a.push(R.get(i));}
  if(a.length!==w.length+2*H.size+R.size||!legal(a)||a.length>U[used])throw Error('simultaneous '+w);
  simultaneous++;repairs+=R.size;handoffs+=H.size;simulMax=Math.max(simulMax,2*H.size+R.size);
 }
 function rec(used){check(used);if(w.length===maxLen)return;for(let x=0;x<Math.min(n,used+1);x++){if(w.at(-1)===x)continue;let ok=true;for(let y=0;y<used;y++)if(y!==x){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k+(z!==x)>4){ok=false;break;}}if(ok){w.push(x);rec(Math.max(used,x+1));w.pop();}}}
 rec(0);return{n,maxLen,words,full,gaps,front,rear,birthChain,deathChain,high,simultaneous,repairs,handoffs,simulMax};
}
console.log(JSON.stringify([run(4,12),run(5,17),run(6,14)],null,2));