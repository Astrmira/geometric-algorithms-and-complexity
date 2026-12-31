"""Sharp maximal repair stars, and true GP reverse-implication countercontrols."""
from pathlib import Path
import itertools as I,collections,json,random,math
from fractions import Fraction as F
from core import det,dot,mask
from verify import numsolve
D=Path(__file__).parent
C=I.combinations

def simplex(m):
    if m==0:return [()]
    V=[tuple(F(i==j)for i in range(m))for j in range(m)]
    if m==1:v=(F(-1),)
    else:
        a=4*(m-1);v=tuple([F(-4,1+a)]*(m-1)+[F(1-a,1+a)])
    assert dot(v,v)==1 and all(x<0 for x in v)
    return V+[v]

def lower(P,J):
    d=len(P[0]);X=[[1,*p]for p in P];q=[dot(p,p)for p in P]
    z=numsolve([X[i]for i in J],[q[i]for i in J]);assert z
    u,v=z;g=[v*q[i]-dot(u,X[i])for i in range(len(P))]
    assert all(g[i]==0 for i in J)
    return g,u,v

def guard(P,T,E):
    # Literal physical affine Radon support, oriented T high and E low.
    J=tuple(T)+tuple(E);A=[[1,*P[i]]for i in J]
    w=[(-1)**j*det(A[:j]+A[j+1:])for j in range(len(J))]
    assert all(w) and all(sum(t*r[j]for t,r in zip(w,A))==0 for j in range(len(A[0])))
    if w[0]<0:w=[-t for t in w]
    z=sum(t*dot(P[i],P[i])for t,i in zip(w,J));assert z>0 and all(x>0 for x in w[:len(T)])and all(x<0 for x in w[len(T):])
    return {'T':T,'F':E,'affine_cofactor_weights':w,'height_gap':z}

def make(d,k,augment):
    e=k-1;f=d-e
    T0=[tuple(2*x for x in p)+(F(0),)*f for p in simplex(e)]
    R0=[(F(0),)*e+p for p in simplex(f)]
    Q=T0+R0;S=2*10**6*math.lcm(*(x.denominator for p in Q for x in p));P=[[int(x*S)for x in p]for p in Q]
    r=len(R0);T=tuple(range(k));R=tuple(range(k,k+r));stats=collections.Counter()
    assert guard(P,T,R)
    oldstar=[tuple(sorted(set(T)-{i}|set(R)))for i in T]
    for J in oldstar:
        g,_,_=lower(P,J);assert all(g[i]>0 for i in range(len(P))if i not in J)
    if augment:
        assert f>=1
        rand=random.Random(32117+101*d+1009*k)
        for j in R:
            # Along the original repair direction at radius 3/2; choose distinct nearby
            # rational perturbation preserving every old strict facet and alternate guard.
            target=[v*3//2 for v in P[j]];E=tuple(i if i!=j else len(P)for i in R)
            while True:
                stats['gp_candidate_tries']+=1
                p=[a+rand.randrange(-S//10000,S//10000+1)for a in target]
                if p in P:continue
                if not all(det([[1,*q]for q in (*v,p)])for v in C(P,d)):continue
                if not all(det([[1,*q,dot(q,q)]for q in (*v,p)])for v in C(P,d+1)):continue
                P.append(p)
                try:
                    guard(P,T,E)
                    ok=all(all(g[i]>0 for i in range(len(P))if i not in J)for J in oldstar for g,*_ in [lower(P,J)])
                except AssertionError:ok=False
                if ok:break
                P.pop()
    for I0 in C(range(len(P)),d+1):
        assert det([[1,*P[i]]for i in I0]);stats['affine_gp_checks']+=1
    for I0 in C(range(len(P)),d+2):
        assert det([[1,*P[i],dot(P[i],P[i])]for i in I0]);stats['lifted_gp_checks']+=1
    remain=[i for i in range(len(P))if i not in R];star=[];supports=[]
    # All actual lower full simplices containing R, independent complete exact check.
    for E in C(remain,k-1):
        J=tuple(sorted(R+E));g,u,v=lower(P,J);stats['candidate_link_facets']+=1
        if all(g[i]>0 for i in range(len(P))if i not in J):
            star.append(J);supports.append(dict(labels=J,affine_numerator=u,denominator=v,strict_gaps=g))
    assert set(star)==set(oldstar)
    G=[guard(P,T,R)]
    if augment:
        for i in R:
            E=tuple(j if j!=i else i+len(R)for j in R)
            G.append(guard(P,T,E))
        assert not set.intersection(*(set(g['F'])for g in G))
    else:
        # With only d+2 points, the unique guard disappears on removing any R label:
        # direct actual trace witness on each restriction (interpolate +/- score).
        for i in R:
            I0=[j for j in range(len(P))if j!=i];y=[dot(P[j],P[j])+(1 if j in T else -1)for j in I0]
            a,b=numsolve([[1,*P[j]]for j in I0],y)
            assert all(dot(a,[1,*P[j]])-b*dot(P[j],P[j])==(b if j in T else -b)for j in I0);stats['actual_single_repair_witnesses']+=1
    return dict(d=d,k=k,augmented=augment,labels=len(P),target=T,repair_face=R,physical=P,scale=S,strict_supports=supports,obstructions=G,actual_repair_set=[]if augment else list(R),stats=dict(stats))

def main():
    O=[];tot=collections.Counter()
    for d in range(2,7):
        for k in range(2,d+2):
            for aug in ([False,True]if k<=d else [False]):
                z=make(d,k,aug);O.append(z);tot.update(z['stats']);tot['controls']+=1;tot['forward_sharp'if not aug else 'reverse_countercontrols']+=1
                print(d,k,aug,z['labels'],z['actual_repair_set'],z['stats'],flush=True)
    print('TOTAL',dict(tot),flush=True)
    (D/'sharp-replay.json').write_text(json.dumps(dict(total=dict(tot),controls=O),sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':main()
