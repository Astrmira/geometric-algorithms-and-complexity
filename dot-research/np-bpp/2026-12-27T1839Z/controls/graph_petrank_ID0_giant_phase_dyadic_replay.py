#!/usr/bin/env python3
"""One fixed giant-AB Petrank phase-gradient dyadic replay; actual rows only."""
import collections, hashlib, json, pathlib, sys
sys.setrecursionlimit(100000)
path = pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path(__file__).with_name("graph_petrank_ID0_source_rows.json")
src=json.loads(path.read_text()); rows=src["rows"]; nv=src["n"]; q=len(rows)
owned=[[] for _ in range(nv)]; occ=[]; clause=[]
for j,row in enumerate(rows):
    assert len(row)==3 and len(set(v for v,b in row))==3
    z=[]
    for v,b in row:
        k=len(occ); occ.append((v,b,j)); owned[v].append(k); z.append(k)
    clause.append(z)
o=len(occ); N=3*o+q
nxt=[None]*o; prev=[None]*o
for ks in owned:
    for i,k in enumerate(ks):
        nxt[k]=ks[(i+1)%len(ks)]; prev[k]=ks[(i-1)%len(ks)]
# Edge records: (A,B,type,owner_index,phase_or_occurrence,weight4).
# A=Z1(0..2o-1) | Y2(2o..); B=Z2(0..2o-1) | W1(2o..).
edges=[]; adj=[[] for _ in range(N)]; zad=[0]*(2*o)
def add(a,b,t,k,p,w):
    e=len(edges); edges.append((a,b,t,k,p,w)); adj[a].append(e)
for k,(v,b,j) in enumerate(occ):
    for p in (0,1):
        y=k if p==0 else nxt[k]; z=2*k+(1-p)
        add(z,2*o+k,"WV",k,p,2)
        add(2*o+y,z,"YV",y,p,2)
        zad[z]+=2
for j,ks in enumerate(clause):
    for l,k in enumerate(ks):
        v,b,_=occ[k]; z=2*k+b; w=2 if l==0 else 1
        add(z,2*o+o+j,"WT",j,k,w)
        add(2*o+o+j,z,"YT",j,k,w)
        zad[z]+=w
for z,x in enumerate(zad):
    assert x<=4
    add(z,z,"G",z,0,4-x)
da=[0]*N; db=[0]*N
for a,b,t,k,p,w in edges: da[a]+=w; db[b]+=w
assert set(da)==set(db)=={4}
# Exact deterministic Hopcroft-Karp on positive-multiplicity actual edges.
def pm(supply):
    ma=[-1]*N; mb=[-1]*N
    while True:
        dist=[-1]*N; que=collections.deque()
        for a in range(N):
            if ma[a]<0: dist[a]=0; que.append(a)
        if not que: break
        found=False
        while que:
            a=que.popleft()
            for e in adj[a]:
                if supply[e]<=0: continue
                b=edges[e][1]
                if mb[b]<0: found=True
                else:
                    aa=edges[mb[b]][0]
                    if dist[aa]<0: dist[aa]=dist[a]+1;que.append(aa)
        assert found
        def dfs(a):
            for e in adj[a]:
                if supply[e]<=0: continue
                b=edges[e][1]; old=mb[b]
                if old<0 or (dist[edges[old][0]]==dist[a]+1 and dfs(edges[old][0])):
                    ma[a]=e; mb[b]=e; return True
            dist[a]=-1; return False
        progress=0
        for a in range(N):
            if ma[a]<0 and dfs(a): progress+=1
        assert progress>0
    return set(ma)
def check(M):
    assert len(M)==N
    assert len({edges[e][0] for e in M})==N
    assert len({edges[e][1] for e in M})==N
