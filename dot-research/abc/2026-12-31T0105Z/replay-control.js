function simple(){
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
 const eo=new Map(),en=new Map(),between=P.map(([i,j])=>new Set([i,j])),eventInfo=new Map();
 for(let k=0;k<MO.length;k++){
    eo.set(MO[k],4*k);en.set(MN[k],4*k+1);eo.set(MO[k]+1,4*k+2);en.set(MN[k]+1,4*k+3);
    let A=W[MO[k]],H=V[MN[k]-1],R=W[MO[k]+1];if(!(H<A&&A<R))return {ok:false,visited:0,rejected:1};
    let p=pairIndex.get(H+','+R);between[p].add(A);eventInfo.set(4*k+1,[p,A,false]);eventInfo.set(4*k+2,[p,A,true]);
 }
 const threshold=between.map(S=>Array.from(S).sort((a,b)=>a-b));
 const C=threshold.map(z=>2*z.length+1),T=C.map(getTable),FULL=C.map(c=>(1<<c)-1);
 function allowed(O,N,os=false,ns=false){
    return P.map(([i,j],p)=>{let M=FULL[p];for(let a of O){if(a===i)M&=os?1:3;else if(a===j)M&=FULL[p]^(os?3:1)}for(let b of N){if(b===i)M&=ns?(1<<(C[p]-2))-1:(1<<(C[p]-1))-1;else if(b===j)M&=ns?1<<(C[p]-1):3<<(C[p]-2)}return M})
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

return cubicGrid}
function full(){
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

return cubicGrid}
const W=["52054353021262064131","52054353421262064631"].map(x=>x.split('').map(y=>6-Number(y))), M=[1,4,7,9,13,16,18];const V0=[0,5,0,2,5,3,5,4,5,1,5,1,4,2,4,3,4,1],V1=[0,5,0,2,0,3,0,4,0,1,0,1,4,1,2,1,3,1],X0=[3,5,7,9,11,13,15],X1=[3,5,7,9,11,14,16];const results=[];for(let [label,grid] of [['marked-only',simple()],['all-grid',full()]]){let yes=grid(W[0],W[1],M,M,7),no=grid(V0,V1,X0,X1,6),chain=grid([0,1,2,0,1,2],[0,1,2,0,1,2],[1,4],[1,4],3);if(!yes.ok||no.ok||!chain.ok)throw Error('control failure');results.push({label,actual7:yes,former6:no,actual3:chain})}console.log(JSON.stringify(results,null,2));
