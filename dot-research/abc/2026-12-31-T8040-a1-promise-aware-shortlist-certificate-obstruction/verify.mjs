function run(){let s={sizes:0,consistentStages:0,promiseCompletions:0,elimination:0};const ck=(x,m)=>{if(!x)throw Error(m)};for(let n of [2,3,4,5,16,100,1000]){
 // scale scores by 20: A [0,16], known B 8, all outsiders [0,12], tau=2, high outsider=11.
 const good=(S,i)=>S[i]+2>=Math.max(...S);
 for(let k=0;k<n;k++){let S0=[0,8,...Array(n).fill(0)],S1=[16,8,...Array(n).fill(0)];S1[k+2]=11;
 ck(!good(S0,0)&&good(S0,1)&&good(S1,0)&&!good(S1,1),'two promised worlds');s.consistentStages++;s.promiseCompletions+=2;
 ck(11>8+2,'one page eliminates B');s.elimination++;
 }s.sizes++
 }return s}
console.log(JSON.stringify(run(),null,2))