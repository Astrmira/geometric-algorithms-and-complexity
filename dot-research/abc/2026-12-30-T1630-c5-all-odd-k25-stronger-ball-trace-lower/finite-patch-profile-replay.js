
const assert=(x,m)=>{if(!x)throw Error(m)};
function rankProfile(w,den,K,Wmax){
 let M=Math.max(K,Wmax+1),v=Array(K+1).fill(0),checks=0;
 for(let d=1;d<=M;d++)for(let p=0;p<w.length;p++){let D=BigInt(d),a=w[p],b=w[(p+d)%w.length],r=1,tie=0;for(let h=-Wmax-2;h<=d+Wmax+2;h++){let q=((p+h)%w.length+w.length)%w.length,H=BigInt(h),z=den*D*H*(H-D)+D*(w[q]-a)-H*(b-a);if(z<0n)r++;else if(!z)tie++;checks++;}assert(tie===2,'triple tie');if(d>Wmax+1)assert(r===d,'large gap');if(r<=K)v[r]++;}
 return {v,checks};
}
function table(x){
 let {k,A,W,p}=x,K=k-1,L=BigInt(10*(W+2)),C=p.map(a=>L**BigInt(a)),den=100n*BigInt(W+2)*L**3n,wa=[0n,BigInt(A)],wb=C.map((z,i)=>z+(i>=2?BigInt(W)*den:0n));
 let a=rankProfile(wa,1n,K,A),b=rankProfile(wb,den,K,W+1),s=0;for(let i=1;i<k;i++)s+=a.v[i]*b.v[k-i];assert(s>=8*k+4&&s===x.s,'profile convolution mismatch');return {...x,Aprofile:a.v.slice(1),Bprofile:b.v.slice(1),den:String(den),wb:wb.map(String),checks:a.checks+b.checks};
}

const fs=require('fs'),T=JSON.parse(fs.readFileSync(process.argv[2]||'finite-patch-parameters.json','utf8'));console.log(JSON.stringify(T.map(table),null,2));
