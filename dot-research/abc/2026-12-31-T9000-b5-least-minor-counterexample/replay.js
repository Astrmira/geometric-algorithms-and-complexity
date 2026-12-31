"use strict";const ck=(b,s)=>{if(!b)throw Error(s||"assert")};
function positroidFundamentalGroups(maxn=7){
 let summary=[],example=null;
 for(let n=2;n<=maxn;n++){let groups=new Map,pts=0,decor=0;function perms(P,L){if(!L.length){let fixed=P.map((v,i)=>v===i?i:-1).filter(i=>i>=0);for(let mask=0;mask<1<<fixed.length;mask++){
    decor++;let f=P.map((v,i)=>v<i?v+n:v);for(let j=0;j<fixed.length;j++)if(mask>>j&1)f[fixed[j]]+=n;let k=f.reduce((s,v,i)=>s+v-i,0)/n;ck(Number.isInteger(k));if(k===0||k===n)continue;
    let I=[];for(let i=0;i<n;i++){let a=0;for(let j=i-n;j<i;j++){let u=(j+n)%n,v=f[u]+(j-u);if(v>=i)a|=1<<((v+n)%n)}ck(a.toString(2).replace(/0/g,'').length===k);I.push(a)}
    function bases(m){for(let i=0;i<n;i++){let t=0;for(let j=0;j<n;j++){let u=(i+j)%n;t+=(I[i]>>u&1)-(m>>u&1);if(t<0)return false}}return true}
    let B=[];for(let m=1;m<1<<n;m++)if(m.toString(2).replace(/0/g,'').length===k&&bases(m))B.push(m);let bits=B.reduce((s,v)=>s|(1n<<BigInt(v)),0n);pts++;
    for(let a of B){let h=0n;for(let i=0;i<n;i++)if(a>>i&1)for(let j=0;j<n;j++)if(!(a>>j&1)&&((bits>>BigInt(a^(1<<i)^(1<<j)))&1n))h|=1n<<BigInt(i*n+j);let key=a+','+h;let L=groups.get(key);if(!L){L=new Map;groups.set(key,L)}L.set(bits,{P:P.slice(),fixedMask:mask,I,B})}
   }return}for(let i=0;i<L.length;i++)perms(P.concat(L[i]),L.filter((_,j)=>j!==i))}
  perms([],Array.from({length:n},(_,i)=>i));let multiple=0,incomparable=0,few=0,rankBad=0,rankChecks=0,minorBad=0,minorChecks=0,minorExample=null,coverMemo=new Map;function cover(rows,cols,H){let m=rows.length,k=cols.length;if(!m||!k)return 0;let mask=0;for(let i=0;i<m;i++)for(let j=0;j<k;j++)if((H>>BigInt(rows[i]*n+cols[j]))&1n)mask|=1<<(i*k+j);if(!mask)return 0;let key=m+','+k+','+mask;if(coverMemo.has(key))return coverMemo.get(key);let R=[];for(let a=1;a<1<<m;a++)for(let b=1;b<1<<k;b++){let x=0;for(let i=0;i<m;i++)if(a>>i&1)for(let j=0;j<k;j++)if(b>>j&1)x|=1<<(i*k+j);if((x&mask)===x)R.push(x)}R=R.filter(x=>!R.some(y=>x!==y&&(x&y)===x));let memo=new Map([[0,0]]);function go(x){if(memo.has(x))return memo.get(x);let z=Infinity,bit=x&-x;for(let y of R)if(y&bit)z=Math.min(z,1+go(x&~y));memo.set(x,z);return z}let v=go(mask);coverMemo.set(key,v);return v}
  for(let [key,L]of groups){if(L.size>1)multiple++;let X=[...L.keys()],min=X.filter(v=>!X.some(w=>v!==w&&(v&w)===w));few=Math.max(few,min.length);let [A,H]=key.split(','),a=Number(A),hh=BigInt(H),B=L.get(min[0]).B;for(let i=0;i<n;i++)for(let len=1;len<n;len++){let S=0;for(let j=0;j<len;j++)S|=1<<((i+j)%n);let rows=[],cols=[];for(let j=0;j<n;j++){if((a>>j&1)&&!(S>>j&1))rows.push(j);if(!(a>>j&1)&&(S>>j&1))cols.push(j)}let r=0;for(let b of B)r=Math.max(r,(b&S).toString(2).replace(/0/g,'').length);r-=(a&S).toString(2).replace(/0/g,'').length;let c=cover(rows,cols,hh);rankChecks++;if(r!==c){rankBad++;if(!example)example={n,key,S,r,c,rows,cols,positroid:L.get(min[0])}}}
   for(let del=0;del<n;del++){let E=Array.from({length:n},(_,i)=>i).filter(i=>i!==del),contract=a>>del&1,BB=B.filter(v=>!!(v>>del&1)===!!contract);for(let i=0;i<n-1;i++)for(let len=1;len<n-1;len++){let S=0;for(let j=0;j<len;j++)S|=1<<E[(i+j)%(n-1)];let rows=[],cols=[];for(let j of E){if((a>>j&1)&&!(S>>j&1))rows.push(j);if(!(a>>j&1)&&(S>>j&1))cols.push(j)}let r=0;for(let b of BB)r=Math.max(r,(b&S).toString(2).replace(/0/g,'').length);r-=(a&S).toString(2).replace(/0/g,'').length;let c=cover(rows,cols,hh);minorChecks++;if(r!==c){minorBad++;if(!minorExample)minorExample={n,key,del,contract,S,r,c,B}}}}
   if(min.length>1){incomparable++;if(!example)example={n,key,min:min.map(v=>L.get(v)),all:L.size}}
  }
  summary.push({n,decor,pts,groups:groups.size,multiple,incomparable,maxMin:few,rankChecks,rankBad,minorChecks,minorBad,minorExample});
 }return{summary,example}
}


