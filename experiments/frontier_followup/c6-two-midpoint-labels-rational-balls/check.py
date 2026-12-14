from itertools import combinations
def mul(a,b):
    r=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):r[i+j]+=x*y
    return r
def sphere(T):
    if len(T)==2:roots=T*2
    else:
        i=next(i for i in T if i+1 in T)
        k=next(k for k in T if k not in (i,i+1))
        roots=[i,i+1,k,k]
    P=[1]
    for u in roots:P=mul(P,[-u,1])
    Q=[1+sum(u*v for i,u in enumerate(roots) for v in roots[i:]),sum(roots),1]
    R=[x-y for x,y in zip([0,0,1,0,1,0,1],mul(P,Q))]
    assert R[4:]==[0]*3
    return R[1:4],4*R[0]+sum(x*x for x in R[1:4])
n=m=0
for p in [5,7,11,13,17,19,23,29,31,41,53,71]:
    for d,e in (combinations(range(p),2) if p<=11 else [(0,1),(2,p-1)]):
        seq=[]
        for i in range(p):
            a=2*i*(d-e)%p
            seq.extend([a,p+(2*e-a)%p])
        seq.extend([2*p,2*p+1])
        assert len(set(seq))==len(seq)
        pos={x:i+1 for i,x in enumerate(seq)}
        for c in range(p):
            for j in range(p):
                T=[pos[c],pos[p+(c+2*j)%p]]+[pos[2*p+k] for k,x in enumerate([d,e]) if (c+j)%p==x]
                C,H=sphere(T);n+=1
                assert H>0
                for t in pos.values():
                    D=(2*t-C[0])**2+(2*t*t-C[1])**2+(2*t*t*t-C[2])**2-H
                    assert D==0 if t in T else D>=4
                    m+=1
print('rational spheres',n,'direct boundary and outsider checks',m)
for k in range(6,100):
    assert 3*k-2>2*k+3
print('small-slope adjacency check N=6..99 passed')
