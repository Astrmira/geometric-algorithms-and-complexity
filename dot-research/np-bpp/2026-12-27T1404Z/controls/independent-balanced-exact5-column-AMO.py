#!/usr/bin/env python3
"""Actual balanced exact5 extension of the 3x3 cross-clique AMO control.
No small global majority bound asserted; padding may leave large signature classes.
"""
from itertools import product,combinations
from collections import Counter
rows=[tuple(1+3*i+j for j in range(3)) for i in range(3)]
cols=[tuple(1+3*i+j for i in range(3)) for j in range(3)]
F=list(rows);nv=9;gadgets=[]
for col in cols:
    for x,y in combinations(col,2):
        f,a,b,c=range(nv+1,nv+5);nv+=4;gadgets.append((f,a,b,c))
        F += [(-x,-y,f),(-f,a,b),(-f,-a,-b),(-f,a,-b),(-a,b,c),(-a,b,-c)]
core=F[:];old=nv;assert old%3==0
occ=Counter(l for row in F for l in row);fresh=[]
for v in range(1,old+1):
    pos,neg=(3,2) if occ[v]>occ[-v] and occ[v]>=3 else (2,3)
    assert occ[v]<=pos and occ[-v]<=neg
    for lit,count in ((v,pos-occ[v]),(-v,neg-occ[-v])):
        for _ in range(count):
            f,g=nv+1,nv+2;nv+=2;fresh.extend((f,g));F.append((lit,-f,-g))
assert len(fresh)%3==0
for i in range(0,len(fresh),3):
    u,v,w=fresh[i:i+3];F.extend([(u,v,-w),(-u,v,w),(u,-v,-w),(-u,-v,w)])
counts=Counter(l for row in F for l in row)
assert all(sorted((counts[i],counts[-i]))==[2,3] for i in range(1,nv+1));assert 3*len(F)==5*nv
assert all(len(set(map(abs,row)))==3 for row in F) and len({tuple(sorted(row)) for row in F})==len(F)
# For any old root exact assignment each forced-false gadget is satisfiable iff its pad f=0.
for bits in product((0,1),repeat=4):
    f,a,b,c=bits;ok=(not f or a or b) and (not f or not a or not b) and (not f or a or not b) and (not a or b or c) and (not a or b or not c)
    if ok:assert not f
models=[]
for x in product((0,1),repeat=9):
    if not all(any(x[l-1] for l in row) for row in rows):continue
    if any(sum(x[l-1] for l in col)>1 for col in cols):continue
    w=x+(0,)*(nv-9)
    assert all(any(w[abs(l)-1]==(l>0) for l in row) for row in F);models.append(x)
assert len(models)==6 and all(sum(w)==3 for w in models)
# Every full target necessarily satisfies original 3x3 row/column exact-one by forcing and AMO.
print('core',old,len(core),'full actual',nv,len(F),'permutation root solutions',len(models),'fresh variables',len(fresh))
