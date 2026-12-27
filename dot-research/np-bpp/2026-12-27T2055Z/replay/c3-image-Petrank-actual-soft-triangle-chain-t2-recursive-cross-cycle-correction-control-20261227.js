// Fixed actual t=2 soft triangle chain. Each root's paid phase option IDs
// are distinct entries, both no ordinary arc; p/q are distinct external terminals.
const t=2,n=3*t,idx=(i,j)=>3*i+j,opts=[];
for(let i=0;i<t;i++){
  const a=idx(i,0),b=idx(i,1),c=idx(i,2);
  opts[a]=[b,c,i>0?idx(i-1,1):-1,-2,-3];
  opts[b]=[a,c,i<t-1?idx(i+1,0):-4,-2,-3];
  opts[c]=[a,b,-2,-3];
}
const B=3,left=new Set([0,1,2]),right=new Set([4,5]),fullRegion=new Set([0,1,2,3,4,5]);
let full=0n,prop=0n,acceptedScaled=0n,fullBad=0,propPolicies=0,policies=0,escProp=0n;
function cyc(dest,region){
  let c=0,bad=false;const all=new Set();
  for(const i of region)if(!all.has(i)){
    let v=i;const p=[],found=new Map();
    while(region.has(v)&&!all.has(v)&&!found.has(v)){found.set(v,p.length);p.push(v);v=dest[v];}
    if(found.has(v)){c++;if((p.length-found.get(v))%2)bad=true;}
    for(const u of p)all.add(u);
  }
  return {c,bad};
}
const dest=Array(n).fill(-9);
function rec(i){
  if(i<n){for(const v of opts[i]){dest[i]=v;rec(i+1);}return;}
  policies++;
  const l=cyc(dest,left),r=cyc(dest,right),a=cyc(dest,fullRegion);
  const f=a.bad?0n:1n<<BigInt(a.c);full+=f;if(a.bad)fullBad++;
  const p=l.bad||r.bad?0n:1n<<BigInt(l.c+r.c);prop+=p;if(p)propPolicies++;
  if(dest[B]===-2||dest[B]===-3)escProp+=p;
  if(p){
    const cCross=a.c-l.c-r.c;
    if(cCross<0||cCross>1)throw Error('cross count');
    const accepted2=a.bad?0n:p*(1n<<BigInt(cCross));
    if(accepted2!==f)throw Error('pointwise correction');
    acceptedScaled+=accepted2;
  }else if(f)throw Error('bad child');
}
rec(0);
function localTilt(reg){
  let z=0n;const a=[...reg];
  function rec(i){
    if(i<a.length){for(const v of opts[a[i]]){dest[a[i]]=v;rec(i+1);}return;}
    const c=cyc(dest,reg);if(!c.bad)z+=1n<<BigInt(c.c);
  }
  rec(0);return z;
}
const zl=localTilt(left),zr=localTilt(right);
if(5n*zl*zr!==prop)throw Error('proposal partition mismatch');
console.log(JSON.stringify({D:opts.map(a=>a.length),policies,full:String(full),prop:String(prop),
  acceptedScaled:String(acceptedScaled),left:String(zl),right:String(zr),escProp:String(escProp),
  fullBad,propPolicies,actualTrueZ:String(4n*full)},null,2));