def decode(M):
    check(M); p=[None]*o; wt=[None]*q; yt=[None]*q
    for e in M:
        a,b,t,k,j,w=edges[e]
        if t=="WV": p[k]=j
        elif t=="WT": wt[k]=j
        elif t=="YT": yt[k]=j
    assert all(x is not None for x in p+wt+yt)
    # Selected W test label cannot collide with W variable edge.
    assert all(occ[k][2]==j and p[k]==occ[k][1] for j,k in enumerate(wt))
    return p,wt,yt
def gradient(p): return [p[prev[k]]-p[k] for k in range(o)]
supply=[r[-1] for r in edges]; bank=[]
for _ in range(4):
    M=pm(supply);check(M)
    for e in M: supply[e]-=1
    bank.append(M)
assert not any(supply)
pbank=[decode(m)[0] for m in bank]
assert all(sum(p[k] for p in pbank)==2 for k in range(o))
def cycles(M,Nn):
    # A vertex i -> via N edge to B -> via inverse M edge to A.
    ma={edges[e][0]:e for e in M};na={edges[e][0]:e for e in Nn}
    mb={edges[e][1]:e for e in M}; used=set(); ans=[]
    for a in range(N):
        if a in used or ma[a]==na[a]: continue
        start=a; minus=set();plus=set()
        while True:
            assert a not in used; used.add(a)
            ne=na[a]; me=mb[edges[ne][1]]
            plus.add(ne);minus.add(me);a=edges[me][0]
            if a==start:break
        assert len(minus)==len(plus) and len(minus)>=2
        ans.append((minus,plus))
    assert set.union(set(),*(m for m,n in ans))==M-Nn
    assert set.union(set(),*(n for m,n in ans))==Nn-M
    return ans
def swap(M,Nn,mi,pl):
    M.symmetric_difference_update(mi|pl)
    Nn.symmetric_difference_update(mi|pl)
