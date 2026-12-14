from itertools import product
from random import Random
from collections import defaultdict
rng=Random(1024)
def bits(n):
    return ''.join(rng.choices('01',k=n))
def hit(z,a,s,t):
    i,x,y=z
    return i>a and x[a:]==s[a:i] and y==t[:len(y)]
def path(d,l,L,a,s,t):
    return [(i,'0'*a+s[a:i],t[:d-i]) for i in range(l+1,l+L+1)
            if s[i-1]=='0' and (i==d or t[d-i-1]=='0')]
rep=toggle=exc=parts=0
for d,l,L in [(10,3,6),(12,6,6),(13,5,7)]:
    pairs={}
    for _ in range(7000):
        s,t=bits(d),bits(d)
        for a in range(l+1):
            if rng.random()<.36:
                pairs[a,s[a:l],t[:d-l-L],s[l:l+L],t[d-l-L:d-l]]=s,t
    E=0
    seen={}
    for (a,X,Y,U,V),(s,t) in pairs.items():
        P=path(d,l,L,a,s,t)
        assert all(hit(z,a,s,t) for z in P)
        if not P:continue
        b=next((b for b in range(a+1,l+1) if (b,s[b:l],Y,U,V) in pairs),None)
        if b is None:
            E+=2**a
            exc+=1
            continue
        rep+=1
        sb,tb=pairs[b,s[b:l],Y,U,V]
        assert all(hit(z,b,sb,tb) for z in P)
        for i,x,y in P:
            # All other local bundles at this level miss at both scales.
            for j in range(l,i-1):
                z=(i,x[:j]+str(1-int(x[j]))+x[j+1:],y)
                assert not hit(z,a,s,t) and not hit(z,b,sb,tb)
            for j in range(d-l-L,len(y)-1):
                z=(i,x,y[:j]+str(1-int(y[j]))+y[j+1:])
                assert not hit(z,a,s,t) and not hit(z,b,sb,tb)
        for i,x,y in P[1:-1]:
            marker=(i,x[:a]+str(1-int(x[a]))+x[a+1:],y)
            assert not hit(marker,a,s,t) and hit(marker,b,sb,tb)
            toggle+=1
        for i in range(len(P)):
            for j in range(i,len(P)):
                key=(a,X,Y,P[i],P[j])
                assert seen.setdefault(key,P[i:j+1])==P[i:j+1]
                parts+=1
    assert E<=2**(d-L)*4**L
assert toggle>0 and parts>0
print('repeated',rep,'exceptional',exc,'interior toggles',toggle,'subpaths',parts)
cnt=0
for L in (16,100,256,1000,10000):
    for _ in range(500):
        U=sorted(rng.sample(range(L),rng.randrange(1,min(L,200)+1)))
        gaps=[v-u for u,v in zip(U,U[1:])]
        j0=(L.bit_length()-1)//2
        cost=0
        success=False
        for j in range(1,j0+1):
            g=L>>j
            pieces=[1]
            for e in gaps:
                if e>g:pieces.append(1)
                else:pieces[-1]+=1
            cost+=g*len(pieces)
            success |= 3*L*max(pieces)>=len(U)*j0*g
        assert success and cost<=3*L
        cnt+=1
print('gap checks',cnt)
# All deletion patterns for 4-bit horizontal words ending in zero.
total=0
words=[format(i,'04b') for i in range(0,16,2)]
for mask in range(1<<len(words)):
    survivors=[x for i,x in enumerate(words) if mask>>i&1]
    bills=set()
    for a in range(4):
        for z in {x[a:] for x in survivors}:
            sibling=str(1-int(z[0]))+z[1:]
            markers=[x for x in survivors if x[a:]==sibling]
            if markers:
                for b in range(a+1,4):
                    assert markers[0][b:]==z[b-a:]
                continue
            leaves={format(x,'04b') for x in range(16) if format(x,'04b')[a:]==sibling}
            assert len(leaves)==2**a and not bills.intersection(leaves)
            bills.update(leaves)
    assert len(bills)<=16
    total+=1
print('exhaustive deletion patterns',total)
