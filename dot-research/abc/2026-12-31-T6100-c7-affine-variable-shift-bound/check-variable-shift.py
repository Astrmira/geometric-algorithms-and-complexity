from fractions import Fraction as F
from itertools import combinations, permutations
from math import comb
import json

def poly(a): return tuple(F(x) for x in a)
def asc(a): return poly(a[::-1])
def add(a,b): return tuple((a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0) for i in range(max(len(a),len(b))))
def mul(a,b): return tuple(sum(a[j]*b[i-j] for j in range(len(a)) if 0<=i-j<len(b)) for i in range(len(a)+len(b)-1))
def scale(a,c): return tuple(x*c for x in a)
def sub(a,b): return add(a,scale(b,-1))
def deriv(a): return tuple(i*a[i] for i in range(1,len(a))) or (F(0),)
def ev(a,x): return sum(v*x**i for i,v in enumerate(a))
def trans(a,x): return tuple(sum(a[j]*comb(j,i)*x**(j-i) for j in range(i,len(a))) for i in range(len(a)))
def const(a,c): return add(a,(c,))
def quotient(a,t):
    z=[F(0)]*(len(a)-1)
    for i in range(len(z)-1,-1,-1): z[i]=a[i+1]+(t*z[i+1] if i+1<len(z) else 0)
    assert a[0]==-t*z[0]
    return tuple(z)
def bern(a,l,r):
    d=len(a)-1
    v=tuple(x*(r-l)**i for i,x in enumerate(trans(a,l)))
    return [sum(v[i]*F(comb(k,i),comb(d,i)) for i in range(k+1)) for k in range(d+1)]

def strict(a,l,r,depth=0):
    v=bern(a,l,r)
    if min(v)>0:return 1
    assert ev(a,l)>0 and ev(a,r)>0 and depth<24
    m=(l+r)/2
    return strict(a,l,m,depth+1)+strict(a,m,r,depth+1)

def check_run(P,H,I,R,a,b):
    assert a<b and H!=I!=R and H!=R
    assert ev(P[H],a)==ev(P[I],a) and ev(P[R],b)==ev(P[I],b)
    assert ev(deriv(sub(P[I],P[H])),a)<0
    assert ev(deriv(sub(P[R],P[I])),b)<0
    pieces=0
    for k in range(len(P)):
        if k==I:continue
        q=sub(P[k],P[I])
        if k==H:
            assert ev(q,b)>0
            q=quotient(q,a)
        elif k==R:
            assert ev(q,a)>0
            q=scale(quotient(q,b),-1)
        else:assert ev(q,a)>0 and ev(q,b)>0
        pieces += strict(q,a,b)
    return pieces

def switches(P,rate,E,lam=None,all_middle=True):
    edges=[]
    for H,R,t in E:
        q=sub(P[R],P[H]);A=q[3];dd=ev(deriv(q),t)
        assert ev(q,t)==0 and dd<0 and dd+rate[R]-rate[H]==0
        assert all(ev(P[k],t)>ev(P[H],t) for k in range(len(P)) if k not in (H,R))
        if all_middle:
            assert A>0
            v=trans(q,t)
            assert v[0]==0 and v[1]<0 and v[3]>0
            s=-dd/A;beta=v[2]/A
            if lam is not None:assert s==lam
            edges.append((H,R,t,s,beta))
    return edges

def forest(edges):
    parent={}
    def root(x):
        parent.setdefault(x,x)
        while parent[x]!=x:x=parent[x]
        return x
    for H,R,*_ in edges:
        a=root(('s',H));b=root(('t',R))
        if a==b:return False
        parent[a]=b
    return True
def root_gap_controls(P,E):
    cnt=0
    for i,j in combinations(E,2):
        H,R,t,*_=i;h,r,u,*_=j
        if t>u:H,R,t,h,r,u=h,r,u,H,R,t
        assert t<u
        if H==h:
            assert ev(sub(P[R],P[H]),u)>0 and ev(sub(P[r],P[h]),t)>0
            cnt+=1
        if R==r:
            assert ev(sub(P[R],P[H]),u)<0 and ev(sub(P[r],P[h]),t)<0
            cnt+=1
    return cnt

