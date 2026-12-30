from fractions import Fraction as F
from itertools import product,combinations
import random,json,collections
import sympy as sp
t=sp.symbols('t')
def small_variance(x):
    h=len(x);return h*sum(v*v for v in x)-sum(x)**2
def accept(d,H=4):
    x=[2]
    for v in d:x.append(x[-1]+v)
    n=len(d)+2
    for h in range(2,H+1):
        for i in range(h,n-h):
            if small_variance(x[i:i+h])!=small_variance(x[i-h:i]):return False
    return True
def period(d,p):return all(d[i]==d[i+p] for i in range(len(d)-p))
def predicted(d):
    a,b=abs(d[0]),abs(d[1])
    return 6 if a and b else (8 if a or b else 1)
def extend(d,n,p=None):
    p=p or predicted(d);return [d[i%p] for i in range(n-2)]
def curves(d):
    x=[F(2)];B=[F(3)];C=[F(-1)];gamma=F(7,5)
    for v in d:x.append(x[-1]+v)
    for u in x:B.append(B[-1]+u);C.append(C[-1]+u*u/3+gamma)
    return x,B,C
def norms(B,C,H=4):
    c=0
    for h in range(1,H+1):
        for i in range(h,len(B)-h):
            def nu(j):
                d=j-i;return F(2,3)*((B[j]-B[i])/d)**2-2*(C[j]-C[i])/d
            assert nu(i-h)==nu(i+h)
            c+=1
    return c
def residue_verify(d,p):
    # Extend finite periodic data to independently check residue polynomials.
    n=6*p+3;D=extend(d,n,p);x,B,C=curves(D)
    m=F(sum(D[:p]),p);u=[x[i]-m*i for i in range(p)]
    assert all(x[i]==m*i+u[i%p] for i in range(len(x)))
    bu=m/2;bv=sum(u)/p-m/2
    cu=m*m/9;cv=m*bv/3
    checks=0
    for r in range(p):
        J=list(range(r,n,p))
        # Anchor the residue's remaining constants from its first labels.
        bw=B[J[0]]-bu*J[0]**2-bv*J[0]
        V=[C[i]-cu*i**3-cv*i*i for i in J[:2]]
        cl=(V[1]-V[0])/p;cc=V[0]-cl*J[0]
        for i in J:
            assert B[i]==bu*i*i+bv*i+bw
            assert C[i]==cu*i**3+cv*i*i+cl*i+cc
            checks+=1
        assert cu==F(4,9)*bu*bu and cv==F(2,3)*bu*bv
    return checks
def enum():
    N=12;L=N-2;stat=collections.Counter();reprs={}
    for a,b in product(range(3),repeat=2):
        mag=[a,b]*(L//2)+([a] if L%2 else [])
        nz=[i for i,v in enumerate(mag) if v]
        for signs in product((-1,1),repeat=len(nz)):
            d=mag[:]
            for i,s in zip(nz,signs):d[i]*=s
            stat['banks']+=1
            if accept(d,3):
                stat['accepted_h2_h3']+=1
                if not accept(d,4):stat['h4_rejects']+=1
            if not accept(d,4):continue
            stat['accepted_h2_h3_h4']+=1;p=predicted(d);assert period(d,p)
            stat['period_bound_'+str(p)]+=1
            x,B,C=curves(d);stat['norm_equalities']+=norms(B,C)
            stat['residue_coeff_checks']+=residue_verify(d,p)
            # Find actual longer cyclic patterns also satisfying h<=4.
            E=extend(d,5*p+5,p)
            if accept(E,4):
                minimal=next(q for q in range(1,p+1) if p%q==0 and period(E,q))
                stat['minimal_period_'+str(minimal)]+=1
                if minimal not in reprs and minimal>1:reprs[minimal]=d[:p]
    return stat,reprs
def literal(B,C,offset):
    n=len(B);P=[sp.Poly(i*t**3+sp.Rational(B[i])*t*t+sp.Rational(C[i])*t+sp.Rational(offset[i]),t,domain=sp.QQ) for i in range(n)]
    for k in (24,48,96,160):
        Z=[];good=True
        for i,j in combinations(range(n),2):
            R=(P[i]-P[j]).intervals(eps=sp.Rational(1,2**k))
            if any(m!=1 for _,m in R):good=False;break
            Z += [(F(x),F(y)) for (x,y),m in R]
        if not good:return None
        Z=sorted(set(Z))
        if all(a[1]<b[0] for a,b in zip(Z,Z[1:])):break
    else:return None
    if Z:times=[Z[0][0]-1]+[(x[1]+y[0])/2 for x,y in zip(Z,Z[1:])]+[Z[-1][1]+1]
    else:times=[F(0)]
    words=[];vals=[]
    for t0 in times:
        W=[((i*t0+B[i])*t0+C[i])*t0+offset[i] for i in range(n)]
        assert len(set(W))==n
        i=max(range(n),key=lambda k:W[k]);words.append(i);vals.append(W)
    return words,vals,k
def compress(L):
    V=[]
    for i in L:
        if not V or V[-1]!=i:V.append(i)
    return V
def main():
    stat,reprs=enum();out=[];rng=random.Random(751291)
    # Positive alternating curvature, two period-8 nonzero/zero patterns,
    # plus every longer period discovered by exact enumeration.
    stocks={'both_positive':[1,2],'both_mixed':[1,-2],'zero_period4':[1,0,-1,0],'zero_period8':[1,0,1,0,-1,0,-1,0]}
    for p,d in reprs.items():stocks['replay_period_'+str(p)]=d[:p]
    for p,d in sorted(stocks.items()):
        for n in (20,26):
            D=extend(d,n,len(d));assert accept(D,4)
            x,B,C=curves(D);q=norms(B,C);assert q>0
            for _ in range(8):
                offset=[F(rng.randrange(-3000,3001),101) for i in B]
                r=literal(B,C,offset)
                if r:break
            else:raise ValueError('root separation')
            W,V,rp=r;RW=[]
            for j in range(len(d)):
                I=range(j,n,len(d));RW.append(compress([max(I,key=lambda i:row[i]) for row in V]))
            G=compress(W)
            out.append(dict(kind=p,period=len(d),pattern=d,n=n,norm_checks=q,root_power=rp,cells=len(W),global_word=G,residue_runs=[len(q) for q in RW],B=list(map(str,B)),C=list(map(str,C)),offsets=list(map(str,offset))))
    print(json.dumps(dict(summary=dict(stat),representative_periodic_patterns=reprs,stocks=out),separators=(',',':')),flush=True)
if __name__=='__main__':main()
