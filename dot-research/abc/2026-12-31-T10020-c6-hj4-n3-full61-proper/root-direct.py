import json,sys,itertools,glob
from fractions import Fraction as F
from pathlib import Path
d=Path(sys.argv[1] if len(sys.argv)>1 else '.')
b=json.loads((d/'bank.json').read_text())
P=[tuple(F(int(t),int(q[-1])) for t in q[:3]) for q in b['P']]
assert len(P)==len(set(P))==64 and all(int(q[-1])>0 for q in b['P'])
def idx(t):return t[0]*16+t[1]*4+t[2]
lines=set()
for mask in range(1,8):
    S=[i for i in range(3) if mask&(1<<i)]
    fixed=[i for i in range(3) if i not in S]
    for val in itertools.product(range(4),repeat=len(fixed)):
        row=[]
        for a in range(4):
            t=[a]*3
            for i,x in zip(fixed,val):t[i]=x
            row.append(idx(t))
        lines.add(tuple(sorted(row)))
L=[tuple(x['e'] if isinstance(x,dict) else x)for x in b['L']]
assert len(L)==61 and {tuple(sorted(row)) for row in L}==lines
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b,c):return dot(a,(b[1]*c[2]-b[2]*c[1],b[2]*c[0]-b[0]*c[2],b[0]*c[1]-b[1]*c[0]))
for row in L:
    u,v,w=[sub(P[i],P[row[0]]) for i in row[1:]]
    assert det(u,v,w)!=0
certs=[]
for fn in sorted(d.glob('cert-*.json')):
    x=json.loads(fn.read_text())
    certs.extend(x if isinstance(x,list)else x['records'])
if not certs:
    for fn in sorted(d.glob('normals-*.json')):
        x=json.loads(fn.read_text())
        certs.extend(x if isinstance(x,list)else x['records'])
seen=set()
disjoint=shared=checks=0
for r in certs:
    i,j=int(r['i']),int(r['j'])
    assert 0<=i<j<61 and (i,j)not in seen
    seen.add((i,j))
    A,B=set(L[i]),set(L[j]);C=A&B
    assert len(C)<=1
    n=tuple(map(int,r['n']))
    av=[dot(n,P[k])for k in A-C];bv=[dot(n,P[k])for k in B-C]
    if C:
        t=dot(n,P[next(iter(C))])
        assert (min(av)>t>max(bv))or(min(bv)>t>max(av)),(i,j)
        shared+=1;checks+=len(av)+len(bv)
    else:
        assert min(av)>max(bv) or min(bv)>max(av),(i,j)
        disjoint+=1;checks+=len(av)*len(bv)
assert len(seen)==1830 and disjoint==1458 and shared==372
print(json.dumps(dict(points=len(P),tetrahedra=len(L),positive_pairs=len(seen),disjoint=disjoint,shared=shared,strict_vertex_checks=checks,determinants=61)))
