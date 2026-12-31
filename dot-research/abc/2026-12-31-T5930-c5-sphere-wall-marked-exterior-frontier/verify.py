# Exact ordinary geometry: no numerical optimizer or solver.
from fractions import Fraction as F
from pathlib import Path
import itertools,math,json
D=Path(__file__).resolve().parent
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def sub(x,y):return [a-b for a,b in zip(x,y)]
def det(A):
    A=[list(r)for r in A];n=len(A);d=1;sg=1
    for k in range(n-1):
        h=next((j for j in range(k,n)if A[j][k]),None)
        if h is None:return 0
        if h!=k:A[h],A[k]=A[k],A[h];sg=-sg
        b=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                q=A[i][j]*b-A[i][k]*A[k][j];assert q%d==0;A[i][j]=q//d
            A[i][k]=0
        d=b
    return sg*A[n-1][n-1]
def row(x):
    d=math.lcm(*(v.denominator for v in x));return [int(v*d)for v in x]
def bare_lift(x):
    return [*x,F(1),dot(x,x)]
def lift(x):return row(bare_lift(x))
def solve3(A,b):
    d=det(A);assert d
    return [F(det([[b[i]if j==k else a for j,a in enumerate(r)]for i,r in enumerate(A)]),d)for k in range(3)]
def exact_triples(P):
    # Independent physical catalogue: actual four-site circumcenters, not cone certificates.
    n=len(P);H=set();checks=0
    for I in itertools.combinations(range(n),4):
        # Degenerate 4 physical sets do not occur (single wall is a nonpole 5-minor).
        s=P[I[0]]
        A0=[[2*a for a in sub(P[i],s)]for i in I[1:]];b0=[dot(P[i],P[i])-dot(s,s)for i in I[1:]]
        M=[row(a+[b])for a,b in zip(A0,b0)];c=solve3([a[:3]for a in M],[a[3]for a in M])
        r=dot(sub(s,c),sub(s,c));Ppos=[];Z=[]
        for i,p in enumerate(P):
            e=r-dot(sub(p,c),sub(p,c));checks+=1
            if e>0:Ppos.append(i)
            if not e:Z.append(i)
        # Four-contact simple vertices permit arbitrary signs; sole five-contact
        # vertex requires separating local affine signs of K (the 2+3 circuit).
        if len(Ppos)>3:continue
        assert len(Z) in (4,5)
        for Q in itertools.combinations(Z,3-len(Ppos)):
            T=set(Ppos+list(Q))
            if Z==list(range(5)) and T.intersection(Z) in ({0,1,2},{3,4}):continue
            H.add(tuple(sorted(T)))
    return H,checks
def check1(S):
    P=[[F(a)for a in x]for x in S['P']];n=len(P);m=S['count'];assert n==m+5 and len(set(map(tuple,P)))==n
    K=P[:5];assert K==[[1,0,0],[F(-3,5),F(4,5),0],[F(-3,5),F(-4,5),0],[0,0,1],[0,0,-1]]
    assert all(dot(p,p)==1 for p in K) and all(dot(p,p)>1 for p in P[5:])
    # Sole-wall exact ordinary raw lifted minors, including the designated pole.
    Y=[lift(x)for x in P]+[[0,0,0,0,1]];zero=[I for I in itertools.combinations(range(n+1),5)if not det([Y[i]for i in I])]
    assert zero==[tuple(range(5))]
    # Rank-four K relation: normalized positive weights 3/8,5/16,5/16 vs 1/2,1/2.
    k=[[*(p[:]),F(1)]for p in K];c=[F(3,8),F(5,16),F(5,16),F(-1,2),F(-1,2)]
    assert all(sum(c[i]*k[i][j]for i in range(5))==0 for j in range(4))
    V=[]
    for p in P[5:]:
        d=dot(p,p)-1;v=[*(x/d for x in p),1/d];V.append(v)
        assert dot(v[:3],v[:3])==v[3]*(v[3]+1)
    # Cone representation for the pair S={1,2}: every external point
    # is dominated by pole alone using all five signed generators strictly.
    rows=[];scalar=0
    def conf(S,v,a):
        nonlocal scalar
        assert len(a)==5 and all(x>0 for x in a)
        t=[1 if i not in S else -1 for i in range(5)]
        assert [sum(t[i]*a[i]*k[i][j]for i in range(5))for j in range(4)]==v
        scalar+=4
    for i,(x,y,z,tau) in enumerate(V):
        a=[F(2,5)*x,x/2-F(5,8)*y,x/2+F(5,8)*y,(tau+F(3,5)*x+z)/2,(tau+F(3,5)*x-z)/2]
        conf({1,2},V[i],a);rows.append({'target':[1,2,5+i],'theta':'0','positive':[str(x)for x in a]})
    w=V[0]
    for j,v in enumerate(V[1:]):
        lo,hi=map(F,S['theta'][j]);assert 0<lo<hi<1
        for L,theta in (({0,1},hi),({0,2},lo)):
            u=[x-theta*y for x,y in zip(v,w)];x,y,z,tau=u
            assert x<0 and (y<0 if L=={0,1} else y>0)
            a=[-x,F(5,8)*abs(y),F(5,8)*abs(y),(tau-x+z)/2,(tau-x-z)/2]
            conf(L,u,a);rows.append({'target':sorted(L|{6+j}),'theta':str(theta),'positive':[str(x)for x in a]})
    # Actual rational ordinary ball witnesses for both marked triples.
    wins=[]
    for b,S0 in ((4,{0,1}),(-4,{0,2})):
        f=[2*x+b*y-z for x,y,_,z in V];t=(f[0]+max([F(0)]+f[1:]))/2
        assert f[0]>t>max([F(0)]+f[1:]) and t>0
        score=[2*x+b*y-1+t*(1-dot(p,p))for p in P for x,y,_ in [p]]
        assert all(score) and {i for i in range(n)if score[i]>0}==S0|{5}
        center=[1/t,F(b,2)/t,F(0)];r2=dot(center,center)+(t-1)/t;assert r2>0
        assert all((r2-dot(sub(center,p),sub(center,p))) * score[i]>0 for i,p in enumerate(P))
        wins.append({'target':sorted(S0|{5}),'t':str(t),'center':[str(x)for x in center],'r2':str(r2)})
    H,checks=exact_triples(P)
    marked=sorted({i for i in range(5,n)if any(tuple(sorted((a,b,i)))in H for a,b in itertools.combinations(range(3),2))})
    assert marked==[5] and {tuple(r['target'])for r in wins}<=H
    H5=[set(q)for q in itertools.combinations(range(n),5)if not any(set(t)<=set(q)for t in H)];off=sum(not{0,1,2}<=q for q in H5);assert off>0
    return dict(type=1,n=n,safe_fives=len(H5),off_target_safe_fives=off,sole_wall_minor_checks=math.comb(n+1,5),wall=zero[0],conic_rows=len(rows),positive_coefficients=5*len(rows),conic_coordinate_checks=scalar,physical_ball_witness_scores=2*n,ordinary_catalogue_scores=checks,ordinary_triples=len(H),marked=marked,marked_triples=[list(q)for q in sorted(H)if len(set(q)&set(range(3)))==2 and q[-1]>=5],records=rows,witnesses=wins)

