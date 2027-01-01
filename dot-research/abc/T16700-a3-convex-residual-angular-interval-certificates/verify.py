#!/usr/bin/env python3
"""Exact strict-convex residual geometry and restricted local certificates."""
from fractions import Fraction as Q
from itertools import combinations
from random import Random
import json
R=Random(671)
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def theta60(a,b):
    z=dot(a,b)
    return z<=0 or 4*z*z<dot(a,a)*dot(b,b)
def strict_stock(P):
    n=len(P)
    return len(set(P))==n and len({d2(P[i],P[j])for i,j in combinations(range(n),2)})==n*(n-1)//2 and all(cross(sub(P[j],P[i]),sub(P[k],P[i]))>0 for i,j,k in combinations(range(n),3))
def data(P):
    n=len(P);D=[[d2(a,b)for b in P]for a in P]
    near=[min((j for j in range(n)if j!=i),key=lambda j:D[i][j])for i in range(n)]
    E=[{near[i]}for i in range(n)]
    for i,j in enumerate(near):E[j].add(i)
    return D,near,E
def intervals(P,s,D):
    n=len(P);seq=[(s+j)%n for j in range(1,n)];V={a:sub(P[a],P[s])for a in seq}
    rows={a:{j for j in seq if D[a][j]<D[s][j]}for a in seq}
    iv={a:(min(seq.index(j)for j in rows[a]),max(seq.index(j)for j in rows[a]))for a in seq}
    assert all(len(rows[a])==b-c+1 and a in rows[a]for a,(c,b)in iv.items())
    return seq,V,rows,iv
def greedy(T,S,rows,iv,seq):
    todo=set(T);picks=[]
    while todo:
        j=next(a for a in seq if a in todo)
        elig=[a for a in S if j in rows[a]]
        if not elig:return None
        a=max(elig,key=lambda a:iv[a][1]);picks.append(a);todo-=rows[a]
    return picks
def angle_sector_pick(T,seq,V):
    if not T:return []
    T=sorted(T,key=seq.index);a,b=T[0],T[-1]
    if not theta60(V[a],V[b]):return [T]
    # At most120 deg actual span proven analytically; split at angle60 from first.
    left=[j for j in T if not theta60(V[a],V[j])]
    right=[j for j in T if j not in left]
    assert left and right and not theta60(V[left[0]],V[left[-1]]) and not theta60(V[right[0]],V[right[-1]])
    return [left,right]
def bank(P,stats):
    assert strict_stock(P);n=len(P);D,near,E=data(P)
    stats["stocks"]+=1;stats["vertices"]+=n
    for s in range(n):
        seq,V,rows,iv=intervals(P,s,D);F=E[s];C=set().union(*(rows[a]for a in F));T=set(seq)-C
        runs=[]
        for j in seq:
            if j in T:
                if not runs or seq.index(j)==0 or seq[seq.index(j)-1] not in T:runs.append([])
                runs[-1].append(j)
        assert len(runs)<=2
        if len(runs)==2:assert seq[0] in T and seq[-1] in T
        stats["residualRuns"+str(len(runs))]+=1
        for j in T:
            for a in F:
                assert theta60(V[j],V[a]);stats["mandatoryAngleChecks"]+=1
        # side of shortest gate v, not using an estimated floating angle.
        v=near[s];side=lambda a: (cross(V[v],V[a])>0)-(cross(V[v],V[a])<0)
        for a in seq:
            for j in rows[a]&T:
                assert side(a)==side(j)!=0;stats["sideChecks"]+=1
        picked=[]
        for U in runs:
            # Pair width <=60 exact, else split into two bands.
            for W in angle_sector_pick(U,seq,V):
                a=min(W,key=lambda j:D[s][j]);assert set(W)<=rows[a];picked.append(a)
        assert len(picked)<=2 and T<=set().union(*(rows[a]for a in picked)) if picked else not T
        stats["canonicalEdges"]+=len(picked)
        for a,b in combinations(seq,2):
            if dot(V[a],V[b])>=0:
                ia,ib=seq.index(a),seq.index(b)
                assert set(seq[ia:ib+1])<=(rows[a]|rows[b]);stats["chordIntervalChecks"]+=1
        # Arbitrary support subsets including mandatory edges.
        for it in range(5):
            S=F|{a for a in seq if R.random()<R.uniform(.25,.85)}
            full=greedy(set(seq),S,rows,iv,seq)
            if full is None:continue
            assert len(full)<=4
            res=greedy(T,S-F,rows,iv,seq)
            assert res is not None and len(res)<=4
            stats["supports"]+=1;stats["maxFull"]=max(stats["maxFull"],len(full));stats["maxResidual"]=max(stats["maxResidual"],len(res))
            for sg in [-1,1]:
                U={j for j in T if side(j)==sg}
                ss={a for a in S-F if side(a)==sg}
                out=greedy(U,ss,rows,iv,seq);assert out is not None and len(out)<=3
                if all(dot(V[v],V[a])>=0 for a in ss):assert len(out)<=1
                stats["sideSubcovers"]+=1
