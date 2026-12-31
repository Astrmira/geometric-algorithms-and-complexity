const U=[0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163];
function run(n,maxLen){let w=[],words=0,high=0,disconnected=0,nearHigh=0,nearConnected=0,gaps=0,zero=0,checks=0,onlineClose=0,doubleBad=0,boundDefect=0;
 function check(used){if(!w.length)return;words++;let P=Array.from({length:used},()=>[]);w.forEach((x,i)=>P[x].push(i));let F=P.map(a=>a[0]),L=P.map(a=>a.at(-1)),ind=Array(used).fill(0),out=Array(used).fill(0),adj=P.map(()=>[]);
  for(let y=0;y<used;y++)for(let x=0;x<y;x++){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k===4){ind[y]++;out[x]++;adj[x].push(y);adj[y].push(x);}}
  let V=new Set([0]),Q=[0];for(let x of Q)for(let y of adj[x])if(!V.has(y)){V.add(y);Q.push(y);}let conn=V.size===used,H=P.every(a=>a.length>=2);
  let S=[],T=[],D=[];for(let x=0;x<used;x++){if(x&&!ind[x])S.push(x);if(x!==w.at(-1)&&!out[x])T.push(x);}
  for(let x of S)if(T.includes(x)&&!F.some((f,y)=>y<x&&L[y]>L[x]))D.push(x);
  let B=new Set([...S,...T]).size+D.length;
  if(H){high++;if(!conn){disconnected++;if(B<2)throw Error('disconn');boundDefect+=B;}if(w.length>=U[used]-1){nearHigh++;if(!conn||S.some(x=>T.includes(x)))throw Error('near');nearConnected++;}doubleBad+=S.filter(x=>T.includes(x)).length;}
  let live=[],recent=Array(used).fill(-1),past=Array(used).fill(false);
  for(let i=0;i<w.length;i++){let x=w[i],old=recent[x];
   if(old>=0){gaps++;let z=w.slice(old+1,i).some(y=>F[y]<old||L[y]>i),pred=past[x]||live.some(y=>y!==x&&recent[y]>old);
    if(z!==pred)throw Error('gap cross');onlineClose++;if(!z){zero++;if(conn)throw Error('closed piece connected');}
   }
   for(let y of live)if(y!==x&&old>=0&&old<recent[y])past[y]=true;
   recent[x]=i;past[x]=false;live=live.filter(y=>y!==x);if(L[x]>i)live.push(x);
   for(let y of live){let pred=w.slice(recent[y]+1,i+1).some(z=>F[z]<recent[y]);if(pred!==past[y])throw Error('past');checks++;}
  }
 }
 function rec(used){check(used);if(w.length===maxLen)return;for(let x=0;x<Math.min(n,used+1);x++){if(w.at(-1)===x)continue;let ok=true;for(let y=0;y<used;y++)if(y!==x){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k+(z!==x)>4){ok=false;break;}}if(ok){w.push(x);rec(Math.max(used,x+1));w.pop();}}}
 rec(0);return{n,maxLen,words,high,disconnected,nearHigh,nearConnected,gaps,zero,checks,onlineClose,doubleBad,boundDefect};
}
console.log(JSON.stringify([run(4,12),run(5,17),run(6,13)],null,2));