"""Exact finite controls: quartic incidence score, orbit average, and ranks modulo a second prime."""
from math import comb
def rank(A,m=1000003):
    a=[list(row) for row in A]
    i=0
    for j in range(len(a[0])):
        k=next((k for k in range(i,len(a)) if a[k][j]%m),None)
        if k is None:continue
        a[i],a[k]=a[k],a[i]
        v=pow(a[i][j],-1,m)
        for k in range(i+1,len(a)):
            d=a[k][j]*v%m
            if d:
                for t in range(j,len(a[k])):a[k][t]=(a[k][t]-d*a[i][t])%m
        i+=1
    return i
for p,q,b in ((11,3,3),(17,4,4),(29,5,5)):
    def score(x,y,j,c):
        t=y-c-x*j
        return 1-2*(t*(t+p))**2
    xy=[(x,y) for x in range(q) for y in range(p)]
    jc=[(j,c) for j in range(b) for c in range(p)]
    S=[[score(x,y,j,c) for j,c in jc] for x,y in xy]
    T=[[sum(score(x,(y+h)%p,j,(c+h)%p) for h in range(p)) for j,c in jc] for x,y in xy]
    for i,(x,y) in enumerate(xy):
        for k,(j,c) in enumerate(jc):
            v=(y-c-x*j)%p==0
            assert (S[i][k]>0)==v==(T[i][k]>0)
            assert T[i][k]==T[x*p+(y+1)%p][j*p+(c+1)%p]
            # 15 monomial expansion across the row variables
            z=1
            for d,w in ((2,p*p),(3,2*p),(4,1)):
                for l in range(d+1):
                    for a in range(d-l+1):
                        z-=2*w*comb(d,l)*comb(d-l,a)*(-j)**l*(-c)**(d-l-a)*x**l*y**a
            assert z==S[i][k]
    print('p,q,b,pairs,rank_mod,averaged_rank_mod',p,q,b,len(xy)*len(jc),rank(S),rank(T))
