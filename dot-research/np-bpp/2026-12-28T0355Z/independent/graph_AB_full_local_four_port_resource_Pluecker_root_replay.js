function diag(){
const Ae=[[0,2],[0,2],[0,3],[1,2],[1,3],[1,3]],Be=[[0,4],[0,5],[0,5],[1,3],[1,4],[1,5],[2,3],[2,3],[2,4]];
const T={A:[Ae,[0,0,1,2,1,2],[0,1,2],[]],Bg:[Be,[0,0,1,0,2,2,3,4,2],[1,3,4],[0,2]],Bf:[Be,[0,0,1,1,2,3,0,4,1],[2,3,4],[0,1]]};
function pc(x){let n=0;while(x){x&=x-1;n++}return n}
return Object.entries(T).map(([key,[E,cols,act,priv]])=>{const LR=[...Array.from({length:1+Math.max(...E.flat())},(_,v)=>E.reduce((s,e,i)=>s|(e.includes(v)?1<<i:0),0)),...priv.map(c=>cols.reduce((s,z,i)=>s|(z===c?1<<i:0),0))], P=act.map(c=>cols.reduce((s,z,i)=>s|(z===c?1<<i:0),0)),tab=Array.from({length:8},()=>new Map());for(let x=0;x<1<<E.length;x++){const w=pc(x),d=LR.filter(r=>pc(r&x)%2===0).length,p=P.reduce((s,r,i)=>s|((pc(r&x)%2)<<i),0);let m=tab[p],k=w+":"+d;m.set(k,(m.get(k)||0)+1)}
// Four complementary even states correspond to 3-bit p and bitwise complement. Four products p=0,1,2,3.
let cnt=Array.from({length:4},()=>new Map());for(let p=0;p<4;p++)for(const [x,c] of tab[p])for(const [y,d] of tab[7^p]){let [w1,d1]=x.split(":").map(Number),[w2,d2]=y.split(":").map(Number),k=(w1+w2)+":"+(d1+d2);cnt[p].set(k,(cnt[p].get(k)||0)+c*d)}
let mins=[];for(let w=0;w<=E.length*2;w++){let ds=cnt.map(m=>Math.min(...[...m.keys()].map(x=>x.split(":").map(Number)).filter(x=>x[0]===w).map(x=>x[1])));if(ds.some(Number.isFinite))mins.push({w,ds:ds.map(x=>Number.isFinite(x)?x:null),unique:ds.filter(x=>x===Math.min(...ds)).length===1})}
return {key,rows:LR,ports:P,mins,coefA:cnt.map(m=>m.get("3:2")||0),coefBf:cnt.map(m=>m.get("4:7")||0)}
})}
console.log(JSON.stringify(diag(),null,2));
