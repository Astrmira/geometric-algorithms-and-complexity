# Independent exact verifier: rational polynomial determinants and physical circumspheres.
import itertools,math,json,sys
from pathlib import Path
from fractions import Fraction as F
D=Path(__file__).resolve().parent
def C(n,k):return itertools.combinations(range(n),k)
def dot(u,v):return sum(a*b for a,b in zip(u,v))
def sub(u,v):return [a-b for a,b in zip(u,v)]
def det(A):
    A=[list(map(F,r))for r in A];n=len(A);ans=F(1)
    for j in range(n):
        k=next((i for i in range(j,n)if A[i][j]),None)
        if k is None:return F(0)
        if k!=j:A[k],A[j]=A[j],A[k];ans=-ans
        d=A[j][j];ans*=d
        for i in range(j+1,n):
            q=A[i][j]/d
            if q:
                for h in range(j+1,n):A[i][h]-=q*A[j][h]
    return ans
def solve(A,b):
    d=det(A);assert d
    return [det([[b[i]if j==k else a for j,a in enumerate(r)]for i,r in enumerate(A)])/d for k in range(len(A))]
def raw_lift(P):return [[*p,F(1),dot(p,p)]for p in P]+[[0,0,0,0,1]]
def sphere_rows(P):
    out=[]
    for p in P:
        q=dot(p,p);x=[*(2*a/(1+q)for a in p),(q-1)/(q+1)]
        assert dot(x,x)==1
        out.append([*x,F(1)])
    out.append([0,0,0,1,1])
    return out
def major(Y):return {I:det([Y[i]for i in I])for I in C(17,5)}
def sign(x):return (x>0)-(x<0)
def actual_catalogue(P):
    U=set();checks=0
    for I in C(16,4):
        o=P[I[0]];A=[[2*a for a in sub(P[i],o)]for i in I[1:]];b=[dot(P[i],P[i])-dot(o,o)for i in I[1:]]
        p=solve(A,b);r2=dot(sub(p,o),sub(p,o));assert r2>0
        s=[sign(r2-dot(sub(p,v),sub(p,v)))for v in P]
        assert tuple(i for i,z in enumerate(s)if not z)==I
        checks+=len(P)
        m=sum(1<<i for i,z in enumerate(s)if z>0)
        for k in range(5):
            for J in itertools.combinations(I,k):U.add(m|sum(1<<j for j in J))
    return U,checks
def cap_catalogue(Y,M):
    # From 17 S^3 rows, 4-contact signed affine-normal rays. The last
    # row is fixed pole; enforce negative label on it even if on contact.
    U=set()
    for I in C(17,4):
        # det order [I,j] is a common sign of one normal's score.
        v={}
        for j in range(17):
            if j not in I:
                K=tuple(sorted((*I,j)));v[j]=sign(M[K])*(-1)**sum(i>j for i in I)
                assert v[j]
        for a in (-1,1):
            if v.get(16,0)*a>0:continue
            m=sum(1<<j for j,s in v.items()if j<16 and s*a>0);B=[i for i in I if i<16]
            for k in range(len(B)+1):
                for J in itertools.combinations(B,k):U.add(m|sum(1<<j for j in J))
    return U
