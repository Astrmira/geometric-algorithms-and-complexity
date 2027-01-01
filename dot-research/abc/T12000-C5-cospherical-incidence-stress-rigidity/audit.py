
from fractions import Fraction as F
from itertools import combinations,permutations
import json,sys,hashlib,gzip,base64
import sympy as sp
from sympy.polys.matrices import DomainMatrix
sys.set_int_max_str_digits(0)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return sum(x*x for x in a)
def sgn(x):return 1 if x>0 else -1 if x<0 else 0
def det(A):
    # Independent direct permutation determinant (very small physical minors).
    n=len(A);v=F(0)
    for p in permutations(range(n)):
        s=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n));q=F(s)
        for i,j in enumerate(p):q*=A[i][j]
        v+=q
    return v
def fv(a):return list(map(F,a))
def cv(I,O,d):return [(-1)**(j+d+1)*O[I[:j]+I[j+1:]] for j in range(len(I))]
def audit(z):
    P=[fv(p) for p in z['points']];d=z['d'];n=len(P)
    O={I:det([[F(1)]+P[i] for i in I]) for I in combinations(range(n),d+1)}
    assert all(O.values())
    old={I:sgn(sum(c*norm(P[i]) for i,c in zip(I,cv(I,O,d)))) for I in combinations(range(n),d+2)}
    SS=[(tuple(o['Z']),fv(o['h'])) for o in z['circles']]
    seen=set()
    for Z,h in SS:
        assert Z==tuple(i for i,p in enumerate(P) if norm(p)==dot([F(1)]+p,h)) and len(Z)>=d+2
        assert norm(h[1:])/4+h[0]>0
        if 'empty' in z['circles'][len(seen) if False else 0]:pass
        for I in combinations(Z,d+2):assert old[I]==0 and I not in seen;seen.add(I)
    assert seen=={I for I,s in old.items() if not s}
    meta=z['basis'];R=z['rows'];assert len(R)==sum(len(Z)-d-1 for Z,h in SS)==len(meta)
    for j,o in enumerate(meta):
        I=tuple(o['I']);Z,h=SS[o['s']];C=cv(I,O,d);assert C==fv(o['C']) and set(I)<=set(Z)
        assert sum(C)==0 and all(sum(c*P[i][k] for i,c in zip(I,C))==0 for k in range(d))
        row=[F(0)]*(d*n)
        for i,c in zip(I,C):row[d*i:d*(i+1)]=[c*(2*x-y)*F(o['scale']) for x,y in zip(P[i],h[1:])]
        assert row==R[j]
    # Independent exact rational rank using SymPy DomainMatrix (fraction-free internal).
    rank=DomainMatrix.from_Matrix(sp.Matrix(R)).rank();assert rank==z['rank']
    if z['id']=='rings':
        A=[fv(p) for p in z['before']];a=fv(z['inversion_center']);r=fv(z['rotation'])
        q=[F(1),F(0)];W=[]
        for j in range(8):
            W.append(q);x,y=q;q=[r[0]*x-r[1]*y,r[1]*x+r[0]*y]
        assert A==W+[[2*x for x in p] for p in W]
        assert P==[[x/norm(v) for x in v] for p in A for v in [[u-w for u,w in zip(p,a)]]]
        want={tuple(sorted((i,j,k+8,l+8))) for i,j in combinations(range(8),2) for k,l in combinations(range(8),2) if i+j==k+l}|{tuple(range(8)),tuple(range(8,16))}
        assert want=={Z for Z,h in SS} and len(SS)==74 and len(R)==82 and rank==24
        v=z['relation'];assert any(v) and all(sum(c*row[j] for c,row in zip(v,R))==0 for j in range(2*n))
        S=[{i:F(0) for i in Z} for Z,h in SS]
        for w,o in zip(v,meta):
            for i,c in zip(o['I'],fv(o['C'])):S[o['s']][i]+=w*F(o['scale'])*c
        assert S==[{int(i):F(x) for i,x in v.items()} for v in z['stress']]
        for st in S:assert sum(st.values())==0 and all(sum(c*P[i][j] for i,c in st.items())==0 for j in range(d))
        for i in range(n):assert all(sum(st.get(i,0)*(2*P[i][j]-h[j+1]) for st,(Z,h) in zip(S,SS))==0 for j in range(d))
        H=[{int(i):F(x) for i,x in r.items()} for r in z['target_heights']]
        for s,(Z,h) in enumerate(SS):
            target={tuple(I):v for I,v in z['target_signs'][s]}
            assert set(target)==set(combinations(Z,d+2))
            for I,sign0 in target.items():assert sign0!=0 and sgn(sum(c*H[s][i] for i,c in zip(I,cv(I,O,d))))==sign0
        for w,o in zip(v,meta):
            if w:assert sgn(sum(c*H[o['s']][i] for i,c in zip(o['I'],fv(o['C']))))==sgn(w)
        return dict(id='rings',circle_count=len(SS),zero_circuits=len(seen),rank=rank,quotient=len(R),nonzero_stress_support=sum(x!=0 for x in v))
    else:
        assert rank==len(R)
        for o,(Z,h) in zip(z['circles'],SS):assert o['empty']==all(norm(p)-dot([F(1)]+p,h)>=0 for p in P)
        count=0
        for rec in z['controls']:
            e=F(rec['epsilon']);U=[fv(x) for x in rec['displacement']];Q=[fv(x) for x in rec['points']]
            assert Q==[[x+e*u for x,u in zip(p,v)] for p,v in zip(P,U)]
            target={tuple(I):s for I,s in rec['target']};assert set(target)==seen
            for Z,h in SS:
                g={i:dot([2*x-y for x,y in zip(P[i],h[1:])],U[i]) for i in Z}
                for I in combinations(Z,d+2):assert sgn(sum(c*g[i] for i,c in zip(I,cv(I,O,d))))==target[I]!=0
            for I,v in O.items():assert sgn(det([[F(1)]+Q[i] for i in I]))==sgn(v)
            for I,s in old.items():
                assert sgn(det([[F(1)]+Q[i]+[norm(Q[i])] for i in I]))==(s or target[I])
                count+=1
        return dict(id=z['id'],circle_count=len(SS),zero_circuits=len(seen),rank=rank,quotient=len(R),resolutions=len(z['controls']),actual_lift_checks=count)
if __name__=='__main__':
    z=json.load(open(sys.argv[1]));print(json.dumps(audit(z),sort_keys=True,separators=(',',':')))
