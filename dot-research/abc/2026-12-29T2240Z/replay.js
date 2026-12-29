
function data(n,m,Lmax){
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
              if(!g.O.has(old.toString()+':'+W.join(',')+':'+chosen.join(',')+':'+Array.from(map).join(',')))g.O.set(old.toString()+':'+W.join(',')+':'+chosen.join(',')+':'+Array.from(map).join(','),{mask:old,w:W.map(x=>String.fromCharCode(65+map[x])).join(''),pos:chosen.slice()});
              if(!g.N.has(neu.toString()+':'+W.join(',')+':'+chosen.join(',')+':'+Array.from(map).join(',')))g.N.set(neu.toString()+':'+W.join(',')+':'+chosen.join(',')+':'+Array.from(map).join(','),{mask:neu,w:W.map(x=>String.fromCharCode(65+map[x])).join(''),pos:chosen.slice()});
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
  function acyclic(mask){let rem=(1<<n)-1;while(rem){let found=false;for(let i=0;i<n;i++)if(rem>>i&1){let incoming=false;for(let j=0;j<n;j++)if(rem>>j&1&&i!==j&&(mask>>BigInt(j*n+i)&1n)){incoming=true;break}if(!incoming){rem^=1<<i;found=true;break}}if(!found)return false}return true}

  function grid(o,q,rank){
    const W=[...o.w].map(c=>c.charCodeAt(0)-65),V=[...q.w].map(c=>c.charCodeAt(0)-65)
    function ok(i,j){return rank[V[j]]<=rank[W[i]]}
    function reach(a,b,c,d){
      if(c<a||d<b||!ok(a,b)||!ok(c,d))return false;
      const R=Array.from({length:c-a+1},()=>new Uint8Array(d-b+1));R[0][0]=1;
      for(let i=a;i<=c;i++)for(let j=b;j<=d;j++){if(i===a&&j===b)continue;if(!ok(i,j))continue;R[i-a][j-b]=(i>a&&R[i-a-1][j-b])||(j>b&&R[i-a][j-b-1])||(i>a&&j>b&&R[i-a-1][j-b-1])?1:0}
      return !!R[c-a][d-b]
    }
    let a=0,b=0;
    for(let t=0;t<m;t++){
      let i=o.pos[t],j=q.pos[t],good=false;
      if(!t)good=reach(a,b,i,j-1);
      else for(let r=a;r<i;r++)if(reach(a,b,r,b+1)&&reach(r,b+1,i,j-1)){good=true;break}
      if(!good||!ok(i,j)||!ok(i+1,j))return false;
      a=i+1;b=j;
    }
    return reach(a,b,W.length-1,V.length-1);
  }
  let possible=0,directed=0,pairs=0,tail=0,gridN=0,example=null,allExamples=[];
  for(let [pattern,g] of groups){
    let O=[...g.O.values()].filter(a=>acyclic(a.mask)),N=[...g.N.values()].filter(a=>acyclic(a.mask));directed+=O.length+N.length;
    for(let o of O)for(let q of N){
       pairs++;let mask=o.mask|q.mask;if(!acyclic(mask))continue;possible++;
       if(o.w[0]!==q.w[0]||o.w.at(-1)!==q.w.at(-1))continue;tail++;
       for(let p of perms){
          let rank=new Int8Array(n);p.forEach((c,i)=>rank[c]=i);let ok=true;
          for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((mask>>BigInt(i*n+j)&1n)&&rank[i]>=rank[j])ok=false;
          if(ok&&grid(o,q,rank)){
             gridN++;let blocked=-1,partner='';for(let k=0;k<m;k++){let i=o.pos[k],j=q.pos[k],A=o.w[i],B=o.w[i-1];if(A===B||q.w[j]!==A||q.w[j-1]!==B||q.w[j+1]!==B)continue;let goal=[B,A,B],r=0;for(let t=0;t<i;t++)if(o.w[t]===goal[r])r++;if(r===3){blocked=k;partner=B;break}}if(blocked<0)throw Error('unblocked cubic pattern');allExamples.push({old:o.w,oldpos:o.pos,new:q.w,newpos:q.pos,rank:Array.from(rank),blocked,partner});if(!example){example={old:o.w,oldpos:o.pos,new:q.w,newpos:q.pos,rank:Array.from(rank),pattern,oldmask:o.mask.toString(),newmask:q.mask.toString()}}break;
          }
       }
    }
  }
 return {n,m,Lmax,visits,words,records,groups:groups.size,directed,pairs,possible,tail,gridN,example,allExamples}
}
for(let [n,m,L] of [[4,4,12]]){let r=data(n,m,L);console.log(JSON.stringify(r));}
