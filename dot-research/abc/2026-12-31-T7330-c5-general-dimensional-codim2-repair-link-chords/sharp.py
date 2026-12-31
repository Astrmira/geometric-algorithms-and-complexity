"""Actual rational GP sharp codimension-two repair chords in dimensions 2 through 6."""
from pathlib import Path
from fractions import Fraction as F
import itertools as I,collections,json,math,random
from core import det,dot,mask
from verify import check,numsolve
D=Path(__file__).parent
C=I.combinations
def simplex(m):
    if m==0:return [()], [F(1)]
    A=[tuple(F(i==j)for i in range(m))for j in range(m)]
    if m==1:v=(F(-1),)
    else:q=4*(m-1);v=tuple([F(-4,1+q)]*(m-1)+[F(1-q,1+q)])
    A.append(v);w=[-a for a in v]+[F(1)];z=sum(w);w=[a/z for a in w];assert all(sum(t*p[j]for t,p in zip(w,A))==0 for j in range(m))
    return A,w
def setup(d,v,boundary):
    s,w=simplex(d-2);R=[tuple(x/4 for x in a)+(F(0),F(0))for a in s]
    if boundary:t=[F(i+1,v+1)-F(1,2)for i in range(v)]
    else:t=[F(x,10007)for x in {4:[1081,12433,-92304,-8041],6:[719,6778,20624,-138756,-14760,-4848],8:[539,4791,11147,28399,-185148,-20886,-8976,-3521]}[v]]
    ring=[(F(0),)*(d-2)+((1-x*x)/(1+x*x),2*x/(1+x*x))for x in t]
    assert all(a[-2]*b[-1]-a[-1]*b[-2] for a,b in C(ring,2))
    assert all((b[-2]-a[-2])*(c[-1]-a[-1])-(b[-1]-a[-1])*(c[-2]-a[-2])>0 for a,b,c in C(ring,3))
    if not boundary:assert all(a[-2]*b[-1]-a[-1]*b[-2]>0 for a,b in zip(ring,ring[1:]+ring[:1]))
    else:assert all(p[-2]>0 for p in ring)
    return R+ring,w
def integral(P):
    S=math.lcm(*(x.denominator for p in P for x in p));return [[int(x*S)for x in p]for p in P],S
def guard(P,a,b,R,w):
    J=(a,b)+R+(w,);A=[[1,*P[i]]for i in J];q=[(-1)**j*det(A[:j]+A[j+1:])for j in range(len(J))]
    if not all(q):return None
    if q[0]<0:q=[-x for x in q]
    if not(q[1]>0 and all(x<0 for x in q[2:])):return None
    D0=sum(x*dot(P[i],P[i])for x,i in zip(q,J))
    if D0<=0:return None
    assert all(sum(x*r[j]for x,r in zip(q,A))==0 for j in range(len(A[0])))
    return dict(labels=J,weights=q,gap=D0)
def support(P,J):
    X=[[1,*p]for p in P];q=[dot(p,p)for p in P];z=numsolve([X[i]for i in J],[q[i]for i in J])
    if z is None:return None
    a,b=z;g=[b*q[i]-dot(a,X[i])for i in range(len(X))]
    if any(g[i]<=0 for i in range(len(X))if i not in J):return None
    return dict(labels=J,numerator=a,denominator=b,gaps=g)
def planar_pair(P,a,b,r):
    A=P[a][-2:];B=P[b][-2:];u=[F(x+y,2)for x,y in zip(A,B)];v=[B[1]-A[1],A[0]-B[0]];lo=None;hi=None
    for j in range(r,len(P)):
        if j in (a,b):continue
        p=P[j][-2:];z=[x-y for x,y in zip(p,A)];c=dot(p,p)-dot(A,A)-2*dot(u,z);d=-2*dot(v,z)
        if not d:
            if c<=0:return None
        elif d>0:lo=max(lo,F(-c,d))if lo is not None else F(-c,d)
        else:hi=min(hi,F(-c,d))if hi is not None else F(-c,d)
    if lo is not None and hi is not None:
        if lo>=hi:return None
        t=(lo+hi)/2
    elif lo is not None:t=lo+1
    elif hi is not None:t=hi-1
    else:t=F(0)
    c=[x+t*y for x,y in zip(u,v)];A0=dot(A,A)-2*dot(c,A);assert A0==dot(B,B)-2*dot(c,B)
    A1=min(dot(p[-2:],p[-2:])-2*dot(c,p[-2:])for i,p in enumerate(P)if i>=r and i not in (a,b));assert A1>A0
    L=[2*x for x in c];B=(A0+A1)/2
    assert all((dot(L,p[-2:])+B-dot(p[-2:],p[-2:]))*(1 if i in (a,b)else -1)>0 for i,p in enumerate(P)if i>=r)
    return L,B
