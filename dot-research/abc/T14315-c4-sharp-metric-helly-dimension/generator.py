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
import numpy as np, random
def generate(d):
    h=d*(d+1)//2;v=[np.eye(d)[i] for i in range(d)]+[np.eye(d)[i]+np.eye(d)[j] for i,j in combinations(range(d),2)]
    S=sum(np.outer(x,x) for x in v);a0,U=np.linalg.eigh(S)
    u=(U@np.diag(1/np.sqrt(a0))@U.T@np.array(v).T).T
    ns=np.linalg.norm(u,axis=1);a=u/ns[:,None]; lam=(ns**2)/d
    N=[np.eye(d)/(d-1)-d*np.outer(x,x)/(d-1) for x in a]
    T=[]
    for i in range(d-1):
        z=np.zeros((d,d));z[i,i]=1;z[-1,-1]=-1;T.append(z)
    for i,j in combinations(range(d),2):
        z=np.zeros((d,d));z[i,j]=z[j,i]=1;T.append(z)
    Zs=[];ts=[]
    for i in range(h):
        z=sum(c*b for c,b in zip(np.linalg.solve(np.array([[np.sum(n*t) for t in T]for j,n in enumerate(N) if i!=j]),np.ones(h-1)),T))
        t=1/(4*d*max(1,np.max(np.sum(np.abs(z),axis=1))))
        Zs.append(z);ts.append(t)
    r=1+min(ts)/100
    den=10**12;qden=10**12
    metrics=[]
    for z,t in zip(Zs,ts):
        Q=np.eye(d)/d+t*z;raw=[[int(round(x*qden))for x in row]for row in Q]
        raw[-1][-1]=qden-sum(raw[i][i]for i in range(d-1));metrics.append(raw)
    L=[int(round(x*den)) for x in lam];weights=[str(F(x,sum(L))) for x in L]
    # Deterministic orthogonal bases for simplex and a_i^perp from SVD.
    _,_,V=np.linalg.svd(np.ones((1,d))); simplex=V[1:,:].T*np.sqrt(d/(d-1))
    rng=random.Random(20270101+d)
    P=[]
    for i,x in enumerate(a):
        _,_,V=np.linalg.svd(x[None,:]);b=simplex@V[1:,:]
        center=[10000*i]+[0]*(d-1)
        local=np.vstack((-r*x,r*x,b))
        # Rational, independently jitter every coordinate, with max displacement <1e-8.
        G=[[int(round(float(z)*den))+den*c+rng.randint(-1000,1000) for z,c in zip(p,center)]for p in local]
        P.append(G)
    return {'d':d,'den':den,'qden':qden,'points':P,'lambda':weights,'metrics':metrics}
for d in [2,3,4,5]:
    data=generate(d);v=check(data)
    print('CHECK',json.dumps(v,separators=(',',':')),flush=True)
    print('STOCK',json.dumps(data,separators=(',',':')),flush=True)
