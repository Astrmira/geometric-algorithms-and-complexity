from ast import literal_eval
from fractions import Fraction as F
from itertools import product
from pathlib import Path
import sys, json

root=Path(__file__).resolve().parent
sys.path.insert(0,str(Path(sys.argv[1]).resolve()))
from src.path_d_beyond_sos import build_unavoidable_noise_3lin_hypergraph
from src.noisy_parity_dichotomy import _cut_witness
Q=literal_eval((root/'fixture').read_text())

def source_support_distances():
    piv={};ker=[]
    for i,e in enumerate(Q):
        x=sum(1<<v for v in e[:3]);y=1<<i
        for j in range(21):
            if not (x>>j&1):continue
            if j not in piv:piv[j]=(x,y);break
            px,py=piv[j];x^=px;y^=py
        if x==0:ker.append(y)
    K=[0]
    for z in ker:K.extend([y^z for y in K])
    assert len(piv)==21 and len(set(K))==128
    d0=min(y.bit_count() for y in K if y)
    tmp=[]
    for j in range(21):
        x=1<<j;y=0
        for i,(px,py) in sorted(piv.items()):
            if x>>i&1:x^=px;y^=py
        assert not x
        tmp.append(min((y^k).bit_count() for k in K))
    assert (d0,min(tmp))==(8,5)
    print('source exact full GF(2) distances:',d0,min(tmp),'(128 kernel points and 21 singleton cosets)')
source_support_distances()

def check(kind):
    name='yes' if kind==3 else 'no'
    expected= F(4) if kind==3 else F(20,3)
    qs=[e[:3]+(e[kind],) for e in Q]
    n,_,E,K=build_unavoidable_noise_3lin_hypergraph(21,qs,2)
    R=json.loads((root/f'{name}.json').read_text())
    weights=R['weights'];x=list(map(F,R['x']));lower={i:F(v) for i,v in R['lower']};upper={i:F(v) for i,v in R['upper']}
    assert n==R['n'] and K==R['K'] and len(E)==R['m']
    odd=[tuple(rows) for rows in R['cuts']]
    assert all(len(rows)%2 and len(rows)==len(set(rows)) and all(0<=i<len(E) for i in rows) for rows in odd)
    mat=[(tuple((i,-1) for i in range(n)),-n+K)]
    for i,e in enumerate(E):
        for bits in product((0,1),repeat=4):
            if sum(bits)%2:mat.append((tuple((j,2*b-1) for j,b in zip((*e,n+i),bits)),sum(bits)-1))
    for rows in odd:
        S=set()
        for i in rows:S.symmetric_difference_update(E[i])
        mat.append((tuple((v,1) for v in sorted(S))+tuple((n+i,-1) for i in rows),len(S)-1))
    assert len(x)==n+len(E) and all(0<=v<=1 for v in x)
    assert all(sum(a*x[j] for j,a in row)<=b for row,b in mat)
    obj=sum(x[n:])
    assert all(0<=i<len(x) and v>=0 for d in (lower,upper) for i,v in d.items())
    dual=[lower.get(i,0)-upper.get(i,0) for i in range(len(x))]
    lb=-sum(upper.values())
    for i,z in weights:
        assert 0<=i<len(mat) and F(z)>0
        a,b=mat[i];w=F(z)
        for j,s in a:dual[j]-=w*s
        lb-=w*b
    assert dual==[0]*n+[1]*len(E) and obj==lb==expected
    if kind==3:
        assert all(v in (0,1) for v in x)
        assert all(x[n+i]==sum(x[j] for j in e)%2 for i,e in enumerate(E))
    ee,z,d=_cut_witness(qs,21,2,8)
    assert E==ee and len(z)==n and sum(z)==n-K and sum(d)==18
    assert all(0<=v<=1 for v in (*z,*d))
    w=z+d
    assert all(sum(a*w[j] for j,a in row)<=b for row,b in mat)
    print(name,'exact optimum of fixed-cut LP',obj,'with',len(odd),'explicit valid odd cuts; full-closure upper',obj if kind==3 else 18)
for k in (3,4):check(k)
