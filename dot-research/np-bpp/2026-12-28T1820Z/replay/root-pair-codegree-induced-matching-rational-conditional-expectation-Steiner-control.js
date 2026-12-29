function test(){
 let st=0x61e0d2;function rnd(k){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%k}
 let tests=0,scopes=0,matched=0,induced=0,checks=0,repairs=0,results=[];
 function run(E,n,d,name){
  let pairs=new Map;for(let e of E)for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++){let k=[e[i],e[j]].sort((a,b)=>a-b).join(",");pairs.set(k,(pairs.get(k)||0)+1)}let lam=Math.max(1,...pairs.values()),M=[],owner=Array(n).fill(-1);
  for(let e of E)if(e.every(v=>owner[v]<0)){let k=M.length;M.push(e);for(let v of e)owner[v]=k}
  let r=M.length;if(!r)return null;let offs=[];for(let e of E){if(e.some(v=>owner[v]<0))continue;let S=[...new Set(e.map(v=>owner[v]))].sort((a,b)=>a-b);if(S.length>1)offs.push(S)}
  let n2=offs.filter(v=>v.length===2).length,n3=offs.length-n2;if(n2>lam*r*d*(d-1)/2||n3>lam*(d*r)*(d*r-1)/2)throw Error("offender count");
  let den=Math.ceil(Math.max(2,2*lam*d*(d-1),Math.sqrt(4*lam*d*d*r))),D=BigInt(den)**BigInt(d),S=Array(r).fill(-1);
  const expect=()=>{let z=0n;for(let x of S)if(x===1)z+=D;else if(x===-1)z+=D/BigInt(den);for(let f of offs)if(f.every(i=>S[i]!==0)){let k=f.filter(i=>S[i]===-1).length;z-=D/BigInt(den)**BigInt(k)}return z};
  let init=expect();if(2n*init*BigInt(den)<BigInt(r)*D)throw Error("initial");
  for(let i=0;i<r;i++){S[i]=0;let a=expect();S[i]=1;let b=expect();S[i]=b>=a?1:0;checks++}
  let after=expect();if(after<init)throw Error("CE");
  for(let f of offs)if(f.every(i=>S[i]===1)){S[f[0]]=0;repairs++}
  let got=S.filter(Boolean).length,U=new Set(M.flatMap((e,i)=>S[i]?e:[]));if(BigInt(got)*D<after)throw Error("repair");
  for(let e of E)if(e.every(v=>U.has(v))&&!M.some((f,i)=>S[i]&&e.every(v=>f.includes(v))))throw Error("not induced");
  tests++;scopes+=E.length;matched+=r;induced+=got;if(name)results.push({name,n,d,lambda:lam,edges:E.length,r,induced:got,den,n2,n3});return true
 }
 for(let t=0;t<100;t++){let n=15+rnd(15),d=3+rnd(3),E=[];for(let j=0;j<40;j++){let e=[];while(e.length<d){let i=rnd(n);if(!e.includes(i))e.push(i)}e.sort((a,b)=>a-b);if(!E.some(a=>a.every((x,j)=>x===e[j])))E.push(e)}run(E,n,d,null)}
 for(let k=3;k<=8;k++){let n=2**k-1,E=[];for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++){let c=a^b;if(c>b)E.push([a-1,b-1,c-1])}run(E,n,3,"Steiner F2^"+k)}
 return{tests,scopes,matched,induced,checks,repairs,results}
}if(typeof require!=="undefined")console.log(JSON.stringify(test(),null,2));