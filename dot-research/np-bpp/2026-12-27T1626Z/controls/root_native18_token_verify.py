import json
V=['a','b','z','c','d']+[f'p{i}' for i in range(1,5)]+[f'A{i}' for i in range(1,5)]+[f'B{i}' for i in range(1,5)]+['T']
R=[('a','b','z'),('c','d','z'),('a','c','p1'),('a','d','p2'),('b','c','p3'),('b','d','p4')]
for i in range(1,5):
    R += [(f'p{i}',f'A{i}',f'B{i}'),(f'p{i}',f'A{i%4+1}',f'B{i}')]
R += [('A1','A2','z'),('A3','A4','T'),('T','B1','B2'),('T','B3','B4')]
assert len(V)==len(R)==18
assert all(len(set(r))==3 for r in R)
assert len({frozenset(r) for r in R})==18
assert all(sum(v in r for r in R)==3 for v in V)
def mask(names):return sum(1<<V.index(v) for v in names)
M=[mask(r) for r in R]
hc=mask(['a','b','c','d'])
hs=mask(['a','b']+[f'p{i}' for i in range(1,5)]+[f'A{i}' for i in range(1,5)])
assert all((r&h).bit_count()%2==0 for r in M for h in [hc,hs])
assert not (mask(['B1']) & (hc|hs))
D=lambda w:{i for i,r in enumerate(M) if w&r==r}
odd=[w for w in range(1<<18) if all((w&r).bit_count()%2 for r in M)]
slice_=[w for w in odd if not w&mask(['B1'])]
transfer=0; sink=0
for w in slice_:
    d=D(w)
    if (0 in d) != (1 in d):
        assert D(w^hc)==d^{0,1}
        transfer+=1
    if {0,14,15}<=d:
        assert D(w^hs)==d-{0,14,15}
        sink+=1
y=mask(['a','b','z']+[f'A{i}' for i in range(1,5)]+['T'])
x=mask(['z']+[f'p{i}' for i in range(1,5)]+['T'])
assert D(y)=={0,14,15}
assert D(y^hc)=={1,14,15}
assert y^hs==x and x in slice_ and not D(x)
print(json.dumps(dict(materials=len(V),rows=len(R),odd=len(odd),slice_odd=len(slice_),transfer_precondition_words=transfer,sink_precondition_words=sink,start_defects=sorted(D(y^hc)),after_transfer=sorted(D(y)),after_sink=sorted(D(x)),exact_weight=x.bit_count())))
