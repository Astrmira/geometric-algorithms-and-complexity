
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0n?1:x<0n?-1:0,min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y),weight=(w,i)=>w[(i%w.length+w.length)%w.length];
function sampled(x){
 let {k,A,W,p}=x,N=k+7,K=k-1,Q=BigInt(10*(W+2)),C=p.map(z=>Q**BigInt(z)),den=100n*BigInt(W+2)*Q**3n,wa=[0n,BigInt(A)*den],wb=C.map((z,i)=>z+(i>=2?BigInt(W)*den:0n)),M=Math.max(K,A+2,W+2),L=16n*(2n*den*BigInt(M+1))**2n,H=1000n*den*BigInt(N+1)*BigInt(Math.max(A,W)+3)*L,D=2n*den*H*L,D2=D*D,coords=[];
 for(let i=0;i<N;i++)coords.push([BigInt(i)*D,H*D+weight(wa,i)*L,0n]);for(let i=0;i<N;i++)coords.push([H*D+weight(wb,i)*L,BigInt(i)*D,D]);
 function scalar(w,start){for(let X=start;X<start+10000n;X++){let T=Array.from({length:N},(_,i)=>({i,s:-2n*den*BigInt(i)*X+(den*BigInt(i*i)+weight(w,i))*L})).sort((a,b)=>sg(a.s-b.s));if(T.every((z,j)=>!j||z.s>T[j-1].s))return{X,J:T.map(z=>z.i)};}throw Error('no generic witness');}
 let seen=new Set,powerChecks=0,rankChecks=0,examples=[],nTrace=0;
 function threshold(G,J,x,y){let ds=G.map(p=>(p[0]-x)**2n+(p[1]-y)**2n),inc=max(J.map(i=>ds[i])),out=min(ds.filter((_,i)=>!J.includes(i)));assert(inc<out,'physical rank');rankChecks+=N;return inc+out}
 for(let t=1;t<=3;t++){let a=scalar(wa,BigInt(t*N)*L/4n+17n),b=scalar(wb,BigInt((4-t)*N)*L/4n+31n);let xx=a.X*D/L,yy=b.X*D/L;
  for(let j=1;j<k;j++){let u=a.J.slice(0,j),v=b.J.slice(0,k-j),J=u.concat(v.map(i=>i+N)).sort((a,b)=>a-b),key=J.join(','),sa=threshold(coords.slice(0,N),u,xx,yy),sb=threshold(coords.slice(N),v,xx,yy),Z=sb+2n*D2-sa,R2=8n*D2*sa+Z*Z;assert(R2>0n,'radius');for(let h=0;h<coords.length;h++){let p=coords[h],xy=(p[0]-xx)**2n+(p[1]-yy)**2n,pow=16n*D2*xy+(4n*D*p[2]-Z)**2n-R2;assert(sg(pow)===(J.includes(h)?-1:1),'power');powerChecks++;}
    nTrace++;seen.add(key);if(j===1||j===Math.floor(k/2)||j===k-1)examples.push({t,j,J,c:[String(xx),String(yy),String(Z)],R2:String(R2)});
  }
 }
 return {k,A,W,p,N,n:2*N,den:String(den),D:String(D),L:String(L),H:String(H),nTrace,distinct:seen.size,powerChecks,rankChecks,examples,P:coords.map(p=>p.map(String))};
}

const fs=require('fs'),T=JSON.parse(fs.readFileSync(process.argv[2]||'finite-patch-parameters.json','utf8')).filter(x=>[29,61,109].includes(x.k));console.log(JSON.stringify(T.map(sampled),null,2));
