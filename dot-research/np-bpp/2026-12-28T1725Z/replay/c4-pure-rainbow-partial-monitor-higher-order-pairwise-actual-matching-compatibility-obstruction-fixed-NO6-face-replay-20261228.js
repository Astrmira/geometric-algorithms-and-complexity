(function run(){
const E=[[0,3],[1,2],[2,5],[3,4],[4,0],[5,1],[0,0],[1,4],[2,3],[3,1],[4,2],[5,5],[0,4],[1,1],[2,0],[3,3],[4,5],[5,2]],C=[5,4,1,0,4,4,1,2,0,2,2,0,3,5,3,3,5,1],n=6;
function rank(A,p){if(!A.length)return 0;let B=A.map(a=>a.map(x=>((x%p)+p)%p)),r=0;for(let j=0;j<B[0].length&&r<B.length;j++){let i=r;while(i<B.length&&!B[i][j])i++;if(i===B.length)continue;[B[i],B[r]]=[B[r],B[i]];let inv=1;while(B[r][j]*inv%p!==1)inv++;B[r]=B[r].map(x=>x*inv%p);for(let i=0;i<B.length;i++)if(i!==r&&B[i][j]){let z=B[i][j];B[i]=B[i].map((x,k)=>(x-z*B[r][k]+p*p)%p)}r++}return r}
let adj=Array.from({length:n},()=>[]),Ms=[];E.forEach(([l,r],i)=>adj[l].push([r,i]));function go(j,U,M){if(j===n){Ms.push(M);return}for(let[r,i]of adj[j])if(!(U>>r&1))go(j+1,U|1<<r,M|1<<i)}go(0,0,0);
let Q=Array(n).fill(0);C.forEach((c,i)=>Q[c]|=1<<i);function pc(x){let r=0;for(;x;x&=x-1)r++;return r}
let stats={faces:0,groups:0,higher:0,strict:0},example=[],strict=[];
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)for(let a of[0,1])for(let b of[0,1]){
 let F=Ms.filter(M=>+(!!(M>>i&1))===a&&+(!!(M>>j&1))===b);if(!F.length)continue;stats.faces++;
 let X=F.map(M=>Q.map(q=>pc(M&q))),D=Q.map((_,c)=>X.map(x=>x[c]-X[0][c]));
 for(let c=0;c<n;c++)for(let d=c+1;d<n;d++)if(rank([D[c],D[d]],5)===1&&rank([D[c]],5)===1&&rank([D[d]],5)===1){
  stats.groups++;
  let G=[[c,d]].concat(Q.map((_,k)=>k).filter(k=>k!==c&&k!==d).map(k=>[k]));
  let B=G.map(g=>{let J=[];for(let u of g)if(rank(J.concat(u).map(v=>D[v]),5)>J.length)J.push(u);return J});
  let masks=B.map(g=>g.reduce((s,i)=>s|Q[i],0)),K=masks.map(mask=>[...new Set(F.map(M=>M&mask))]);
  let profile=K.map((A,g)=>A.map(a=>{let Z=X.filter((_,i)=>(F[i]&masks[g])===a),v=G[g].map(i=>Z[0][i]);if(Z.some(x=>G[g].some((i,j)=>x[i]!==v[j])))throw Error('monitor insufficient');return v}));
  let actual=new Set(F.map(M=>masks.map(q=>M&q).join(','))),Gpair=new Map;
  for(let u=0;u<G.length;u++)for(let v=u+1;v<G.length;v++)for(let x of K[u])for(let y of K[v]){let M=F.find(M=>(M&masks[u])===x&&(M&masks[v])===y);if(M!==undefined)Gpair.set([u,v,x,y].join(','),M)}
  let all=[];function dfs(k,A){if(k===G.length){all.push(A);return}for(let x of K[k])if(A.every((y,u)=>Gpair.has([u,k,y,x].join(','))))dfs(k+1,A.concat(x))}dfs(0,[]);
  let bad=all.filter(A=>!actual.has(A.join(',')));if(bad.length){stats.higher++;if(example.length<3)example.push({pins:[[i,a],[j,b]],G,B,masks,K,actual:[...actual],bad:bad[0],profiles:X})}else continue;
  for(let z=0;z<3**n;z++){
   let w=Array.from({length:n},(_,i)=>[1,2,4][Math.floor(z/3**i)%3]),cost=A=>A.reduce((s,t,g)=>s+profile[g][K[g].indexOf(t)].reduce((s,v,k)=>s+(v===0?w[G[g][k]]:0),0),0);
   let real=Math.min(...F.map(M=>cost(masks.map(q=>M&q)))),low=Math.min(...all.map(cost));if(low<real){stats.strict++;if(strict.length<3){let A=all.find(A=>cost(A)===low),cert=[];for(let u=0;u<G.length;u++)for(let v=u+1;v<G.length;v++)cert.push([u,v,Gpair.get([u,v,A[u],A[v]].join(','))]);strict.push({pins:[[i,a],[j,b]],G,B,masks,K,w,real,low,A,cert,profiles:X})}break}
  }
 }
}
return {stats,example,strict}})();
