"""Sharp arbitrary-k common-repair split simplices, actual rational Euclidean stocks."""
from pathlib import Path
from fractions import Fraction as F
import itertools as I,json,math,random,collections
from core import dot,det,mask
from codim import solve,numsolve,truth_witnesses,lower_cells,sub,add,dist
from polar import normal,barycentric,lower_score,common,nullspace,coords,split
D=Path(__file__).parent
C=I.combinations

def simplex(m):
    if m==0:return [()], [F(1)]
    A=[tuple(F(i==j)for i in range(m))for j in range(m)]
    if m==1:v=(F(-1),)
    else:q=4*(m-1);v=tuple([F(-4,1+q)]*(m-1)+[F(1-q,1+q)])
    A.append(v);w=[-x for x in v]+[F(1)];q=sum(w);return A,[x/q for x in w]
def ring2(m):
    Z={4:[1081,12433,-92304,-8041],5:[864,8679,43151,-23623,-6018],6:[719,6778,20624,-138756,-14760,-4848],8:[539,4791,11147,28399,-185148,-20886,-8976,-3521]}
    t=[F(x,10007)for x in Z[m]]
    return [((1-z*z)/(1+z*z),2*z/(1+z*z))for z in t]
def integral(P):
    s=math.lcm(*(F(x).denominator for p in P for x in p));return [[int(x*s)for x in p]for p in P],s
def hull_planes(P,facets):
    O={}
    for J in facets:
        try:w=normal([P[j]for j in J])
        except AssertionError:return None
        z=[dot(w,[1,*p])for i,p in enumerate(P)if i not in J]
        if all(x>0 for x in z):w=[-x for x in w]
        elif not all(x<0 for x in z):return None
        O[J]=w
    return O
def weighted_lower(P,J,h):
    try:a=solve([[1,*P[i]]for i in J],[h[i]for i in J])
    except TypeError:return False
    return all(dot(a,[1,*p])<h[i]for i,p in enumerate(P)if i not in J)
def target_planes(P,T0):
    out={}
    for T in T0:
        try:g=normal([P[i]for i in T])
        except AssertionError:return None
        if not g[0]:return None
        out[T]=g
    return out
def origin_guards(P,T0):
    # Literal ring simplex section intersected by radial segment from origin.
    G={};H=target_planes(P,T0)
    if H is None:return None
    for T,g in H.items():
        a=g[0];found=None
        for w,p in enumerate(P):
            if w in T:continue
            b=dot(g,[1,*p])
            if a*b>=0:continue
            t=F(-a,b-a);q=[t*x for x in p]
            try:s=barycentric([P[i]for i in T],q)
            except AssertionError:continue
            if min(s)>0:found=(w,str(t),list(map(str,s)));break
        if found is None:return None
        G[T]=found
    return G

def setup_ring(k,m):
    # Skew join of a (k-3)-simplex S and the convex m-gon on different W'/XY,z planes.
    ns=k-2;S0,w= simplex(k-3);zs=F(-1) if k==3 else F(-3,5);rs=F(0)if k==3 else F(4,5)
    S=[tuple(rs*x for x in a)+(F(0),F(0),zs)for a in S0]
    circle=ring2(m);V=list(range(ns,ns+m));p0=V[0];A=tuple(range(ns))
    tau=[(p0,V[j],V[j+1])for j in range(1,m-1)]
    border=[tuple(sorted((i,j)))for i,j in zip(V,V[1:]+V[:1])]
    facets=sorted({tuple(sorted(A+e))for e in border}|{tuple(sorted(tuple(x for x in A if x!=s)+t))for s in A for t in tau})
    full=[tuple(sorted(A+t))for t in tau]
    Ts=[tuple(sorted(A+(p0,V[j])))for j in range(2,m-1)]
    h=[F(-1)if i==p0 else F(0)for i in range(ns+m)]
    def points(eps):
        O=list(S)
        for j,(x,y)in enumerate(circle):
            t=F(1,3)+(eps if j==0 else 0);z=2*t/(1+t*t);r=(1-t*t)/(1+t*t)
            O.append((F(0),)*(k-3)+(r*x,r*y,z))
        return O
    assert all(weighted_lower(points(F(0)),J,h)for J in full)
    tr=0
    while True:
        tr+=1;P=points(F(1,10**(4+tr)))
        H=hull_planes(P,facets)
        if H and all(q[0]<0 for q in H.values()) and all(weighted_lower(P,J,h)for J in full)and origin_guards(P,Ts):break
    return P,facets,full,Ts,h,p0,tr

