from itertools import product,combinations,permutations
from fractions import Fraction as Q
from random import Random
import json

def geom(axes):
    P=list(product(*axes)); idx={p:i for i,p in enumerate(P)}
    def edge(s,t):return tuple(sorted((s,t)))
    A={};adj=set()
    for s,p in enumerate(P):
        for i,x in enumerate(axes):
            j=x.index(p[i])
            for sg in (-1,1):
                if 0<=j+sg<len(x):
                    q=list(p);q[i]=x[j+sg];t=idx[tuple(q)]
                    A[s,t]=(i,sg,abs(q[i]-p[i]));adj.add(edge(s,t))
    return P,idx,A,adj
def sq(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def pays(P,e,s,t):
    return s in e and sq(P[e[0] if e[1]==s else e[1]],P[t])<sq(P[s],P[t])
def failed(P,S):
    Z=[[] for _ in P]
    for s,t in S:Z[s].append(t);Z[t].append(s)
    return [(s,t) for s,t in permutations(range(len(P)),2) if all(sq(P[u],P[t])>=sq(P[s],P[t]) for u in Z[s])]
def make_shear(axes,i,base,j,ortho):
    P,idx,A,S=geom(axes)
    p=list(x[0] for x in axes); p[i]=axes[i][base];p[j]=axes[j][ortho]
    q=p.copy();q[i]=axes[i][base+1]
    r=p.copy();r[j]=axes[j][ortho+1]
    v=r.copy();v[i]=axes[i][base+1]
    def E(p,q):return tuple(sorted((idx[tuple(p)],idx[tuple(q)])))
    return {E(p,q),E(r,v)},{E(p,v),E(q,r)}
def sink_condition(axes):
    for p in product(*axes):
        ints=[]
        for i,x in enumerate(axes):
            j=x.index(p[i])
            if 0<j+1<len(x) and j>0:ints.append(sorted([p[i]-x[j-1],x[j+1]-p[i]]))
        if any(a>b2 and a2>b for (b,a),(b2,a2) in combinations(ints,2)):return False
    return True
def local_sinks(axes):
    P,idx,A,S=geom(axes)
    for s,p in enumerate(P):
        menus={}
        for (ss,t),(i,sg,g) in A.items():
            if ss==s:
                menus[i,sg]=set(u for u in range(len(P)) if u!=s and sq(P[u],P[t])<sq(p,P[t]))
        for t,q in enumerate(P):
            if t==s:continue
            good={u for u in range(len(P)) if u!=s and sq(P[u],q)<sq(p,q)}
            assert any(menus[i,1 if y>x else -1]<=good for i,(x,y) in enumerate(zip(p,q)) if x!=y)
def verify_duals(axes):
    P,idx,A,S=geom(axes);fees=[Q((7*j+1)%11,11) for j in range(len(P))]
    w=lambda e:fees[e[0]]+fees[e[1]]+sq(P[e[0]],P[e[1]])
    for e in combinations(range(len(P)),2):
        acts=[(s,t,*A[s,t]) for s in e for t in range(len(P)) if (s,t) in A and pays(P,e,s,t)]
        assert len(acts)<=2
        if len(acts)==2:
            (s,t,i,sg,g),(u,v,j,tg,h)=acts
            assert i==j and sg==-tg and g==h and abs(P[s][i]-P[u][i])==g
        dual=sum(fees[s]+g*g/2 for s,t,i,sg,g in acts)
        assert w(e)>=dual
        if e not in S:assert w(e)>dual
        else:assert w(e)==dual
    assert not failed(P,S)
    return str(sum(map(w,S)))

if __name__=='__main__':
    rng=Random(4550)
    for _ in range(100):
        axes=[tuple(sorted(rng.sample(range(-15,20),3))),tuple(sorted(rng.sample(range(-8,9),2)))]
        P,idx,A,S=geom(axes);E=list(combinations(range(len(P)),2))
        assert len(A)==2*len(S) and not failed(P,S)
        if _<30:
            assert not any(not failed(P,Z) for Z in combinations(E,len(S)-1))
        verify_duals([[Q(x) for x in z] for z in axes])
        assert sink_condition(axes);local_sinks(axes)
    # Global spacing separation fails in every order, repeatedly; local does not.
    x=(0,2,4,6,8,10,12);y=[0]
    for g in (1,2,4,2)*4:y.append(y[-1]+g)
    assert sink_condition((x,y));local_sinks((x,y))
    # Two exactly saturating slabs fail together; one by itself is true optimal.
    axes=((-9,0,10),)*2
    P,idx,A,S=geom(axes)
    X,Xp=make_shear(axes,0,1,1,0);Y,Yp=make_shear(axes,1,1,0,0)
    assert not failed(P,(S-X)|Xp)
    bad=(S-X-Y)|Xp|Yp
    assert len(bad)==len(S)==12 and all(any(pays(P,e,s,t) for e in bad) for s,t in A)
    assert failed(P,bad)==[(idx[(0,0)],idx[(10,10)])]
    # Arbitrariness of binary dimensions: two nonbinary scales and a binary
    # gap crossing their scale interval does not interfere.
    bent=((0,2,5),(0,9,19),(0,4),(0,47))
    assert sink_condition(bent);local_sinks(bent)
    weighted=verify_duals(tuple(tuple(Q(a) for a in ax) for ax in bent))
    # Axis uniqueness exact on equal-step Cartesian with all its distance ties.
    P,idx,A,S=geom(((0,1,2),(0,1,2)))
    for s,t in A:assert [u for u in range(len(P)) if u!=s and sq(P[u],P[t])<sq(P[s],P[t])]==[t]
    print(json.dumps(dict(arbitrary_rational_duals=100,brute_cardinality_lower=30,nonseparated_rectangle_points=len(x)*len(y),
        four_axis_weighted_opt=weighted,simultaneous_shear_axis_edges=12,simultaneous_shear_uncovered=1),sort_keys=True))
