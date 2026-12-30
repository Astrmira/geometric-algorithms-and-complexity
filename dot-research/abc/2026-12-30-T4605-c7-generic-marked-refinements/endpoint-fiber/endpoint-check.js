
function valid(w,n){for(let i=1;i<w.length;i++)if(w[i]===w[i-1])return false;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let last=-1,r=0;for(let x of w)if((x===a||x===b)&&x!==last){last=x;if(++r>4)return false}}return true}
let words=0,subsets=0,kept=0,disposed=0,allEndpoints=0,maxKeep={},hist={};
function test(w,n){
 let first=Array(n).fill(-1),last=Array(n).fill(-1);for(let i=0;i<w.length;i++){if(first[w[i]]<0)first[w[i]]=i;last[w[i]]=i}
 let C=[],colors=[],trans=0;for(let i=0;i+1<w.length;i++){
    let x=w[i],y=w[i+1],charge=(last[x]===i?1:0)+(first[y]===i+1?1:0);C.push(charge);trans+=charge;let e=Math.min(x,y)*n+Math.max(x,y);colors.push(e);
 }
 if(trans!==2*n-2)throw Error("endpoint count");
 let unc=new Set();for(let i=0;i<C.length;i++)if(!C[i]){
    let x=w[i],y=w[i+1],seq=[];for(let z of w)if((z===x||z===y)&&z!==seq.at(-1))seq.push(z);
    if(seq.length!==4||seq[1]!==x||seq[2]!==y||unc.has(colors[i]))throw Error("uncharged classification");
    unc.add(colors[i]);
 }
 let best=0;
 function rec(i,bad,good,S){if(i>=w.length-1){if(bad>2*n-2||2*good!==S.size)throw Error("marked capacity");subsets++;kept+=good;disposed+=bad;allEndpoints+=2*(bad+good);best=Math.max(best,good);return}
    rec(i+1,bad,good,S);
    if(C[i-1]||C[i])rec(i+2,bad+1,good,S);
    else{let a=colors[i-1],b=colors[i];if(a===b||S.has(a)||S.has(b))throw Error("disjoint colors");let z=new Set(S);z.add(a);z.add(b);rec(i+2,bad,good+1,z)}
 }
 rec(1,0,0,new Set());maxKeep[n]=Math.max(maxKeep[n]||0,best);hist[best]=(hist[best]||0)+1;words++;
}
for(let n=2;n<=5;n++){let cnt=0;function rec(w,k){if(k===n){test(w,n);cnt++}for(let x=0;x<Math.min(n,k+1);x++){if(x===w.at(-1))continue;let z=w.concat(x);if(valid(z,n))rec(z,Math.max(k,x+1))}}rec([],0);console.log(JSON.stringify({n,words:cnt,maxUnchargedMarksPerWord:maxKeep[n]}))}
console.log(JSON.stringify({words,subsets,kept,disposed,allEndpoints,hist}));
