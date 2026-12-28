// Fixed pure JS arithmetic controls; no physical inventory. Spectral rank damping for nonzero GF(2)^a mode groups.
console.log(JSON.stringify((function(){let seed=19281228;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}function par(x){x^=x>>>16;x^=x>>>8;x^=x>>>4;return(0x6996>>>(x&15))&1}function rank(rows){let b=[],r=0;for(let x of rows){while(x){let j=31-Math.clz32(x);if(b[j])x^=b[j];else{b[j]=x;r++;break}}}return r}
let controls=0,maxR=0,maxRatio=0,high=0,nonzero=0;
for(const sizes of [[3],[4],[3,3],[3,4],[4,4],[3,3,3],[3,3,4],[4,4,4]])for(let t=0;t<40;t++){
 let n=sizes.reduce((a,b)=>a+b,0),D=1<<n,rows=Array(n).fill(0),lin=rnd()&(D-1),c=rnd()&1;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd()&65536){rows[i]^=1<<j;rows[j]^=1<<i}
 let R=rank(rows),E=0,cnt=0,F=new Int32Array(D);
 for(let x=0;x<D;x++){let k=0,legal=true;for(let a of sizes){if(((x>>>k)&((1<<a)-1))===0)legal=false;k+=a}let f=par(x&lin)^c;for(let i=0;i<n;i++)if(x&(1<<i))f^=par(x&rows[i]&~((1<<(i+1))-1));F[x]=f?-1:1;if(legal){cnt++;E+=F[x]}}
 for(let step=1;step<D;step*=2)for(let i=0;i<D;i+=2*step)for(let j=i;j<i+step;j++){let a=F[j],b=F[j+step];F[j]=a+b;F[j+step]=a-b}
 let m=0;for(let h=0;h<D;h++)if(F[h]){let k=0,w=1;for(let a of sizes){if((h>>>k)&((1<<a)-1))w*=-1/((1<<a)-1);k+=a}m+=F[h]*w/D}
 if(Math.abs(E/cnt-m)>1e-9||Math.abs(m)>2**(-R/6)+1e-9)throw Error("mismatch");
 controls++;maxR=Math.max(R,maxR);if(R>=8)high++;if(E)nonzero++;maxRatio=Math.max(maxRatio,Math.abs(m)/2**(-R/6));
}return{controls,maxR,high,nonzero,maxRatio};})(),null,2));
