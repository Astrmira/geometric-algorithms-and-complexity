#!/usr/bin/env python3
import collections,json

def contract(w):
    return ''.join(c for i,c in enumerate(w) if i==0 or w[i-1]!=c)
def projection(w,a,b):
    return contract(''.join(c for c in w if c in (a,b)))
def canonical(w):
    order={}
    return ''.join(order.setdefault(c,'ABCD'[len(order)]) if c not in order else order[c] for c in w)
def gen():
    def visit(w):
        if len(set(w))==4 and w[0]!=w[-1]:
            yield w
        for c in 'ABCD'[:min(4,len(set(w))+1)]:
            if c==w[-1]:continue
            z=w+c
            if all(len(projection(z,c,d))<=4 for d in 'ABCD' if d!=c):
                yield from visit(z)
    yield from visit('A')
def first(w):
    return any(w.count(c)==1 for c in 'ABCD') or w.count(w[0])<=2 or w.count(w[-1])<=2
def candidates(w):
    for X in 'ABCD':
        ix=[i for i,c in enumerate(w) if c==X]
        if len(ix)!=2 or any(i in (0,len(w)-1) or w[i-1]!=w[i+1] for i in ix):continue
        i,j=ix;Q,P=w[i-1],w[j-1]
        if Q==P:continue
        Z=next(c for c in 'ABCD' if c not in (X,Q,P))
        yield X,i,j,Q,P,Z
def ordinary(w):
    return any(projection(w,Q,P)==Q+P+Q+P and w.index(P)>i and w.rindex(Q)<j
               for X,i,j,Q,P,Z in candidates(w))
def bridge(w):
    for u in (w,w[::-1]):
        for X,i,j,Q,P,Z in candidates(u):
            if projection(u,Q,P)!=Q+P or u.rindex(Z)>=j:continue
            b=contract(u.replace(X,'')).translate(str.maketrans({Q:'Q',P:'P',Z:'Z'}))
            if b in ('QZQZPZP','ZQZPZP','QZQPZP'):return True
    return False

words=list(gen())
assert len(words)==len(set(words))==491
hist=collections.Counter(map(len,words))
assert [hist[i] for i in range(4,13)]==[1,5,20,59,117,145,103,36,5]
remaining=[w for w in words if not first(w)]
assert len(remaining)==42
o=[w for w in remaining if ordinary(w)]
assert len(o)==16
b=[w for w in remaining if w not in o and bridge(w)]
assert len(b)==7
assert set(b)==set('ABACABDBDCD ABACACDBDC ABACACDBDCD ABACACDCDBD ABACADBDCD ABACADCDBD ABCBADADCD'.split())
m=[w for w in words if len(w)==12]
assert len(m)==5 and len(set(m)-set(o))==1 and set(m)-set(o)=={'ABACACBDBDCD'}
left=set(remaining)-set(o)-set(b)-set(m)
assert len(left)==18
reps='ABACACBDBDC ABACADADBCD ABACADADCBD ABACDABDCD ABACDADBCD ABACDADCBD ABACDCDABD ABCADADBCD ABCADADCBCD ABCADADCBD ABCBCADADC'.split()
orbits=[{w,canonical(w[::-1])} for w in reps]
assert len(set().union(*orbits))==sum(map(len,orbits))==18
assert set().union(*orbits)==left
print(json.dumps(dict(total=len(words),length_histogram=dict(sorted(hist.items())),
                      tail_or_singleton=491-len(remaining),ordinary_two_pockets=len(o),
                      bridge_insertion=len(b),maximal_additional=len(set(m)-set(o)),
                      representatives=len(reps),last_orbits=[sorted(x) for x in orbits],
                      total_covered=491),indent=2))
