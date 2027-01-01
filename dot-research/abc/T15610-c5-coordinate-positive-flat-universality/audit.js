function auditRP2R6(){
 const F=["123","126","135","145","146","234","245","256","346","356"];
 const k=6,l=10,n=k+l,all=(1<<k)-1;
 const masks=F.map(f=>[...f].reduce((m,c)=>m|(1<<(Number(c)-1)),0));
 const U=masks.map(m=>all^m);
 const cols=[...Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>i===j?1:0)),...U.map(m=>Array.from({length:k},(_,a)=>((m>>a)&1)?-1:0))];
 function req(x,m){if(!x)throw Error(m)}
 function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
 function rank(cs){let a=Array.from({length:k},(_,r)=>cs.map(i=>BigInt(cols[i][r])));let rr=0;for(let c=0;c<cs.length&&rr<k;c++){let j=rr;while(j<k&&a[j][c]===0n)j++;if(j===k)continue;[a[j],a[rr]]=[a[rr],a[j]];for(let i=rr+1;i<k;i++){if(a[i][c]===0n)continue;let p=a[rr][c],q=a[i][c];for(let d=c;d<cs.length;d++)a[i][d]=p*a[i][d]-q*a[rr][d];let g=0n;for(let d=c;d<cs.length;d++)g=gcd(g,a[i][d]);if(g>1n)for(let d=c;d<cs.length;d++)a[i][d]/=g}rr++}return rr}
 let checks=0;
 const depRankHist={},positiveFlats=new Set(),fullMasks=[],allDepMasks=[];
 for(let H=1;H<(1<<l);H++){let w=new Array(n).fill(0),s=0;for(let i=0;i<l;i++)if(H&(1<<i)){w[k+i]=1;s|=U[i];for(let a=0;a<k;a++)if(U[i]&(1<<a))w[a]++}for(let r=0;r<k;r++){req(w.reduce((x,y,i)=>x+y*cols[i][r],0)===0,"positive dependence");checks++}let supp=w.map((x,i)=>x?i:-1).filter(i=>i>=0),rm=rank(supp),ss=Array.from({length:k},(_,a)=>(s>>a)&1).reduce((x,y)=>x+y,0);req(rm===ss,"actual span rank");checks++;depRankHist[rm]=(depRankHist[rm]||0)+1;allDepMasks.push(supp.reduce((m,i)=>m|(1<<i),0));if(rm===k)fullMasks.push(supp.reduce((m,i)=>m|(1<<i),0));else positiveFlats.add(s)}
 const signedPoints=Array.from({length:2*k},(_,i)=>[i%k,i<k?1:-1]);
 const traceMasks=[];let margin=Infinity;
 for(const [a,sgn] of signedPoints){let M=0;for(let i=0;i<n;i++){let dot=sgn*cols[i][a],strictPower4=2*dot-1;req((dot<=0)===(strictPower4<0),"strict physical power");checks++;margin=Math.min(margin,Math.abs(strictPower4));if(dot<=0)M|=1<<i}traceMasks.push(M)}
 let spanning=0,nsp=0,noncover=0;
 for(let H=0;H<(1<<l);H++){let u=0;for(let i=0;i<l;i++)if(H&(1<<i))u|=U[i];if(u!==all)noncover++}
 for(let J=0;J<(1<<n);J++){let s=0;for(let i=0;i<l;i++)if(J&(1<<(k+i)))s|=U[i];let pred=(J&all)===all&&s===all;let ac=fullMasks.some(M=>(M&J)===M),tr=traceMasks.some(M=>(M&J)===J);req(pred===ac,"full rank positive span");req(tr===!pred,"actual finite trace nerve");checks+=2;if(pred)spanning++;else nsp++}
 return {F,k,l,n,cols,negativeSupportMasks:U,fullRankPositiveDependences:fullMasks.length,positiveDependenceRankHistogram:depRankHist,properPositiveFlatMasks:[...positiveFlats].sort((a,b)=>a-b),noncoverNegativeSubsetsIncludingEmpty:noncover,positivelySpanningSubsets:spanning,nonspanningSubsetsIncludingEmpty:nsp,actualTraceMasks:traceMasks,strictPowerMarginTimes4:margin,checks}
}

console.log(JSON.stringify(auditRP2R6(),null,2));