def move_origin(P,facets,full,Ts,h,F0):
    k=len(P[0]);H=hull_planes(P,facets);G=target_planes(P,Ts);q=H[F0]
    y=[sum(P[i][j]for i in F0)/len(F0)for j in range(k)]
    assert dot(y,y)<1 and all(dot(g,[1,*y])for g in G.values())
    m=max(abs(x)for x in q[1:]);n=[F(x,m)for x in q[1:]]
    def valid(c):
        return dot(c,c)<1 and dot(q,[1,*c])>0 and all(dot(g,[1,*c])<0 for J,g in H.items()if J!=F0) and all(dot(g,[1,*c])*dot(g,[1,*y])>0 for g in G.values())
    e=F(1,1000)
    while not valid(add(y,n,e)):e/=10
    target=add(y,n,e);delta=1-dot(target,target);attempt=0
    # Exact rational sphere chart approximation of (target,sqrt(1-||target||²)).
    while True:
        attempt+=1;D0=10**(5+attempt);s0=F(math.isqrt((delta.numerator*D0*D0)//delta.denominator),D0)
        t=[F(round(x*D0/(1+s0)),D0)for x in target];z=dot(t,t)
        s=(1-z)/(1+z);c=[2*q/(1+z)for q in t]
        if s>0 and valid(c):break
    assert dot(c,c)+s*s==1;N=dot(c,c);assert N
    O=[]
    for p in P:
        u=[F(dot(p,c),N)*x for x in c];v=sub(p,u);D1=1-dot(c,p);assert D1>0
        q=[(a-b+s*z)/D1 for a,b,z in zip(u,c,v)];assert dot(q,q)==1;O.append(q)
    H0=hull_planes(O,facets);assert H0 and {J for J,g in H0.items()if g[0]>0}=={F0} and all(g[0]for g in H0.values())
    assert all(weighted_lower(O,J,h)for J in full) and origin_guards(O,Ts+[F0])
    return O,dict(center=list(map(str,c)),s=str(s),trials=attempt)
def angular_gp(P,facets,full,Ts,h,F0,rng):
    k=len(P[0]);tr=0
    while True:
        tr+=1;Q=[];eps=F(1,10**(7+tr//10))
        for p in P:
            sg=1 if p[-1]>=0 else -1
            t=[x/(1+sg*p[-1])+eps*rng.randrange(-100,101)for x in p[:-1]];a=dot(t,t)
            Q.append(tuple(2*x/(1+a)for x in t)+(sg*(1-a)/(1+a),))
        X,_=integral(Q)
        if not all(det([X[i]for i in J])for J in C(range(len(X)),k)):continue
        if not all(det([[1,*X[i]]for i in J])for J in C(range(len(X)),k+1)):continue
        H=hull_planes(Q,facets)
        if not H or {J for J,g in H.items()if g[0]>0}!=({F0}if F0 else set())or any(not g[0]for g in H.values()):continue
        if not all(weighted_lower(Q,J,h)for J in full):continue
        if not origin_guards(Q,Ts):continue
        return Q,tr
def guards_int(P,T,R,w):
    J=tuple(T)+tuple(R)+(w,);A=[[1,*P[i]]for i in J];c=[(-1)**j*det(A[:j]+A[j+1:])for j in range(len(J))]
    if not all(c):return None
    if c[0]<0:c=[-x for x in c]
    if not(all(x>0 for x in c[:len(T)])and all(x<0 for x in c[len(T):])):return None
    d=sum(x*dot(P[i],P[i])for x,i in zip(c,J))
    if d<=0:return None
    assert all(sum(x*r[j]for x,r in zip(c,A))==0 for j in range(len(A[0])))
    return dict(labels=J,weights=c,gap=d)
def support_int(P,J):
    A=[[1,*P[i]]for i in J];q=[dot(P[i],P[i])for i in J];z=numsolve(A,q)
    if z is None:return None,None
    a,b=z;g=[b*dot(p,p)-dot(a,[1,*p])for p in P]
    return all(g[i]>0 for i in range(len(P))if i not in J),dict(labels=J,numerator=a,denominator=b,gaps=g)
def link_exact(P,R,F0):
    k=len(P[0])-len(R)+1;L=set(F0);actual=set();bad=0
    for F in C(range(len(R),len(P)),k):
        q,z=support_int(P,R+F)
        if q is None:return False
        if q:actual.add(F)
        else:
            if not any(z['gaps'][i]<0 for i in range(len(P))if i not in R+F):return False
            bad+=1
    return actual==L

def extend_scores(P,R,weights,T,c):
    r=len(R);d=len(P[0]);k=d-r+1;Z=[p[-k:]for p in P[r:]];t=tuple(i-r for i in T)
    rr=dist(c,Z[t[0]]);assert all(dist(c,Z[j])==rr for j in t)
    h=min(dist(c,p)for j,p in enumerate(Z)if j not in t)-rr;assert h>0
    B=rr+h/2-dot(c,c);A=[2*x for x in c];out=[]
    for j in R:
        if r==1:
            assert B>0;u=A
        else:
            w=weights[j];base=B-dot(P[0],P[0]);m=(abs(base)+1)*max(F(1),w/(1-w));val=[-m if i!=j else m*(1-w)/w for i in R]
            W=[F(val[i],P[i][i])for i in range(r-1)];assert all(dot(W,p[:r-1])==v for p,v in zip(P[:r],val));u=W+A
        assert all((dot(u,p)+B-dot(p,p))*(1 if i in T+(j,)else -1)>0 for i,p in enumerate(P))
        out.append((T+(j,),u,B))
    return out

def build(d,k,m,boundary):
    P,facets,full,Ts,h,p0,tr=setup_ring(k,m)
    F0=facets[0] if boundary else None;proj=None
    if boundary:
        P,proj=move_origin(P,facets,full,Ts,h,F0);Ts=Ts+[F0]
    rng=random.Random(76217+1291*d+117*k+11*m+int(boundary));P,ga=angular_gp(P,facets,full,Ts,h,F0,rng)
    OG=origin_guards(P,Ts);assert OG
    r=d-k+1;R=tuple(range(r));U,weights=simplex(d-k);R0=[tuple(x/4 for x in p)+(F(0),)*k for p in U]
    shifted=lambda J:tuple(i+r for i in J);Fset=[shifted(J)for J in facets if J!=F0];T1=[shifted(T)for T in Ts];full1=[shifted(J)for J in full];G={shifted(T):q[0]+r for T,q in OG.items()}
    PP=R0+[(F(0),)*(d-k)+tuple(p)for p in P];X,S=integral(PP)
    assert link_exact(X,R,Fset) and all(guards_int(X,T,R,w)for T,w in G.items())
    tr2=0
    while True:
        tr2+=1;eta=F(1,10**(6+tr2));Q=list(PP);Q[p0+r]=tuple((1-eta)*x for x in Q[p0+r]);X,S=integral(Q)
        if not link_exact(X,R,Fset)or not all(guards_int(X,T,R,w)for T,w in G.items()):continue
        Y=[p[-k:]for p in X[r:]];cells0=[tuple(i-r for i in J)for J in full1]
        if not all(support_int(Y,J)[0]for J in cells0):continue
        break
    W0=[]
    for T in T1:
        c=lower_score(Y,tuple(i-r for i in T),cells0)
        W0.extend(extend_scores(X,R,weights,T,c))
    # Quantitative strict-score margin: for |delta_j|<=1000,
    # f_shifted(Zp+delta)=Z^2 f(p)+Z(A-2p)·delta-||delta||².
    # Choose Z once from a rigorous uniform bound, avoiding slow trial shrink.
    bound=F(1)
    for T,A,B in W0:
        for i,p in enumerate(X):
            f=dot(A,p)+B-dot(p,p);assert f*(1 if i in T else -1)>0
            e=1000*sum(abs(a-2*x)for a,x in zip(A,p))+1000000*d
            bound=max(bound,4*F(e,abs(f)))
    baseZ=max(10**5,math.ceil(bound)+1)
    tr3=0
    while True:
        tr3+=1;Z=baseZ*10**(tr3//10);Q=[[x*Z for x in p]for p in X[:r]]+[[x*Z+rng.randrange(-1000,1001)for x in p]for p in X[r:]]
        if not all(det([[1,*Q[i]]for i in J])for J in C(range(len(Q)),d+1)):continue
        if not all(det([[1,*Q[i],dot(Q[i],Q[i])]for i in J])for J in C(range(len(Q)),d+2)):continue
        if not link_exact(Q,R,Fset)or not all(guards_int(Q,T,R,w)for T,w in G.items()):continue
        if not all(all((dot([x*Z for x in A],p)+B*Z*Z-dot(p,p))*(1 if i in T else -1)>0 for i,p in enumerate(Q))for T,A,B in W0):continue
        break
    P=Q;expected=m-3+int(boundary);assert len(T1)==expected
    truth,_,sc=truth_witnesses(P);cells=lower_cells(P);Factual={tuple(j for j in J if j not in R)for J in cells if set(R)<=set(J)};assert Factual==set(Fset)
    bf=collections.Counter(t for J in cells for t in C(J,d));isb=any(v==1 and set(R)<=set(t)for t,v in bf.items());assert isb==boundary
    V=sorted({i for J in Factual for i in J});assert len(V)==k-2+m
    found=[]
    for T in C(range(len(P)),k):
        if set(R)&set(T):continue
        if truth[mask(T)]or any(not truth[mask(q)]for l in range(k)for q in C(T,l)):continue
        if all(truth[mask(T+(i,))]for i in R):found.append(T)
    assert set(found)==set(T1)and len(found)==len(V)-k-1+boundary
    # Independent direct common support and split section controls in designated polar.
    c0=lower_score(P,R,cells);B,Fb=nullspace([sub(P[r],P[R[0]])for r in R[1:]],d);assert len(B)==k
    alpha={i:dist(c0,P[i])-dist(c0,P[R[0]])for i in V};Q0={i:[F(2*dot(b,sub(P[i],P[R[0]])),alpha[i])for b in B]for i in V}
    if boundary:Q0[-1]=[F(0)]*k
    delet={}
    for i in R:
        U=[j for j in range(len(P))if j!=i];delet[i]=[tuple(U[j]for j in J)for J in lower_cells([P[j]for j in U])]
    splits=[];total=collections.Counter()
    for T in sorted(found):
        cc=[lower_score(P,T,delet[i],exclude=i)for i in R];c,W=common(P,T,R,cc);u=coords(sub(c,c0),B,Fb);lam=dist(c,P[T[0]])-dist(c,P[R[0]]);assert lam>0
        assert all(dot(Q0[i],u)+F(lam,alpha[i])==1 for i in T)and all(dot(Q0[i],u)+F(lam,alpha[i])<1 for i in V if i not in T)
        g,cnt=split(Q0,T);total['polar_section_pair_checks']+=cnt
        for U0,V0 in splits:
            assert not(any(g[i]>0 for i in U0)and any(g[i]<0 for i in U0))
            assert not(any(V0[i]>0 for i in T)and any(V0[i]<0 for i in T))
            total['polar_split_non_crossing_checks']+=1
        splits.append((T,g));total['polar_strict_upper_faces']+=1
    total.update(dict(ordinary_score_sign_checks=sc,ordinary_full_target_masks=len(truth),actual_minimal_targets=len(found),actual_repair_witnesses=len(W0),actual_Delaunay_cells=len(cells),true_link_facets=len(Factual),full_affine_GP_checks=math.comb(len(P),d+1),full_lift_GP_checks=math.comb(len(P),d+2)))
    name=f'd{d}k{k}m{m}'+('-boundary' if boundary else '-interior')
    print(name,'v',len(V),'target splits',len(found),dict(total),flush=True)
    return dict(name=name,d=d,k=k,m=m,boundary=boundary,physical=P,scale=S*Z,core=R,projective=proj,trials=[tr,ga,tr2,tr3],ring_visible_facet=F0,targets=found,actual_link_facets=sorted(Factual),guards=[guards_int(P,T,R,w)for T,w in G.items()],ordinary_repair_scores=[dict(target=T,coefficients=[str(x*Z)for x in A]+[str(B*Z*Z),'-1'])for T,A,B in W0],polar={i:list(map(str,p))for i,p in Q0.items()},stats=dict(total))
def main():
    O=[];S=collections.Counter()
    for d,k,m in [(3,3,4),(3,3,6),(4,3,5),(4,4,4),(4,4,6),(5,4,5),(5,5,4),(6,4,4),(6,5,4),(6,6,4)]:
        for boundary in (False,True):
            q=build(d,k,m,boundary);O.append(q);S.update(q['stats']);S['controls']+=1
    print('TOTAL',dict(S),flush=True)
    (D/'replay.json').write_text(json.dumps(dict(total=dict(S),controls=O),sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':main()
