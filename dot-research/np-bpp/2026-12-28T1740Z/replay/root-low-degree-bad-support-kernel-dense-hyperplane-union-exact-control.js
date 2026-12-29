function control(){
 const mod=x=>(x%3+3)%3;let s=0x19c27a;function rnd(k){s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)%k}
 function add(A,x){x=x.map(mod);for(let i=0;i<x.length;i++)if(x[i]){let r=A.get(i);if(r){let c=x[i];for(let j=i;j<x.length;j++)x[j]=mod(x[j]-c*r[j])}else{if(x[i]===2)x=x.map(z=>mod(2*z));A.set(i,x);return true}}return false}
 function nullspace(A,M){let out=[];for(let i=0;i<M;i++)if(!A.has(i)){let x=Array(M).fill(0);x[i]=1;for(let j=M-1;j>=0;j--)if(A.has(j)){let w=A.get(j),v=0;for(let k=j+1;k<M;k++)v+=w[k]*x[k];x[j]=mod(-v)}out.push(x)}return out}
 const dot=(a,b)=>mod(a.reduce((z,x,i)=>z+x*b[i],0));
 function monomials(n,D){let out=[];function gen(i,left,x){if(i===n){out.push(x.slice());return}for(let a=0;a<=Math.min(2,left);a++){x.push(a);gen(i+1,left-a,x);x.pop()}}gen(0,D,[]);return out}
 function lowPoints(n,D){let out=[];function gen(i,left,x){if(i===n){out.push(x.slice());return}x.push(0);gen(i+1,left,x);x.pop();if(left){for(let a=1;a<3;a++){x.push(a);gen(i+1,left-1,x);x.pop()}}}gen(0,D,[]);return out}
 const results=[];
 for(let [n,l,D] of [[6,2,1],[6,2,2],[8,2,2],[10,2,2],[6,3,2],[6,3,3]]){
   let A=new Map(),L=[];while(L.length<l){let a=Array.from({length:n},()=>rnd(3));if(a.filter(Boolean).length<n/2||!add(A,a))continue;L.push(a)}
   let M=monomials(n,D),dim=M.length;function feat(x){return M.map(mon=>{let v=1;for(let i=0;i<n;i++)if(mon[i])v=mod(v*(mon[i]===1?x[i]:x[i]*x[i]));return v})}
   let profiles=L.map(a=>{let j=a.findIndex(Boolean);return lowPoints(n-1,D).map(w=>{let x=w.slice();x.splice(j,0,0);x[j]=mod(-dot(a,x)*(a[j]===2?2:1));if(dot(a,x))throw Error("hyperplane");return {x,f:feat(x)}})});
   let B=new Map(),cert=new Map(),tests=0,probes=0,gains=0,all=0;
   // A basis of current candidate kernel, one not yet certified, reduce candidate normal by cert span.
   function outside(C,v){let x=v.slice();for(let i=0;i<x.length;i++)if(x[i]){let r=C.get(i);if(!r)return true;let c=x[i];for(let j=i;j<x.length;j++)x[j]=mod(x[j]-c*r[j])}return false}
   while(cert.size+B.size<dim){let h=nullspace(B,dim).find(v=>outside(cert,v));if(!h)throw Error("no candidate");tests++;let counter=null;outer:for(let a of profiles)for(let w of a){probes++;if(dot(h,w.f)){counter=w;break outer}}if(counter){if(!add(B,counter.f))throw Error("witness no rank");gains++}else{if(!add(cert,h))throw Error("cert no gain");all++}}
   let expected=D<l?0:monomials(n,D-l).length; // for D=l exact one, otherwise not tested D>l
   if(cert.size!==expected)throw Error("degree ideal dimension");
   let witness=null;if(cert.size){let h=[...cert.values()][0];for(let x of lowPoints(n,D))if(dot(h,feat(x))){if(L.some(a=>!dot(a,x)))throw Error("unsafe");witness=x;break}if(!witness)throw Error("no witness")}
   results.push({n,l,D,features:dim,badSpan:B.size,kernel:cert.size,decisionTests:tests,pointProbes:probes,gains,certified:all,witness,ownerProfilePoints:profiles.map(a=>a.length)})
 }
 return results;
}if(typeof require!=="undefined")console.log(JSON.stringify(control(),null,2));