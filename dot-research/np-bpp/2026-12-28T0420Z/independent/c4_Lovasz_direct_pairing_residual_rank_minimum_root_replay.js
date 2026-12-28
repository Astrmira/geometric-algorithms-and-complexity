function test(name,R,H,E){
let n=E.length,bit=i=>1n<<BigInt(i),rp=Array.from({length:R},(_,i)=>E.map((e,j)=>e[0]===i?j:-1).filter(j=>j>=0)),hp=Array.from({length:H},(_,i)=>E.map((e,j)=>e[1]===i?j:-1).filter(j=>j>=0));if(rp.some(x=>!x.length)||hp.some(x=>!x.length))throw Error("isolated");
function rank(a){let P=new Map;for(let x of a){while(x){let j=x.toString(2).length-1;if(P.has(j))x^=P.get(j);else{P.set(j,x);break}}}return P.size}
let base=rp.map(ls=>ls.reduce((x,i)=>x^bit(i),0n)),eq=hp.flatMap(ls=>ls.slice(1).map(i=>bit(i)^bit(ls[0]))),d_h=n-rank(base.concat(eq));let odd=hp.filter(ls=>ls.length%2).length,pa=Array.from({length:R+H},(_,i)=>i);function f(x){while(pa[x]!==x)x=pa[x];return x}E.forEach(([r,h])=>{let x=f(r),y=f(R+h);if(x!==y)pa[x]=y});let c=new Set(pa.map((_,i)=>f(i))).size,co=new Set(hp.flatMap((ls,i)=>ls.length%2?[f(R+i)]:[])).size;
let B=Array.from({length:R},(_,r)=>E.filter(e=>e[0]===r).reduce((v,e)=>v^(1n<<BigInt(e[1])),0n));if(H-rank(B)!==d_h)throw Error("hub rank");for(let h=0;h<H;h++)if(rank(B.concat([1n<<BigInt(h)]))===rank(B))throw Error("zero hub");
function evenPair(ls){if(ls.length===0)return [[]];let i=ls[0];return ls.slice(1).flatMap(j=>evenPair(ls.filter(x=>x!==i&&x!==j)).map(rest=>[[i,j],...rest]))}
let options=hp.map(ls=>ls.length%2?ls.flatMap(i=>evenPair(ls.filter(x=>x!==i))):evenPair(ls)),count=0,best=1e6,hist={};
function dfs(i,L){if(i===H){let e=n-rank(base.concat(L.map(([i,j])=>bit(i)^bit(j))))-d_h;best=Math.min(best,e);hist[e]=(hist[e]??0)+1;count++;return}for(let p of options[i])dfs(i+1,L.concat(p))}
dfs(0,[]);let predicted=(n+odd)/2-R+c-co-d_h;if(best!==predicted)throw Error(name+" bad "+best+" "+predicted);return {name,R,H,T:n,o:odd,c,co,d_h,pairings:count,best,predicted,hist}
}
function main(){let caseA=[[0,0],[0,1],[1,1],[1,2],[2,0],[2,2]],caseB=Array.from({length:9},(_,i)=>[Math.floor(i/3),i%3]),caseC=caseA.concat([[3,0],[3,1]]),caseD=[[0,0],[0,0],[0,1],[0,1],[1,0],[1,0],[1,0],[1,1]];return [test("even simple cycle",3,3,caseA),test("odd K33",3,3,caseB),test("mixed duplicated relation",4,3,caseC),test("odd parallel ports",2,2,caseD),test("disconnected odd-even",6,6,caseB.concat(caseA.map(([r,h])=>[r+3,h+3])))]}
console.log(JSON.stringify(main(),null,2));
