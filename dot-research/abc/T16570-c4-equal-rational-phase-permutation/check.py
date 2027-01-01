from fractions import Fraction as F
from itertools import combinations, product
from math import gcd, lcm, prod
import json

S=(0,3,5,7); narrow={0,2,3,4,5}
tab=((5,8,10),(1,3,0),(6,9,4),(7,2,11))
def val(j,a):
    q,r=divmod(j,4)
    return tab[r][a]+12*q
def diff(j,a):
    return (val(j,a+1) if a<2 else val(j+1,0))-val(j,a)
for j in range(-32,33):
    assert diff(j,1)-diff(j-1,2)+diff(j-1,1)-diff(j+1,0)+diff(j+1,1)==0
assert sorted(sum(tab,()))==list(range(12))

def starts(gaps,o,m0):
    x=[F(o)]
    for g in gaps: x.append(x[-1]+g)
    ys=[sum(x[7*j+a+s] for s in S)/4 for j in range(m0) for a in (0,2,4)]
    ws=[sum(gaps[7*j+a+s] for s in S)/4 for j in range(m0) for a in (0,2,4)]
    return ys,ws

def exact_group(m0,delta,G,o,H,Q,offset):
    n=m0+2
    base=[delta if t%7 in narrow else G for t in range(7*n)]
    ref=[delta if t%7 in narrow or t%7==1 else -3*delta for t in range(7*n)]
    y0,_=starts(ref,0,m0)
    ro=-y0[0]
    yr,_=starts(ref,ro,m0)
    assert yr==[delta*h for h in range(3*m0)]
    perm=[]
    for j in range(n):
        a=4*(diff(j,0)-diff(j,1))
        b=4*(diff(j-1,2)-diff(j-1,1))
        perm.extend(F(0) if t in narrow else F(a if t==1 else b) for t in range(7))
    yp,_=starts(perm,0,m0)
    po=F(val(0,0))-yp[0]
    target=[F(Q*(offset+val(j,a))) for j in range(m0) for a in range(3)]
    ycheck,_=starts(perm,po,m0)
    assert ycheck==[F(val(j,a)) for j in range(m0) for a in range(3)]
    def red(t):
        x=(t+2*H)%(4*H)-2*H
        assert -2*H<=x<2*H
        return x
    new=[b if i%7 in narrow else b+red(Q*p-(b-r)) for i,(b,p,r) in enumerate(zip(base,perm,ref))]
    no=o+red(Q*(po+offset)-(o-ro))
    Y,W=starts(new,no,m0)
    Z=[y-delta*h for h,y in enumerate(Y)]
    assert all(z.denominator==1 and (z-t)%H==0 for z,t in zip(Z,target))
    assert all(w==delta for w in W)
    assert all(g==delta if t%7 in narrow else g>delta and abs(g-G)<=2*H for t,g in enumerate(new))
    return new,no,[int(z) for z in Z],Y

def crt(a,m,b,n):
    assert gcd(m,n)==1
    return (a+m*((b-a)*pow(m,-1,n)%n))%(m*n),m*n
def primes(start,count):
    ans=[]
    x=start
    while len(ans)<count:
        if all(x%j for j in range(2,1+int(x**.5))):ans.append(x)
        x+=1
    return ans

stats={"compatibility_periods":65,"group_checks":0,"site_gaps":0,"selected_phases":0,"tuples":0,"safe_phase_choices":0,"full_physical_intervals":0,"one_grid_neighbors":0,"larger_grid_neighbors":0}
# Independent rational image controls.
for m0 in (4,8,12,20):
    for H in (7,23,97,812):
        for a in range(6):
            delta=F(3*a+7,13)
            G=F(100*H+31,3)
            new,no,Z,Y=exact_group(m0,delta,G,F(71*a-28,9),H,19*a-23,3*m0*a)
            stats["group_checks"]+=1;stats["site_gaps"]+=len(new);stats["selected_phases"]+=len(Z)

