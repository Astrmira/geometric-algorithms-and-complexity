function controls(){
 const mod=(x,p)=>(x%p+p)%p;let st=0x5d3c17;function rnd(k){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%k}
 function choose(n,k){if(k>n)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n+1-i)/i;return Math.round(z)}
 function pc(x){let c=0;while(x){x&=x-1;c++}return c}
 let results=[],tests=0,blocks=0,coeffChecks=0,unionChecks=0,attempts=0;
 for(let spec of [{p:2,ds:[2],other:2},{p:3,ds:[2],other:1},{p:2,ds:[2,2],other:2},{p:2,ds:[3],other:2},{p:2,ds:[1,1,1],other:2}]){
  let {p,ds,other}=spec,p2=5-p,k=other+1,K=other+(p-1)*ds.reduce((s,D)=>s+Array.from({length:D},(_,a)=>(D-a)*choose(k,a+1)).reduce((a,b)=>a+b,0),0),n=K+1;
  let panel={...spec,k,K,n,trials:0,blocks:0,attempts:0,coeffChecks:0,unionChecks:0,maxStage:0};
  for(let trial=0;trial<40;trial++){
   let q=Array.from({length:n},()=>2+rnd(2)),a=q.map(z=>rnd(z)),b=a.map((z,i)=>(z+1+rnd(q[i]-1))%q[i]);
   function randomBank(p,ds){return ds.map(D=>{let terms=[];for(let i=0;i<n;i++)terms.push({is:[i],vals:Array.from({length:q[i]},()=>rnd(p))});
    for(let j=2;j<=D;j++)for(let t=0;t<2*n;t++){let is=[];while(is.length<j){let i=rnd(n);if(!is.includes(i))is.push(i)}let m=is.reduce((z,i)=>z*q[i],1);terms.push({is,vals:Array.from({length:m},()=>rnd(p))})}
    function raw(x){let s=0;for(let {is,vals}of terms){let i=0;for(let j of is)i=i*q[j]+x[j];s+=vals[i]}return mod(s,p)}
    return{D,raw,zero:raw(a)}
   })}
   let B=randomBank(p,ds),B2=randomBank(p2,[other/(p2-1)]);
   let S=[],start=0;
   function policy(s){let x=a.slice();for(let i of s)x[i]=b[i];return x}
   function vals(j,add){let v=[];for(let e=0;e<2**j;e++){let s=add.slice();for(let i=0;i<j;i++)if((e>>i)&1)s.push(...S[i]);let x=policy(s);v.push(B.map(f=>mod(f.raw(x)-f.zero,p)))}return v}
   function coefficients(vals,j){let x=vals.map(v=>v.slice());for(let a=0;a<j;a++)for(let z=0;z<2**j;z++)if((z>>a)&1){let w=x[z^(1<<a)];x[z]=x[z].map((v,i)=>mod(v-w[i],p))}return x}
   for(let j=0;j<k;j++){
    let size=1+(p-1)*ds.reduce((s,D)=>s+Array.from({length:D},(_,a)=>(D-a)*choose(j,a)).reduce((a,b)=>a+b,0),0),found=null;panel.maxStage=Math.max(panel.maxStage,size);
    for(let t=1;t<2**size;t++){let add=[];for(let i=0;i<size;i++)if((t>>i)&1)add.push(start+i);let v=vals(j,add),C=coefficients(v,j),zero=true;
     for(let e=0;e<C.length;e++)for(let i=0;i<B.length;i++){coeffChecks++;panel.coeffChecks++;if(pc(e)>=B[i].D&&C[e][i])throw Error("high epsilon coefficient");if(C[e][i])zero=false}
     if(zero!==v.every(w=>w.every(z=>!z)))throw Error("Möbius");attempts++;panel.attempts++;if(zero){found=add;break}}
    if(!found)throw Error("block");S.push(found);start+=size;blocks++;panel.blocks++;
   }
   if(start!==n)throw Error("size");let good=false;
   for(let e=0;e<2**k;e++){let a=[];for(let j=0;j<k;j++)if((e>>j)&1)a.push(...S[j]);let x=policy(a);if(B.some(f=>f.raw(x)!==f.zero))throw Error("p subset");if(e&&B2.every(f=>f.raw(x)===f.zero))good=true;unionChecks++;panel.unionChecks++}
   if(!good)throw Error("other OR");tests++;panel.trials++;
  }results.push(panel)
 }
 const compare=[];for(let r of [2,4,8,16,32])compare.push({m:r,other:2*r,degree1:(r+1)*2*r+r,degree2:2*r+r*(2*(2*r+1)+choose(2*r+1,2)),consolidatedBF2:2*r,oldCap:2*r+2*r*(2**(2*r+1)-1)});
 return{tests,blocks,attempts,coeffChecks,unionChecks,results,compare}
}if(typeof require!=="undefined")console.log(JSON.stringify(controls(),null,2));