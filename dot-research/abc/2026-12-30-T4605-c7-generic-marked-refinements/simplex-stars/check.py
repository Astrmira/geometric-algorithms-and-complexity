from fractions import Fraction as F
from itertools import product,combinations
import json

def val(Ai,Aj,alpha,sgn):
    return Ai+sgn*alpha*(Aj-Ai)
def vsub(x,y):return [a-b for a,b in zip(x,y)]
def vmul(x,k):return [a*k for a in x]
def e(n,i):
    return [F(int(i==j)) for j in range(n)]
def verify_square(A,alpha,signs,distinct=True):
    A=list(map(F,A));alpha=F(alpha)
    if distinct:assert len(set(A))==6
    Y=[vmul(e(6,i),alpha) for i in range(4)]+[vmul(e(6,2),alpha),vmul(e(6,3),alpha)]
    for i,j,k,sgn in ((0,2,4,signs[0]),(0,3,5,signs[1]),(1,2,4,signs[2]),(1,3,5,signs[3])):
        assert A[i]!=A[j] and A[i]!=A[k]
        assert A[k]==val(A[i],A[j],alpha,sgn)
        lam=F(sgn)*(A[i]-A[k])/(A[i]-A[j])
        assert lam==alpha>0
        assert vsub(Y[i],Y[k])==vmul(vsub(e(6,i),e(6,j)),lam)
    return {str(i):str(x) for i,x in enumerate(A)}
a=verify_square([0,10,F(15,2),F(5,2),15,-5],2,[1,-1,-1,1])
b=verify_square([0,10,3,7,3,7],1,[1,1,1,1],False)
print(json.dumps(dict(mixed_distinct_square=a,repeated_leading_pure_square=b),separators=(',',':')))
single=pair=triple=0;patterns={};nonzero=0
for i,l in combinations(range(-4,5),2):
 for alpha in (F(1,4),F(1,3),F(1,2),F(2,3),F(1),F(3,2),F(2),F(3),F(4)):
    choices=[]
    for j in [F(t,12) for t in range(-96,97)]:
        for s,t in product((-1,1),repeat=2):
            k=val(F(i),j,alpha,s)
            if k!=val(F(l),j,alpha,t):continue
            if len({F(i),F(l),j,k})<4:continue
            assert s==-t
            choices.append((j,k,s,t));single+=1
    for X,Y in combinations(choices,2):
        if len({F(i),F(l),X[0],Y[0],X[1],Y[1]})<6:continue
        assert X[2]==-Y[2] and X[3]==-Y[3]
        pair+=1;sg=str((X[2],Y[2],X[3],Y[3]));patterns[sg]=patterns.get(sg,0)+1
    for X,Y,Z in combinations(choices,3):
        if len({F(i),F(l),X[0],Y[0],Z[0],X[1],Y[1],Z[1]})==8:triple+=1
assert not triple
print(json.dumps(dict(single_shared_donor_solutions=single,two_shared_distinct_solutions=pair,three_shared_distinct_solutions=triple,sign_patterns=patterns),separators=(',',':')))