def witnesses(P,R,weights,a,b,Z):
    d=len(P[0]);L,B=Z;r=len(R);out=[]
    for j in R:
        if d==2:
            assert B>0;A=L[:]
        else:
            H=dot(P[R[0]],P[R[0]]);base=B-H;w=weights[j];m=(abs(base)+1)*max(F(1),w/(1-w));vals=[-m if k!=j else m*(1-w)/w for k in R]
            W=[F(vals[i],P[i][i])for i in range(d-2)];assert all(dot(W,p[:d-2])==z for p,z in zip(P[:r],vals));A=W+L
        assert all((dot(A,p)+B-dot(p,p))*(1 if i in (a,b,j) else -1)>0 for i,p in enumerate(P))
        out.append(((a,b,j),A,B))
    return out
def make(d,v,boundary):
    P0,weights=setup(d,v,boundary);r=d-1;R=tuple(range(r));V=list(range(r,r+v));X,S=integral(P0)
    E={tuple(e)for e in zip(V,V[1:])}
    if not boundary:E.add((V[0],V[-1]))
    star=[R+e for e in sorted(E)];assert all(support(X,J)for J in star)
    G0={}
    for a,b in C(V,2):
        if (a,b) in E:continue
        w=next(w for w in V if w not in (a,b)and guard(X,a,b,R,w));G0[a,b]=w
    rng=random.Random(97139+1031*d+171*v+int(boundary));tr=0
    while True:
        tr+=1;eps=F(1,10**(6+tr//10));P=P0[:r]
        for p in P0[r:]:
            q=1+eps*rng.randrange(-100,101);P.append(tuple(q*x for x in p))
        X,S=integral(P);Y=[p[-2:]for p in X[r:]]
        if not all(det([[1,*q]for q in J])>0 for J in C(Y,3)):continue
        if not all(det([[1,*q,dot(q,q)]for q in J])for J in C(Y,4)):continue
        if not all(support(X,J)for J in star)or not all(guard(X,a,b,R,w)for (a,b),w in G0.items()):continue
        break
    H0={(a,b):c for a,b in C(V,2)if (c:=planar_pair(X,a,b,r)) is not None}
    assert len(H0)==2*v-3 and E<=set(H0);M=set(H0)-E;assert len(M)==v-3+boundary
    W=[w for a,b in sorted(M)for w in witnesses(X,R,weights,a,b,H0[a,b])]
    tr2=0
    while True:
        tr2+=1;Q=10**(5+tr2//10);P=[[x*Q for x in p]for p in X[:r]]+[[x*Q+rng.randrange(-1000,1001)for x in p]for p in X[r:]]
        if not all(det([[1,*P[i]]for i in J])for J in C(range(len(P)),d+1)):continue
        if not all(det([[1,*P[i],dot(P[i],P[i])]for i in J])for J in C(range(len(P)),d+2)):continue
        if boundary and not all(p[-2]>0 for p in P[r:]):continue
        if not all(support(P,J)for J in star)or not all(guard(P,a,b,R,w)for (a,b),w in G0.items()):continue
        if not all(all((dot([x*Q for x in A],p)+B*Q*Q-dot(p,p))*(1 if i in T else -1)>0 for i,p in enumerate(P))for T,A,B in W):continue
        break
    S0=check(P,('boundary' if boundary else 'interior')+f'-d{d}-v{v}',core=R)
    assert set(tuple(z['pair'])for z in S0['design']['pairs'])==M and S0['design']['boundary']==boundary
    return dict(d=d,v=v,boundary=boundary,physical=P,scale=S*Q,weights=list(map(str,weights)),planar_trials=tr,GP_trials=tr2,star=[support(P,J)for J in star],guards=[guard(P,a,b,R,w)for (a,b),w in sorted(G0.items())],repair_scores=[dict(T=T,score=[str(x*Q)for x in A]+[str(B*Q*Q),'-1'])for T,A,B in W],result=S0)
def main():
    O=[];S=collections.Counter()
    for d in (2,4,5,6):
        for v in ((4,6,8)if d<=5 else (4,6)):
            for b in (False,True):
                z=make(d,v,b);S.update(z['result']['stats']);S['controls']+=1;O.append(z)
    print('TOTAL',dict(S),flush=True)
    (D/'replay.json').write_text(json.dumps(dict(total=dict(S),controls=O),sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':main()
