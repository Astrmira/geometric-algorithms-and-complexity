"""Physically sharp v-3 interior and v-2 boundary two-repair chord counts."""
from pathlib import Path
from fractions import Fraction as F
import itertools as I,json,math,random,collections
from core import det,dot,mask
from star import numsolve
from verify import check
D=Path(__file__).parent
C=I.combinations

def integral(P):
    S=math.lcm(*(x.denominator for p in P for x in p));return [[int(x*S)for x in p]for p in P],S

def ring(v,boundary):
    if boundary:t=[F(i+1,v+1)-F(1,2)for i in range(v)]
    else:
        t=[F(x,10007)for x in {4: [1081, 12433, -92304, -8041], 5: [864, 8679, 43151, -23623, -6018], 6: [719, 6778, 20624, -138756, -14760, -4848], 8: [539, 4791, 11147, 28399, -185148, -20886, -8976, -3521], 10: [431, 3735, 7951, 15101, 36015, -231516, -26795, -12588, -6626, -2776], 14: [308, 2610, 5204, 8497, 13373, 22529, 51049, -324221, -38343, -19234, -11781, -7485, -4442, -1958]}[v]]
    Q=[[(1-x*x)/(1+x*x),2*x/(1+x*x),F(0)]for x in t]
    assert len(set(map(tuple,Q)))==v
    assert all(a[0]*b[1]-a[1]*b[0] for a,b in C(Q,2))
    assert all((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0 for a,b,c in C(Q,3))
    if boundary:assert all(p[0]>0 for p in Q)
    else:assert all(a[0]*b[1]-a[1]*b[0]>0 for a,b in zip(Q,Q[1:]+Q[:1]))
    return [[F(0),F(0),F(1,4)],[F(0),F(0),F(-1,4)]]+Q

def guard(P,a,b,w):
    J=(a,b,0,1,w);A=[[1,*P[i]]for i in J];s=[(-1)**k*det(A[:k]+A[k+1:])for k in range(5)]
    if not all(s):return None
    if s[0]<0:s=[-x for x in s]
    if not(s[1]>0 and all(x<0 for x in s[2:])):return None
    d=sum(x*dot(P[i],P[i])for x,i in zip(s,J))
    if d<=0:return None
    assert all(sum(x*r[j]for x,r in zip(s,A))==0 for j in range(4))
    return dict(labels=J,weights=s,height_gap=d)

def support(P,J):
    A=[[1,*P[i]]for i in J];b=[dot(P[i],P[i])for i in J];Z=numsolve(A,b)
    if Z is None:return None
    u,z=Z;g=[z*dot(p,p)-dot(u,[1,*p])for p in P]
    if any(g[i]<=0 for i in range(len(P))if i not in J):return None
    return dict(labels=J,numerator=u,denominator=z,gaps=g)

def planar_pair(P,a,b):
    A=P[a][:2];B=P[b][:2];u=[F(x+y,2)for x,y in zip(A,B)];v=[B[1]-A[1],A[0]-B[0]];assert any(v)
    lo=None;hi=None
    for j in range(2,len(P)):
        if j in (a,b):continue
        p=P[j][:2];r=[x-y for x,y in zip(p,A)];c=dot(p,p)-dot(A,A)-2*dot(u,r);d=-2*dot(v,r)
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
    c=[x+t*y for x,y in zip(u,v)]
    m0=dot(A,A)-2*dot(c,A);assert m0==dot(B,B)-2*dot(c,B)
    m1=min(dot(P[i][:2],P[i][:2])-2*dot(c,P[i][:2])for i in range(2,len(P))if i not in (a,b));assert m1>m0
    L=[2*x for x in c];k=(m0+m1)/2;assert all((dot(L,p[:2])+k-dot(p[:2],p[:2]))*(1 if i in (a,b) else -1)>0 for i,p in enumerate(P)if i>=2)
    return L,k

def balls(P,a,b,Z):
    L,B=Z;h=P[0][2];assert h==-P[1][2] and h>0
    z=F(abs(B-h*h)+1,h);out=[]
    for r in (0,1):
        w=L+[z if r==0 else -z];T=(a,b,r)
        assert all((dot(w,p)+B-dot(p,p))*(1 if i in T else -1)>0 for i,p in enumerate(P))
        out.append((T,w,B))
    return out

def make(v,boundary):
    P0=ring(v,boundary);X,S0=integral(P0);seq=list(range(2,v+2));E=set(zip(seq,seq[1:]));E={tuple(sorted(e))for e in E}
    if not boundary:E.add((2,v+1))
    star=[(0,1,*e)for e in sorted(E)];assert all(support(X,J)for J in star)
    guards={}
    for a,b in C(seq,2):
        if (a,b)in E:continue
        w=next(i for i in seq if i not in (a,b)and guard(X,a,b,i) is not None);guards[a,b]=w
    # Generic tiny planar radial perturbation, holding x,y fixed.
    rng=random.Random(87219+1009*v+int(boundary));attempt=0
    while True:
        attempt+=1;eps=F(1,10**(6+attempt//10))
        P=P0[:2]
        for p in P0[2:]:
            a=1+eps*rng.randrange(-100,101);P.append([a*x for x in p])
        X,S=integral(P)
        planar=[p[:2]for p in X[2:]]
        if not all(det([[1,*p]for p in q])>0 for q in C(planar,3)):continue
        if not all(det([[1,*p,dot(p,p)]for p in q]) for q in C(planar,4)):continue
        if not all(support(X,J)for J in star):continue
        if not all(guard(X,a,b,w)for (a,b),w in guards.items()):continue
        break
    D0={}
    for a,b in C(seq,2):
        c=planar_pair(X,a,b)
        if c is not None:D0[a,b]=c
    assert len(D0)==2*v-3 and E<=set(D0)
    H0=set(D0)-E;assert len(H0)==v-3+boundary
    W=[]
    for a,b in sorted(H0):W.extend(balls(X,a,b,D0[a,b]))
    # Simultaneous true three-dimensional GP jitter. Scale copies of planar
    # positions by H; all original score normals/constant scale by H/H².
    tries=0
    while True:
        tries+=1;H=10**(5+tries//10);Y=[[x*H for x in p]for p in X[:2]]+[[x*H+rng.randrange(-1000,1001)for x in p]for p in X[2:]]
        if not all(det([[1,*Y[i]]for i in Q])for Q in C(range(len(Y)),4)):continue
        if not all(det([[1,*Y[i],dot(Y[i],Y[i])]for i in Q])for Q in C(range(len(Y)),5)):continue
        if boundary and not all(p[0]>0 for p in Y[2:]):continue
        if not all(support(Y,J)for J in star):continue
        if not all(guard(Y,a,b,w)for (a,b),w in guards.items()):continue
        if not all(all((dot([x*H for x in w],p)+B*H*H-dot(p,p))*(1 if i in T else -1)>0 for i,p in enumerate(Y))for T,w,B in W):continue
        break
    result=check(Y,('boundary' if boundary else 'interior')+'-v'+str(v),design=(0,1));z=result['design'];assert z['boundary']==boundary and set(map(tuple,z['missing_pairs']))==H0
    # Explicit all requested two-repair strict scores, original strict star, and lower guards.
    A=[dict(target=T,score=[str(x*H)for x in w]+[str(B*H*H),'-1'])for T,w,B in W]
    return dict(v=v,boundary=boundary,physical=Y,scale=S*H,planar_radial_trials=attempt,gp_trials=tries,known_star=[support(Y,J)for J in star],all_lower_pair_guards=[guard(Y,a,b,w)for (a,b),w in sorted(guards.items())],actual_repair_scores=A,planar_pair_edges=sorted(D0),actual=result)
def main():
    out=[];total=collections.Counter()
    for v in (4,5,6,8,10,14):
        for boundary in (False,True):
            z=make(v,boundary);out.append(z);total.update(z['actual']['stats']);total['controls']+=1
    print('TOTAL',dict(total),flush=True)
    (D/'sharp-replay.json').write_text(json.dumps(dict(total=dict(total),controls=out),sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':main()
