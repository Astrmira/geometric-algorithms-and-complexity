function tangent(){
const Ae=[[0,2],[0,2],[0,3],[1,2],[1,3],[1,3]],Be=[[0,4],[0,5],[0,5],[1,3],[1,4],[1,5],[2,3],[2,3],[2,4]];
const T={A:[Ae,[0,0,1,2,1,2],[0,1,2],[]],Bg:[Be,[0,0,1,0,2,2,3,4,2],[1,3,4],[0,2]],Bf:[Be,[0,0,1,1,2,3,0,4,1],[2,3,4],[0,1]]};
function pc(x){let n=0;while(x){x&=x-1;n++}return n}
return Object.entries(T).map(([key,[E,cols,act,priv]])=>{const LR=[...Array.from({length:1+Math.max(...E.flat())},(_,v)=>E.reduce((s,e,i)=>s|(e.includes(v)?1<<i:0),0)),...priv.map(c=>cols.reduce((s,z,i)=>s|(z===c?1<<i:0),0))], P=act.map(c=>cols.reduce((s,z,i)=>s|(z===c?1<<i:0),0)),tab=Array.from({length:8},()=>[]);for(let x=0;x<1<<E.length;x++){const w=pc(x),d=LR.filter(r=>pc(r&x)%2===0).length,q=LR.filter(r=>pc(r&x)!==1).length,p=P.reduce((s,r,i)=>s|((pc(r&x)%2)<<i),0);tab[p].push({w,d,clean:q===0})}
let cnt=Array.from({length:4},()=>new Map());for(let p=0;p<4;p++)for(const x of tab[p])for(const y of tab[7^p])if(x.clean!==y.clean){let k=(x.w+y.w)+":"+(x.d+y.d);cnt[p].set(k,(cnt[p].get(k)||0)+1)}
let mins=[];for(let w=0;w<=E.length*2;w++){let ds=cnt.map(m=>Math.min(...[...m.keys()].map(x=>x.split(":").map(Number)).filter(x=>x[0]===w).map(x=>x[1])));if(ds.some(Number.isFinite))mins.push({w,ds:ds.map(x=>Number.isFinite(x)?x:null),unique:ds.filter(x=>x===Math.min(...ds)).length===1})}
return {key,cleanCounts:tab.map(t=>t.filter(x=>x.clean).length),mins,coefficients:{"3:2":cnt.map(m=>m.get("3:2")||0),"5:8":cnt.map(m=>m.get("5:8")||0),"5:4":cnt.map(m=>m.get("5:4")||0)}}
})}
console.log(JSON.stringify(tangent(),null,2));
