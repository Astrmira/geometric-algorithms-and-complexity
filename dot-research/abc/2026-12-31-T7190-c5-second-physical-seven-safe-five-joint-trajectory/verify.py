"""Exact complete joint affine trajectories in actual 3D Euclidean geometry."""
from pathlib import Path
from fractions import Fraction as F
from functools import lru_cache
from core import det,dot,mask
from base import direct_rays,affine_catalogue,blocked_table,subs
import itertools as I,collections,math,json,time
D=Path(__file__).parent
C=I.combinations

def trim(a):
    a=list(a)
    while len(a)>1 and not a[-1]:a.pop()
    return a

def prim(a):
    a=trim(a);q=math.lcm(*(F(x).denominator for x in a));a=[int(x*q)for x in a];g=math.gcd(*a)
    return tuple(x//g for x in a)if g else (0,)

def deriv(a):return prim([i*x for i,x in enumerate(a)if i]or [0])

def divrem(a,b):
    a=list(map(F,a));b=list(map(F,b));q=[F(0)]*max(1,(len(a)-len(b)+1));assert any(b)
    while any(a) and len(a)>=len(b):
        t=len(a)-len(b);c=a[-1]/b[-1];q[t]=c
        for i,x in enumerate(b):a[t+i]-=c*x
        a=trim(a)
    return q,a

@lru_cache(None)
def gcdpoly(a,b):
    while any(b):a,b=b,prim(divrem(a,b)[1])
    return prim(a)

@lru_cache(None)
def squarefree(a):
    g=gcdpoly(a,deriv(a))
    q,r=divrem(a,g);assert not any(r)
    return prim(q)

@lru_cache(None)
def sturm(a):
    if len(a)==1:return (a,)
    seq=[a,deriv(a)]
    while True:
        q,r=divrem(seq[-2],seq[-1]);r=prim([-x for x in r])
        if not any(r):break
        seq.append(r)
    return tuple(seq)

def sgn(a,t):
    # Exact sign of polynomial at rational t; denominator is positive.
    p=t.numerator;q=t.denominator;v=a[-1];a0=q
    for x in a[-2::-1]:
        v=v*p+x*a0;a0*=q
    return (v>0)-(v<0)

def variation(S,t):
    a=[sgn(p,t)for p in S];a=[x for x in a if x]
    return sum(x!=y for x,y in zip(a,a[1:]))

def count(g,a,b):
    if a>=b:return 0
    S=sturm(g);return variation(S,a)-variation(S,b)

def poly(P,V,J,k):
    # Column-multilinearity: constant unit column, three linear coordinate columns,
    # one norm-square quadratic column. Exact integer coefficients.
    r=[0]*(4 if k==4 else 6)
    for m in range(8):
        for l in range(3 if k==5 else 1):
            A=[]
            for i in J:
                a=[1]+[V[i][j]if m>>j&1 else P[i][j]for j in range(3)]
                if k==5:a.append((dot(P[i],P[i]),2*dot(P[i],V[i]),dot(V[i],V[i]))[l])
                A.append(a)
            r[m.bit_count()+l]+=det(A)
    return prim(r)

class Root:
    def __init__(self,g,a,b,j):
        self.g=g;self.a=a;self.b=b;self.ids=[j]
        assert count(g,a,b)==1
    def refine(self):
        m=(self.a+self.b)/2
        if count(self.g,self.a,m):self.b=m
        else:self.a=m
    def record(self):
        return dict(poly=self.g,lo=str(self.a),hi=str(self.b),ids=sorted(self.ids))

def isolate(g,j):
    a,b=F(0),F(1);c=count(g,a,b);out=[];Q=[(a,b,c)]
    assert 0<=c<=len(g)-1
    while Q:
        a,b,c=Q.pop()
        if not c:continue
        if c==1 and b-a<=F(1,1<<24):
            out.append(Root(g,a,b,j));continue
        m=(a+b)/2;n=count(g,a,m);assert 0<=n<=c
        Q.extend([(m,b,c-n),(a,m,n)])
    return out

def ordered(roots):
    # Overlapping dyadic isolators are either copies of the same exact algebraic
    # root (gcd has a root in their intersection) or distinct and refine apart.
    roots.sort(key=lambda r:r.a);out=[];stat=collections.Counter()
    while roots:
        r=roots.pop(0)
        while roots and roots[0].a<=r.b:
            s=roots[0]
            a=max(r.a,s.a);b=min(r.b,s.b)
            g=gcdpoly(r.g,s.g)
            if a<b and len(g)>1 and count(squarefree(g),a,b):
                r.g=squarefree(g);r.a=a;r.b=b;r.ids+=s.ids;roots.pop(0);stat['simultaneous_merges']+=1
                assert count(r.g,r.a,r.b)==1
            else:
                r.refine();s.refine();stat['isolator_refinements']+=2
                roots.sort(key=lambda z:z.a)
                if roots[0].a<r.a:
                    roots.append(r);roots.sort(key=lambda z:z.a);r=roots.pop(0)
        out.append(r)
    if out:
        while out[0].a==0:out[0].refine();stat['isolator_refinements']+=1
        while out[-1].b==1:out[-1].refine();stat['isolator_refinements']+=1
    assert all(a.b<b.a for a,b in zip(out,out[1:]))
    return out,stat

def triplecat(n,A4,A5,coeff,t):
    index={J:i for i,J in enumerate(A4)};s4=[sgn(coeff[i],t)for i in range(len(A4))];s5=[sgn(coeff[len(A4)+i],t)for i in range(len(A5))]
    assert all(s4) and all(s5)
    bad=collections.Counter();M=(1<<n)-1
    for J,h in zip(A5,s5):
        p=mask(x for j,x in enumerate(J)if s4[index[J[:j]+J[j+1:]]]*h*(-1)**j>0)
        k=p.bit_count()
        assert 2<=k<=4
        if k==2:
            for i in range(n):
                if i not in J:bad[p|(1<<i)]+=1
        elif k==3:bad[p]+=1
    T={mask(J)for J in C(range(n),3)if not bad[mask(J)]}
    H=[mask(J)for J in A5 if all(mask(x)not in T for x in C(J,3))]
    return T,H

def actual(P,V,t):
    b=t.denominator;a=t.numerator
    return [[b*u+a*v for u,v in zip(p,q)]for p,q in zip(P,V)]

def run_path(P,Q,name):
    n=len(P);V=[[b-a for a,b in zip(p,q)]for p,q in zip(P,Q)]
    for i,j in C(range(n),2):
        a=[x-y for x,y in zip(P[i],P[j])];b=[x-y for x,y in zip(V[i],V[j])];assert any(a)
        m=next((k for k,x in enumerate(b)if x),None)
        if m is not None:
            t=F(-a[m],b[m]);assert not (0<=t<=1 and all(x+t*y==0 for x,y in zip(a,b)))
    A4=list(C(range(n),4));A5=list(C(range(n),5));coef=[];roots=[];stats=collections.Counter()
    for k,J0 in [(4,A4),(5,A5)]:
        for J in J0:
            f=poly(P,V,J,k);j=len(coef);coef.append(f)
            assert sgn(f,F(0)) and sgn(f,F(1));stats['polynomials']+=1
            stats['degree'+str(len(f)-1)]+=1
            # Bernstein sign exclusion on [0,1] (power-to-Bernstein positive denominator).
            d=len(f)-1;B=[sum(F(f[i]*math.comb(j0,i),math.comb(d,i))for i in range(j0+1))for j0 in range(d+1)]
            if all(x>0 for x in B)or all(x<0 for x in B):stats['Bernstein_no_root']+=1;continue
            g=squarefree(f);z=isolate(g,j);roots.extend(z)
            if z:stats['root_polynomials']+=1
            stats['individual_roots']+=len(z)
    R,s=ordered(roots);stats.update(s);stats['distinct_walls']=len(R);print(name,'roots',dict(stats),flush=True)
    # Complete all GP relative-open intervals; endpoints are GP. At algebraic
    # events strict traces can only be lost relative to either adjacent interval,
    # by persistence of a strict witness, so safe-five minima are attained here.
    bounds=[(F(0),R[0].a)]if R else [(F(0),F(1))]
    if R:bounds += [(a.b,b.a)for a,b in zip(R,R[1:])]+[(R[-1].b,F(1))]
    samples=[F(0)]+[(a+b)/2 for a,b in bounds]+[F(1)]
    result=[];least=999999;chosen=[]
    for t in samples:
        T,H=triplecat(n,A4,A5,coef,t)
        result.append(dict(t=str(t),triples=len(T),safe_fives=H))
        if len(H)<least:least=len(H);chosen=[(t,T,H)]
        elif len(H)==least:chosen.append((t,T,H))
    # Independently physical strict score ray and direct Radon catalogues at the
    # two endpoints and every minimum interval representative.
    check={F(0),F(1)}|{t for t,*_ in chosen};checks=[]
    for t in sorted(check):
        X=actual(P,V,t);T,H=triplecat(n,A4,A5,coef,t)
        ar,sc,nr=direct_rays(X);C0,cn,z=affine_catalogue(X);b,na=blocked_table(C0,n)
        assert all(bool(b[i])!=ar[i]for i in range(len(b)))
        Ts={t0 for t0 in range(len(ar))if ar[t0]and t0.bit_count()==3};assert T==Ts
        stats['independent_actual_score_comparisons']+=sc
        checks.append(dict(t=str(t),triples=len(T),safe=len(H),score_checks=sc,affine_circuits=cn))
    print(name,'minimum',least,'open intervals',len(R)+1,'minimum samples',len(chosen),'checks',len(checks),flush=True)
    return dict(name=name,stats=dict(stats),walls=[r.record()for r in R],intervals=result,minimum_safe_fives=least,independent_controls=checks,best_sample=str(chosen[0][0]),physical_best=actual(P,V,chosen[0][0]))

def main():
    s=json.load(open(D/'input.json'));out=[]
    for a,b in s['paths']:out.append(run_path(s['stocks'][a],s['stocks'][b],a+'->'+b))
    (D/'replay.json').write_text(json.dumps(out,sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':main()
