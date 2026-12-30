from fractions import Fraction as F
from itertools import combinations,product
from math import lcm,gcd
import random,json
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def norm2(a):return dot(a,a)
def det(M):
    M=[list(r)for r in M];n=len(M);last=1;sgn=1
    for k in range(n-1):
        i=next((i for i in range(k,n)if M[i][k]),None)
        if i is None:return 0
        if i!=k:M[i],M[k]=M[k],M[i];sgn=-sgn
        p=M[k][k]
        for i in range(k+1,n):
          for j in range(k+1,n):
            z=M[i][j]*p-M[i][k]*M[k][j];assert z%last==0;M[i][j]=z//last
        for i in range(k+1,n):M[i][k]=0
        last=p
    return sgn*M[-1][-1]
def clear(r):
    r=list(map(F,r));D=lcm(*(z.denominator for z in r));v=[z.numerator*(D//z.denominator)for z in r];g=gcd(*v);return tuple(x//g for x in v)
def cof(q):
    v=[(-1)**j*det([r[:j]+r[j+1:] for r in q]) for j in range(5)];g=gcd(*v)
    if g:return tuple(x//g for x in v)
    return None
def hull(P):
    R=[clear([F(1),*p])for p in P];F0={};tests=0;qs=0
    for q in combinations(range(len(R)),4):
        c=cof([R[i]for i in q])
        if c is None:continue
        qs+=1;s=0;Z=[];valid=True
        for i,r in enumerate(R):
            d=dot(c,r);tests+=1
            if not d:Z.append(i)
            else:
                d=1 if d>0 else -1
                if not s:s=d
                elif s!=d:valid=False;break
        if valid:
            assert s
            F0[tuple(Z)]=tuple(s*x for x in c)
    return R,F0,tests,qs
def sphere2(a,b):r=a*a+b*b;return (2*a/(1+r),2*b/(1+r),(1-r)/(1+r),F(0))
def stereo(p):r=norm2(p);return tuple(2*x/(1+r)for x in p)+((1-r)/(1+r),)
def unstereo(u):return tuple(x/(1+u[3])for x in u[:3])
def rotate(u,a,b,t):
    c=(1-t*t)/(1+t*t);s=2*t/(1+t*t);v=list(u);v[a]=c*u[a]-s*u[b];v[b]=s*u[a]+c*u[b];return tuple(v)
box=[tuple(F(j)*F(k,3)for j,k in zip(s,(1,2,2)))+(F(0),)for s in product((-1,1),repeat=3)]+[(F(0),F(0),F(0),F(1))]
circ=[(F(1),F(0)),(F(0),F(1)),(F(-1),F(0)),(F(0),F(-1))]
prod4=[tuple(F(3,5)*x for x in u)+tuple(F(4,5)*x for x in v)for u,v in product(circ,repeat=2)]
rich=[sphere2(F(a),F(b))for a,b in [(0,0),(1,0),(-1,0),(0,1),(0,-1),(2,1),(-1,2),(2,-1),(1,2),(-2,-1)]]+[(F(0),F(0),F(0),F(1))]
def normals(A):
    return [cross(sub(A[j],A[i]),sub(A[k],A[i]))for i,j,k in combinations(range(4),3)]
def edges(A):return [sub(A[j],A[i])for i,j in combinations(range(4),2)]
def sep(A,B):
    count=0
    for n in normals(A)+normals(B)+[cross(a,b)for a,b in product(edges(A),edges(B))]:
        if not any(n):continue
        a=[dot(p,n)for p in A];b=[dot(p,n)for p in B];count+=1
        if max(a)<=min(b)or max(b)<=min(a):return count
    raise AssertionError("macro tetra interiors overlap / no exact separator")
def normals_any(A):
    return [cross(sub(b,a),sub(c,a))for a,b,c in combinations(A,3)]
def edges_any(A):return [sub(b,a)for a,b in combinations(A,2)]
def weaksep(A,B):
    count=0
    for n in normals_any(A)+normals_any(B)+[cross(u,v)for u,v in product(edges_any(A),edges_any(B))]:
        if not any(n):continue
        u=[dot(p,n)for p in A];v=[dot(p,n)for p in B];count+=1
        if max(u)<=min(v)or max(v)<=min(u):return count
    raise AssertionError("no exact weak separator for degenerate macro hull and full cell")
def planeid(n,d):
    v=[*n,d];g=gcd(*v);assert g;v=[x//g for x in v]
    if next(x for x in v if x)<0:v=[-x for x in v]
    return tuple(v)
def planar_cycle(X,ids,n):
    j=next(j for j,x in enumerate(n)if x)
    PP={i:tuple(v for k,v in enumerate(X[i])if k!=j)for i in ids};ids=sorted(ids,key=lambda i:PP[i])
    def o(i,j,k):
        a,b,c=PP[i],PP[j],PP[k];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    low=[];hi=[]
    for i in ids:
        while len(low)>=2 and o(low[-2],low[-1],i)<=0:low.pop()
        low.append(i)
    for i in reversed(ids):
        while len(hi)>=2 and o(hi[-2],hi[-1],i)<=0:hi.pop()
        hi.append(i)
    r=low[:-1]+hi[:-1];assert set(r)==set(ids);return r
def celltri(X,ids):
    ids=list(ids);F={};v0=min(ids);T=[]
    for q in combinations(ids,3):
        a,b,c=[X[j]for j in q];n=cross(sub(b,a),sub(c,a))
        if not any(n):continue
        d=dot(n,a);V=[dot(n,X[i])-d for i in ids]
        if max(V)<=0 or min(V)>=0:
            f=tuple(i for i,t in zip(ids,V)if t==0);F[f]=(n,d)
    planes=set();vol=0
    for f,(n,d) in F.items():
        planes.add(planeid(n,d))
        if v0 in f:continue
        r=planar_cycle(X,f,n)
        for j in range(1,len(r)-1):
            q=(v0,r[0],r[j],r[j+1]);A=[X[i]for i in q]
            a=abs(det([[1,*p]for p in A]));assert a;vol+=a;T.append(q)
    assert len(T)>=len(ids)-3 and set(i for q in T for i in q)==set(ids)
    return T,vol,planes
def run(name,U,k,bits,seed,equator=False):
    rng=random.Random(seed);eps=F(1,1<<bits);m=len(U)
    assert all(norm2(u)==1 for u in U)and len(set(U))==m
    P=[];owner=[]
    for i,u in enumerate(U):
        for j in range(k):
            if equator and u[3]==0:
                v=rotate(u,0,1,eps*(j+1)*(i+1));v=rotate(v,1,2,eps*(j+2)*(i+3))
            else:
                p=unstereo(u);p=tuple(v+eps*rng.randint(-50,50)for v in p);v=stereo(p)
            assert norm2(v)==1 and norm2(sub(v,u))<(eps*1000)**2
            P.append(v);owner.append(i)
    assert len(set(P))==len(P)
    MR,MF,mt,mq=hull(U);R,AF,at,aq=hull(P)
    assert any(len(h)>4 for h in MF)
    ass={h:[]for h in MF};rless=0;local=0;macrospans=0;repeat=0;other=[]
    for F0,coeff in AF.items():
        I=sorted(set(owner[i]for i in F0))
        if len(I)==1:local+=1
        q=next((q for q in combinations(I,4)if cof([MR[i]for i in q])is not None),None)
        if q is None:rless+=1;other.append((I,coeff));continue
        H=[h for h in MF if set(I)<=set(h)]
        assert len(H)==1,(name,I,q,H)
        h=H[0];assert not any(q==u for u,I0 in ass[h]);ass[h].append((q,I));macrospans+=1
        if len(I)<len(F0):repeat+=1
    d=lcm(*(v.denominator for u in U for v in u));coords=[[int(v*d)for v in u]for u in U]
    sepc=0;pairs=0;per=[];decomp_planes=0;weighted=0;volumechecks=0;decomptets=0;degsep=0;degcases=0;rank2plane=0
    chart={};plane_registry={}
    for h,Qq in ass.items():
        r=len(h);qs=[q for q,I in Qq];assert len(qs)<r*(r-1)//2
        c=MF[h];j=next(j for j in range(4)if c[j+1]);X={i:tuple(v for t,v in enumerate(coords[i])if t!=j)for i in h};chart[h]=X
        for a,b in combinations(qs,2):
            sepc+=sep([X[i]for i in a],[X[i]for i in b]);pairs+=1
        # Triangulate entire cells with their own vertices, not just a chosen tetra.
        cellT=[];sumvol=0;planes=set();W=0
        for q,I in Qq:
            T,V,Tplanes=celltri(X,I);cellT+=T;sumvol+=V;planes.update(Tplanes);W+=len(I)-3
        assert W<=len(cellT)<r*(r-1)//2
        _,Vh,_=celltri(X,h);assert sumvol==Vh
        for a,b in combinations(cellT,2):
            sepc+=sep([X[i]for i in a],[X[i]for i in b]);pairs+=1
        weighted+=W;decomp_planes+=len(planes);plane_registry[h]=planes;volumechecks+=1;decomptets+=len(cellT)
        per.append([len(h),len(qs),W,len(cellT),len(planes)])
    # Check all remaining actual facets against an eligible macro partition and
    # obtain actual exact weak separating planes from every macro cell interior.
    for I,c in other:
        H=[h for h,ch in MF.items()if set(I)<=set(h) and dot(c[1:],ch[1:])>0]
        assert H,(name,I)
        h=H[0];X=chart[h];K=[X[i]for i in I];degcases+=1
        for q,J in ass[h]:
            degsep+=weaksep(K,[X[j]for j in J])
        if len(K)>=3:
            n0=next((cross(sub(K[j],K[i]),sub(K[k],K[i]))for i,j,k in combinations(range(len(K)),3)if any(cross(sub(K[j],K[i]),sub(K[k],K[i])))),None)
            if n0 is not None:
                assert all(dot(n0,p)==dot(n0,K[0])for p in K)
                assert planeid(n0,dot(n0,K[0])) in plane_registry[h];rank2plane+=1
    rich_sum=sum(len(h)*(len(h)-3)for h in MF);assert rich_sum<=2*m*(m-3)
    assert macrospans<=sum(len(h)*(len(h)-1)//2 for h in MF)<=3*m*(m-3)
    return dict(stock=name,macros=m,micro=k,total_sites=len(P),macro_facets=len(MF),macro_nonsimplicial=sum(len(h)>4 for h in MF),actual_facets=len(AF),actual_nonsimplicial=sum(len(h)>4 for h in AF),actual_max_facet_size=max(map(len,AF)),macrospan_facets=macrospans,macrospan_repeated_cluster_facets=repeat,remaining_macro_rank_le2_facets=rless,local_facets=local,macro_hull_sign_tests=mt,actual_hull_sign_tests=at,macro_affine_independent_quadruples=mq,actual_affine_independent_quadruples=aq,macro_angle_tetra_pair_separation_checks=pairs,exact_separating_axis_dot_tests=sepc,per_macro_facet_size_and_count=per,macro_rich_sum=rich_sum,macro_partition_volume_checks=volumechecks,macro_partition_tetrahedra=decomptets,macro_weighted_excess=weighted,macro_cell_boundary_planes=decomp_planes,degenerate_macro_facets_partition_checked=degcases,degenerate_macro_weak_separation_axis_tests=degsep,rank2_macro_circle_plane_matches=rank2plane,angle_count_bound=sum(len(h)*(len(h)-1)//2 for h in MF))
ans=[run('rectangular-pyramid-generic',box,3,30,8191),run('rectangular-pyramid-richer-actual-face',box,2,40,8192,True),run('product-square-torus',prod4,2,36,8193),run('ten-cosphere-pyramid',rich,2,44,8194)]
print(json.dumps(ans,separators=(',',':')))
