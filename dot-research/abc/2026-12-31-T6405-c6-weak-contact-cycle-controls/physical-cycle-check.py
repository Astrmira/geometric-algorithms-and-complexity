import random
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict
from math import comb
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(k,a):return tuple(k*x for x in a)
def rank_null(rows,D):
    A=[list(map(F,r)) for r in rows];k=0;piv=[]
    for j in range(D):
        z=next((i for i in range(k,len(A)) if A[i][j]),None)
        if z is None:continue
        A[z],A[k]=A[k],A[z];v=A[k][j];A[k]=[x/v for x in A[k]]
        for i in range(len(A)):
            if i==k or not A[i][j]:continue
            c=A[i][j];A[i]=[x-c*y for x,y in zip(A[i],A[k])]
        piv.append(j);k+=1
        if k==len(A):break
    N=[]
    for j in range(D):
        if j in piv:continue
        x=[F(0)]*D;x[j]=F(1)
        for i,p in enumerate(piv):x[p]=-A[i][j]
        N.append(tuple(x))
    assert all(dot(a,x)==0 for a in rows for x in N)
    return k,N
def strict2(AB):
    for a in (F(1),F(-1)):
        lo=hi=None;ok=True
        for A,B in AB:
            if not B:
                if A*a<=0:ok=False;break
            elif B>0:lo=max(lo,-A*a/B) if lo is not None else -A*a/B
            else:hi=min(hi,-A*a/B) if hi is not None else -A*a/B
        if not ok or lo is not None and hi is not None and lo>=hi:continue
        if lo is not None and hi is not None:b=(lo+hi)/2
        elif lo is not None:b=lo+1
        elif hi is not None:b=hi-1
        else:b=F(0)
        assert all(A*a+B*b>0 for A,B in AB)
        return a,b
    for b in (F(1),F(-1)):
        if all(B*b>0 for A,B in AB):return F(0),b
    return None
def class_key(p,v,q,w):
    d=sub(q,p)
    if rank_null([v,w],4)[0]==1:
        assert rank_null([v,d],4)[0]==2
        return 'parallel',tuple(x/next(z for z in v if z) for x in v)
    for i,j in combinations(range(4),2):
        D=w[i]*v[j]-v[i]*w[j]
        if D:
            t=(-d[i]*w[j]+w[i]*d[j])/D
            u=(v[i]*d[j]-d[i]*v[j])/D
            z=add(p,mul(t,v));assert z==add(q,mul(u,w))
            assert dot(z,p)==dot(z,q)==1
            return 'point',z
    raise AssertionError('bad intersection')
def macro_graph(P,V):
    m=len(P);E=set();classes=defaultdict(set);coplanar={}
    for p,v in zip(P,V):assert dot(p,p)==1 and dot(p,v)==0 and dot(v,v)>0
    for i,j in combinations(range(m),2):
        rank,N=rank_null([V[i],V[j],sub(P[i],P[j])],4)
        assert rank in (2,3)
        if rank==3:continue
        c=class_key(P[i],V[i],P[j],V[j]);classes[c].update((i,j));coplanar[i,j]=c
        AB=[tuple(dot(n,sub(P[i],P[k])) for n in N) for k in range(m) if k not in (i,j)]
        S=strict2(AB)
        if S is not None:
            n=add(mul(S[0],N[0]),mul(S[1],N[1]))
            assert dot(n,V[i])==dot(n,V[j])==dot(n,sub(P[i],P[j]))==0
            assert all(dot(n,sub(P[i],p))>0 for k,p in enumerate(P) if k not in (i,j))
            E.add((i,j))
    neighbors=[set() for i in range(m)]
    for i,j in E:neighbors[i].add(j);neighbors[j].add(i)
    W=sum(comb(len(s),2) for s in neighbors)
    skew=cp=0;maxskew=maxcp=0
    for i,j in combinations(range(m),2):
        zz=neighbors[i]&neighbors[j]
        if (i,j) not in coplanar:
            assert len(zz)<=2;maxskew=max(maxskew,len(zz));skew+=len(zz)
        else:
            c=coplanar[i,j]
            assert zz<=classes[c]
            maxcp=max(maxcp,len(zz));cp+=len(zz)
    assert skew+cp==W
    clsW=0
    for c,S in classes.items():
        ds=[len(neighbors[i]&S) for i in S];s=len(S)
        e=sum(ds)//2
        assert e<=(3*s-6 if s>=3 else 1)
        clsW+=sum(comb(x,2) for x in ds)
    assert clsW==cp and sum(comb(len(S),2) for S in classes.values())==len(coplanar)
    assert W<=8*comb(m,2) and 2*len(E)**2-m*len(E)<=4*m*m*(m-1)
    return E,dict(macros=m,edges=len(E),coplanar_pairs=len(coplanar),classes=len(classes),wedges=W,skew_wedges=skew,coplanar_wedges=cp,max_skew_codegree=maxskew,max_coplanar_codegree=maxcp)