function fastBC(M){
 if(!M.length||!M[0].length)return 0;let A=M.filter(Z=>Z.some(Boolean));if(!A.length)return 0;let J=Array.from({length:M[0].length},(_,j)=>j).filter(j=>A.some(Z=>Z[j]));A=A.map(Z=>J.map(j=>Z[j]));let m=A.length,n=J.length,L=A.map(Z=>Z.indexOf(1)),R=A.map(Z=>Z.lastIndexOf(1)),D=Array.from({length:m+1},()=>new Int16Array(n+1)),U=new Int16Array(n);
 for(let i=0;i<m;i++)ck(L[i]>=0&&R[i]>=L[i]&&(!i||L[i]>=L[i-1]&&R[i]>=R[i-1])&&A[i].every((v,j)=>!!v===(L[i]<=j&&j<=R[i])));
 for(let j=0,i=0;j<n;j++){while(i<m&&R[i]<j)i++;U[j]=i}
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)D[i][j]=Math.max(D[i-1][j],D[i][j-1],A[i-1][j-1]?1+Math.max(D[U[j-1]][j-1],D[i-1][L[i-1]]):0);
 return D[m][n]
}
function leastDimFast(n,kind,H){
 let A=Array.from({length:n},(_,i)=>i).filter(i=>kind[i]===0),k=A.length,T=Array.from({length:n},()=>Array(n+1).fill(0)),I=[];
 for(let i=0;i<n;i++){T[i][n]=k;for(let len=1;len<n;len++){let a=[],b=[],c=0;for(let j=len;j<n;j++){let v=(i+j)%n;if(kind[v]===0)a.push(v)}for(let j=len-1;j>=0;j--){let v=(i+j)%n;if(kind[v]===1)b.push(v);else c++}T[i][len]=c+fastBC(a.map(x=>b.map(y=>+H[x][y])))}
 let S=new Set;for(let j=1;j<=n;j++)if(T[i][j]>T[i][j-1])S.add((i+j-1)%n);I.push(S)}
 let f=[];for(let i=0;i<n;i++){let X=I[i],Y=I[(i+1)%n];if(!X.has(i))f.push(i);else{let L=[...Y].filter(v=>v===i||!X.has(v));ck(L.length===1);let j=L[0];f.push(j>i?j:j+n)}}
 let inv=0;for(let i=0;i<n;i++)for(let j=i+1;j<=i+n;j++)if(f[i]>f[j%n]+(j>=n?n:0))inv++;
 return {n,k,dim:k*(n-k)-inv,inv,f}
}

function leastFromSupport(kind,E){
 let n=kind.length,A=Array.from({length:n},(_,i)=>i).filter(i=>kind[i]===0),k=A.length,H=Array.from({length:n},()=>Array(n).fill(false));for(let[a,b]of E)H[a][b]=H[b][a]=true;
 let rank=Array.from({length:n},()=>Array(n+1).fill(0)),I=[];for(let i=0;i<n;i++){rank[i][n]=k;for(let len=1;len<n;len++){let a=[],b=[],c=0;for(let j=len;j<n;j++){let u=(i+j)%n;if(kind[u]===0)a.push(u)}for(let j=len-1;j>=0;j--){let u=(i+j)%n;if(kind[u]===1)b.push(u);else c++}rank[i][len]=c+fastBC(a.map(x=>b.map(y=>+H[x][y])))}
  let v=0;for(let j=1;j<=n;j++)if(rank[i][j]>rank[i][j-1])v|=1<<((i+j-1)%n);I.push(v)
 }let bases=[];for(let m=0;m<1<<n;m++)if(m.toString(2).replace(/0/g,'').length===k){let ok=true;for(let i=0;i<n&&ok;i++){let c=0;for(let j=0;j<n;j++){c+=m>>((i+j)%n)&1;if(c>rank[i][j+1]){ok=false;break}}}if(ok)bases.push(m)}return {rank,I,bases}
}
function minorCounterExact(){
 let kind=[0,0,1,1,1,0],E=[[0,2],[0,3],[0,4],[1,2],[1,3],[5,3],[5,4]],orig=leastFromSupport(kind,E),rem=[0,2,3,4,5],kind2=rem.map(i=>kind[i]),E2=E.filter(Z=>!Z.includes(1)).map(Z=>Z.map(v=>rem.indexOf(v))),sub=leastFromSupport(kind2,E2),minor=orig.bases.filter(b=>b&2).map(b=>rem.reduce((s,v,j)=>s|((b>>v&1)<<j),0)),ex=(1<<rem.indexOf(3))|(1<<rem.indexOf(4));
 ck(minor.includes(ex)&&!sub.bases.includes(ex),'strict minor obstruction');let decode=(m,L)=>L.filter((_,i)=>m>>i&1),old=[0,1,2,3,4,5];
 return{kind,E,orig,origBasisLabels:orig.bases.map(b=>decode(b,old)),origNecklaceLabels:orig.I.map(b=>decode(b,old)),removed:1,rem,E2,sub,minor,minorBasisLabels:minor.map(b=>decode(b,rem)),leastMinorBasisLabels:sub.bases.map(b=>decode(b,rem)),leastMinorNecklaceLabels:sub.I.map(b=>decode(b,rem)),S:[3,4],origContaining:[1,3,4],actualRank:2,leastRank:sub.rank[rem.indexOf(3)][2]}
}

const mode=typeof process==='object'?(process.argv[2]||'--exact'):'--exact';if(mode==='--exact')console.log(JSON.stringify(minorCounterExact(),null,2));else if(mode==='--census')console.log(JSON.stringify(positroidFundamentalGroups(6),null,2));else throw Error(mode);
