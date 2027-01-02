
function update(T,v){let k=T.findIndex(x=>x>v);if(k<0)T.push(v);else T[k]=v}
function lis(a){let T=[];for(let x of a)update(T,x);return T.length}
function oneInterval(z){let I=z.map((x,i)=>x?i:-1).filter(i=>i>=0);return !I.length||I.at(-1)-I[0]+1===I.length}
function verifyPatience(a,x){let O=[],N=[],d=[],checks=0;for(let t=0;t<a.length;t++){update(O,a[t]);if(t!==x)update(N,a[t]);if(O.length-N.length<0||O.length-N.length>1)throw Error("len");d.push(O.length-N.length);let L=Math.max(O.length,N.length)+1,o=Array.from({length:L},(_,i)=>O[i]??Infinity),n=Array.from({length:L},(_,i)=>N[i]??Infinity),I=o.map((v,i)=>v!==n[i]?i:-1).filter(i=>i>=0);if(o.some((v,i)=>v>n[i])||I.length&&I.at(-1)-I[0]+1!==I.length)throw Error("patience difference");if(I.length){let l=I[0],r=I.at(-1);for(let i=l;i<r;i++)if(n[i]!==o[i+1])throw Error("shift");if(n[r]>o[r+1])throw Error("edge");}checks++}if(!oneInterval(d))throw Error("one interval");return checks}
function H(a,del=-1){let n=a.length;return Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>lis(a.slice(i).filter((v,k)=>v<j&&i+k!==del))))}
function arcs(H){let n=H.length-1,A=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let m=H[i][j+1]-H[i+1][j+1]-H[i][j]+H[i+1][j];if(m!==0&&m!==1)throw Error("mixed");if(m)A.push([i,j])}return A}
function analysis(a,x,A=null){let n=a.length;A=A||H(a);let B=H(a,x),I=A.map((z,i)=>z.map((v,j)=>v-B[i][j])),D=[];for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){if(I[i][j]!==0&&I[i][j]!==1)throw Error("delta binary");if(I[i][j])D.push([i,j-1]);}
 for(let z of I)if(!oneInterval(z))throw Error("row");for(let j=0;j<=n;j++)if(!oneInterval(I.map(z=>z[j])))throw Error("col");
 let non=I.map(z=>z.map((v,j)=>v?j:-1).filter(j=>j>=0)).filter(z=>z.length);
 for(let k=1;k<non.length;k++)if(non[k][0]<non[k-1][0]||non[k].at(-1)<non[k-1].at(-1))throw Error("monotone");
 let crosses=0;for(let [i,j]of D)for(let[k,l]of D)if(i<k&&l<j){crosses++;if(!I[i][l+1]||!I[k][j+1])throw Error("cross");}
 let F=arcs(A),G=arcs(B),Q=new Set(F.map(String)),R=new Set(G.map(String)),E=F.filter(z=>!R.has(String(z))).map(z=>[...z,1]).concat(G.filter(z=>!Q.has(String(z))).map(z=>[...z,-1]));
 let adj=new Map;for(let[i,j,s]of E){let u="a"+i,v="c"+j;for(let[k,l]of [[u,v],[v,u]]){if(!adj.has(k))adj.set(k,[]);adj.get(k).push(l)}}let seen=new Set,C=[];for(let u of adj.keys())if(!seen.has(u)){let Q=[u];seen.add(u);for(let k=0;k<Q.length;k++)for(let v of adj.get(Q[k]))if(!seen.has(v)){seen.add(v);Q.push(v)}C.push({Q,cycle:Q.every(v=>adj.get(v).length===2)})}
 return {a,x,D,F,G,E,C,crosses,rows:I.map(z=>z.map((v,k)=>v?k-1:null).filter(v=>v!==null))}}
function build(t){let m=2*t-1,K=3*t,a=[];let h=K+m+1;for(let k=0;k<m;k++)a.push(h+4*k+1,h+4*k+2,h+4*k+3,K+k);let x=a.length;a.push(K+m);for(let k=0;k<m;k++)a.push(h+4*k);for(let k=0;k<K;k++)a.push(k);return {a,x,m,K,h}}
let O={perms:0,deletions:0,patienceChecks:0,crosses:0,maxComponents:0,cycleCount:0,maxRowRuns:0};
function perm(a,j=0){if(j===a.length){O.perms++;let A=H(a);for(let x=0;x<a.length;x++){O.deletions++;O.patienceChecks+=verifyPatience(a,x);let z=analysis(a,x,A);O.crosses+=z.crosses;O.maxComponents=Math.max(O.maxComponents,z.C.length);O.cycleCount+=z.C.filter(q=>q.cycle).length;O.maxRowRuns=Math.max(O.maxRowRuns,z.rows.filter((v,k)=>v.length&&(k===0||!z.rows[k-1].length)).length)}return}for(let i=j;i<a.length;i++){[a[i],a[j]]=[a[j],a[i]];perm(a,j+1);[a[i],a[j]]=[a[j],a[i]]}}
for(let n=2;n<=7;n++)perm(Array.from({length:n},(_,i)=>i));
let small=analysis([1,4,6,3,8,5,9,7,10,0,2],5);if(small.C.length!==3||small.C.filter(v=>v.cycle).length!==1)throw Error("small");
let family=[];for(let t=2;t<=9;t++){let{a,x,m,K,h}=build(t),z=analysis(a,x),ex=[];for(let k=1;k<=t-1;k++){let b=t+k,c=h+4*(b-1);for(let row of [4*(k-1)+1,4*(k-1)+2,4*(k-1)+3])for(let j=0;j<=(row===4*(k-1)+1?1:2);j++)ex.push([row,c+j])}if(JSON.stringify(z.D)!==JSON.stringify(ex)||z.C.length!==t-1||z.C.some(v=>!v.cycle||v.Q.length!==6)||z.E.length!==6*(t-1))throw Error("family");family.push({t,n:a.length,x,delta:z.D.length,arcs:z.E.length,cycles:z.C.length})}
console.log(JSON.stringify({O,small,family}))