def det(A):
    a=[list(map(F,r)) for r in A];D=len(a);p=F(1)
    for i in range(D):
        j=next((j for j in range(i,D) if a[j][i]),None)
        if j is None:return F(0)
        if j!=i:a[j],a[i]=a[i],a[j];p=-p
        k=a[i][i];p*=k
        for j in range(i+1,D):
            t=a[j][i]/k
            if t:
                for l in range(i+1,D):a[j][l]-=t*a[i][l]
    return p
def tangent_lift(p,w):
    a=dot(w,w);assert dot(p,w)==0
    q=mul(1/(1+a),add(mul(1-a,p),mul(2,w)))
    assert dot(q,q)==1;return q
def check_actual(P,V,pairs,eps,mode):
    D=(F(0),F(0),F(0),F(1));R=[]
    for i,(p,v) in enumerate(zip(P,V)):
        for sign in (-1,1):
            if mode=='cycle':w=add(mul(sign*eps,v),mul(eps*eps*(i+1),D))
            else:
                J=(-p[1],p[0],F(0),F(0))
                w=mul(sign,add(mul(eps,D),mul(eps*eps,J)))
            R.append(tangent_lift(p,w))
    assert len(set(R))==len(R)
    rows=[(F(1),*r) for r in R];assert rank_null(rows,5)[0]==5
    signs=0
    for i,j in pairs:
        ids={2*i,2*i+1,2*j,2*j+1};F4=[rows[t] for t in sorted(ids)]
        c=[(-1)**l*det([r[:l]+r[l+1:] for r in F4]) for l in range(5)]
        assert any(c)
        vals=[dot(c,r) for r in rows]
        assert all(vals[t]==0 for t in ids)
        outsiders=[vals[t] for t in range(len(rows)) if t not in ids]
        assert all(x>0 for x in outsiders) or all(x<0 for x in outsiders)
        signs+=len(outsiders)
    return dict(physical_labels=len(R),true_tetrahedra=len(pairs),strict_outsider_power_signs=signs,epsilon=str(eps))
def fpoint(p):return tuple(map(F,p))

def eye(D):return tuple(tuple(F(i==j) for j in range(D)) for i in range(D))
def tr(A):return tuple(zip(*A))
def mv(A,x):return tuple(dot(r,x) for r in A)
def mm(A,B):return tuple(tuple(dot(r,c) for c in tr(B)) for r in A)
def R(p,q):
    v=sub(q,p);a=dot(v,v)
    return tuple(tuple(F(i==j)-2*v[i]*v[j]/a for j in range(4)) for i in range(4))