def sq(v):return sum(x*x for x in v)
def evaluate(M):
    p,wt,yt=decode(M);T=sq(gradient(p));x=[0]*nv;minority=0
    for v,ks in enumerate(owned):
        ones=sum(p[k] for k in ks)
        x[v]=int(2*ones>len(ks)) # ties fixed 0
        minority+=min(ones,len(ks)-ones)
    f=sum(x[occ[k][0]]!=occ[k][1] for k in wt)
    u=sum(not any(x[v]==b for v,b in row) for row in rows)
    assert u<=f<=minority
    assert minority<=sum((min(sum(p[k] for k in ks),len(ks)-sum(p[k] for k in ks))) for ks in owned)
    assert 2*minority<=max(len(ks)//2 for ks in owned)*T
    return {"transitions":T,"minority":minority,"false_designated":f,"unsatisfied":u,
            "truth_sha256":hashlib.sha256(bytes(x)).hexdigest(),
            "matching_sha256":hashlib.sha256(json.dumps(sorted(M),separators=(",",":")).encode()).hexdigest()}
WITNESS={}
def run(gauge):
    # Integer mass denominator4, current gradient sum initially zero.
    work=[(set(M),1) for M in bank]; total=[0]*o; Vnum=0; rec=[]
    while len(work)>1:
        M,a=work.pop(0);Nn,b=work.pop(0);assert a==b
        cs=cycles(M,Nn);pM,_,_=decode(M);pN,_,_=decode(Nn)
        owner=[-1]*o;delta=[pN[k]-pM[k] for k in range(o)]
        for j,(mi,pl) in enumerate(cs):
            for e in mi|pl:
                if edges[e][2]=="WV":
                    k=edges[e][3]
                    if owner[k]>=0:assert owner[k]==j
                    owner[k]=j
        assert all(owner[k]>=0 for k in range(o) if delta[k])
        fad=[[] for _ in cs]; relations=[];fixed=0
        for k in range(o):
            i=prev[k]; di,dj=delta[i],delta[k]
            if not di or not dj:fixed+=(di-dj)**2
            elif owner[i]==owner[k]:fixed+=(di-dj)**2
            else:
                u,v=owner[i],owner[k]; sig=di*dj
                relations.append((u,v,sig))
                fad[u].append((v,sig)); fad[v].append((u,sig))
        baseline=fixed+2*len(relations)
        assert baseline==sum(sq(gradient([delta[k] if owner[k]==j else 0 for k in range(o)])) for j in range(len(cs)))
        signs=[0]*len(cs); groups=[]
        for j in range(len(cs)):
            if signs[j]:continue
            signs[j]=1; todo=collections.deque([j]); comp=[]
            while todo:
                u=todo.popleft();comp.append(u)
                for v,sig in fad[u]:
                    if not signs[v]:signs[v]=signs[u]*sig;todo.append(v)
            groups.append(sorted(comp))
        conflicts=sum(signs[u]*signs[v]!=sig for u,v,sig in relations)
        if gauge:
            # Same-weight physical reorientation preserves bank average exactly.
            for j,(mi,pl) in enumerate(cs):
                if signs[j]<0:
                    swap(M,Nn,mi,pl);cs[j]=(pl,mi)
            pM2,_,_=decode(M);pN2,_,_=decode(Nn)
            assert all(pM2[k]+pN2[k]==pM[k]+pN[k] for k in range(o))
            delta=[pN2[k]-pM2[k] for k in range(o)]
        else:
            groups=[[j] for j in range(len(cs))]
        energy=0
        for group in groups:
            ids=set(group)
            gain=gradient([delta[k] if owner[k] in ids else 0 for k in range(o)])
            energy+=sq(gain)
            mi=set.union(set(),*(cs[j][0] for j in group))
            pl=set.union(set(),*(cs[j][1] for j in group))
            plus=[u+a*v for u,v in zip(total,gain)];minus=[u-a*v for u,v in zip(total,gain)]
            if sq(plus)<=sq(minus):
                M.symmetric_difference_update(mi|pl);total=plus
            else:
                Nn.symmetric_difference_update(mi|pl);total=minus
        assert M==Nn;check(M)
        assert energy==(fixed+4*conflicts if gauge else baseline)
        Vnum+=a*a*energy
        rec.append({"mass_num":a,"cycles":len(cs),"groups":len(groups),
                    "fixed_energy":fixed,"cross_cycle_adjacencies":len(relations),
                    "signed_conflicts":conflicts,"ungrouped_energy":baseline,
                    "actual_energy":energy,"weighted_gradient_sq_num":sq(total)})
        work.append((M,a+b))
        assert len(work)<=3 and sum(k for _,k in work)==4
        chk=[0]*o
        for mat,mass in work:
            p,_,_=decode(mat);gg=gradient(p)
            chk=[u+mass*v for u,v in zip(chk,gg)]
        assert chk==total
    final=work[0][0];out=evaluate(final)
    assert out["transitions"]*16<=Vnum and sq(total)==16*out["transitions"]
    out["V_num_over_16"]=[Vnum,16];out["merges"]=rec
    p,wt,yt=decode(final)
    x=[int(2*sum(p[k] for k in ks)>len(ks)) for ks in owned]
    WITNESS["signed_group" if gauge else "ordinary"]={"matching":sorted(final),"truth":x,"Wtest":wt}
    return out
result={"source_id":src.get("id"),"variables":nv,"clauses":q,"occurrences":o,
        "actual_giant_AB_side":N,"actual_edges":len(edges),"positive_dyadic_edges":sum(e[-1]>0 for e in edges),
        "source_rows_sha256":hashlib.sha256(json.dumps(rows,separators=(",",":")).encode()).hexdigest(),
        "initial_bank_transitions":[sq(gradient(p)) for p in pbank],
        "ordinary":run(False),"signed_group":run(True)}
print(json.dumps(result,sort_keys=True,indent=2))
if len(sys.argv)>2:
    pathlib.Path(sys.argv[2]).write_text(json.dumps(WITNESS,sort_keys=True,separators=(",",":"))+"\n")
