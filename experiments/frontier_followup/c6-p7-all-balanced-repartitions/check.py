from itertools import product,combinations
from pathlib import Path
def read(f):return [list(map(int,l.split())) for l in Path(f).read_text().splitlines()]
def sq(x):return sum(v*v for v in x)
rows=read('cert.txt')
P=rows[:21]
assert len(rows)==65 and len(set(map(tuple,P)))==21 and all(len(w)==3 for w in P)
good=set();gap=[]
for i,j,d,x,y,z,r in rows[21:]:
    assert 0<=i<7 and 0<=j<7 and d>0 and r>0
    U={i,7+(i+2*j)%7,14+(i+j)%7}
    good.add((i,j))
    for l,w in enumerate(P):
        g=sq([d*b-a for a,b in zip((x,y,z),w)])-r
        gap.append(-g if l in U else g)
assert len(good)==44 and min(gap)>0
print('44 successful triples; min cleared squared slack',min(gap))
print('missing',sorted(set(product(range(7),repeat=2))-good))
P=P[:14]+[P[14+4*i%7] for i in range(7)]
from functools import lru_cache
def minor(M,i,j):return tuple(row[:j]+row[j+1:] for row in M[:i]+M[i+1:])
def det(M):
    if len(M)==1:return M[0][0]
    return sum((-1)**j*u*det(minor(M,0,j)) for j,u in enumerate(M[0]))
def lift(x):return x+(sq(x),1)
def cofactor(M,i,j):return (-1)**(i+j)*det(minor(M,i,j))
R=2000
@lru_cache(None)
def orientation(v):
    M=tuple(lift(tuple(P[i])) for i in v)
    D=det(M)
    A=[[cofactor(M,j,i) for j in range(5)] for i in range(5)]
    for i in range(5):
        for j in range(5):
            assert sum(M[i][k]*A[k][j] for k in range(5))==D*(i==j)
        B=R*sum(abs(A[k][j]+2*M[i][k]*A[3][j]) for k in range(3) for j in range(5))
        B+=3*R*R*sum(abs(t) for t in A[3])
        assert B<abs(D)
    return 1 if D>0 else -1
from tempfile import TemporaryDirectory
from subprocess import run
N=set(range(21))
blocked=set()
for q in read('circuits.txt'):
    assert len(q)==len(set(q))==6 and set(q)<=N
    pos={x for i,x in enumerate(q) if (-1)**i*orientation(tuple(q[:i]+q[i+1:]))>0}
    for side in (pos,set(q)-pos):
        if len(side)>3:continue
        for extra in combinations(N-set(q),3-len(side)):
            blocked.add(tuple(sorted(side.union(extra))))
U=set(combinations(N,3))-blocked
assert len(U)==526
print('Stable exclusions:',len(blocked),'unresolved triples:',len(U),flush=True)
with TemporaryDirectory() as tmp:
    run(['g++','-std=c++17','-O3','enumerate.cpp','-o',tmp+'/enum'],check=True)
    p=run([tmp+'/enum'],input=''.join('%d %d %d\n'%u for u in sorted(U)),text=True,capture_output=True,check=True)
survivors={tuple(map(int,r.split())) for r in p.stdout.splitlines()}
print(p.stderr,end='')
assert len(survivors)==22
E=list(combinations(range(21),2))
for a,b,c,*ids in read('pairs.txt'):
    survivors.remove((a,b,c))
    assert len(ids)<=44 and all(0<=i<len(E) for i in ids)
    cover={E[i] for i in ids}
    for v in product(*[[i for i in range(21) if x>>i&1] for x in (a,b,c)]):
        w=tuple(sorted(v))
        assert w not in U or cover.intersection(combinations(w,2))
assert not survivors
print('all 22 residual pair covers verified')
P=read('cert.txt')[:21]
for h in [1]:
    worst=min(abs(sq([d*b-a for a,b in zip((x,y,z),w)])-r)*h*h-2*d*h*sum(abs(d*b-a) for a,b in zip((x,y,z),w))-3*d*d for i,j,d,x,y,z,r in read('cert.txt')[21:] for w in P)
    assert worst>0
    print("same witnesses stable at radius 1, cleared slack",worst)
