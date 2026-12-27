#!/usr/bin/env python3
"""Fixed E7 verification t=4 and/or t=5 (600 seconds per arity, UNKNOWN if cap).
Also exact full base rank/generator and rank6 frame/energy arithmetic.
Usage python this.py [4|5|both]; default both. Python 3.10+, sympy.
No stock selection or parameter tuning."""
import json,pathlib,itertools,collections,math,time,sys
import sympy as S
from sympy.matrices.normalforms import hermite_normal_form as hnf
D=json.loads(pathlib.Path(__file__).with_name("c7-native-E7-Delaunay-27-45-orthogonality-N945-all-scalar-secant-obstruction-20261227-data.json").read_text())
B=S.Matrix.hstack(*map(S.Matrix,D["lattice_basis_columns_double"]))
P1=S.Matrix(D["p1"]);vs=list(map(S.Matrix,D["base"]["vertices_double"]))
C=(B.inv()*S.Matrix.hstack(*vs)).T
assert all(x.q==1 for x in C)
C=C.applyfunc(int);c=(B.inv()*P1)
assert list(c)==[-4,2,2,2,2,3,1]
c=c.applyfunc(int)
assert hnf(C.T)==S.eye(7)
R=D["base"]["triples"]
A=S.Matrix([[int(i in r)for i in range(27)]for r in R])
assert A.rank()==21
l0=S.Matrix([(B[1,j]-B[6,j])/2 for j in range(7)]).applyfunc(int)
assert (c.T*l0)[0]==1
H=S.Matrix.hstack(*[S.Matrix([int(k==j)if k!=6 else -int(c[j])for k in range(7)])for j in range(6)])
P=C*H;a=C*l0
assert c.T*H==S.zeros(1,6)
# Actual metric frame in the seven physical coordinates x1..x6,t.
M=S.diag(1,1,1,1,1,1,2); anchor=P1/2
centered=[v/2-anchor/3 for v in vs]
assert sum((p*p.T*M for p in centered),S.zeros(7))==6*S.eye(7)-anchor*anchor.T*M
vals=list(a)
assert collections.Counter(map(int,vals))=={0:16,1:10,-1:1}
assert sum(x*(x-1)for x in vals)==2
K=1
assert 20*K*8==160*K
assert 540*K*S.Rational(2,9)+S.Rational(3,4)*160*K==240*K
assert 945*K*S.Rational(2,9)==210*K
assert 16*10*K+10*15*K+35*K-315*K==30*K
print("base rank21, point lattice spans E7, projected frame6 I, rank6 exact physical norm240K vs radius210K",flush=True)
expected={
4:{(3,1,6,True):1350,(4,1,16,True):16200},
5:{(3,1,5,True):270,(4,1,10,True):1080,(4,1,12,True):17820,(5,1,32,True):61344,(5,2,16,True):216}
}
args=[4,5] if len(sys.argv)<2 or sys.argv[1]=="both" else [int(sys.argv[1])]
for k in args:
    assert k in (4,5)
    hist=collections.Counter(); first_bad=[];idx_examples={};start=time.monotonic();done=0
    for cnt,I in enumerate(itertools.combinations(range(27),k),1):
        if time.monotonic()-start>600:
            print("UNKNOWN_600s_CAP",k,done,sorted(hist.items()),flush=True);break
        W=hnf(P[list(I),:]);off=a[list(I),:];r=W.cols
        good=[u for u in itertools.product((0,1),repeat=k)if hnf(W.row_join(S.Matrix(u)-off))==W]
        if not good:
            hist[(r,-1,0,False)]+=1
            if len(first_bad)<10:first_bad.append((I,"empty"))
            done=cnt;continue
        b=S.Matrix(good[0]);gen=S.Matrix.hstack(*[S.Matrix(u)-b for u in good]);J=hnf(gen)
        eq=J==W
        idx=0
        for Jrow in itertools.combinations(range(k),r):
            idx=math.gcd(idx,abs(int(W[list(Jrow),:].det())))
        hist[(r,idx,len(good),eq)]+=1
        if not eq and len(first_bad)<10:first_bad.append((I,good,W.tolist(),J.tolist()))
        if idx>1 and(r,idx)not in idx_examples:idx_examples[r,idx]=(I,good,W.tolist())
        done=cnt
        if cnt%10000==0:print(k,"checked",cnt,"seconds",round(time.monotonic()-start,2),flush=True)
    else:
        assert done==math.comb(27,k)
        assert dict(hist)==expected[k] and not first_bad
        print("COMPLETE",k,done,"seconds",round(time.monotonic()-start,3),"HIST",sorted(hist.items()),"index_examples",idx_examples,flush=True)
