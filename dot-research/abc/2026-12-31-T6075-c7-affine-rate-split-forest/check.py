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

valid=0
for order in permutations(range(4)):
    times=dict(zip(((0,0),(0,1),(1,0),(1,1)),order))
    ok=True
    for (i,j),t in times.items():
        same_source=times[i,1-j];same_sink=times[1-i,j]
        if (same_source<t and same_sink<t) or (same_source>t and same_sink>t):
            if not same_sink<same_source:ok=False
    valid+=ok
assert valid==0
print(json.dumps(dict(four_cycle_orders=24,valid=valid),sort_keys=True))

P=list(map(asc,[[-54,-118,-4,0],[-36,45,18,-176],[-18,0,0,-176],[0,230,388,0],[18,68,-280,0]]))
marks(P,F(1),[(0,2,3,F(-2),F(-1)),(1,2,4,F(0),F(1))])
P=list(map(asc,[[-1327500650052192,-196878371490283258,-215480902098515625,-151726706280703125],
[-1121154315190344,-208585051668790272,-171446805554928237,-184040225346172059],
[-713819750886000,-215510653831567500,-186501722181328125,215480902098515625],
[-506213397421875,-177301754808750000,-172219126365000000,-215480902098515625],
[-299065136745375,-204382704166801875,-133718215903593750,1655953138125000],
[0,-203061253562578125,-172840108791796875,-189606634315312500]]))
marks(P,F(100),[(2,4,5,F(-11),F(-5)),(1,3,5,F(-1),F(1)),(0,1,2,F(3),F(9))])

# Genuine prior six-cycle in the split graph, with nonaffine rates.
data=[[0,0,0,0,0],[1584,23634,-1800,-26850,21816],[13947,-75495,116325,-62625,4980],
[13959,91509,116325,38775,24816],[8,15994,0,-23850,29816],[1572,-7620,-1800,3000,7980]]
P=[poly(z[:4]) for z in data];R=[F(z[4]) for z in data]
E=[(0,3,F(-1)),(1,3,F(-3,5)),(1,4,F(-1,5)),(2,4,F(1)),(2,5,F(3,5)),(0,5,F(1,5))]
ed=switches(P,R,E);assert not forest(ed)
print(json.dumps(dict(arbitrary_rate_cycle_edges=len(ed),split_forest=forest(ed),shared_edge_controls=root_gap_controls(P,ed)),sort_keys=True))

# Logarithmic range sharpness in a single slot: actual source and reflected sink stars.
for k in (2,5,12,24,50):
    T=[F(3*2**j-2) for j in range(k)]
    U=[t+1 for t in T];V=[u+F(1,2) for u in U]
    P=[poly([0]*4)]+[mul(mul(poly([-t,1]),poly([u-t,1])),poly([-v-t,1])) for t,u,v in zip(T,U,V)]
    R=[F(0)]+[u*v for u,v in zip(U,V)]
    E=[(0,j+1,t) for j,t in enumerate(T)]
    e=switches(P,R,E);assert all(z[-1]<0 for z in e) # v>u
    sg=0
    for i,j in combinations(range(k),2):assert V[i]<T[j]-T[i]<U[j];sg+=1
    # exact square-root growth check via a stronger rational inequality:
    # every later u exceeds sum of earlier v, and u<sqrt(uv)<v.
    for j in range(1,k):assert U[j]>sum(V[:j])
    Q=[tuple((-1)**i*v for i,v in enumerate(p)) for p in P]
    e2=switches(Q,[-r for r in R],[(j+1,0,-t) for j,t in enumerate(T)])
    assert all(z[-1]>0 for z in e2) # v<u
    print(json.dumps(dict(star_edges_each=k,source_sink_gap_checks=2*sg,slope_ratio=str(R[-1]/R[1]),root_gap_sign_controls=root_gap_controls(P,e)+root_gap_controls(Q,e2)),sort_keys=True))

# lambda<0 gives outer crossings; no ordinary lambda=0 stationary tie.
P=[poly([0]*4),poly([0,1,0,-1])]
R=[F(0),F(2)] # A=-1 and lambda=-2
ed=switches(P,R,[(0,1,F(-1)),(0,1,F(1))],all_middle=False)
assert ev(deriv(P[1]),F(-1))==ev(deriv(P[1]),F(1))==-2
assert ev(P[1],F(-2))>0 and ev(P[1],F(2))<0
assert R[1]-R[0]>0
print(json.dumps(dict(outer_stationary_switches=2,lambda_=-2,zero_rate_difference_fails_at_both=True),sort_keys=True))
