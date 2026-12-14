from pathlib import Path
from sympy import Matrix, Rational
def read(f):return [list(map(int,l.split())) for l in Path(f+'.txt').read_text().splitlines()]
P=read("sites")
assert len(P)==len(set(map(tuple,P)))==21 and all(len(p)==3 for p in P)
def sign(i,u):
    a,b=divmod(i,7)
    return 1 if u in (a,7+b,14+4*(a+b)%7) else -1
masks=set()
count=0
for root,*r in read('supports'):
    count+=1
    F=[divmod(k,49) for k in r]
    assert len(set(F))==len(F)
    H=sorted(set(i for i,u in F));V=sorted(set(u for i,u in F))
    assert not masks.intersection(H) and root in H and 0<=H[0]<=H[-1]<49 and 0<=V[0]<=V[-1]<21
    masks.update(H)
    rows=[[sign(i,u)*int(u==v) for i,u in F] for v in V]
    for h in H:
        if h==root:continue
        for j in range(4):
            rows.append([sign(i,u)*int(i==h)*(P[u]+[1])[j] for i,u in F])
    rows.append([1]*len(F))
    A=Matrix(rows);assert A.rows==A.cols
    I=A.inv()
    w=I[:,-1];assert min(w)>0
    for j in range(A.rows):
        e=0
        for t,h in enumerate(q for q in H if q!=root):
            b=len(V)+4*t
            e+=sum(abs(I[j,b+a]) for a in range(3))*sum(w[l] for l,(i,u) in enumerate(F) if i==h)
        assert 2*50*e<w[j]
    print('tests',H,'sites',len(V),'stress support',len(F),'strict radius guard passed')
assert count==4
print('49 minus',count,'=',49-count,'at radius 50')
