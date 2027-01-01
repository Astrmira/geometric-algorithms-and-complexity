'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')};
const pc=x=>{let c=0;while(x){x&=x-1;c++;}return c;};
let R={partitions:0,oddSets:0,permitted:0,rejected:0,pChoices:0,crossChecks:0,rainbowChoices:0,formulaChecks:0};
function cross(a,b,c,d){if(a>b)[a,b]=[b,a];if(c>d)[c,d]=[d,c];return a<c&&c<b&&b<d||c<a&&a<d&&d<b;}
for(let h=3;h<=10;h++)for(let cuts=1;cuts<1<<h;cuts++)if(pc(cuts)>=3){
 let start=0;while(!(cuts>>start&1))start++;let g=Array(h),G=[],j=-1;for(let u=0;u<h;u++){let i=(start+u)%h;if(cuts>>i&1){G.push(0);j++;}g[i]=j;G[j]|=1<<i;}
 for(let S=1;S<1<<h;S++){let I=Array.from({length:h},(_,i)=>i).filter(i=>S>>i&1),s=I.length;if(!(s&1)||s<3)continue;let r=(s-1)/2,ok=G.every(z=>pc(z&S)<=r),sum=0;
 for(let p of I){let J=I.filter(i=>i!==p),E=Array.from({length:r},(_,i)=>[J[i],J[i+r]]),crossphase=E.every(([a,b])=>g[a]!==g[b]);R.pChoices++;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){A(cross(...E[i],...E[j]));R.crossChecks++;}
 let v=0;if(crossphase)for(let [a,b]of E)if(g[a]!==g[p]&&g[b]!==g[p])v++;
 if(ok){A(crossphase&&v===r+1-pc(S&G[g[p]])&&v>=1);}else A(v===0);sum+=v;}
 if(ok){let z=s*(r+1)-G.reduce((u,a)=>u+pc(a&S)**2,0);A(sum===z);R.permitted++;R.rainbowChoices+=sum;}else{A(sum===0);R.rejected++;}R.formulaChecks++;R.oddSets++;}
 R.partitions++;
}
console.log(JSON.stringify(R,null,2));