# Physical bank test. Artificial P_J=P_k congruent 1 mod every B;
# these finite block steps isolate new phase composition, not asymptotic block optimization.
for d,r,ng,start in ((2,3,4,113),(2,4,5,157),(3,4,4,293),(4,4,4,467)):
    tuples=list(combinations(range(r),d))
    B=dict(zip(tuples,primes(start,len(tuples))))
    prodB=prod(B.values())
    ps=[1+prodB**(2*i+1)*10**(6*i+1) for i in range(r)]
    P={J:ps[J[-1]] for J in tuples}
    # δ_i=(1−γ)P_i; extremely strong hierarchy.
    gam=F(1,10000)
    delta=[(1-gam)*p for p in ps]
    for J in tuples:
        k=J[-1]; p=P[J]; e=p-delta[k]
        assert p%B[J]==1 and gam*p/2<e<2*gam*p
        # avoid accidental equality of e=γp (strict bounds still hold)
        assert sum(delta[i]*13 for i in J[:-1])<e/4
    m0=4; v=3*m0; H0=v-1
    s=[v*ng]*r
    bank=[]; prevT=1
    for i in range(r):
        inc=[J for J in tuples if i in J]
        A=lcm(*(P[J] for J in inc))
        Q,H=0,A
        for J in inc:
            R=prod(s[j] for j in J if j<i)
            Q,H=crt(Q,H,R,B[J])
        Ablock=lcm(*(P[J]*B[J] for J in inc))
        # ng groups each 42 gaps, +ng positive connector gaps.
        L=ng*(7*(m0+2)+1)
        N=ng*5*(m0+2); nb=L-N
        # G huge and T superincreasing for disjoint block sums 0,1.
        T=Ablock*(1+(1000*H*L+100*int(delta[i])*L+4*prevT)//Ablock)
        G=(F(T)-N*delta[i])/nb
        assert G>4*H+delta[i]
        groups=[]; origin=F(0); phase=[]
        for g in range(ng):
            gaps,no,Z,Y=exact_group(m0,delta[i],G,origin,H,Q,v*g)
            groups.append((gaps,no))
            for h in range(v):
                phase.append((Z[h],Y[h],h,v*g+val(h//3,h%3)))
            origin += sum(delta[i] if t%7 in narrow else G for t in range(7*(m0+2)))+G
            stats["group_checks"]+=1; stats["site_gaps"]+=len(gaps); stats["selected_phases"]+=len(Z)
        assert origin==T
        actual=[]
        for g,(gaps,no) in enumerate(groups):
            nxt=groups[g+1][1] if g+1<ng else groups[0][1]+T
            conn=nxt-no-sum(gaps)
            assert conn>delta[i]
            actual.extend(gaps+[conn])
        assert len(actual)==L and sum(actual)==T and min(actual)==delta[i]
        # Recompute every selected guard using full physical block coordinates.
        x=[groups[0][1]]
        for g in actual:x.append(x[-1]+g)
        for g in range(ng):
            for h in range(v):
                j,a=divmod(h,3); idx=g*(7*(m0+2)+1)+7*j+(0,2,4)[a]
                y=sum(x[idx+t] for t in S)/4; w=sum(actual[idx+t] for t in S)/4
                assert y==phase[g*v+h][1] and w==delta[i]
        assert T>sum(t for t,_ in bank)
        bank.append((T,phase));prevT=T
    for J in tuples:
        k=J[-1]; b=B[J]; p=P[J]
        R=prod(s[i] for i in J[:-1]); rs=R*s[k]
        maps={i:{a:(z,y,h,a) for z,y,h,a in bank[i][1]} for i in J}
        assert all(len(maps[i])==s[i] for i in J)
        safe=[]
        for a in range(s[k]):
            z,y,h,_=maps[k][a]
            for t in range(max(R*a+H0+1,1),min(R*(a+1)-2,min(rs,b)-2)+1):
                lower=t-R*a-h
                assert 0<=lower<R
                picks=[]
                for i in J[:-1]:
                    lower,di=divmod(lower,s[i])
                    picks.append(maps[i][di])
                assert lower==0
                picks.append(maps[k][a])
                W=sum(x[0] for x in picks)+p*h
                Y=sum(x[1] for x in picks)
                assert W%p==0 and W%b==t
                safe.append((t,W,Y,h))
        assert len(safe)>=min(rs,b)-(H0+3)*s[k]-2
        assert len({t for t,_,_,_ in safe})==len(safe)
        assert all(1<=t<=b-2 for t,_,_,_ in safe)
        full=[]
        for t,W,Y,h in safe:
            for bits in product(range(2),repeat=d):
                shift=sum(u*bank[i][0] for i,u in zip(J,bits))
                full.append((W+shift,Y+shift,h))
        full.sort()
        width=sum(delta[i] for i in J)
        for (w,y,h),(ww,yy,hh) in zip(full,full[1:]):
            assert ww>w and (ww-w)%p==0
            if ww-w==p:
                assert h==hh
                stats["one_grid_neighbors"]+=1
            else:stats["larger_grid_neighbors"]+=1
            assert yy-y>width
        stats["tuples"]+=1;stats["safe_phase_choices"]+=len(safe);stats["full_physical_intervals"]+=len(full)

# Exhaustive adversarial integer spacing test, independent of physical bank block sizes.
for b in (97,127,191,389):
    p=1+100*b; gam=F(1,100); e=gam*p; dk=p-e; dl=e/100
    # Every W multiple of p; adjacent mod b classes only same high digit.
    for deltaW in (p,2*p,3*p):
        for h,hh,lo,lolo in product(range(12),range(12),range(12),range(12)):
            if deltaW==p and h!=hh:continue
            y= -e*h+dl*lo
            yy=deltaW-e*hh+dl*lolo
            assert yy-y>dk+dl
            if deltaW==p:stats["one_grid_neighbors"]+=1
            else:stats["larger_grid_neighbors"]+=1
print(json.dumps(stats,sort_keys=True))
