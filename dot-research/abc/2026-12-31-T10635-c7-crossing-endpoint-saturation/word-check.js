const U=[0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163];
function legal(w){let n=Math.max(-1,...w)+1;for(let i=1;i<w.length;i++)if(w[i]===w[i-1])return false;for(let x=0;x<n;x++)for(let y=0;y<x;y++){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k>4)return false;}return true;}
function run(n,maxLen){let words=0,maxWords=0,near=0,sourceCount=0,sinkCount=0,unionCount=0,doubleCount=0,retChecks=0,insertControls=0,assignControls=0,directPairs=0,nearBad=0,nearBoth=0,nearBothNested=0,nearFinalNotLastRank=0;
 const w=[];
 function check(used){if(!w.length)return;words++;let first=Array(used).fill(-1),last=Array(used).fill(-1),ind=Array(used).fill(0),out=Array(used).fill(0);w.forEach((x,i)=>{if(first[x]<0)first[x]=i;last[x]=i;});
  for(let y=0;y<used;y++)for(let x=0;x<y;x++){let z=-1,r=0;for(let a of w)if((a===x||a===y)&&a!==z){r++;z=a;}if(r===4){ind[y]++;out[x]++;}directPairs++;}
  let S=[],T=[],D=[];for(let x=0;x<used;x++){if(x&&!ind[x])S.push(x);if(x!==w.at(-1)&&!out[x])T.push(x);}
  let us=new Set([...S,...T]);for(let x of S)if(T.includes(x)&&!first.some((f,y)=>y<x&&last[y]>last[x]))D.push(x);
  sourceCount+=S.length;sinkCount+=T.length;unionCount+=us.size;doubleCount+=D.length;
  if(!legal([...S.slice().reverse(),...w])||!legal([...w,...T.slice().sort((x,y)=>last[y]-last[x])]))throw Error('one side');insertControls+=2;
  let I=S.filter(x=>T.includes(x)&&!D.includes(x));for(let b=0;b<2**I.length;b++){let pre=S.filter(x=>!I.includes(x)||b>>I.indexOf(x)&1).sort((a,b)=>b-a),post=T.filter(x=>!I.includes(x)||!(b>>I.indexOf(x)&1)).sort((a,b)=>last[b]-last[a]),q=[...pre,...w,...post];if(!legal(q)||q.length!==w.length+us.size+D.length||q.length>U[used])throw Error('joint '+JSON.stringify({w,S,T,D,pre,post,q}));assignControls++;}
  let li=Array(used).fill(-1),intro=-1,live=[];for(let i=0;i<w.length;i++){
   let x=w[i];if(i===first[x]){intro=x;live.push(x);}if(i===last[x]){
    let inc=li.some((v,y)=>y<x&&v>=x),ou=live.some(y=>y>x&&last[y]>i),container=live.some(y=>y<x&&last[y]>i);
    if(inc!==!!ind[x]||ou!==!!out[x]||container!==first.some((f,y)=>y<x&&last[y]>i))throw Error('retirement');retChecks++;live=live.filter(y=>y!==x);
   }li[x]=intro;
  }
  if(w.length===U[used]){maxWords++;if(S.length||T.length||w.at(-1)!==used-1)throw Error('max source/sink');}
  if(w.length===U[used]-1){near++;if(us.size+D.length>1)throw Error('near');nearBad+=us.size?1:0;nearBoth+=S.some(x=>T.includes(x))?1:0;nearBothNested+=S.some(x=>T.includes(x)&&!D.includes(x))?1:0;nearFinalNotLastRank+=w.at(-1)!==used-1?1:0;}
 }
 function rec(used){check(used);if(w.length===maxLen)return;for(let x=0;x<Math.min(n,used+1);x++){if(w.at(-1)===x)continue;let ok=true;for(let y=0;y<used;y++)if(y!==x){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k+(z!==x)>4){ok=false;break;}}if(ok){w.push(x);rec(Math.max(used,x+1));w.pop();}}}
 rec(0);return{n,maxLen,words,maxWords,near,sourceCount,sinkCount,unionCount,doubleCount,retChecks,insertControls,assignControls,directPairs,nearBad,nearBoth,nearBothNested,nearFinalNotLastRank};
}
console.log(JSON.stringify([run(4,12),run(5,17),run(6,13)],null,2));