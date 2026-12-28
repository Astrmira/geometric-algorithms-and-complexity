function independentClosureCheck(){
 let s=0x75b452bc;function rand(k){s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)%k}
 let trials=1000,unsat=0,models=0,implications=0,unions=0;
 for(let i=0;i<trials;i++){
  let n=1+rand(6),L=2*n,bit=Array.from({length:L},(_,i)=>1n<<BigInt(i)),all=(1n<<BigInt(L))-1n;
  const truth=(x,i)=>((x>>(i>>1))&1)===(i%2===0?1:0);
  function sample(){const a=[];for(let j=0;j<rand(16);j++)a.push([rand(L),rand(L)]);return a}
  function brute(a){return Array.from({length:1<<n},(_,x)=>x).filter(x=>a.every(([i,j])=>truth(x,i)||truth(x,j)))}
  function exact(m){if(!m.length)return null;return bit.map((_,i)=>bit.reduce((z,b,j)=>z|(m.every(x=>!truth(x,i)||truth(x,j))?b:0n),0n))}
  function cl(a){let M=bit.slice();for(let [u,v]of a){M[u^1]|=bit[v];M[v^1]|=bit[u]}for(let k=0;k<L;k++)for(let j=0;j<L;j++)if(M[j]&bit[k])M[j]|=M[k];for(let j=0;j<L;j+=2)if((M[j]&bit[j+1])&&(M[j+1]&bit[j]))return null;let f=0n;for(let j=0;j<L;j++)if(M[j^1]&bit[j])f|=bit[j];for(let j=0;j<L;j++)M[j]=f&bit[j^1]?all:M[j]|f;return M}
  function same(a,b){if(!a||!b){if(a!==b)throw Error("unsat");return}for(let j=0;j<L;j++){implications+=L;if(a[j]!==b[j])throw Error("exact")}}
  let a=sample(),b=sample(),A=brute(a),B=brute(b);models+=A.length+B.length;unsat+=Number(!A.length)+Number(!B.length);let aa=cl(a),bb=cl(b);same(aa,exact(A));same(bb,exact(B));same(cl(a.concat(b)),exact(A.filter(x=>B.includes(x))));let hull=aa&&bb?aa.map((z,j)=>z&bb[j]):aa||bb;same(hull,exact(A.concat(B)));unions++;
 }
 return{trials,unsat,models,implications,unions}
}if(typeof require!=="undefined")console.log(JSON.stringify(independentClosureCheck(),null,2));