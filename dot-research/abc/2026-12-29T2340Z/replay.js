
function cubicGrid(W,V,MO,MN,n){
 const P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j])
 const eo=new Map(),en=new Map();
 for(let k=0;k<MO.length;k++){eo.set(MO[k],4*k);en.set(MN[k],4*k+1);eo.set(MO[k]+1,4*k+2);en.set(MN[k]+1,4*k+3)}
 const state=[];for(let c=0;c<5;c++)for(let d=-1;d<=1;d++)for(let r=0;r<=2;r++)if(d!==0||r===0)state.push([c,d,r]);
 const idx=new Map(state.map((s,i)=>[s.join(','),i])),tr=Array.from({length:32},()=>Array(state.length).fill(0n)),cache=Array.from({length:32},()=>new Map());
 let init=0n;for(let c=0;c<5;c++)init|=1n<<BigInt(idx.get([c,0,0].join(',')));
 for(let M=1;M<32;M++)for(let i=0;i<state.length;i++){
     let [a,d,r]=state[i];for(let c=0;c<5;c++)if(M>>c&1){let nd=Math.sign(c-a),nr=r;if(nd===0)nd=d;else if(d&&d!==nd)nr++;if(nr<=2)tr[M][i]|=1n<<BigInt(idx.get([c,nd,nr].join(',')))}
 }
 function update(M,S){
    if(!M||!S)return 0n;let z=cache[M].get(S);if(z!==undefined)return z;z=0n;
    for(let i=0;i<state.length;i++)if(S>>BigInt(i)&1n)z|=tr[M][i];cache[M].set(S,z);return z;
 }
 function allowed(O,N,os=false,ns=false){
    return P.map(([i,j])=>{let M=31;for(let a of O){if(a===i)M&=os?1:3;else if(a===j)M&=os?28:30}for(let b of N){if(b===i)M&=ns?7:15;else if(b===j)M&=ns?16:24}return M})
 }
 function apply(A,S){let z=[];for(let i=0;i<P.length;i++){let t=update(A[i],S[i]);if(!t)return null;z.push(t)}return z}
 let seen=new Set(),visited=0,rejected=0,path=[];
 function strict(z,i,M){return M.includes(i)||i===0||i===z.length-1||z[i-1]!==z[i+1]}
 function stateAllowed(i,j){let a=strict(W,i,MO)&&strict(V,j,MN),os=a,ns=a;for(let k=0;k<MO.length;k++){if(i===MO[k]&&j===MN[k]-1)os=true;if(i===MO[k]+1&&j===MN[k])ns=true}return allowed([W[i]],[V[j]],os,ns)}
 function dfs(i,j,S,k){
    visited++;let key=i+','+j+':'+S.join(',');if(seen.has(key))return false;seen.add(key);
    if(i===W.length-1&&j===V.length-1){if(k!==4*MO.length)throw Error('missing marks');return true}
    for(let [a,b] of [[1,0],[0,1],[1,1]]){
       let u=i+a,v=j+b;if(u>=W.length||v>=V.length||V[v]>W[u])continue;
       let E=[];if(a&&eo.has(u))E.push(eo.get(u));if(b&&en.has(v))E.push(en.get(v));if(E.length>1||E.length&&E[0]!==k)continue;
       let O=a?[W[i],W[u]]:[W[i]],N=b?[V[j],V[v]]:[V[j]];
       let T=apply(allowed(O,N),S);if(!T){rejected++;continue}
       T=apply(stateAllowed(u,v),T);if(!T){rejected++;continue}
       path.push([u,v]);if(dfs(u,v,T,k+E.length))return true;path.pop()
    }return false
 }
 let S=apply(stateAllowed(0,0),P.map(()=>init)),ok=!!S&&dfs(0,0,S,0);
 return {ok,visited,rejected,states:seen.size,path:ok?path:null}
}
let W=[0,1,0,3,4,0,2,3,1,5,1,5,3,5,2,5,4,5],V=[0,3,0,2,0,1,0,5,0,1,4,1,3,1,2,1,4,5],MO=[3,6,8,10,12,14,16],MN=[1,3,5,9,12,14,16];
console.log(JSON.stringify({module6:cubicGrid(W,V,MO,MN,6)}))
let A=[..."CABCBDADBD"].map(c=>({C:0,A:1,B:2,D:3})[c]),B=[..."CACBCADABD"].map(c=>({C:0,A:1,B:2,D:3})[c]);console.log(JSON.stringify({module4:cubicGrid(A,B,[1,4,6,8],[1,3,5,8],4)}))

let C=[0,1,2,0,1,2];console.log(JSON.stringify({module3:cubicGrid(C,C,[1,4],[1,4],3)}));let D=[..."52054353021262064131"].map(c=>6-Number(c)),E=[..."52054353421262064631"].map(c=>6-Number(c)),M=[1,4,7,9,13,16,18];console.log(JSON.stringify({v5seven:cubicGrid(D,E,M,M,7)}));