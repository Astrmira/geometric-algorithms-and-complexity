"""Exact ordinary repair targets as upper regular simplices in a common polar polytope."""
from pathlib import Path
from fractions import Fraction as F
import itertools as I,collections,json,math,hashlib
from core import dot,det,mask
from codim import truth_witnesses,lower_cells,solve,numsolve,sub,add,dist
D=Path(__file__).parent
C=I.combinations
def lower_score(P,R,cells,exclude=None):
    J=next(q for q in cells if set(R)<=set(q));A=[[1,*P[i]]for i in J]
    u=solve(A,[dot(P[i],P[i])for i in J]);h=solve(A,[0 if i in R else -1 for i in J]);eps=F(1)
    for i,p in enumerate(P):
        if i in J or i==exclude:continue
        x=[1,*p];g=dot(u,x)-dot(p,p);v=dot(h,x);assert g<0
        if v>0:eps=min(eps,-g/(2*v))
    a=add(u,h,eps);assert all((dot(a,[1,*p])-dot(p,p)==0)if i in R else (dot(a,[1,*p])-dot(p,p)<0)for i,p in enumerate(P)if i!=exclude)
    return [x/2 for x in a[1:]]
def nullspace(A,n):
    M=[list(map(F,a))for a in A];pivot=[];i=0
    for j in range(n):
        r=next((r for r in range(i,len(M))if M[r][j]),None)
        if r is None:continue
        M[i],M[r]=M[r],M[i];q=M[i][j];M[i]=[t/q for t in M[i]]
        for r in range(len(M)):
            if r==i:continue
            q=M[r][j];M[r]=[x-q*y for x,y in zip(M[r],M[i])]
        pivot.append(j);i+=1
    B=[];free=[j for j in range(n)if j not in pivot]
    for j in free:
        a=[F(0)]*n;a[j]=1
        for i,h in enumerate(pivot):a[h]=-M[i][j]
        assert all(dot(a,v)==0 for v in A);B.append(a)
    return B,free
def coords(u,B,F0):
    z=[u[i]for i in F0];assert all(sum(t*b[j]for t,b in zip(z,B))==u[j]for j in range(len(u)));return z
def common(P,T,R,C0):
    t0=T[0];G=[]
    for r,c in zip(R,C0):
        w=[dist(c,p)-dist(c,P[t0])for p in P];assert all(w[i]==0 for i in T)and w[r]<=0 and all(w[i]>0 for i in range(len(P))if i not in (*T,r))
        G.append([w[j]for j in R])
    A=[[F(1)]*len(R)]+[[w[j]-w[0]for w in G]for j in range(1,len(R))];s=solve(A,[1]+[0]*(len(R)-1));assert min(s)>0
    z=[sum(a*c[j]for a,c in zip(s,C0))for j in range(len(P[0]))];q=[dist(z,p)for p in P];assert all(q[t]==q[t0]for t in T)and all(q[r]==q[R[0]]<q[t0]for r in R) and all(q[j]>q[t0]for j in range(len(P))if j not in set(T)|set(R))
    return z,s

def row(v):
    z=math.lcm(*(F(x).denominator for x in v));return [int(x*z)for x in v]
def normal(Q):
    A=[row([1,*q])for q in Q];m=len(A)+1
    w=[(-1)**j*det([[x[k]for k in range(m)if k!=j]for x in A])for j in range(m)];assert any(w) and all(dot(w,x)==0 for x in A)
    return w
def affine_independent(Q):
    A=[row([1,*q])for q in Q];return any(det([[x[j]for j in J]for x in A])for J in C(range(len(A[0])),len(A)))
def barycentric(P,x):
    # A simplex of any affine dimension. Use one independent coordinate subsystem.
    A=[list(c)for c in zip(*[[1,*p]for p in P])];b=[1,*x];m=len(P)
    for J in C(range(len(A)),m):
        if det([row(A[j])for j in J]):
            w=solve([A[j]for j in J],[b[j]for j in J]);assert all(dot(z,w)==v for z,v in zip(A,b));return w
    raise AssertionError('not independent')
