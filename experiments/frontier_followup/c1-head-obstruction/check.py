from itertools import product
from random import Random
def hit(p,a,s,t):
    i,x,y=p
    return i>a and x[a:i]==s[a:i] and y==t[:len(y)]
codes=['00','01','10','11']
P=[(2,'00','000'+u+'0') for u in codes[:3]]+[(8,'00000'+v+'0','') for v in codes[:3]]+[(5,'10000','000')]
ts=set()
for i,j,a in product(range(4),range(4),range(2)):
    s,t='00000'+codes[j]+'0','000'+codes[i]+'000'
    assert len(s)==len(t)==8
    actual=tuple(hit(p,a,s,t) for p in P)
    expected=tuple([k==i for k in range(3)]+[k==j for k in range(3)]+[bool(a)])
    assert actual==expected
    ts.add(actual)
    coef=[1]
    for k in range(6):
        if actual[k]:
            for _ in range(2):
                coef=[p-k*q for p,q in zip([0]+coef,coef+[0])]
    coef=[-2*x for x in coef]+[0]*(5-len(coef))
    coef[0]+=1
    coef.append(2*a-1-coef[0])
    rows=[[1,k,k*k,k**3,k**4,0] for k in range(6)]+[[1,0,0,0,0,1]]
    vals=[sum(x*y for x,y in zip(row,coef)) for row in rows]
    assert all(vals) and tuple(z>0 for z in vals)==expected
assert len(ts)==32
print('seven labels, 32/32 patterns, upper sign rank 6 exact')
rng=Random(123)
count=0
for _ in range(200):
    b=rng.randrange(1,24)
    a=rng.randrange(b)
    q=rng.randrange(2,13)
    d=b+5*q+rng.randrange(1,6)
    l,m,h=[b+j*q+rng.randrange(1,q+1) for j in (0,2,4)]
    s,t=(list(''.join(rng.choices('01',k=d))) for _ in range(2))
    for i in (l,m,h):s[i-1]=t[d-i-1]='0'
    w=s[:m]
    w[b-1]=str(1-int(w[b-1]))
    M=(m,w,t[:d-m])
    X,Y=(rng.sample(range(1<<q),4) for _ in range(2))
    def words(i,j):
        u,v=s[:],t[:]
        u[b+3*q:b+4*q]=list(format(X[i],f'0{q}b'))
        v[d-b-2*q-1:d-b-q-1]=list(format(Y[j],f'0{q}b'))
        return u,v
    L=[(l,s[:l],words(0,j)[1][:d-l]) for j in range(3)]
    H=[(h,words(i,0)[0][:h],t[:d-h]) for i in range(3)]
    for i,j,z in product(range(4),range(4),(a,b)):
        u,v=words(i,j)
        assert [hit(p,z,u,v) for p in L]==[j==c for c in range(3)]
        assert [hit(p,z,u,v) for p in H]==[i==c for c in range(3)]
        assert hit(M,z,u,v)==(z==b)
        count+=1
print('private-window tests',count)
