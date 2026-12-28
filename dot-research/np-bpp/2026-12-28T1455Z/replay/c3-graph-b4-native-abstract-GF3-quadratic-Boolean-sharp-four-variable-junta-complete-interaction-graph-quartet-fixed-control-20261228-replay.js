
function runSharpened(){
const mod=x=>((x%3)+3)%3,assert=(p,m)=>{if(!p)throw Error(m)};
function pop(x){let r=0;while(x){x&=x-1;r++}return r}
function square(a,c,e,x){let t=c;for(let i=0;i<a.length;i++)if(x>>i&1)t+=a[i];t=mod(t);return e===1?mod(t*t):1-mod(t*t)}
let valid=0,nonadjPairs=0,complete4=0,sharpCount=0;
for(let d=1;d<=4;d++){
 let n=1<<d,S=new Set;
 for(let u=0;u<3**d;u++){let v=u,a=[];for(let i=0;i<d;i++){a.push(v%3);v=Math.floor(v/3)}for(let c=0;c<3;c++)for(let e of [1,-1]){let m=0;for(let x=0;x<n;x++)m|=square(a,c,e,x)<<x;S.add(m)}}
 for(let mask=0;mask<(1<<n);mask++){
 let p=Array.from({length:n},(_,i)=>(mask>>i)&1);for(let i=0;i<d;i++)for(let x=0;x<n;x++)if(x>>i&1)p[x]=mod(p[x]-p[x^(1<<i)]);
 if(p.some((v,x)=>v&&pop(x)>2))continue;valid++;
 let active=0;for(let x=0;x<n;x++)if(p[x])active|=x;let A=[];
 for(let i=0;i<d;i++)if(active>>i&1)A.push(i);
 let N=Array(d).fill(0);for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)if(p[(1<<i)|(1<<j)]){N[i]|=1<<j;N[j]|=1<<i}
 let comp=true;for(let i of A)for(let j of A)if(i<j&&!(N[i]>>j&1)){comp=false;nonadjPairs++;assert(N[i]===N[j]&&pop(N[i])<=2&&pop(N[i])>=1,"nonadj graph theorem")}
 if(comp&&A.length>=4){complete4++;assert(S.has(mask),"complete4 square")}
 if(!S.has(mask)&&A.length===4)sharpCount++;
 }
}
let sharp=0;
for(let x=0;x<16;x++){let [a,b,c,d]=[0,1,2,3].map(i=>(x>>i)&1);let f=mod(1-c+a*(c+d-1)+b*(c-d));assert(f===0||f===1,"sharp Boolean");sharp|=f<<x}
let sharpP=Array.from({length:16},(_,x)=>(sharp>>x)&1);
for(let i=0;i<4;i++)for(let x=0;x<16;x++)if(x>>i&1)sharpP[x]=mod(sharpP[x]-sharpP[x^(1<<i)]);
assert(sharpP[3]===0&&sharpP[12]===0&&[5,6,9,10].every(x=>sharpP[x]),"sharp K2,2");
const edge=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edge.push([i,j]);
let graphCases=0,allActive=0,graphSurvivors=0;
for(let mask=0;mask<1024;mask++){let N=Array(5).fill(0);edge.forEach(([i,j],k)=>{if(mask>>k&1){N[i]|=1<<j;N[j]|=1<<i}});graphCases++;if(N.some(x=>!x))continue;allActive++;let pass=true;for(let [i,j] of edge)if(!(N[i]>>j&1)&&(N[i]!==N[j]||pop(N[i])>2||pop(N[i])<1))pass=false;
 // independent triple prohibited
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)if(!(N[i]>>j&1)&&!(N[i]>>k&1)&&!(N[j]>>k&1))pass=false;
 if(pass){graphSurvivors++;assert(mask===1023,"five-active graph forced complete")}
}
let completeQ=0,quartetPass=0,affineTrials=0,booleanPass=0;
for(let mask=0;mask<1024;mask++){
 let Q=Array.from({length:5},()=>Array(5).fill(0));edge.forEach(([i,j],k)=>Q[i][j]=Q[j][i]=(mask>>k&1)?2:1);completeQ++;
 let ok=true;for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++)for(let d=c+1;d<5;d++)if(mod(Q[a][b]*Q[c][d]+Q[a][c]*Q[b][d]+Q[a][d]*Q[b][c]))ok=false;
 if(!ok)continue;quartetPass++;
 let lam=mod(Q[0][1]*Q[0][2]*Q[1][2]),aa=[1,...[1,2,3,4].map(i=>mod(Q[0][i]*lam))],eps=mod(2*lam);
 for(let [i,j] of edge)assert(Q[i][j]===mod(lam*aa[i]*aa[j]),"rankone quartet");
 let squareBank=new Set;for(let c=0;c<3;c++){let m=0;for(let x=0;x<32;x++)m|=square(aa,c,eps===1?1:-1,x)<<x;squareBank.add(m)}
 let qvalues=Array.from({length:32},(_,x)=>mod(edge.reduce((s,[i,j])=>s+((x>>i&1)&&(x>>j&1)?Q[i][j]:0),0)));
 for(let v=0;v<729;v++){let t=v,c=t%3;t=Math.floor(t/3);let a=[];for(let i=0;i<5;i++){a.push(t%3);t=Math.floor(t/3)}let valid=true,truth=0;for(let x=0;x<32;x++){let y=c+qvalues[x];for(let i=0;i<5;i++)if(x>>i&1)y+=a[i];y=mod(y);if(y===2){valid=false;break}truth|=y<<x}affineTrials++;if(valid){booleanPass++;assert(squareBank.has(truth),"complete5 Boolean square")}}
}
return {status:"PASS",scope:"fixed abstract exact GF3 controls",exhaustiveBooleanQuadratics:valid,nonadjacentPairs:nonadjPairs,completeFourSquare:complete4,nonsquareFourActive:sharpCount,sharpTruthMask:sharp,graphCases,allActiveGraphCases:allActive,graphSurvivors,completeQ,quartetPass,affineTrials,booleanPass}
}

console.log(JSON.stringify(runSharpened(), null, 2));
