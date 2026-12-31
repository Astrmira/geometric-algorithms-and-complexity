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

from pathlib import Path
import sys
data=json.loads(sys.argv[1]) if len(sys.argv)>1 else json.loads(Path(__file__).with_name("data.json").read_text())
P=[poly(map(int,z)) for z in data["coeff"]]
names=data["labels"];N=len(P);den=int(data["D"])
old=[]
for e in data['edges']:
    H=names.index(e['source']);R=names.index(e['sink'])
    l=F(int(e['left']),den);r=F(int(e['right']),den)
    q=sub(P[R],P[H])
    assert q[3]>0 and ev(q,l)>0 and ev(q,r)<0
    assert all(ev(P[k],l)>ev(P[H],l) for k in range(N) if k!=H)
    assert all(ev(P[k],r)>ev(P[R],r) for k in range(N) if k!=R)
    old.append((H,R,l,r))
assert N==9 and len(old)==15 and all(old[i][3]<=old[i+1][2] for i in range(len(old)-1))
lam=1+max(max(map(abs,bern(deriv(sub(P[R],P[H])),l,r)))/(P[R][3]-P[H][3]) for H,R,l,r in old)
rate=[lam*p[3] for p in P];E=[];paths={};bit_eps=0;checks=0
base=P[:]
for H,R,l,r in old:
    q=sub(base[R],base[H])
    for z in range(2,400):
        eps=F(1,2**z);lo,hi=l,r
        # One sign-changing simple central root, then exact local strictness below.
        while hi-lo>=eps*eps:
            m=(lo+hi)/2;v=ev(q,m)
            if v==0:lo=hi=m;break
            if v>0:lo=m
            else:hi=m
        c=(lo+hi)/2;a=c-eps;b=c+eps
        if not l<a<b<r:continue
        X=trans(base[H],c);Y=trans(base[R],c)
        gg=sub(Y,X)
        if not (max(bern(deriv(gg),-eps,eps))<0 and ev(gg,-eps/2)>0>ev(gg,eps/2)):continue
        if any(min(bern(sub(trans(base[j],c),S),-eps,eps))<=0 for j in range(N) if j not in (H,R) for S in (X,Y)):continue
        Au=X[3]+(Y[3]-X[3])/3;eta=(Y[3]-X[3])/3
        Q=poly([0,-eta*eps**2/4,0,eta])
        Uleft=ev(X,-eps)-ev(Q,-eps);Uright=ev(Y,eps)
        L=(Uright-Uleft-2*Au*eps**3)/(2*eps);B=(Uright+Uleft)/2
        K=(rate[R]-rate[H]-ev(deriv(X),-eps)+ev(deriv(Y),eps)+ev(deriv(Q),-eps)-ev(deriv(Q),0))/(4*eps)
        if K<=0:continue
        U=poly([B-K*eps**2,L,K,Au]);V=add(U,Q)
        assert ev(V,-eps)==ev(X,-eps) and ev(U,eps)==ev(Y,eps)
        JH=quotient(sub(V,X),-eps);JR=quotient(sub(U,Y),eps)
        if not (min(bern(deriv(JH),-1,eps/2))>0 and ev(JH,eps/2)<0 and min(bern(deriv(JR),-eps/2,1))>0 and ev(JR,-eps/2)>0):continue
        tail1=sub(V,Y);tail2=sub(U,X)
        if not (tail1[3]<0 and tail2[3]>0 and tail1[2]>abs(tail1[1])+abs(tail1[0]) and tail2[2]>abs(tail2[1])+abs(tail2[0])):continue
        # These exact polynomial tests certify all finite and infinite times outside the window.
        checks+=2*(N-2)+9
        du=ev(deriv(U),eps)-ev(deriv(Y),eps)
        dv=ev(deriv(X),-eps)-ev(deriv(V),-eps)
        dm=-ev(deriv(Q),0)
        assert min(du,dv,dm)>0 and dv+du-dm==rate[R]-rate[H]
        iu=len(P);iv=iu+1
        P.extend([trans(U,-c),trans(V,-c)])
        rate.extend([rate[R]-du,rate[H]+dv])
        assert rate[iv]-rate[iu]==dm
        E.extend([(H,iv,a),(iu,iv,c),(iu,R,b)])
        paths[H,R]=[('s',H),('t',iv),('s',iu),('t',R)]
        bit_eps=max(bit_eps,z)
        break
    else:raise AssertionError("could not certify full-axis guard")
