import json,sys,time,random,itertools,hashlib
from fractions import Fraction
import numpy as np
from scipy import sparse
from scipy.optimize import linprog

raw=json.loads(RAW_JSON)
rows=raw["rows"]; n=raw["n"]; m=len(rows)
assert n==30 and m==150 and all(len(r)==3 and len({v for v,b in r})==3 for r in rows)
edges=[]; byv=[[] for _ in range(n)]; byr=[]
for r,row in enumerate(rows):
    er=[]
    for v,b in row:
        j=len(edges); edges.append((v,r,b)); byv[v].append(j); er.append(j)
    byr.append(er)
E=len(edges); cap=[max(sum(edges[e][2] for e in es),sum(1-edges[e][2] for e in es)) for es in byv]
patterns=[tuple(t for t in itertools.product((0,1),repeat=3) if any(t[j]==b for j,(v,b) in enumerate(row))) for row in rows]
assert all(len(S)==7 for S in patterns)
# Sparse integer system, variables all in [0,1] except final rate.
nv=0
def alloc(shape):
    global nv
    k=int(np.prod(shape)); a=np.arange(nv,nv+k,dtype=np.int64).reshape(shape); nv+=k; return a
p=alloc((n,)); yp=alloc((n*(n-1)//2,))
Y={uv:int(j) for uv,j in zip(itertools.combinations(range(n),2),yp)}
def yy(u,v):
    return int(p[u]) if u==v else Y[tuple(sorted((u,v)))]
f=alloc((E,)); g=alloc((E,)); lam=alloc((m,7))
F=alloc((n,2,E)); G=alloc((n,2,E)); L=alloc((n,2,m,7))
rate_id=nv
er=[];ec=[];ed=[]; eb=[]
ar=[];ac=[];ad=[]; ab=[]
def row_coeff(terms):
    d={}
    for j,c in terms:
        j=int(j); d[j]=d.get(j,0)+int(c)
    return [(j,c) for j,c in d.items() if c]
def eq(terms,b=0):
    k=len(eb)
    for j,c in row_coeff(terms): er.append(k);ec.append(j);ed.append(c)
    eb.append(int(b))
def ub(terms,b=0):
    k=len(ab)
    for j,c in row_coeff(terms): ar.append(k);ac.append(j);ad.append(c)
    ab.append(int(b))
for (u,v),j in Y.items():
    ub([(j,1),(p[u],-1)])
    ub([(j,1),(p[v],-1)])
    ub([(p[u],1),(p[v],1),(j,-1)],1)
for v,es in enumerate(byv):
    eq([(f[e],1) for e in es],1)
    eq([(f[e],1) for e in es if edges[e][2]==1]+[(p[v],-1)])
    ub([(g[e],-1) for e in es],-1)
    ub([(g[e],1) for e in es],cap[v])
for r,es in enumerate(byr):
    ub([(f[e],1) for e in es],1);eq([(g[e],1) for e in es],1)
for e,(v,r,b) in enumerate(edges):
    ub([(f[e],1),(g[e],-1)])
    if b: ub([(g[e],1),(p[v],-1)])
    else: ub([(g[e],1),(p[v],1)],1)
for r,row in enumerate(rows):
    eq([(lam[r,k],1) for k in range(7)],1)
    for i,(v,b) in enumerate(row):
        eq([(lam[r,k],1) for k,t in enumerate(patterns[r]) if t[i]]+[(p[v],-1)])
    for i,j in itertools.combinations(range(3),2):
        eq([(lam[r,k],1) for k,t in enumerate(patterns[r]) if t[i] and t[j]]+[(yy(row[i][0],row[j][0]),-1)])
# Scaled affine expressions as (terms, constant).
def wexpr(u,b):
    return ([(p[u],1)],0) if b else ([(p[u],-1)],1)
def mexpr(u,b,v):
    if u==v: return ([(p[u],1)],0) if b else ([],0)
    return ([(yy(u,v),1)],0) if b else ([(p[v],1),(yy(u,v),-1)],0)
def rhs_eq(lhs,e,c=1):
    terms,k=e;eq(lhs+[(j,-c*a) for j,a in terms],c*k)
def rhs_ub(lhs,e,c=1):
    terms,k=e;ub(lhs+[(j,-c*a) for j,a in terms],c*k)
def subtract(e1,e2):
    a,b=e1;c,d=e2;return (a+[(j,-x) for j,x in c],b-d)
for u in range(n):
    for e in range(E):
        eq([(F[u,0,e],1),(F[u,1,e],1),(f[e],-1)])
        eq([(G[u,0,e],1),(G[u,1,e],1),(g[e],-1)])
    for r in range(m):
        for k in range(7): eq([(L[u,0,r,k],1),(L[u,1,r,k],1),(lam[r,k],-1)])
    for b in (0,1):
        w=wexpr(u,b)
        for v,es in enumerate(byv):
            mass=mexpr(u,b,v)
            rhs_eq([(F[u,b,e],1) for e in es],w)
            rhs_eq([(F[u,b,e],1) for e in es if edges[e][2]],mass)
            rhs_ub([(G[u,b,e],-1) for e in es],w,-1)
            rhs_ub([(G[u,b,e],1) for e in es],w,cap[v])
        for r,es in enumerate(byr):
            rhs_ub([(F[u,b,e],1) for e in es],w)
            rhs_eq([(G[u,b,e],1) for e in es],w)
            rhs_eq([(L[u,b,r,k],1) for k in range(7)],w)
            for i,(v,sig) in enumerate(rows[r]):
                rhs_eq([(L[u,b,r,k],1) for k,t in enumerate(patterns[r]) if t[i]],mexpr(u,b,v))
        for e,(v,r,sig) in enumerate(edges):
            ub([(F[u,b,e],1),(G[u,b,e],-1)])
            mass=mexpr(u,b,v)
            rhs_ub([(G[u,b,e],1)],mass if sig else subtract(w,mass))
A=sparse.coo_matrix((np.asarray(ad,dtype=np.int64),(ar,ac)),shape=(len(ab),nv)).tocsr()
C=sparse.coo_matrix((np.asarray(ed,dtype=np.int64),(er,ec)),shape=(len(eb),nv)).tocsr()
bb=np.array(ab,dtype=np.int64); dd=np.array(eb,dtype=np.int64)
assert A.data.dtype==np.int64 and C.data.dtype==np.int64
A0=sparse.hstack([A,sparse.csr_matrix((A.shape[0],1),dtype=np.int64)],format='csr')
C0=sparse.hstack([C,sparse.csr_matrix((C.shape[0],1),dtype=np.int64)],format='csr')
print(json.dumps({"kind":"chart","n":n,"m":m,"num_vars":nv,"ub":len(ab),"eq":len(eb),"nnz":A.nnz+C.nnz,"qv":cap,"raw_sha":hashlib.sha256(json.dumps(rows,separators=(',',':')).encode()).hexdigest(),"predeclared":{"singletons":True,"optional_pattern_allocations":False,"seed":370960,"round_den":1000000,"time_per":120,"time_total":600,"max_pins":30,"fill_unpinned":0}}),flush=True)
# Actual multilinear failure polynomial with physical fixed constants.
def failure(row,pins):
    out={():1}
    for v,b in row:
        if v in pins:
            if pins[v]==b:return {}
        else:
            terms={(v,):1} if b==0 else {():1,(v,):-1}
            nxt={}
            for a,c in out.items():
                for z,d in terms.items():
                    h=tuple(sorted(a+z));nxt[h]=nxt.get(h,0)+c*d
            out={a:c for a,c in nxt.items() if c}
    return out
def action(v,b,pins):
    z=dict(pins);z[v]=b; pol={}
    for e in byv[v]:
        r=edges[e][1]; row=rows[r]
        for t,c in failure(row,z).items():pol[t]=pol.get(t,0)+c
        if any(u in pins for u,_ in row):
            for t,c in failure(row,pins).items():pol[t]=pol.get(t,0)-c
    const=pol.pop((),0); d={}
    for t,c in pol.items():
        if not c:continue
        assert len(t)<=2
        j=int(p[t[0]]) if len(t)==1 else yy(*t)
        d[j]=d.get(j,0)+c
    return const,{j:c for j,c in d.items() if c}
def loss(pins):
    return sum(not any(pins.get(v,0)==b for v,b in row) for row in rows)
pins={}; rng=random.Random(370960); D=1000000; spent=Fraction(0); start=time.monotonic()
cobj=np.zeros(nv+1);cobj[rate_id]=-1
bounds=[(0,1)]*nv+[(-15,15)]
for step in range(30):
    rem=600-(time.monotonic()-start)
    if rem<=1:
        print(json.dumps({"kind":"stop","why":"total_cap","pins":len(pins)}),flush=True);break
    actions=[(v,b) for v in range(n) if v not in pins for b in (0,1)]
    gr=[];gc=[];gd=[];co=[]
    for k,(v,b) in enumerate(actions):
        c,d=action(v,b,pins);co.append(c)
        for i,z in d.items():gr.append(k);gc.append(i);gd.append(z)
    Pmat=sparse.coo_matrix((np.asarray(gd,dtype=np.int64),(gr,gc)),shape=(len(actions),nv)).tocsr()
    add=sparse.hstack([-Pmat,sparse.csr_matrix(np.ones((len(actions),1),dtype=np.int64))],format='csr')
    Au=sparse.vstack([A0,add],format='csr'); bu=np.concatenate([bb,np.asarray(co,dtype=np.int64)])
    t0=time.monotonic()
    res=linprog(cobj,A_ub=Au,b_ub=bu,A_eq=C0,b_eq=dd,bounds=bounds,method='highs',
                options={'time_limit':min(120.0,rem),'threads':1})
    dt=time.monotonic()-t0
    if res.status!=0:
        print(json.dumps({"kind":"stop","why":"solver_nonoptimal","status":int(res.status),"message":str(res.message),"step":step,"seconds":dt,"pins":pins,"zero_fill_loss":loss(pins)}),flush=True);break
    y=np.asarray(res.ineqlin.marginals); z=np.asarray(res.eqlin.marginals)
    nA=A.shape[0]
    alpha=np.rint(np.maximum(0,-y[nA:])*D).astype(np.int64)
    la=np.rint(np.maximum(0,-y[:nA])*D).astype(np.int64)
    mu=np.rint(-z*D).astype(np.int64)
    den=sum(int(v) for v in alpha)
    maxcoef=max(15,int(np.max(np.abs(A.data))),int(np.max(np.abs(C.data))),int(np.max(np.abs(Pmat.data))) if Pmat.nnz else 0)
    total_abs=sum(abs(int(v)) for v in alpha)+sum(abs(int(v)) for v in la)+sum(abs(int(v)) for v in mu)
    if den<=0 or total_abs*maxcoef>=2**60:
        print(json.dumps({"kind":"stop","why":"rounded_dual_or_int_bound","step":step,"den":den}),flush=True);break
    residual=Pmat.T@alpha-A.T@la-C.T@mu
    zcost=sum(int(a)*int(c) for a,c in zip(alpha,co))
    rhs=sum(int(a)*int(b) for a,b in zip(la,bb))+sum(int(a)*int(b) for a,b in zip(mu,dd))
    corr=sum(max(int(v),0) for v in residual)
    upper=Fraction(zcost+rhs+corr,den)
    # Store certificate hashes; all values exactly integral; replay uses fixed model row order.
    hh=hashlib.sha256()
    for vec in (alpha,la,mu):hh.update(vec.astype('<i8').tobytes())
    qdraw=rng.randrange(den); cum=0; chosen=None
    for a,wgt in zip(actions,alpha):
        cum+=int(wgt)
        if qdraw<cum: chosen=a;break
    assert chosen is not None
    pins[chosen[0]]=chosen[1];spent+=upper
    print(json.dumps({"kind":"step","step":step,"seconds":dt,"numeric_r":float(res.x[rate_id]),"dual_sum":float(-y[nA:].sum()),"cert_r_num":upper.numerator,"cert_r_den":upper.denominator,"cert_r":float(upper),"cert_raw":{"const":zcost,"rhs":rhs,"residual_positive":corr,"den":den},"nonzero_dual":[int(np.count_nonzero(alpha)),int(np.count_nonzero(la)),int(np.count_nonzero(mu))],"dual_sha":hh.hexdigest(),"actions":[[v,b,int(a)] for (v,b),a in zip(actions,alpha) if a],"chosen":chosen,"budget_num":spent.numerator,"budget_den":spent.denominator,"zero_fill_loss":loss(pins),"pin_count":len(pins),"primal_min_slack":float(np.min(res.ineqlin.residual)),"primal_max_eq_abs":float(np.max(np.abs(res.eqlin.residual))) }),flush=True)
else:
    print(json.dumps({"kind":"done","word":[pins[v] for v in range(n)],"U":loss(pins),"budget_num":spent.numerator,"budget_den":spent.denominator,"seconds_total":time.monotonic()-start}),flush=True)
