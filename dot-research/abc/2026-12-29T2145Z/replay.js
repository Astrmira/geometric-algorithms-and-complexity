
function data(n,m,Lmax,oracle=false){
  const W=[],runs=new Int8Array(n*n),last=new Int8Array(n*n);last.fill(-1);const groups=new Map();let visits=0,records=0,words=0;
  const perms=[];function gp(a,mask){if(a.length===n){perms.push(a.slice());return}for(let i=0;i<n;i++)if(!(mask>>i&1)){a.push(i);gp(a,mask|(1<<i));a.pop()}}gp([],0);
  function recMarks(pos,chosen){
    if(chosen.length===m){
       let mp=new Int8Array(n);mp.fill(-1);let k=0;for(let i of chosen)if(mp[W[i]]<0)mp[W[i]]=k++;
       const mark=chosen.map(i=>mp[W[i]]).join(',');
       let ext=[];for(let i=0;i<n;i++)if(mp[i]<0)ext.push(i);
       function put(a,left){
          if(!left.length){
              let map=mp.slice();a.forEach((j,i)=>map[j]=k+i);
              let old=0n,neu=0n;
              for(let i of chosen){let x=map[W[i]],b=map[W[i+1]],c=map[W[i-1]];old|=1n<<BigInt(x*n+b);neu|=1n<<BigInt(c*n+x)}
              let g=groups.get(mark);if(!g){g={O:new Map(),N:new Map()};groups.set(mark,g)}
              if(!g.O.has(old.toString()))g.O.set(old.toString(),{mask:old,w:W.map(x=>String.fromCharCode(65+map[x])).join(''),pos:chosen.slice()});
              if(!g.N.has(neu.toString()))g.N.set(neu.toString(),{mask:neu,w:W.map(x=>String.fromCharCode(65+map[x])).join(''),pos:chosen.slice()});
              records++;return
          }
          for(let i=0;i<left.length;i++)put(a.concat(left[i]),left.slice(0,i).concat(left.slice(i+1)));
       }put([],ext);return;
    }
    for(let i=pos;i<W.length-1;i++){if(W.length-1-i<2*(m-chosen.length)-1)break;chosen.push(i);recMarks(i+2,chosen);chosen.pop()}
  }
  function dfs(used){
    visits++;
    if(used===n&&W.length>=2*m+1){words++;recMarks(1,[])}
    if(W.length>=Lmax)return;
    for(let a=0;a<=used&&a<n;a++){
      if(W.at(-1)===a)continue;let ok=true;let changes=[];
      if(oracle){for(let b=0;b<used;b++)if(a!==b){let c=0,prev=-1;for(let x of W)if(x===a||x===b){if(x!==prev)c++;prev=x}if(prev!==a)c++;if(c>4){ok=false;break}}if(ok){W.push(a);dfs(Math.max(used,a+1));W.pop()}continue;}
      for(let b=0;b<used;b++)if(a!==b){
        let x=Math.min(a,b)*n+Math.max(a,b),oldr=runs[x],oldl=last[x];
        let nr=oldr+(oldl!==a?1:0);
        if(oldr===0){nr=2;}
        if(nr>4){ok=false;break}changes.push([x,oldr,oldl,nr]);
      }
      if(!ok)continue;
      for(let [x,oldr,oldl,nr] of changes){runs[x]=nr;last[x]=a}
      W.push(a);dfs(Math.max(used,a+1));W.pop()
      for(let [x,oldr,oldl,nr] of changes){runs[x]=oldr;last[x]=oldl}
    }
  }
  dfs(0);
  function acyclic(mask){if(oracle){for(let p of perms){let rank=new Int8Array(n);p.forEach((c,i)=>rank[c]=i);let ok=true;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((mask>>BigInt(i*n+j)&1n)&&rank[i]>=rank[j])ok=false;if(ok)return true}return false}let rem=(1<<n)-1;while(rem){let found=false;for(let i=0;i<n;i++)if(rem>>i&1){let incoming=false;for(let j=0;j<n;j++)if(rem>>j&1&&i!==j&&(mask>>BigInt(j*n+i)&1n)){incoming=true;break}if(!incoming){rem^=1<<i;found=true;break}}if(!found)return false}return true}
  let possible=0,directed=0,pairs=0,example=null;for(let [pattern,g] of groups){let O=[...g.O.values()].filter(a=>acyclic(a.mask)),N=[...g.N.values()].filter(a=>acyclic(a.mask));directed+=O.length+N.length;for(let o of O)for(let q of N){pairs++;if(acyclic(o.mask|q.mask)){possible++;if(!example)example={old:o.w,oldpos:o.pos,new:q.w,newpos:q.pos,pattern,oldmask:o.mask.toString(),newmask:q.mask.toString()}}}}
  return {n,m,Lmax,visits,words,records,groups:groups.size,directed,pairs,possible,example}
}

const targets=[[4,5,12],[5,7,17],[6,9,22],[7,11,27]];
const results=[];for(const a of targets){let r=data(...a);if(r.possible)throw Error('unexpected success');results.push(r);console.log(JSON.stringify(r))}
for(const a of [[4,4,12],[4,5,12],[5,7,17]]){let x=data(...a),y=data(...a,true);if(JSON.stringify(x)!==JSON.stringify(y))throw Error('oracle mismatch');console.log(JSON.stringify({oracle:a,visits:y.visits,possible:y.possible}));}
if(process.argv.includes('--all'))for(const a of [[5,8,17],[6,10,22],[7,12,27],[7,13,27]]){let r=data(...a);if(r.possible)throw Error('unexpected success');console.log(JSON.stringify(r));}
