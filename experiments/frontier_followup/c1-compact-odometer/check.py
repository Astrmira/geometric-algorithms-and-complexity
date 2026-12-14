from fractions import Fraction as F
from itertools import product
from random import Random
rng=Random(20261214)

# Tiny switches: one permutation and one identity per round.
words=list(product(range(2),repeat=4))
def output(w):
    a,b,c,d=w
    return a^b^c^d,b,c^d^(a^b^c^d)^b,d
def path(w,lo):
    a,b,c,d=w
    return a^b^c^d,lo,c^d^(a^b^c^d)^lo,d
def D(i,x):return 3**x if i%2 else x+1
B=[1]
for i in range(3):B.append(B[-1]*16*D(i,1))
def G(w):return 1+sum(D(i,x)*B[i] for i,x in enumerate(w))
def hit(w,a,t):
    if G(w)<=G(a):return False
    v=output(w)
    for j in range(4):
        if v[j]!=t[j]:
            E=2*B[j] if j%2==0 else 6*B[j]*D(j,min(v[j],t[j]))
            assert E!=4*(G(w)-G(a))
            return E>4*(G(w)-G(a))
    return True
n=0
for a,y,w in product(words,(0,1),words):
    t=path(a,y)
    want=w[2:]==a[2:] and output(w)[0]==t[0] and a[1]<w[1]<=t[1]
    assert hit(w,a,t)==want
    n+=1
print('two-round high-input isolation',n)

def V(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dist(p,q):return sum((x-y)**2 for x,y in zip(p,q))
parents=[(F(i,20),*V(F(i,100))) for i in range(4)]
children=[]
for x,y,z in parents:
    assert all(dist((x,0,0),p)>1 for p in parents if p[0]!=x)
    # rotation of e to the parent's radial normal; zero child coincides.
    layer=[]
    for j in range(6):
        u,v=V(F(j,10**6))
        layer.append((x+F(j,10**6),y*u-z*v,z*u+y*v))
    assert layer[0]==(x,y,z)
    children.extend(layer)
for p in children:
    for q in children:
        assert (dist((p[0],0,0),q)==1)==(p==q)
        assert dist((p[0],0,0),q)>=1
print('nested rational private tangent signs',len(children)**2)

cal=[]
for i in range(4,46):
    for j in range(8):
        d=(8+j)*2**i
        p=d-(8+j)
        if cal:assert 5*p+2*d<=cal[-1]
        cal.append(5*p+4*d)
print('overlapping calendar bands',len(cal))

checks=0
for D in range(2,9):
    mod=2**D
    rev=lambda t:int(format(t,f'0{D}b')[::-1],2)
    for _ in range(500):
        P=2**rng.randrange(4)
        parent=rng.randrange(16*P)
        start=rng.randrange(1000000)
        N=rng.randrange(1,16*P*mod+1)
        visits=list(range((start-parent+16*P-1)//(16*P),(start+N-parent+16*P-1)//(16*P)))
        v=len(visits)
        assert v in (N//(16*P),N//(16*P)+1) and v<=mod
        left=rng.randrange(mod-1)
        right=rng.randrange(left+2,mod+1)
        length=right-left
        a=2**(length.bit_length()-2)
        origin=((left+a-1)//a)*a
        assert origin+a<=right and 4*a>=length
        cells=[rev(j) for j in range(origin,origin+a)]
        assert all((r-cells[0])%(mod//a)==0 for r in cells)
        assert sum(left<=rev(q%mod)<right for q in visits)>=N*length//(4*16*P*mod)
        # Near groups of size two or three, with a possible shorter final one.
        groups=[]
        while len(groups)<mod:
            groups.extend([len(groups)]*rng.choice((2,3)))
        groups=groups[:mod]
        seen=[groups[q%mod] for q in visits]
        assert sum(seen.count(x)==groups.count(x) for x in seen)>=v-6
        checks+=1
print('global odometer, cyclic grouping and bit-reversed interval checks',checks)
