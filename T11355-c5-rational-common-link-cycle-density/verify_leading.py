
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import json,sys
B=json.load(sys.stdin);P=[[F(x,10**6) for x in p] for p in B['P']];u,v=B['uv'];H=B['hubs'];r=0
d=list(map(F,["-356375/1000000","-879339/1000000","-315847/1000000"]))
e=list(map(F,["-243/1000","-61/1000","260/1000"]))
f=list(map(F,["1/10","-2/10","3/10"]))
g=list(map(F,["2/10","1/10","4/10"]))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(M):
    M=[list(row) for row in M];n=len(M);s=F(1)
    for i in range(n):
        k=next((k for k in range(i,n) if M[k][i]),None)
        if k is None:return F(0)
        if k!=i:M[k],M[i]=M[i],M[k];s=-s
        q=M[i][i];s*=q
        for k in range(i+1,n):
            q2=M[k][i]/q
            for j in range(i+1,n):M[k][j]-=q2*M[i][j]
    return s
def rep(V,w):
    # determinant columns (transpose entire matrix) equivalent.
    a=det(V);assert a
    c=[det(V[:i]+[w]+V[i+1:])/a for i in range(len(V))]
    assert all(sum(x*v[j] for x,v in zip(c,V))==w[j] for j in range(len(w)))
    return c
W=[[x-y for x,y in zip(p,P[r])] for p in P]
V=[w+[dot(w,w)] for w in W]
D=d+[F(0)];E=e+[dot(d,d)];F3=f+[2*dot(d,e)];G=g+[2*dot(d,f)+dot(e,e)]
O=sorted(set(range(len(P)))-{r})
# all physical 4 and lifted5 mixture leading determinants
gp=[]
for coeff,old,n in [([d,e,f],W,3),([D,E,F3,G],V,4)]:
    for j in range(1,n+1):
        vals=[det(coeff[:j]+[old[x] for x in Q]) for Q in combinations(O,n-j)]
        assert all(vals),(n,j)
        gp.append([n,j,len(vals),str(min(map(abs,vals)))])
# check first-order full cones for common-link neighbors
N=[1,3,5,7];stats=[];mincoef=None
for x in N:
    flags=[True,True];h=Counter()
    for ap in (u,v):
        for y,z in combinations(sorted(set(O)-{ap,x}),2):
            c=rep([V[ap],V[x],V[y],V[z]],D)
            assert all(c)
            co=min(map(abs,c));mincoef=co if mincoef is None else min(mincoef,co)
            a=c[0]>0 and c[1]>0 and c[2]<0 and c[3]<0
            b=c[0]<0 and c[1]<0 and c[2]>0 and c[3]>0
            flags[0]&=not a;flags[1]&=not b;h['oldBad']+=a;h['newBad']+=b
    stats.append([x,flags,dict(h)])
assert [z[1] for z in stats]==[[True,True],[True,False],[False,True],[True,True]],stats
# check second-order conditions for all hub edges
eta=[]
for a in (u,v):
    for h in H:
        for x in O:
            if x in (a,h):continue
            c=rep([V[a],V[h],V[x],D],E)
            assert all(c)
            margin=max(-c[0],-c[1],c[2])
            assert margin>0,(a,h,x,c)
            eta.append([a,h,x,str(margin),[1 if x>0 else -1 for x in c]])
print(json.dumps(dict(d=list(map(str,d)),e=list(map(str,e)),f=list(map(str,f)),g=list(map(str,g)),GP=gp,first=stats,firstMinCoefficient=str(mincoef),second=eta,secondMinMargin=str(min(F(t[3]) for t in eta))),sort_keys=True,separators=(',',':')))
