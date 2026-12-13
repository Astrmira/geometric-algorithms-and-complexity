from fractions import Fraction as F
from itertools import combinations,product
from math import prod
from collections import Counter
p=F(13,25)
w=(F(0),F(25,13),F(25,169),F(3925,2197))

def msg(es,v,means):
    ids=sorted({v}.union(*map(set,es)));loc={x:i for i,x in enumerate(ids)}
    m=[means.get(x,p) for x in ids]
    assert m[loc[v]]==p
    num=den=F(0)
    for z in product((0,1),repeat=len(ids)):
        mass=prod(b if a else 1-b for a,b in zip(z,m))
        if not mass:continue
        mass*=prod(w[sum(z[loc[j]] for j in a)] for a in es)
        den+=mass;num+=mass*z[loc[v]]
    return num/den if den else None

def witness(es,v,old):
    for s in range(1,len(es)+1):
        for X in combinations(es,s):
            deg=Counter(i for E in X for i in E)
            if v in deg and all(i==v or i in old or d>1 for i,d in deg.items()):
                return X
    return None

H=[(0,1,2),(1,3,4),(0,3,5),(2,4,5),(2,5,6),(0,1,2)]
conditionals=changes=0
for z in range(5):
    for rows in combinations(H,z):
        for v in range(7):
            S=[u for u in range(7) if u!=v]
            for j in range(3):
                for T in combinations(S,j):
                    y=msg(rows,v,{u:F(1) for u in T})
                    conditionals+=1
                    if y is not None and y!=p:
                        changes+=1
                        assert witness(rows,v,set(T))
print('exact product-prior marginal calls',conditionals,'nonprior with subset certificate',changes)
pasch=[(0,1,2),(0,3,4),(1,3,5),(2,4,5)]
a=p*(1-p); k=p**-3
assert msg(pasch,0,{})-p==k**4*a**6*(1-2*p)/(1+k**4*a**6)<0
assert all(msg([e],0,{})==p for e in pasch)
print('unsolicited finite Pasch response is real; singleton schedule remains prior')
ell=12
belief={0:F(1)};belief.update({ell+i:F(1) for i in range(1,ell+1)})
for i in range(1,ell+1):
    belief[i]=msg([(i-1,ell+i,i)],i,belief)
    assert belief[i]!=p
assert len(belief)==2*(ell+1)-1
print('loose path seeded support: 13 seeds, 25 activated')