def check2(S):
    P=[[F(a)for a in x]for x in S['P']];n=len(P);m=S['count'];assert n==m+6 and len(set(map(tuple,P)))==n
    K=P[:5];B=P[5];assert K==[[1,0,0],[F(-3,5),F(4,5),0],[F(-3,5),F(-4,5),0],[0,0,1],[0,0,-1]]
    assert all(dot(p,p)==1 for p in K) and dot(B,B)<1 and all(dot(p,p)>1 for p in P[6:])
    Y=[lift(x)for x in P]+[[0,0,0,0,1]];zero=[I for I in itertools.combinations(range(n+1),5)if not det([Y[i]for i in I])];assert zero==[tuple(range(5))]
    k=[[*(p[:]),F(1)]for p in K];c=[F(3,8),F(5,16),F(5,16),F(-1,2),F(-1,2)]
    assert all(sum(c[i]*k[i][j]for i in range(5))==0 for j in range(4))
    def norm(p):
        d=dot(p,p)-1;v=[*(x/d for x in p),1/d];assert dot(v[:3],v[:3])==v[3]*(v[3]+1);return v
    W=norm(B);assert W[3]<-1
    V=[norm(p)for p in P[6:]];rows=[]
    for j,v in enumerate(V):
        lo,hi=map(F,S['theta'][j]);assert 0<lo<hi<1
        for i,theta in ((3,lo),(4,hi)):
            u=[a-theta*b for a,b in zip(v,W)];x,y,z,tau=u;assert x>0 and tau>x
            assert z<0 if i==3 else z>0
            c=F(5,8)*(tau-x);a=[x+F(3,5)*c,(c+F(5,4)*y)/2,(c-F(5,4)*y)/2,abs(z)/2,abs(z)/2]
            assert all(t>0 for t in a)
            assert [sum((-1 if h==i else 1)*a[h]*k[h][g]for h in range(5))for g in range(4)]==u
            rows.append({'target':[i,5,6+j],'theta':str(theta),'positive':[str(x)for x in a]})
    # Pair {3,4} plus any outside label is impossible already on the
    # five contact K, because it specifies the other exceptional circuit orthant.
    # Independent full physical catalogue must agree for all target pair extensions.
    H,checks=exact_triples(P);T={3,4,5};mark=sorted({i for i in range(6,n)if any(tuple(sorted((a,b,i)))in H for a,b in itertools.combinations(T,2))})
    assert not mark
    H5=[set(q)for q in itertools.combinations(range(n),5)if not any(set(t)<=set(q)for t in H)];off=sum(not T<=q for q in H5);assert off>0
    return dict(type=2,n=n,safe_fives=len(H5),off_target_safe_fives=off,sole_wall_minor_checks=math.comb(n+1,5),wall=zero[0],conic_rows=len(rows),positive_coefficients=5*len(rows),conic_coordinate_checks=4*len(rows),direct_circuit_absent=m,ordinary_catalogue_scores=checks,ordinary_triples=len(H),marked=mark,records=rows)
if __name__=='__main__':print(json.dumps([(check1 if S['type']==1 else check2)(S)for S in json.loads((D/'input.json').read_text())],indent=2,sort_keys=True))