def check(S):
    P=[[F(a)for a in p]for p in S['points']];e=F(S['epsilon']);dr=list(map(F,S['direction']));m=S['move'];K=tuple(S['wall']);assert len(P)==16 and e>0
    def at(s):return [[a+s*e*b for a,b in zip(p,dr)]if j==m else p[:]for j,p in enumerate(P)]
    V=[at(s)for s in (-1,0,1)];M=[major(raw_lift(p))for p in V];Sm=[major(sphere_rows(p))for p in V]
    assert [I for I,x in M[1].items()if x==0]==[K]
    assert not any(x==0 for i in (0,2)for x in M[i].values())
    # Change of basis and independently computed sphere rows preserve every sign up to one global orientation.
    ratio={sign(x)*sign(Sm[t][I])for t in range(3)for I,x in M[t].items()if x}
    assert len(ratio)==1 and 0 not in ratio and all((x==0)==(Sm[t][I]==0)for t in range(3)for I,x in M[t].items())
    small=None
    for I,c in M[1].items():
        aa=(M[2][I]+M[0][I])/2-c;bb=(M[2][I]-M[0][I])/2
        # Determinants are polynomials <=2 in normalized path variable s.
        if I==K:
            assert c==0 and abs(bb)>abs(aa) and bb
            assert M[0][I]*M[2][I]<0
        else:
            assert c and M[0][I]*c>0 and M[2][I]*c>0
            if aa and abs(bb)<2*abs(aa):
                y=c-bb*bb/(4*aa);assert y*c>0
            # minimum distance from zero along closed interval, normalized by initial |c|
            gap=min(abs(M[0][I]),abs(M[2][I]))
            if aa and abs(bb)<2*abs(aa):gap=min(gap,abs(c-bb*bb/(4*aa)))
            gap/=abs(c)
            small=gap if small is None else min(small,gap)
    # Every stock stays distinct: fixed labels are already distinct; any coincidence
    # would force many 5-minors to vanish. All 4-row subsets independent for same reason.
    X=[actual_catalogue(V[i])for i in (0,2)]
    for j,i in enumerate((0,2)):assert X[j][0]==cap_catalogue(sphere_rows(V[i]),Sm[i])
    A,B=X[0][0],X[1][0];g=sorted(B-A);l=sorted(A-B)
    assert g==S['gain'] and l==S['loss'] and len(g)==len(l)==1
    assert sum(t.bit_count()==3 for t in g+l)==1
    safe_counts=[];all_pole_min=[];sphere_safe=[]
    for U in (A,B):
        Vt=[q for q in U if q.bit_count()==3];h=sum(not any(q&f==q for q in Vt)for f in (sum(1<<i for i in I)for I in C(16,5)));assert h>0;safe_counts.append(h)
        full=U|{((1<<17)-1)^q for q in U};sph=[q for q in full if q.bit_count()==3]
        H=[f for f in (sum(1<<i for i in I)for I in C(17,5))if not any(q&f==q for q in sph)]
        hc=[sum(not(f>>i&1)for f in H)for i in range(17)];assert min(hc)>0 and hc[16]==h
        all_pole_min.append(min(hc));sphere_safe.append(len(H))
    T,L=(g[0],l[0])if g[0].bit_count()==3 else (l[0],g[0])
    E=sum(1<<i for i in K if i<16);A=T&E;B=T&~E
    Y=raw_lift(P);C0=[Y[i]for i in K]
    for J in C(5,4):
        c=[(-1)**i*det([[C0[h][j]for j in J]for h in range(5)if h!=i])for i in range(5)]
        if any(c):break
    assert all(c) and all(sum(c[i]*C0[i][j]for i in range(5))==0 for j in range(5))
    assert min(sum(x>0 for x in c),sum(x<0 for x in c))==2
    if sum(1<<i for i,x in zip(K,c)if x>0 and i<16)!=A:c=[-x for x in c]
    assert sum(1<<i for i,x in zip(K,c)if x>0 and i<16)==A
    if 16 in K:
        assert c[-1]<0 and L==A|(((1<<16)-1)&~(E|B))
        assert all(p[2]==0 for i,p in enumerate(P)if E>>i&1)
        assert all(bool(B>>i&1)==(p[2]>0)for i,p in enumerate(P)if not E>>i&1)
    else:
        assert L==B|(E^A)
        assert all(dot(p,p)==1 for i,p in enumerate(P)if E>>i&1)
        assert all(bool(B>>i&1)==(dot(p,p)<1)for i,p in enumerate(P)if not E>>i&1)
    assert (A.bit_count(),B.bit_count(),L.bit_count())==[(3,0,2),(2,1,13),(2,1,4),(3,0,15)][S['case']]
    return dict(case=S['case'],wall=K,epsilon=str(e),all_minor_checks=3*math.comb(17,5),min_relative_nonwall_minor=str(small),sphere_minor_checks=3*math.comb(17,5),ordinary_scores=sum(x[1]for x in X),safe_counts=safe_counts,all_pole_min=all_pole_min,sphere_safe=sphere_safe,all_trace_mask_counts=[len(x[0])for x in X],tri_counts=[sum(q.bit_count()==3 for q in x[0])for x in X],triple_gain=[q for q in g if q.bit_count()==3],triple_loss=[q for q in l if q.bit_count()==3],gain=g,loss=l,critical_triple=T,other_cap=L,A=A,B=B,blockers=E^A,circuit=[str(x)for x in c])
if __name__=='__main__':
    result=[check(S)for S in json.loads((D/'input.json').read_text())]
    print(json.dumps(result,sort_keys=True,indent=2))
