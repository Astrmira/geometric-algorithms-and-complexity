from collections import Counter
from itertools import combinations, permutations, product
from pathlib import Path
E=list(combinations(range(4),2))
perms=[[E.index(tuple(sorted((p[i],p[j])))) for i,j in E] for p in permutations(range(4))]
def act(x,p):
    y=[0]*6
    for i,j in enumerate(p):y[j]=x[i]
    return tuple(y)
K=set()
for r in product(range(4),repeat=6):
    if sum(r)==6:K.add(min(act(r,p) for p in perms))
assert len(K)==23
A=set(tuple(map(int,s)) for s in ('000033','001023','002022','003300'))
assert A<=K
seen=set(); count=Counter()
lines=Path('RESULTS.txt').read_text().splitlines()
for line in lines[:-1]:
    w,label,cores,nodes,surv,pc,ps=line.split()
    assert w=='LABEL' and surv=='0'
    z=tuple(map(int,label))
    assert z in K-A and z not in seen
    seen.add(z)
    count.update(cores=int(cores),nodes=int(nodes),coreTouchPrune=int(pc),singlesTouchPrune=int(ps))
assert seen==K-A
z=lines[-1].split()
assert z[:4]==['6','0','exterior','36']
assert int(z[9])==0 and z[8]=='surviving'
for j in (4,6,10,12):assert count[z[j]]==int(z[j+1])
print('23 canonical rosters; 4 prior analytic exclusions; 19 exact replay; zero survivors')
print('cores',count['cores'],'search nodes',count['nodes'],'core/single touching prunes',count['coreTouchPrune'],count['singlesTouchPrune'])