def marks(P,lam,runs):
    rate=[lam*p[3] for p in P]
    E=[e for H,I,R,a,b in runs for e in ((H,I,a),(I,R,b))]
    ed=switches(P,rate,E,lam)
    assert forest(ed)
    initial=sum(check_run(P,*z) for z in runs)
    g=[const(deriv(p),r) for p,r in zip(P,rate)]
    for i in range(2,100):
        h=F(1,2**i)
        if min(b-a for _,_,_,a,b in runs)<=h:continue
        if any(runs[k][4]+h>=runs[k+1][3] for k in range(len(runs)-1)):continue
        old=[sub(p,scale(q,h/2)) for p,q in zip(P,g)]
        delta=[h*r+h**3*p[3]/2 for p,r in zip(P,rate)]
        actual_new=[const(p,d) for p,d in zip(old,delta)]
        try:
            assert all(d==(h*lam+h**3/2)*p[3] for p,d in zip(P,delta))
            assert all(trans(q,h)==add(p,scale(v,h/2)) for q,p,v in zip(actual_new,P,g))
            pieces=0
            for H,I,R,a,b in runs:
                pieces+=check_run(old,H,I,R,a,b)
                pieces+=check_run(actual_new,H,I,R,a+h,b+h)
                assert a<a+h<b<b+h and b-a==(b+h)-(a+h)
        except AssertionError:continue
        print(json.dumps(dict(bank=len(P),marks=len(runs),lambda_=str(lam),shift=str(h),stationary_edges=len(ed),shared_edge_controls=root_gap_controls(P,ed),midpoint_positive_intervals=initial,actual_positive_intervals=pieces),sort_keys=True))
        return
    raise AssertionError("no verified shift")

def margin_bound(base,pert,l,r,depth=0):
    B=bern(base,l,r)
    if min(B)>0:
        M=max(abs(x) for x in bern(pert,l,r))
        return min(F(1),min(B)/(2*M)) if M else F(1)
    assert ev(base,l)>0 and ev(base,r)>0 and depth<24
    m=(l+r)/2
    return min(margin_bound(base,pert,l,m,depth+1),margin_bound(base,pert,m,r,depth+1))

def reflect(p):return tuple((-1)**i*a for i,a in enumerate(p))
def charge_check(P,Q,H,I,R,a,b,h,slot):
    # the old/new mark itself, exactly, with all outsiders
    c=check_run(P,H,I,R,a,b)+check_run(Q,H,I,R,a+h,b+h)
    assert a<a+h<b<b+h
    i,j,t=(H,I,a) if slot=="source" else (I,R,b)
    p=sub(P[j],P[i]);assert p[3]>0
    q=scale(trans(p,t),1/p[3])
    assert q[0]==0 and q[1]<0 and ev(q,h)==-1
    assert ev(sub(Q[j],Q[i]),t+h)==0
    # q[2]=u-v. U-V=u-v+2h.
    if slot=="source":assert q[2]+2*h<0
    else:assert q[2]+2*h>0
    return c

for k in [1,2,5,10,20,30]:
    t=[F(3*2**j-2) for j in range(k)]
    U=[x+1 for x in t];V=[u+F(1,2) for u in U]
    h=[1/(u*v) for u,v in zip(U,V)];l=F(1,3)
    owner=[mul(mul(poly([-a,1]),poly([u-d-a,1])),poly([-v-d-a,1])) for a,u,v,d in zip(t,U,V,h)]
    for j in range(k):
        q=trans(owner[j],t[j])
        assert q[0]==0 and q[1]<0 and q[3]==1
        assert ev(q,h[j])==-1 and h[j]<l
    guard=[];e=[]
    for j in range(k):
        z=trans(owner[j],-l)
        e_j=F(1)
        for i in range(k):
            if i==j:continue
            e_j=min(e_j,margin_bound(owner[j],z,t[i],t[i]+l))
            e_j=min(e_j,margin_bound(const(owner[j],1),const(z,1),t[i]+h[i],t[i]+h[i]+l))
        e.append(e_j)
        guard.append(add(owner[j],scale(z,e_j)))
    P=[poly([0]*4)]+owner+guard;Q=[const(p,p[3]) for p in P]
    pieces=0
    for i in range(k):
        if i+1<k:assert t[i]+h[i]+l<t[i+1]
        pieces+=charge_check(P,Q,0,i+1,i+1+k,t[i],t[i]+l,h[i],"source")
    A=[reflect(p) for p in Q];B=[reflect(p) for p in P]
    assert all(b==const(a,a[3]) for a,b in zip(A,B))
    for i in range(k):
        a=-t[i]-h[i]-l;b=-t[i]-h[i]
        pieces+=charge_check(A,B,i+1+k,i+1,0,a,b,h[i],"sink")
    # Verify temporal separation and exact adjusted parameter superincrease in source list.
    for j in range(1,k):assert U[j]>sum(V[:j])
    print(json.dumps(dict(real_marks_each=k,labels=2*k+1,source_and_reflected_sink_positive_intervals=pieces,shift_ratio=str(max(h)/min(h)),min_guard_bits=min(x.denominator.bit_length() for x in e),max_guard_bits=max(x.denominator.bit_length() for x in e)),sort_keys=True))