Pstocks=[
[["0","-1","0","0"],["0","-36/61","-24/61","-43/61"],["4/25","8/25","16/25","-17/25"],["-2/19","-2/19","8/19","-17/19"],["9/10","-3/10","3/10","-1/10"]],
[["0","-4/9","4/9","-7/9"],["-8/45","-4/45","8/15","-37/45"],["12/29","16/29","0","-21/29"],["0","0","-4/5","-3/5"],["-6/11","0","-9/11","-2/11"],["-12/19","-9/19","6/19","-10/19"]],
[["8/9","0","4/9","-1/9"],["64/145","-8/145","64/145","-113/145"],["24/65","-16/65","-12/65","-57/65"],["32/289","8/289","128/289","-257/289"],["-32/33","-8/33","0","-1/33"],["0","0","-1","0"],["-12/85","-36/85","-36/85","-67/85"]],
[["288/385","-96/385","216/385","-97/385"],["216/2593","-1152/2593","192/2593","-2305/2593"],["-12/85","-24/85","24/85","-77/85"],["0","-2/7","6/7","-3/7"],["1/5","2/5","2/5","-4/5"],["-4/7","2/7","2/7","-5/7"],["-18/29","9/29","6/29","-20/29"],["-32/41","0","-24/41","-9/41"]]]
for Ps in Pstocks:
    P=list(map(fpoint,Ps));m=len(P);T=eye(4);s=(-1)**m
    assert rank_null([(1,*p) for p in P],5)[0]==5
    for i in range(m):T=mm(R(P[i],P[(i+1)%m]),T)
    r,N=rank_null([*[tuple(T[i][j]-s*F(i==j) for j in range(4)) for i in range(4)],P[0]],4)
    assert len(N)==1
    V=[N[0]]
    for i in range(m-1):V.append(mv(R(P[i],P[i+1]),V[-1]))
    assert mv(R(P[-1],P[0]),V[-1])==mul(s,V[0])
    assert len({dot(v,v) for v in V})==1
    E,stats=macro_graph(P,V);expect={tuple(sorted((i,(i+1)%m))) for i in range(m)}
    assert E==expect
    D=[rank_null([p,v],4)[1] for p,v in zip(P,V)];assert all(len(z)==2 for z in D)
    normals={}
    for i,j in sorted(E):
        r,N=rank_null([V[i],V[j],sub(P[i],P[j])],4);assert r==2 and rank_null([V[i],V[j]],4)[0]==2
        ab=strict2([tuple(dot(n,sub(P[i],P[k])) for n in N) for k in range(m) if k not in (i,j)])
        assert ab is not None;n=add(mul(ab[0],N[0]),mul(ab[1],N[1]));normals[i,j]=n
    rows=[]
    for (i,j),n in normals.items():
        a=[F(0)]*(2*m)
        for k in (0,1):a[2*i+k]=dot(n,D[i][k]);a[2*j+k]=-dot(n,D[j][k])
        rows.append(a)
    r,N=rank_null(rows,2*m)
    def shift(z):
        return [add(mul(z[2*i],D[i][0]),mul(z[2*i+1],D[i][1])) for i in range(m)]
    Wbank=list(map(shift,N));individual=0
    for i,j in E:
        assert any(rank_null([V[i],V[j],sub(W[i],W[j])],4)[0]==3 for W in Wbank);individual+=1
    random.seed(137+m)
    for trial in range(200):
        coef=[random.randrange(-5,6) for row in N];z=tuple(sum(a*row[k] for a,row in zip(coef,N)) for k in range(2*m))
        if all(dot(z,row)==0 for row in rows):
            W=shift(z)
            if all(rank_null([V[i],V[j],sub(W[i],W[j])],4)[0]==3 for i,j in E):break
    else:raise AssertionError('generic local shifts')
    for i in range(m):assert dot(W[i],P[i])==dot(W[i],V[i])==0
    assert all(dot(n,sub(W[i],W[j]))==0 for (i,j),n in normals.items())
    for k in range(4,200):
        eps=F(1,2**k);A=[tangent_lift(p,add(mul(sign*eps,v),mul(eps*eps,w))) for p,v,w in zip(P,V,W) for sign in (-1,1)]
        if len(set(A))!=len(A):continue
        AA=[(F(1),*p) for p in A]
        if rank_null(AA,5)[0]!=5:continue
        good=True;signs=0
        for i,j in E:
            ids={2*i,2*i+1,2*j,2*j+1};F4=[AA[t] for t in sorted(ids)]
            c=[(-1)**l*det([r[:l]+r[l+1:] for r in F4]) for l in range(5)]
            vals=[dot(c,r) for r in AA];outs=[vals[t] for t in range(len(AA)) if t not in ids]
            if not any(c) or not(all(x>0 for x in outs) or all(x<0 for x in outs)):good=False;break
            assert all(vals[t]==0 for t in ids);signs+=len(outs)
        if good:break
    else:raise AssertionError('no physical lift')
    print(json.dumps(dict(kind='actual_strict_cycle',macros=m,holonomy_axis_sign=s,macro_coplanar_pairs=stats['coplanar_pairs'],local_shift_linear_rank=r,nullspace_dimension=len(N),individual_nonzero_projected_shift_controls=individual,physical_labels=len(A),true_tetrahedra=len(E),strict_outsider_scores=signs,epsilon=str(eps)),sort_keys=True))