def split(P,T):
    A=[P[i]for i in T];m=len(A);assert affine_independent(A);g=normal(A);val={i:dot(g,[1,*p])for i,p in P.items()}
    assert {i for i,x in val.items()if not x}==set(T)
    L=[i for i in P if val[i]<0];R=[i for i in P if val[i]>0];assert L and R
    c=0
    # Every section vertex is in the convex hull of these pairwise edge/segment
    # intersections; this overenumeration independently verifies exact section=T.
    for i in L:
        for j in R:
            t=F(-val[i],val[j]-val[i]);z=add(P[i],sub(P[j],P[i]),t);w=barycentric(A,z);assert min(w)>=0;c+=1
    return val,c

def run(P,name):
    n=len(P);d=len(P[0]);truth,_,sc=truth_witnesses(P);cells=lower_cells(P);by={r:[]for r in range(n)};repaircell={}
    for r in range(n):
        I0=[i for i in range(n)if i!=r];repaircell[r]=[tuple(I0[i]for i in J)for J in lower_cells([P[i]for i in I0])]
    faces=[set()for _ in range(d+2)]
    for J in cells:
        for j in range(1,d+2):faces[j].update(C(J,j))
    Bf=collections.Counter(t for J in cells for t in C(J,d));boundary=[set()for _ in range(d+1)]
    for t,v in Bf.items():
        if v==1:
            for j in range(1,d+1):boundary[j].update(C(t,j))
    targets=[];cache={};st=collections.Counter();center_cache={}
    for k in range(2,d+2):
        for T in C(range(n),k):
            a=mask(T)
            if truth[a] or any(not truth[mask(q)]for l in range(k)for q in C(T,l)):continue
            repairs=[r for r in range(n)if r not in T and truth[a|(1<<r)]]
            if not repairs:continue
            assert len(repairs)<=d-k+2
            st['minimal_absent_with_repairs']+=1
            C0={r:lower_score(P,T,repaircell[r],exclude=r)for r in repairs}
            for l in range(1,len(repairs)+1):
                for R in C(repairs,l):
                    m=d-l+1;c,w=common(P,T,R,[C0[r]for r in R]);st['all_common_centers']+=1
                    if R not in cache:
                        c0=lower_score(P,R,cells);B,F0=nullspace([sub(P[r],P[R[0]])for r in R[1:]],d);assert len(B)==m
                        alpha={j:dist(c0,P[j])-dist(c0,P[R[0]])for j in range(n)if j not in R};assert min(alpha.values())>0
                        p={j:[F(2*dot(b,sub(P[j],P[R[0]])),x)for b in B]for j,x in alpha.items()}
                        link=sorted({j for J in cells if set(R)<=set(J)for j in J if j not in R})
                        # Every genuine link label is a strict nonzero polar vertex;
                        # every incident full simplex gives a strict nonzero polar facet.
                        for j in link:
                            cc=lower_score(P,tuple(sorted(R+(j,))),cells);z=coords(sub(cc,c0),B,F0)
                            assert dot(p[j],z)==1 and all(dot(q,z)<1 for i,q in p.items()if i!=j)
                            st['actual_polar_vertex_exposures']+=1
                        for J in cells:
                            if not set(R)<=set(J):continue
                            U=[i for i in J if i not in R];cc=lower_score(P,J,cells);z=coords(sub(cc,c0),B,F0)
                            assert all(dot(p[i],z)==1 for i in U)and all(dot(q,z)<1 for i,q in p.items()if i not in U)
                            assert affine_independent([p[i]for i in U]);st['actual_polar_facet_exposures']+=1
                        Q={j:p[j]for j in link};isboundary=R in boundary[l]
                        if isboundary:Q[-1]=[F(0)]*m
                        assert any(affine_independent([Q[i]for i in U])for U in C(Q,m+1))
                        cache[R]=dict(c0=c0,B=B,free=F0,alpha=alpha,polar=p,Q=Q,link=link,boundary=isboundary,splits=[],exposed=[]);st['actual_polar_cores']+=1
                    Z=cache[R];p=Z['polar'];alpha=Z['alpha'];u=coords(sub(c,Z['c0']),Z['B'],Z['free']);lam=dist(c,P[T[0]])-dist(c,P[R[0]]);assert lam>0
                    assert all(dot(q,u)+F(lam,alpha[j])==(1)for j,q in p.items()if j in T)
                    assert all(dot(q,u)+F(lam,alpha[j])<1 for j,q in p.items()if j not in T)
                    assert affine_independent([p[j]for j in T])and set(T)<=set(Z['link'])
                    # Artificial boundary vertex at origin height -1 lies strictly below all these supports.
                    assert -lam<1
                    Z['exposed'].append(dict(T=T,normal=list(map(str,u)),height_coeff=str(lam),positive_weights=list(map(str,w))))
                    st['strict_upper_repair_faces']+=1
                    if k==m:
                        val,cnt=split(Z['Q'],T)
                        for U,V in Z['splits']:
                            assert not(any(val[j]>0 for j in U)and any(val[j]<0 for j in U))
                            assert not(any(V[j]>0 for j in T)and any(V[j]<0 for j in T))
                            st['noncrossing_split_comparisons']+=1
                        Z['splits'].append((T,val));st['exact_split_faces']+=1;st['section_pair_intersection_checks']+=cnt
    out=[]
    for R,Z in sorted(cache.items()):
        m=d-len(R)+1;v=len(Z['link'])
        if m>=2:assert len(Z['splits'])<=v-m-1+Z['boundary'];st['split_local_capacity']+=v-m-1+Z['boundary']
        out.append(dict(core=R,boundary=Z['boundary'],link=Z['link'],support_center=list(map(str,Z['c0'])),basis=[list(map(str,b))for b in Z['B']],polar={j:list(map(str,p))for j,p in Z['Q'].items()},heights={**{j:str(F(1,Z['alpha'][j]))for j in Z['link']},**({-1:'-1'}if Z['boundary']else {})},faces=Z['exposed'],splits=[T for T,v in Z['splits']]))
    # Sum the local v-m-1+boundary capacities on ALL faces of each relevant size.
    G={}
    for k in range(2,d+1):
        r=d-k+1;inc=sum(1 for R,Z in cache.items()if len(R)==r for T,v in Z['splits'])
        cap=(r+1)*len(faces[r+1])-(k+1)*len(faces[r])+len(boundary[r]);assert inc<=cap
        G[k]=dict(incidences=inc,capacity=cap)
    st['all_score_masks']=len(truth);st['physical_score_comparisons']=sc
    print(name,dict(st),'global',G,flush=True);return dict(name=name,n=n,d=d,stats=dict(st),global_split_bounds=G,cores=out)

def main():
    B=json.load(open(D/'banks.json'));p=D/'codim-replay.json';assert hashlib.sha256(p.read_bytes()).hexdigest()=='568afb0936913fac8f05acebbf81a0d94c0b88c7dcd75441f4d8e64e1d83980d'
    Q=json.load(open(p))['controls']
    # One interior and one boundary true sharp stock for each non-3 dimension, v6.
    for z in Q:
        if z['v']==6:B.append(dict(name=z['result']['name'],P=z['physical']))
    O=[];S=collections.Counter()
    for z in B:
        q=run(z['P'],z['name']);O.append(q);S.update(q['stats'])
    print('TOTAL',dict(S),flush=True)
    (D/'replay.json').write_text(json.dumps(dict(total=dict(S),controls=O),sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':main()
