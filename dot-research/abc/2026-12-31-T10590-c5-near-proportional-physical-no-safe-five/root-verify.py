from fractions import Fraction as F
from itertools import combinations, permutations
import json, math
from pathlib import Path
D=Path(__file__).parent
L=lambda f:json.loads((D/f).read_text())
inp,cert,ph,cover=(L(x) for x in ('input.json','certificate.json','physical.json','cover-map.json'))
def det(A):
    a=[list(x) for x in A]; n=len(a); out=F(1)
    for j in range(n):
        k=next((k for k in range(j,n) if a[k][j]),None)
        if k is None: return F(0)
        if k!=j: a[j],a[k]=a[k],a[j];out=-out
        p=a[j][j];out*=p
        for i in range(j+1,n):
            r=a[i][j]/p
            for l in range(j+1,n): a[i][l]-=r*a[j][l]
    return out
stock=[[F(x) for x in p] for p in ph['stock']]
eps=F(1,10**7);h=F(ph['h']); sx,sy=map(F,ph['scales']);K1,K2=map(F,ph['K'])
u=[]
for t in inp['t_num']:
    t=F(t,inp['t_den']);u.append(((1-t*t)/(1+t*t),2*t/(1+t*t)))
a=[F(x,inp['h_den']) for x in inp['h_num']]
P=[((1+eps*z/2)*x,(1+eps*z/2)*y) for (x,y),z in zip(u,a)]
for i,((x,y),p) in enumerate(zip(P,stock)):
    assert p==[h*sx*x,h*sy*y,h*h*(K1*(sx*x)**2+K2*(sy*y)**2)/2]
    m=4-eps/2;l=2-eps/2
    assert (1+K1)*sx*sx==m and 1+K2==m
    assert (1-K1)*sx*sx==-l*(1+eps) and 1-K2==-l
# Independent polynomial determinant with coefficient convolutions.
def mul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): c[i+j]+=x*y
    return c
def pdet(A):
    n=len(A);ans=[F(0)]
    for p in permutations(range(n)):
        s=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n));q=[F(s)]
        for i in range(n):q=mul(q,A[i][p[i]])
        ans += [F(0)]*max(0,len(q)-len(ans))
        for i,x in enumerate(q):ans[i]+=x
    return ans
rows=[[[F(1)],[x,x*z/2],[y,y*z/2]] for (x,y),z in zip(u,a)]
ha=[[z,z*z/4] for z in a]
hb=[[-z-x*x,-z*z/4-z*x*x,-z*z*x*x/4] for (x,y),z in zip(u,a)]
rho=F(1); counts=[0,0,0]; sign4=[{},{}]
def checkp(p,positive=False):
    global rho
    assert p[0] and (not positive or p[0]>0)
    tail=sum(map(abs,p[1:]));rho=min(rho,abs(p[0])/(2*tail)) if tail else rho
    return 1 if p[0]>0 else -1
for ids in combinations(range(10),3):
    checkp(pdet([rows[i] for i in ids]),True);counts[0]+=1
for b,H in enumerate((ha,hb)):
    for ids in combinations(range(10),4):
        sign4[b][ids]=checkp(pdet([rows[i]+[H[i]] for i in ids]));counts[b+1]+=1
assert eps<=rho and rho==F(cert['rho'])
# For each affine candidate, use signed cofactor circuit and actual heights at chosen epsilon.
def actualH(i,b): 
    x,y=P[i]
    return (x*x+y*y-1)/eps if b==0 else (1-(1+eps)*x*x-y*y)/eps
Fams=[]
for b in range(2):
    circs=[]
    for ids in combinations(range(10),4):
        dep=[((-1)**j)*det([[F(1),*P[i]] for i in ids if i!=ids[j]]) for j in range(4)]
        dh=sum(dep[j]*actualH(i,b) for j,i in enumerate(ids))
        assert dh!=0
        circs.append((sum(1<<i for i in ids), (1<<ids[0])|(1<<ids[2]), (1<<ids[1])|(1<<ids[3]),dh))
    fam={}
    for k in (2,3):
        possible=[]
        for inds in combinations(range(10),k):
            msk=sum(1<<i for i in inds)
            if all(not ((msk&mask)==pos and dh>=0 or (msk&mask)==neg and dh<=0) for mask,pos,neg,dh in circs):possible.append(msk)
        fam[k]=set(possible)
    assert fam[3]==set(inp['AB'[b]])
    Fams.append(fam)
covered=set();seen=[set(),set()];min_margin=None
for b,balls in enumerate(ph['balls']):
    for ball in balls:
        c=list(map(F,ball['center']));r=F(ball['radius']);assert r==1
        powers=[sum((p[j]-c[j])**2 for j in range(3))-r*r for p in stock]
        assert all(powers)
        labels=[i for i,v in enumerate(powers) if v<0]
        mask=sum(1<<i for i in labels)
        assert labels==ball['labels'] and mask==ball['mask']
        assert mask in Fams[b][len(labels)]
        assert mask not in seen[b];seen[b].add(mask)
        mm=min(map(abs,powers));min_margin=mm if min_margin is None else min(min_margin,mm)
        if len(labels)==3:
            covered.add(mask)
    assert seen[b]==Fams[b][2]|Fams[b][3]
allf={sum(1<<i for i in ids) for ids in combinations(range(10),5)}
assert all(any(five&triple==triple for triple in covered) for five in allf)
assert {m for m,b,t in cover}==allf and len(cover)==len(allf)
for m,b,t in cover: assert m&t==t and t in Fams[b][3] and t in seen[b]
gp4=gp5=0
for inds in combinations(range(10),4):
    assert det([[F(1)]+stock[i] for i in inds]);gp4+=1
for inds in combinations(range(10),5):
    assert det([[F(1)]+stock[i]+[sum(x*x for x in stock[i])] for i in inds]);gp5+=1
result={'polynomial_counts':counts,'rho_exact':str(rho),'strict_physical_balls':sum(map(len,ph['balls'])),'physical_powers':10*sum(map(len,ph['balls'])),'pairs':[len(x[2]) for x in Fams],'triples':[len(x[3]) for x in Fams],'union_triples':len(covered),'all_fives_covered':len(allf),'common_pairs':len(Fams[0][2]&Fams[1][2]),'gp4':gp4,'gp5':gp5,'minimum_absolute_actual_power':str(min_margin)}
print(json.dumps(result,indent=2))