def graph_check(P,s,S):
    n=len(P);D,near,E=data(P);assert E[s]<=S
    G=[set(range(n))-{j}for j in range(n)];G[s]=S.copy()
    for j in range(n):
        if j!=s and j not in S:G[j].remove(s)
    rows=0
    for i in range(n):
        for j in range(n):
            if i!=j:assert any(D[a][j]<D[i][j]for a in G[i]);rows+=1
    return rows
def explicit():
    P=[(14597,5449),(12969,27254),(12078,33131),(4813,55212),(-10063,42507),(-10487,40847),(-13371,23968),(-13714,20665)]
    s=5;S={0,3,4,7};assert strict_stock(P)
    D,near,E=data(P);seq,V,rows,iv=intervals(P,s,D);assert E[s]=={4}
    T=set(seq)-rows[4]
    assert len(greedy(set(seq),S,rows,iv,seq))==4 and len(greedy(T,S-E[s],rows,iv,seq))==3
    assert all(set().union(*(rows[a]for a in C))!=set(seq)for C in combinations(S,3))
    for a in S:assert rows[a]-set().union(*(rows[b]for b in S-{a}))
    QP=[(-39,67),(-81,-67),(-37,-71),(43,-58),(42,-55),(-8,73)]
    assert strict_stock(QP);q=2;QD,Qnear,QE=data(QP);Qseq,QV,Qrows,Qiv=intervals(QP,q,QD)
    F=QE[q];assert F=={1};TQ=set(Qseq)-Qrows[1]
    assert set(Qseq[0:4])==TQ
    assert all(not TQ<=Qrows[a]for a in Qseq);OP=greedy(TQ,set(Qseq)-F,Qrows,Qiv,Qseq);assert len(OP)==2
    return dict(full4=dict(points=P,source=s,available=sorted(S),mandatory=sorted(E[s]),residual=sorted(T),rows=graph_check(P,s,S),coverage={str(a):sorted(rows[a])for a in S}),unrestricted2=dict(points=QP,source=q,forced=sorted(F),residual=sorted(TQ),twoEdges=OP,rows=graph_check(QP,q,F|set(OP))))
def run():
    stats={k:0 for k in ["stocks","vertices","residualRuns0","residualRuns1","residualRuns2","mandatoryAngleChecks","sideChecks","canonicalEdges","chordIntervalChecks","supports","maxFull","maxResidual","sideSubcovers"]}
    for a in range(300):
        n=R.randrange(4,18);T=sorted(R.sample(range(-1000,1001),n))
        A=R.randrange(1,12);B=R.randrange(1,12)
        P=[]
        for w in T:
            t=Q(w,100);P.append((A*(1-t*t)/(1+t*t),2*B*t/(1+t*t)))
        if strict_stock(P):bank(P,stats)
    E=explicit();bank(E["full4"]["points"],stats);bank(E["unrestricted2"]["points"],stats)
    return dict(random=stats,explicit=E)
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