assert len(P)==39 and len(E)==45
edges=switches(P,rate,E)
assert len(edges)==45 and not forest(edges)
assert len(set((h,r) for h,r,*_ in edges))==45
print(json.dumps(dict(stage="subdivision",old_labels=N,selected_middle_edges=len(old),new_labels=len(P),stationary_middle_edges=len(E),exact_switch_outsiders=len(E)*(len(P)-2),explicit_global_guard_checks=checks,largest_epsilon_exponent=bit_eps),sort_keys=True),flush=True)
# Disjoint K3,3 branch paths, first at old split vertices, then their exact length-three replacement.
def S(c):return ('s',names.index(c))
def T(c):return ('t',names.index(c))
start=[T('A'),S('L'),T('L')];end=[T('B'),T('C'),T('D')]
oldpaths=[[start[0],S(c),t] for c,t in zip('CDE',end)]+[[start[1],t] for t in end]+[[start[2],S(c),t] for c,t in zip('MQT',end)]
full=[]
for path in oldpaths:
    z=[]
    for a,b in zip(path,path[1:]):
        if a[0]=='s':p=paths[a[1],b[1]]
        else:p=paths[b[1],a[1]][::-1]
        z+=p if not z else p[1:]
    full.append(z)
V=set(start+end)
I=[x for p in full for x in p[1:-1]]
assert len(I)==len(set(I)) and not V.intersection(I)
assert all((a[1],b[1]) in {(h,r) for h,r,*_ in edges} if a[0]=='s' else (b[1],a[1]) in {(h,r) for h,r,*_ in edges} for p in full for a,b in zip(p,p[1:]))
print(json.dumps(dict(stage="minor",left_branches=3,right_branches=3,branch_paths=9,disjoint_internal_vertices=len(I),path_lengths=[len(p)-1 for p in full]),sort_keys=True),flush=True)
# Private exit interval after every selected stationary edge.
E.sort(key=lambda z:z[2]);assert all(a[2]<b[2] for a,b in zip(E,E[1:]))
F0=P[:];R0=rate[:];runs=[];maxguard=0
for i,(H,R,w) in enumerate(E):
    for z in range(2,800):
        ll=F(1,2**z)
        if i+1<len(E) and w+2*ll>=E[i+1][2]:continue
        okay=True
        for j,p in enumerate(F0):
            if j==R:continue
            dif=sub(p,F0[R])
            if j==H:dif=quotient(dif,w)
            if min(bern(dif,w,w+2*ll))<=0:
                okay=False;break
        if not okay:continue
        p=add(F0[R],mul(poly([-w-ll,1]),poly([-w-2*ll,1])))
        j=len(P);P.append(p);rate.append(rate[R]+ll)
        assert ev(p,w+ll)==ev(F0[R],w+ll)
        assert ev(deriv(sub(p,F0[R])),w+ll)==-ll
        runs.append((H,R,j,w,w+ll));maxguard=max(maxguard,z)
        break
    else:raise AssertionError("no exit guard")
assert len(P)==84 and len(runs)==45
midpieces=sum(check_run(P,*z) for z in runs)
g=[const(deriv(p),r) for p,r in zip(P,rate)]
h=min(b-a for _,_,_,a,b in runs)/4
h=min(h,min(runs[i+1][3]-runs[i][4] for i in range(len(runs)-1))/4)
for H,R,D,a,b in runs:
    for j in range(len(P)):
        if j==R:continue
        d=sub(P[j],P[R]);e=sub(g[j],g[R])
        if j==H:d=quotient(d,a);e=quotient(e,a)
        elif j==D:d=scale(quotient(d,b),-1);e=scale(quotient(e,b),-1)
        h=min(h,margin_bound(d,e,a,b))
assert h>0
OLD=[sub(p,scale(q,h/2)) for p,q in zip(P,g)]
delta=[h*r+h**3*p[3]/2 for p,r in zip(P,rate)]
Q=[const(p,d) for p,d in zip(OLD,delta)]
assert all(trans(q,h)==add(p,scale(v,h/2)) for q,p,v in zip(Q,P,g))
actual=0
for H,R,D,a,b in runs:
    actual+=check_run(OLD,H,R,D,a,b)
    actual+=check_run(Q,H,R,D,a+h,b+h)
    assert a<a+h<b<b+h and b-a==b+h-(a+h)
assert all(runs[i][4]+h<runs[i+1][3] for i in range(len(runs)-1))
print(json.dumps(dict(stage="actual_marks",labels=len(P),marks=len(runs),selected_middle_endpoint_edges=len(E),midpoint_positive_intervals=midpieces,actual_positive_intervals=actual,max_exit_guard_exponent=maxguard,shift_numerator_bits=h.numerator.bit_length(),shift_denominator_bits=h.denominator.bit_length()),sort_keys=True),flush=True)
