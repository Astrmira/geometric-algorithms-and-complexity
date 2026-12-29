
const tables=new Map();
function getTable(C){
 if(tables.has(C))return tables.get(C)
 const state=[];for(let c=0;c<C;c++)for(let d=-1;d<=1;d++)for(let r=0;r<=2;r++)if(d!==0||r===0)state.push([c,d,r]);
 const idx=new Map(state.map((s,i)=>[s.join(','),i])),tr=Array.from({length:C},()=>Array(state.length).fill(0n));
 let init=0n;for(let c=0;c<C;c++)init|=1n<<BigInt(idx.get([c,0,0].join(',')));
 for(let c=0;c<C;c++)for(let i=0;i<state.length;i++){
    let [a,d,r]=state[i],nd=Math.sign(c-a),nr=r;if(nd===0)nd=d;else if(d&&d!==nd)nr++;if(nr<=2)tr[c][i]=1n<<BigInt(idx.get([c,nd,nr].join(',')));
 }
 const cache=new Map();
 function update(M,S){
    if(!M||!S)return 0n;
    let row=cache.get(M);if(!row){row=new Map();cache.set(M,row)}
    let z=row.get(S);if(z!==undefined)return z;z=0n;
    for(let i=0;i<state.length;i++)if(S>>BigInt(i)&1n)for(let c=0;c<C;c++)if(M>>c&1)z|=tr[c][i];
    row.set(S,z);return z;
 }
 let table={C,init,update};tables.set(C,table);return table;
}
function cubicGrid(W,V,MO,MN,n,weak=false){
 const P=[],pairIndex=new Map();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){pairIndex.set(i+','+j,P.length);P.push([i,j])}
 const eo=new Map(),en=new Map(),between=P.map(([i,j])=>new Set(Array.from({length:j-i+1},(_,k)=>i+k))),eventInfo=new Map();
 for(let k=0;k<MO.length;k++){
    eo.set(MO[k],4*k);en.set(MN[k],4*k+1);eo.set(MO[k]+1,4*k+2);en.set(MN[k]+1,4*k+3);
    let A=W[MO[k]],H=V[MN[k]-1],R=W[MO[k]+1];if(!(H<A&&A<R))return {ok:false,visited:0,rejected:1};
    let p=pairIndex.get(H+','+R);between[p].add(A);eventInfo.set(4*k+1,[p,A,false]);eventInfo.set(4*k+2,[p,A,true]);
 }
 const threshold=between.map(S=>Array.from(S).sort((a,b)=>a-b));
 const C=threshold.map(z=>2*z.length+1),T=C.map(getTable),FULL=C.map(c=>(1<<c)-1);
 function allowed(O,N,os=false,ns=false){
    return P.map(([i,j],p)=>{let M=FULL[p];for(let a of O){if(a===i)M&=os?1:3;else if(a===j)M&=FULL[p]^(os?3:1)}for(let b of N){if(b===i)M&=ns?(1<<(C[p]-2))-1:(1<<(C[p]-1))-1;else if(b===j)M&=ns?1<<(C[p]-1):3<<(C[p]-2)}if(N.includes(i))for(let a of O)if(i<a&&a<j){let e=2*(a-i)+1;M&=(1<<(e+(os||ns?0:1)))-1}if(O.includes(j))for(let b of N)if(i<b&&b<j){let e=2*(b-i)+1;M&=FULL[p]^((1<<(e+(os||ns?1:0)))-1)}return M})
 }
 function apply(A,S){let z=[];for(let i=0;i<P.length;i++){let t=T[i].update(A[i],S[i]);if(!t)return null;z.push(t)}return z}
 let seen=new Set(),visited=0,rejected=0,path=[];
 function strict(z,i,M){return M.includes(i)||(!weak&&(i===0||i===z.length-1||z[i-1]!==z[i+1]))}
 function stateAllowed(i,j){let a=strict(W,i,MO)&&strict(V,j,MN),os=a,ns=a;for(let k=0;k<MO.length;k++){if(i===MO[k]&&j===MN[k]-1)os=true;if(i===MO[k]+1&&j===MN[k])ns=true}return allowed([W[i]],[V[j]],os,ns)}
 function dfs(i,j,S,k){
    visited++;let key=i+','+j+':'+S.join(',');if(seen.has(key))return false;seen.add(key);
    if(i===W.length-1&&j===V.length-1){if(k!==4*MO.length)throw Error('missing marks');return true}
    for(let [a,b] of [[1,0],[0,1],[1,1]]){
       let u=i+a,v=j+b;if(u>=W.length||v>=V.length||V[v]>W[u])continue;
       let E=[];if(a&&eo.has(u))E.push(eo.get(u));if(b&&en.has(v))E.push(en.get(v));if(E.length>1||E.length&&E[0]!==k)continue;
       let O=a?[W[i],W[u]]:[W[i]],N=b?[V[j],V[v]]:[V[j]],mask=allowed(O,N);
       if(E.length&&eventInfo.has(E[0])){
         let [p,A,above]=eventInfo.get(E[0]),eq=2*threshold[p].indexOf(A)+1;
         mask[p]&=above?(FULL[p]^((1<<(eq+1))-1)):((1<<eq)-1);
       }
       let U=apply(mask,S);if(!U){rejected++;continue}
       U=apply(stateAllowed(u,v),U);if(!U){rejected++;continue}
       path.push([u,v]);if(dfs(u,v,U,k+E.length))return true;path.pop()
    }return false
 }
 let S=apply(stateAllowed(0,0),T.map(t=>t.init)),ok=!!S&&dfs(0,0,S,0);
 return {ok,visited,rejected,states:seen.size,path:ok?path:null}
}
function search(n,m,Lmax,lr,rr,unused=false){
 const full=(1<<n)-1,W=[],memo=new Map(),groups=new Map(),cache=new Map();
 let visits=0,words=0,markRecords=0,cyclePrunes=0,stored=0,pairTests=0,autoReject=0,found=null;
 function standard(a){let b=a.slice().sort((x,y)=>x-y);return a.map(x=>b.indexOf(x))}
 function move(a,i){let x=a[i];return a.slice(0,i).concat(a.slice(i+1).filter(y=>y>x),[x])}
 function maxmore(sv,u){let a=standard(sv),key=u+":"+a.join(',');if(memo.has(key))return memo.get(key);let best=0;if(u)best=1+maxmore(a.concat(a.length),u-1);for(let i=0;i<a.length-1;i++)best=Math.max(best,1+maxmore(move(a,i),u));memo.set(key,best);return best}
 function addEdge(R,x,y){if(x===y||(R[y]>>x&1))return null;if(R[x]>>y&1)return R;let T=R.slice(),d=R[y]|(1<<y);for(let j=0;j<n;j++)if(j===x||(R[j]>>x&1))T[j]|=d;return T}
 function orders(R,left,right){
    let key=R.join(',')+':'+left+':'+right,old=cache.get(key);if(old)return old
    let pred=new Int16Array(n);for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(R[a]>>b&1)pred[b]|=1<<a;
    let ans=[],rank=new Int8Array(n);
    function dfs(done,pos){
       if(pos===n){ans.push(Array.from(rank));return}
       for(let a=0;a<n;a++)if(!(done>>a&1)&&!(pred[a]&~done)&&((pos===lr)===(a===left))&&((pos===rr)===(a===right))){
          rank[a]=pos;dfs(done|(1<<a),pos+1)
       }
    }
    dfs(0,0);cache.set(key,ans);return ans;
 }
 function forbidden(x,y){
    for(let k=0;k<m;k++){let i=x.pos[k],j=y.pos[k],A=x.w[i],B=x.w[i-1];if(y.w[j-1]!==B||y.w[j+1]!==B)continue;
       let seq=[B,A,B],r=0;for(let t=0;t<i;t++)if(x.w[t]===seq[r])r++;if(r===3)return true
    }return false
 }
 function flip(z){return {w:z.w.slice().reverse(),pos:z.pos.map(i=>z.w.length-1-i).reverse()}}
 function grid(o,q){
    const W=o.w,V=q.w;function ok(i,j){return V[j]<=W[i]}
    function reach(a,b,c,d){if(c<a||d<b||!ok(a,b)||!ok(c,d))return false;const R=Array.from({length:c-a+1},()=>new Uint8Array(d-b+1));R[0][0]=1;for(let i=a;i<=c;i++)for(let j=b;j<=d;j++){if(i===a&&j===b)continue;if(!ok(i,j))continue;R[i-a][j-b]=(i>a&&R[i-a-1][j-b])||(j>b&&R[i-a][j-b-1])||(i>a&&j>b&&R[i-a-1][j-b-1])?1:0}return !!R[c-a][d-b]}
    let a=0,b=0;
    for(let t=0;t<m;t++){let i=o.pos[t],j=q.pos[t],good=false;if(!t)good=reach(a,b,i,j-1);else for(let r=a;r<i;r++)if(reach(a,b,r,b+1)&&reach(r,b+1,i,j-1)){good=true;break}if(!good||!ok(i,j)||!ok(i+1,j))return false;a=i+1;b=j}
    return reach(a,b,W.length-1,V.length-1)
 }
 function emit(side,R,marks){
    markRecords++;
    for(let rank of orders(R,W[0],W.at(-1))){
       let w=W.map(a=>rank[a]);if(marks.some(i=>w[i]===0||w[i]===n-1))continue;let pattern=marks.map(i=>w[i]).join(','),key=w.join(',')+':'+marks.join(',');
       let g=groups.get(pattern);if(!g){g=[new Map(),new Map()];groups.set(pattern,g)}
       if(g[side].has(key))continue;let rec={w,pos:marks.slice(),full:new Set(w).size===n};
       for(let z of g[1-side].values()){
          if(unused&&rec.full&&z.full)continue;
          pairTests++;let o=side===0?rec:z,q=side===1?rec:z;
          if(forbidden(o,q)||forbidden(flip(q),flip(o)))continue;
          if(grid(o,q)){if(!cubicGrid(o.w,q.w,o.pos,q.pos,n,unused).ok){autoReject++;continue}found={pattern,old:o,new:q};return}
       }
       g[side].set(key,rec);stored++;
    }
 }
 function marks(side,pos,R,M){
    if(found)return;if(M.length===m){emit(side,R,M);return}
    for(let i=pos;i<W.length-1;i++){
       if(W.length-1-i<2*(m-M.length)-1)break;
       let a=W[i];if((a===W[0]&&(lr===0||lr===n-1))||(a===W.at(-1)&&(rr===0||rr===n-1)))continue;let b=side===0?W[i+1]:W[i-1],T=addEdge(R,side===0?a:b,side===0?b:a);
       if(!T){cyclePrunes++;continue}
       M.push(i);marks(side,i+2,T,M);M.pop();if(found)return;
    }
 }
 function dfs(sv,used){
    if(found)return;visits++;if(W.length+maxmore(sv,n-used)<2*m+1)return;
    // Explore long leaves first, then current prefixes. Need all n labels for a useful module (if fewer no improvement).
    if(W.length<Lmax){
       let z=[];for(let i=0;i<sv.length-1;i++)z.push([sv[i],move(sv,i),used]);if(used<n)z.push([used,sv.concat(used),used+1]);
       z.sort((a,b)=>maxmore(b[1],n-b[2])-maxmore(a[1],n-a[2]));
       for(let [a,x,u] of z){W.push(a);dfs(x,u);W.pop();if(found)return}
    }
    if((used===n||unused)&&W.length>=2*m+1&&W[0]!==W.at(-1)){
       words++;for(let side=0;side<2;side++){marks(side,1,new Int16Array(n),[]);if(found)return}
    }
 }
 if(maxmore([],n)!==Lmax)throw Error('lambda mismatch');dfs([],0)
 return {n,m,lr,rr,visits,words,markRecords,cyclePrunes,stored,pairTests,autoReject,groups:groups.size,cache:cache.size,found}
}
for(const a of [[6,7,22,0,1,true],[6,7,22,0,2,true],[6,7,22,0,3,true],[6,7,22,0,4,true],[6,7,22,0,5,true],[6,7,22,1,2,true],[6,7,22,1,3,true],[6,7,22,1,4,true],[6,7,22,1,5,true],[6,7,22,2,3,true],[6,7,22,2,4,true],[6,7,22,2,5,true],[6,7,22,3,4,true],[6,7,22,3,5,true],[6,7,22,4,5,true]]){let z=search(...a);console.log(JSON.stringify(z));if(z.found)break}
