"""Exact spectral check on punctured modular planes; constants in the asymptotic theorem are not fitted."""
from itertools import product
for p in (3,5,7,11):
    slopes=[i for i in range(p) if i%3!=1]
    lines=list(product(slopes,range(p)))
    sites=list(product(range(p),repeat=2))
    rows=[[p*((y-j*x-c)%p==0)-1 for j,c in lines] for x,y in sites]
    gram=[[sum(r[i]*r[j] for r in rows) for j in range(len(lines))] for i in range(len(lines))]
    assert all(gram[i][j]==p*p*(p*(i==j)-1)*(a==b) for i,(a,c) in enumerate(lines) for j,(b,d) in enumerate(lines))
    # General centered spectral rectangle inequality for a puncture.
    sub=[i for i,(x,y) in enumerate(sites) if (x*y+2*x+y)%5!=0]
    masks=[]
    for kind in range(3):
        masks.append([[int((x+y)%2==0) if kind==0 else int((x-j)**2+(y-c)**2<=p) if kind==1 else int((x+j)%3==0 and (y+c)%2==0)
                       for j,c in lines] for x,y in [sites[i] for i in sub]])
    def centered(S):
        return sum(sum(a*b for a,b in zip(rows[i],v)) for i,v in zip(sub,S))
    assert centered(masks[0])==0
    for i in range(3):
        for j in range(i):
            D=[[v-w for v,w in zip(a,b)] for a,b in zip(masks[i],masks[j])]
            cols=list(zip(*D))
            assert centered(D)**2 <= p**3*len(set(cols))*sum(x*x for col in cols for x in col)
    print('p,n,b',p,len(sub),len(slopes),'scaled discrepancies',*(centered(s) for s in masks))
