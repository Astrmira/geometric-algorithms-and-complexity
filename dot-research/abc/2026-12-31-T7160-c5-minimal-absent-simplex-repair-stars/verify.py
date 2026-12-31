"""Exact independent Delaunay-simplex intersection and repair-star checks."""
from pathlib import Path
import itertools as I,collections,json,math
from core import det,dot,mask
from base import catalogue,subs
D=Path(__file__).parent
C=I.combinations

def replace_col(A,j,b):
    return [[b[i]if k==j else x for k,x in enumerate(r)]for i,r in enumerate(A)]

def numsolve(A,b):
    d=det(A)
    if not d:return None
    s=1 if d>0 else -1
    u=[s*det(replace_col(A,j,b))for j in range(len(A))]
    d*=s
    assert all(dot(r,u)==x*d for r,x in zip(A,b))
    return u,d

def lower_cells(P):
    n=len(P);d=len(P[0]);allP=[[1,*p]for p in P];Q=[dot(p,p)for p in P];out=[]
    for J in C(range(n),d+1):
        z=numsolve([allP[i]for i in J],[Q[i]for i in J]);assert z is not None
        u,v=z
        if any(dot(u,allP[i])>=v*Q[i]for i in range(n)if i not in J):continue
        A=[list(x)for x in zip(*[allP[i]for i in J])]
        bary=[numsolve(A,x)for x in allP];assert all(a[1]==bary[0][1]for a in bary)
        out.append(dict(tetra=J,mask=mask(J),numerators=[a[0]for a in bary],denominator=bary[0][1]))
    return out

def full_intersection(S,cell):
    # Independent polytope clipping in target barycentric coordinates:
    # lambda>=0, sum lambda=1, all tetra barycentric coordinates>=0.
    k=len(S);M=[[int(i==j)for j in range(k)]for i in range(k)]
    M += [[cell['numerators'][i][j]for i in S]for j in range(4)]
    assert all(any(r)for r in M) # minimal absent T not contained in a tetrahedron facet (GP).
    cov=0;verts=set();trials=0
    for J in C(range(len(M)),k-1):
        z=numsolve([[1]*k]+[M[i]for i in J],[1]+[0]*(k-1));trials+=1
        if z is None:continue
        a,b=z;v=[dot(r,a)for r in M]
        if min(v)<0:continue
        g=math.gcd(*a,b);verts.add(tuple(x//g for x in a+[b]))
        cov|=mask(i for i,x in enumerate(v)if x>0)
    return cov==(1<<len(M))-1,len(verts),trials

def run():
    out=[];total=collections.Counter()
    for x in json.load(open(D/'banks.json')):
        P=x['P'];n=len(P);M=(1<<n)-1;truth,sc,_=catalogue(P);cells=lower_cells(P);st=collections.Counter();record=[]
        st['true_tetrahedra']=len(cells);st['physical_score_comparisons']=sc
        incidence=collections.Counter(t for c in cells for t in C(c['tetra'],3))
        assert set(incidence.values())<={1,2}
        hull={i for t,v in incidence.items()if v==1 for i in t}
        L={};vertex_debt=collections.Counter()
        for r in range(n):
            F0={tuple(i for i in c['tetra']if i!=r)for c in cells if r in c['tetra']}
            V=sorted({i for f in F0 for i in f});E={e for f in F0 for e in C(f,2)}
            H={mask(t)for t in C(V,3)if t not in F0 and all(e in E for e in C(t,2))}
            cap=len(V)-4+(r in hull);assert 0<=len(H)<=cap
            L[r]=(H,cap);st['link_nonfacial_triangles']+=len(H);st['link_nonface_incidence_bound']+=cap
        st['hull_vertices']=len(hull);st['Delaunay_edges']=len({e for c in cells for e in C(c['tetra'],2)})
        assert st['link_nonface_incidence_bound']==2*st['Delaunay_edges']-4*n+len(hull)
        for k in (2,3,4):
            seen=set()
            for S in C(range(n),k):
                T=mask(S)
                if truth[T]or any(not truth[a]for a in subs(T)if a!=T):continue
                R=mask(i for i in range(n)if not T>>i&1 and truth[T|(1<<i)])
                if not R:continue
                st['minimal_absent_with_repairs']+=1;st['repair_labels']+=R.bit_count();assert R.bit_count()<=5-k
                if k==3:
                    for r in range(n):
                        if R>>r&1:
                            assert T in L[r][0];vertex_debt[r]+=1;st['minimal_absent_triple_repair_incidences']+=1
                star=[];full=[]
                for cell in cells:
                    ok,nv,ns=full_intersection(S,cell);st['intersection_polytopes']+=1;st['intersection_vertices']+=nv;st['active_system_checks']+=ns
                    if cell['mask']&R==R:star.append(cell)
                    if ok:
                        st['full_relative_intersection_cells']+=1;assert cell['mask']&R==R;full.append(cell['tetra'])
                assert full and star
                # Every target facet joined with every repair is a true Delaunay face.
                for i in S:
                    j=(T^(1<<i))|R
                    assert any(c['mask']&j==j for c in star);st['boundary_join_faces']+=1
                if R.bit_count()==5-k:
                    assert R not in seen;seen.add(R)
                    assert {c['mask']^R for c in star}=={T^(1<<i)for i in S}
                    st['maximal_repair_bistellar_stars']+=1;st[f'maximal_k{k}']+=1
                record.append(dict(target=S,repair_mask=R,full_cells=full,star=[c['tetra']for c in star]))
        assert all(vertex_debt[r]<=len(L[r][0])for r in range(n))
        print(x['name'],dict(st),flush=True);total.update(st);out.append(dict(name=x['name'],records=record,stats=dict(st)))
    print('TOTAL',dict(total),flush=True)
    (D/'replay.json').write_text(json.dumps(dict(total=dict(total),stocks=out),sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':run()
