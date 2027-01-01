from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import json,sys
def lin(A,b):
    A=[list(map(F,row))+[F(v)] for row,v in zip(A,b)]
    n=len(A); assert all(len(row)==n+1 for row in A)
    for i in range(n):
        k=next(k for k in range(i,n) if A[k][i])
        A[i],A[k]=A[k],A[i]
        p=A[i][i]; A[i]=[v/p for v in A[i]]
        for k in range(n):
            if k!=i and A[k][i]:
                p=A[k][i]; A[k]=[x-p*y for x,y in zip(A[k],A[i])]
    return [row[-1] for row in A]
def inner(A,B): return sum(x*y for a,b in zip(A,B) for x,y in zip(a,b))
def dot(x,y): return sum(a*b for a,b in zip(x,y))
def qval(Q,x): return sum(x[i]*Q[i][j]*x[j] for i in range(len(x)) for j in range(len(x)))
def outer(x): return [[a*b for b in x] for a in x]
def radon(P):
    d=len(P[0]); assert len(P)==d+2
    A=[[F(1)]*(d+2)]+[list(r) for r in zip(*P)]
    w=lin([row[:-1] for row in A],[-row[-1] for row in A])+[F(1)]
    assert w[0]*w[1]>0 and all(w[0]*v<0 for v in w[2:]),('bad sign',w)
    s=w[0]+w[1]; w=[v/s for v in w]
    assert sum(w)==0 and sum(w[:2])==1 and w[0]>0 and w[1]>0 and all(v<0 for v in w[2:])
    assert all(sum(a*b for a,b in zip(row,w))==0 for row in A)
    assert all(wi!=0 for wi in w)
    D=[[-sum(wi*x[i]*x[j] for wi,x in zip(w,P)) for j in range(d)]for i in range(d)]
    return w,D
def pivots(Q):
    n=len(Q); Q=[list(row) for row in Q]; ans=[]
    assert all(Q[i][j]==Q[j][i] for i in range(n) for j in range(n))
    for i in range(n):
        p=Q[i][i]; assert p>0,('nonSPD',i,p)
        ans.append(p)
        for j in range(i+1,n):
            for k in range(i+1,n):
                Q[j][k]-=Q[j][i]*Q[i][k]/p
    return ans
def trace(A):return sum(A[i][i] for i in range(len(A)))
def affine_support(Q,P,D):
    delta=inner(Q,D); assert delta>0
    want=[F(0),F(0)]+[delta]*(len(P)-2)
    A=[list(x)+[1] for x in P]
    e=lin(A[:-1],[y-qval(Q,x) for x,y in zip(P[:-1],want[:-1])])
    assert all(qval(Q,x)+dot(e[:-1],x)+e[-1]==y for x,y in zip(P,want))
    return e
def detint(A):
    A=[row[:] for row in A]; n=len(A); sign=1; div=1
    for k in range(n-1):
        pivot=next((i for i in range(k,n) if A[i][k]),None)
        if pivot is None:return 0
        if pivot!=k:A[k],A[pivot]=A[pivot],A[k];sign=-sign
        p=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                z=A[i][j]*p-A[i][k]*A[k][j]
                assert z%div==0
                A[i][j]=z//div
            A[i][k]=0
        div=p
    return sign*A[-1][-1]
def check(data):
    d=data['d'];h=d*(d+1)//2; den=data['den']; P0=data['points']
    assert len(P0)==h and all(len(g)==d+2 for g in P0)
    P=[[[F(x,den) for x in p] for p in g] for g in P0]
    stock=[x for g in P for x in g];assert len(set(map(tuple,stock)))==len(stock)
    # Exact circuit on actual translated and perturbed local gadgets.
    W=[];D=[]
    for g in P:
        w,m=radon(g); W.append(w);D.append(m)
    lam=[F(x) for x in data['lambda']];assert len(lam)==h and min(lam)>0 and sum(lam)==1
    neg=[[-sum(l*Di[i][j] for l,Di in zip(lam,D)) for j in range(d)]for i in range(d)]
    negp=pivots(neg)
    qs=data['metrics']; assert len(qs)==h
    checks=0;pairs=0;permitted=0
    qmins=[];margin=None
    for i,raw in enumerate(qs):
        Q=[[F(x,data['qden']) for x in row] for row in raw]
        assert trace(Q)==1; qmins.extend(pivots(Q))
        for j,g in enumerate(P):
            if i==j:continue
            e=affine_support(Q,g,D[j]);pairs+=1;permitted+=1
            for k,x in enumerate(stock):
                v=qval(Q,x)+dot(e[:-1],x)+e[-1]
                if k in (j*(d+2),j*(d+2)+1):assert v==0
                else:
                    assert v>0,('outsider',d,i,j,k,v)
                    checks+=1
                    margin=v if margin is None else min(v,margin)
    # Exact aggregate negative matrix excludes *every* SPD metric, not just witnesses.
    # For d<=3 the finite controls additionally verify global affine general position.
    gp=0
    if d<=3:
        for ids in combinations(range(len(stock)),d+1):
            X=[P0[k//(d+2)][k%(d+2)]+[1] for k in ids]
            assert detint(X)!=0,('global affine degeneracy',ids)
            gp+=1
    return {'d':d,'helly':h,'vertices':len(stock),'metrics':h,'simultaneous_pair_traces':pairs,
            'strict_outsiders':checks,'global_affine_gp_minors':gp,'local_circuit_nonzero_coefficients':h*(d+2),
            'negative_pivot_min':float(min(negp)),'metric_pivot_min':float(min(qmins)),'margin_min':float(margin)}

if __name__=='__main__':
    from pathlib import Path
    from hashlib import sha256
    base=Path(__file__).resolve().parent
    M=json.loads((base/'manifest.json').read_text())
    allresults=[]
    for e in M['files']:
        b=(base/e['file']).read_bytes()
        assert len(b)==e['bytes'] and sha256(b).hexdigest()==e['sha256'],e['file']
    for e in M['files']:
        if e['file'].startswith('stock-'):
            d=json.loads((base/e['file']).read_text())
            r=check(d);allresults.append(r); print('CHECK',json.dumps(r,separators=(',',':')),flush=True)
    assert allresults==M['results']
    print('EXACT PASS',len(allresults),'stocks')
