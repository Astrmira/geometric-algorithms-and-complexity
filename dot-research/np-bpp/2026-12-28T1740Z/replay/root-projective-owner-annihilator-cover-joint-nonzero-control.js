function control(){
 const mod=x=>(x%3+3)%3;let s=0x5e3ea1;function rnd(k){s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)%k}
 const dot=(a,b)=>mod(a.reduce((z,x,i)=>z+x*b[i],0));function choices(n){let x=[[]];for(let i=0;i<n;i++)x=x.flatMap(a=>[0,1,2].map(z=>a.concat(z)));return x}
 function proj(a){let x=a.find(Boolean);if(!x)return null;return a.map(z=>mod(z*(x===2?2:1)))}
 function lineSet(B){let m=new Map;for(let c of choices(B.length)){let v=proj(B[0].map((_,i)=>mod(B.reduce((z,b,j)=>z+c[j]*b[i],0))));if(v)m.set(v.join(""),v)}return m}
 let tests=0,branches=0,bruteNodes=0,jointFails=0,successes=0,details=[];
 function run(n,owner,k,name){let V=owner.map(lineSet),pool=new Map;for(let m of V)for(let [k,v] of m)pool.set(k,v);let all=choices(n),vals=new Map([...pool].map(([k,v])=>[k,all.map(x=>dot(v,x)!==0)]));let witness=L=>all.find((x,j)=>L.every(k=>vals.get(k)[j]))||null;
  function search(L){branches++;let i=V.findIndex(v=>!L.some(k=>v.has(k)));if(i<0){let w=witness(L);if(!w)jointFails++;return w?{L,w}:null}if(L.length===k)return null;for(let v of V[i].keys()){let r=search(L.concat(v));if(r)return r}return null}
  let got=search([]),keys=[...pool.keys()];function brute(L,j){bruteNodes++;if(V.every(v=>L.some(k=>v.has(k)))){let w=witness(L);if(w)return{L,w}}if(L.length===k)return null;for(let i=j;i<keys.length;i++){let r=brute(L.concat(keys[i]),i+1);if(r)return r}return null}
  let expected=brute([],0);if(Boolean(got)!==Boolean(expected))throw Error("cover");if(got&&owner.some(A=>A.every(a=>!dot(a,got.w))))throw Error("owner bad");tests++;successes+=Number(Boolean(got));if(name)details.push({name,n,k,ownerCount:owner.length,pool:pool.size,result:got})
 }
 run(4,[[[1,0,0,0]],[[0,1,0,0]]],1,"two-hyperplanes-k1");run(4,[[[1,0,0,0]],[[0,1,0,0]]],2,"two-hyperplanes-k2");
 run(3,[[[1,0,0]],[[0,1,0]],[[1,1,0]],[[1,2,0]]],4,"cover-but-joint-nonzero-impossible");
 for(let k=0;k<100;k++){let n=4+rnd(2),m=2+rnd(5),A=[];for(let i=0;i<m;i++){let B=[];while(B.length<1+(i%2)){let a=proj(Array.from({length:n},()=>rnd(3)));if(a&&!lineSet(B.length?B:[a]).has(a.join("")))B.push(a);else if(a&&!B.length)B.push(a)}A.push(B)}run(n,A,1+rnd(3),null)}
 return{tests,branches,bruteNodes,jointFails,successes,details}
}if(typeof require!=="undefined")console.log(JSON.stringify(control(),null,2));