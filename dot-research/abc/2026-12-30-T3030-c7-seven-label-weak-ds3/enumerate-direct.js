const n=Number(process.argv[2]||7);const W=[];let words=0;let states=0;const a=Array(n*n).fill(0),last=Array(n).fill(-1),s=[];
function maximal(){
  let prev=Array(n).fill(-1),next=Array(n).fill(s.length);
  for(let j=s.length-1;j>=0;j--)next[s[j]]=j;
  for(let i=0;i<=s.length;i++){
    for(let c=0;c<n;c++){if((i>0&&s[i-1]===c)||(i<s.length&&s[i]===c))continue;let ok=true;
      for(let b=0;b<n;b++)if(b!==c){let pc=prev[c],pb=prev[b],nc=next[c],nb=next[b];let l=pb>pc,r=nb<nc;
         const d=(l&&r)?2:((l&&nc===s.length&&nb===s.length)||(r&&pc===-1&&pb===-1))?1:0;
         if(a[c*n+b]+d>4){ok=false;break}}
      if(ok)return false;
    }
    if(i<s.length){const c=s[i];prev[c]=i;next[c]=s.indexOf(c,i+1);if(next[c]<0)next[c]=s.length}
  }return true
}
function rec(k){states++;if(k===n){words++;if(maximal())console.log(s.map(c=>String.fromCharCode(65+c)).join(""))}
  for(let c=0;c<Math.min(n,k+1);c++){
    if(s.length&&s[s.length-1]===c)continue;
    let feasible=true;const ds=[];
    for(let b=0;b<n;b++)if(b!==c&&last[b]>last[c]){if(a[c*n+b]>=4){feasible=false;break}ds.push(b)}
    if(!feasible)continue;
    // If both unseen (c,b), pair begins at 1. Count pair projection run for all b.
    for(let b=0;b<n;b++)if(b!==c&&last[b]===-1&&last[c]===-1)ds.push(b);
    for(const b of ds){a[c*n+b]++;a[b*n+c]++}
    const old=last[c];last[c]=s.length;s.push(c);rec(Math.max(k,c+1));s.pop();last[c]=old;
    for(const b of ds){a[c*n+b]--;a[b*n+c]--}
  }
}
rec(0); console.error(JSON.stringify({n,words,states}));
