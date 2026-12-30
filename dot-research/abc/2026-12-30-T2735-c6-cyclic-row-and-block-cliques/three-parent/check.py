from fractions import Fraction as F
from itertools import combinations
import json
from math import ceil
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def chord(B,H,i,j):return (H[j]-H[i])/(B[j]-B[i])
def gaps(B,H,i,j):
    x=chord(B,H,i,j)
    return [H[k]-H[i]-x*(B[k]-B[i]) for k in range(len(B)) if k not in (i,j)]
def solve3(A,b):
    M=[list(row)+[v] for row,v in zip(A,b)]
    for i in range(3):
        j=next((j for j in range(i,3) if M[j][i]),None)
        if j is None:return None
        M[i],M[j]=M[j],M[i]
        a=M[i][i];M[i]=[x/a for x in M[i]]
        for j in range(3):
            if j!=i:
                a=M[j][i];M[j]=[x-a*y for x,y in zip(M[j],M[i])]
    return tuple(M[i][-1] for i in range(3))
def sphere(U,v):
    q=dot(v,v);return tuple(((1-q)*a+2*b)/(1+q) for a,b in zip(U,v))
A=(-F(3,5),F(4,5),F(0),F(0)); C=(F(3,5),F(4,5),F(0),F(0))
B0=(F(0),F(1),F(0),F(0)); D=(F(0),F(0),-F(1),F(0)); E=(F(0),F(0),-F(4,5),F(3,5))
def make(w):
    M=128*(w+1)**2;b=[F(M**i) for i in range(w)];T=[F(i+1,w+1) for i in range(w)];d=F(1,4*(w+1))
    def h(t):return [x*x*(t-y)**2 for x,y in zip(b,T)]
    pts=[];bisect=0
    for i,j in combinations(range(w),2):
        lo,hi=T[j]-d,T[j]
        def val(t):
            H=h(t);return H[j]-H[i]-4*b[i]*(b[j]-b[i])
        assert val(lo)>0>val(hi)
        for _ in range(300):
            tau=(lo+hi)/2;bisect+=1;H=h(tau)
            if all(x>0 for x in gaps(b,H,i,j)) and tau not in [t for t,_,_ in pts]:
                pts.append((tau,i,j));break
            if val(tau)>0:lo=tau
            else:hi=tau
        else:raise AssertionError('local chord')
    pts.sort()
    R=3*b[-1];B=[g*R+x for g in range(w) for x in b]
    breaks=[(B[g*w-1]+B[g*w])/2 for g in range(1,w)]
    phi=[sum(max(F(0),x-y) for y in breaks) for x in B]
    zbase=[b[i]**2*T[i]**2 for g in range(w) for i in range(w)]
    ws=[2*b[i]**2*T[i] for g in range(w) for i in range(w)]
    def H0(t,Y):return [x*x*Y+z-a*t for x,z,a in zip(B,zbase,ws)]
    K=F(1)
    for tau,i,j in pts:
        H=H0(tau,tau*tau)
        for g in range(w):
            a,c=g*w+i,g*w+j;x=chord(B,H,a,c)
            for k in range(w*w):
                if k//w==g:continue
                dg=phi[k]-phi[a]-g*(B[k]-B[a]);assert dg>0
                v=H[k]-H[a]-x*(B[k]-B[a]);K=max(K,1-v/dg)
    K=F(ceil(K))
    zs=[-z-K*f for z,f in zip(zbase,phi)]
    def H(t,Y):return [x*x*Y-z-a*t for x,z,a in zip(B,zs,ws)]
    windows=[];window_halves=0
    for idx,(tau,i,j) in enumerate(pts):
        prev=pts[idx-1][0] if idx else F(0)
        nxt=pts[idx+1][0] if idx+1<len(pts) else F(1)
        d=min(tau-prev,nxt-tau)/8
        while True:
            l,r=tau-d,tau+d
            if all(all(gap>0 for gap in gaps(B,H(t,t*t),g*w+i,g*w+j)) for t in (l,r) for g in range(w)):break
            d/=2;window_halves+=1
        windows.append((l,r,i,j))
    ts=[F(0)]+[t for l,r,i,j in windows for t in (l,r)]+[F(1)]
    slopes=[chord(B,H(t,t*t),g*w+i,g*w+j) for l,r,i,j in windows for t in (l,r) for g in range(w)]
    low,high=min(slopes)-1,max(slopes)+1
    xs=[low]+[x for _ in windows for x in (low,high)]+[low]
    ys=[t*t for t in ts]
    ls=len(ts)-1
    def affine(y):
        return [(y[k]-(y[k+1]-y[k])/(ts[k+1]-ts[k])*ts[k],(y[k+1]-y[k])/(ts[k+1]-ts[k])) for k in range(ls)]
    ax=affine(xs);ay=affine(ys)
    desired=[]
    for k,(l,r,i,j) in enumerate(windows):
        p=2*k+1
        for g in range(w):
            a,c=g*w+i,g*w+j
            xL=chord(B,H(l,l*l),a,c);xR=chord(B,H(r,r*r),a,c)
            u=(xL-low)/(high-low-xR+xL);assert 0<u<1
            t=l+(r-l)*u;X=low+(high-low)*u;Y=ay[p][0]+ay[p][1]*t
            HH=H(t,Y);assert chord(B,HH,a,c)==X
            assert all(z>0 for z in gaps(B,HH,a,c))
            desired.append((p,a,c,t))
    exp=8;tries=0
    while True:
        lam=F(1,2**exp);eps=lam**2;tries+=1
        aa=[tuple(F(2,5)*a+F(3,5)*lam*b for a,b in zip(yy,xx)) for yy,xx in zip(ay,ax)]
        cc=[tuple(F(2,5)*a-F(3,5)*lam*b for a,b in zip(yy,xx)) for yy,xx in zip(ay,ax)]
        if not all(a[k][1]<a[k+1][1] for a in (aa,cc) for k in range(ls-1)):
            exp*=2;continue
        P=[sphere(A,(0,0,eps*a/2,eps*b/2)) for a,b in aa]
        P += [sphere(B0,(lam*b/2,0,eps*lam**2*z/2,eps*lam**2*v/2)) for b,z,v in zip(B,zs,ws)]
        P += [sphere(C,(0,0,eps*a/2,eps*b/2)) for a,b in cc]+[D,E]
        polygons=[];checks=0;margins=[]
        for p,i,j,t0 in desired:
            ids=(p,ls+i,ls+j,ls+w*w+p)
            u=P[ids[0]];diff=[sub(P[k],u) for k in ids[1:]]
            S=solve3([(d[0],d[1],d[3]) for d in diff],[-d[2] for d in diff])
            if S is None:break
            n=(S[0],S[1],F(1),S[2]);level=dot(n,u)
            gaps_=[level-dot(n,v) for k,v in enumerate(P) if k not in ids]
            if not (0<n[-1]<1 and all(z>0 for z in gaps_)):break
            assert all(dot(n,P[k])==level for k in ids)
            checks+=len(gaps_);margins.append(min(gaps_));polygons.append(ids)
        if len(polygons)==len(desired):break
        exp*=2
        assert exp<=8192
    assert len(set(P))==len(P) and all(dot(p,p)==1 for p in P)
    # Independent full-dimensionality: one strict facet of rank 3 plus excluded point.
    assert len(set(polygons))==w*w*(w-1)//2
    expected={(ls+g*w+i,ls+g*w+j) for g in range(w) for i,j in combinations(range(w),2)}
    assert {(i,j) for p,i,j,c in polygons}==expected
    return dict(w=w,macro_B=w*w,vertices=len(P),A_C_each=ls,designated_tetrahedra=len(polygons),actual_strict_checks=checks,activation_bisections=bisect,window_halves=window_halves,lambda_exponent=exp,tries=tries,baseline_K=str(K),minimum_gap_numerator_bits=min(margins).numerator.bit_length(),minimum_gap_denominator_bits=min(margins).denominator.bit_length())
if __name__=='__main__':
    for w in (2,3,4,5,6):
        print(json.dumps(make(w)),flush=True)
