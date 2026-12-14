from random import Random
R=Random(189)
n=0
for d in range(1,10):
 for h in range(d+1):
  for ell in range(1,d+1):
   for it in range(30):
    prob=R.random()
    X={i for i in range(1<<h) if R.random()<prob}
    charge=0
    for a in range(h+1):
        l=h-a
        b=max(0,l-R.randrange(ell))
        alive={x>>a for x in X}
        groups={}
        for x in alive: groups.setdefault(x>>(l-b),set()).add(x)
        E=set()
        for z,P in groups.items():
            if len(P)==1<<(l-b):continue
            charge+=len(P)<<a
            q=next(x for x in range(z<<(l-b),(z+1)<<(l-b)) if x not in P)
            p=next(m for m in range(b+1,l+1) if not any(x>>(l-m)==q>>(l-m) for x in P))
            key=(p,q>>(l-p))
            assert key not in E and b<p<=l and l-p<ell
            E.add(key)
        n+=1
    assert charge<=1<<(ell+1+h)
print("hole scale checks",n)
m=0
for d in (3,4,5,6):
 for it in range(8):
    X={(j,x,y) for j in range(d+1) for x in range(1<<(d-j)) for y in range(1<<j) if R.random()<.6}
    for a in range(d+1):
        e=d-a
        S=set(); kept=set()
        for j in range(e+1):
            for y in range(1<<j):
                if any((i,y>>(j-i)) in kept for i in range(j)):continue
                D={x>>a:x for i,x,z in X if i==j and z==y}
                if len(D)==1<<(e-j):kept.add((j,y))
                S.update((j,x,y) for x in D.values())
        assert sum(1<<(e-j) for j,y in kept)<=1<<e
        for s in range(1<<d):
            for t in range(1<<d):
                def hit(Y):return any(j<=e and t>>(d-j)==y and s>>(a+j)==x>>a for j,x,y in Y)
                assert hit(X)==hit(S)
                m+=1
print("whole-group hit checks",m)
