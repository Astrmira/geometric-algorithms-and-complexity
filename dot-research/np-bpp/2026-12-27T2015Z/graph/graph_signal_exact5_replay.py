#!/usr/bin/env python3
"""Deterministic L=1,2 actual proper balanced-five signal carrier and lifted contradiction check."""
import collections,json,hashlib
class Formula:
    def __init__(self):self.word=[];self.rows=[]
    def var(self,b):self.word.append(int(b));return len(self.word)-1
    def row(self,*lits):
        assert len(lits)==3 and len({v for v,b in lits})==3
        self.rows.append(tuple(lits));return len(self.rows)-1
    def xor(self,u,v,w,rhs=0):
        out=[]
        for s in range(8):
            b=[(s>>i)&1 for i in range(3)]
            if (sum(b)%2)!=rhs:out.append(self.row((u,1-b[0]),(v,1-b[1]),(w,1-b[2])))
        return out
    def defect(self,ids=None):
        if ids is None:ids=range(len(self.rows))
        return sum(not any(self.word[v]==b for v,b in self.rows[q]) for q in ids)
FANO=sorted({tuple(sorted((u,v,u^v))) for u in range(1,8) for v in range(u+1,8)})
assert len(FANO)==7
assert min(sum(len({(w>>(u-1))&1 for u in line})==1 for line in FANO) for w in range(128))==1
def raw(L,yes):
    f=Formula(); sig=[f.var(not yes) for _ in range(3*L)]
    pins={};mods={};edges={}
    for b in range(L):
        s=sig[3*b];a=f.var(0);c=f.var(0)
        pins[b]=[f.row((s,0),(a,sa),(c,sb)) for sa in (0,1) for sb in (0,1)]
        for j in (1,2):
            s=sig[3*b+j];start=len(f.rows)
            x={u:f.var(u not in FANO[0]) for u in range(1,8)}
            for i,line in enumerate(FANO):
                t=f.var(0);ps=[]
                for k,u in enumerate(line):
                    if i==0 and k==0:
                        h=f.var(f.word[x[u]]^f.word[t]);p=f.var(f.word[h]^f.word[s])
                        f.xor(x[u],t,h);f.xor(h,s,p)
                    else:
                        p=f.var(f.word[x[u]]^f.word[t]);f.xor(x[u],t,p)
                    ps.append(p)
                signs=[1,1,1]
                if yes and i==0:signs[0]=0
                f.row(*[(p,a) for p,a in zip(ps,signs)])
                f.row(*[(p,1-a) for p,a in zip(ps,signs)])
            mods[b,j]=list(range(start,len(f.rows)))
    for i in range(3*L-1):
        u,v=sig[i:i+2];g=f.var(0);h=f.var(0)
        edges[i]=[f.row((u,0),(v,1),(g,1)),f.row((u,0),(v,1),(g,0)),
                  f.row((u,1),(v,0),(h,1)),f.row((u,1),(v,0),(h,0))]
    W=[set(pins[b]+mods[b,1]+edges[3*b]) for b in range(L)]
    Vs=[{v for r in W_i for v,a in f.rows[r]} for W_i in W]
    assert all(len(X)==42 for X in Vs)
    assert sum(map(len,Vs))==len(set.union(set(),*Vs))
    assert len(f.word)==83*L-2 and len(f.rows)==220*L-4
    assert f.defect()==(0 if yes else L)
    assert all(f.defect(W_i)==(0 if yes else 1) for W_i in W)
    return f,W,Vs
def complete(f,W,Vs):
    g=Formula();chains=[[] for _ in f.word];sem=[]
    for row in f.rows:
        out=[]
        for v,a in row:
            c=g.var(f.word[v]);chains[v].append(c);out.append((c,a))
        sem.append(g.row(*out))
    assert all(chains)
    def force_false():
        q=g.var(0);a=g.var(0);b=g.var(0);c=g.var(0)
        g.row((q,0),(a,1),(b,1));g.row((q,0),(a,0),(b,0));g.row((q,0),(a,1),(b,0))
        g.row((a,0),(b,1),(c,1));g.row((a,0),(b,1),(c,0))
        return q
    link_owners=[]
    for chain in chains:
        R=[]
        for u,v in zip(chain,chain[1:]):
            start=len(g.rows);p=force_false();q=force_false()
            g.row((u,0),(v,1),(p,1));g.row((u,1),(v,0),(q,1))
            R.extend(range(start,len(g.rows)))
        link_owners.append(R)
    n0,m0=len(g.word),len(g.rows)
    n,m=len(f.word),len(f.rows)
    assert n0==27*m-8*n and m0==37*m-12*n
    supports=[set(sem[r] for r in rows)|set(q for v in V for q in link_owners[v]) for rows,V in zip(W,Vs)]
    assert sum(map(len,supports))==len(set.union(set(),*supports))
    counts=[[0,0] for _ in g.word]
    for row in g.rows:
        for v,a in row:counts[v][a]+=1
    deficit=[]
    for v,(neg,pos) in enumerate(counts):
        target=next((N,P) for N,P in [(2,3),(3,2)] if neg<=N and pos<=P)
        deficit += [(v,0)]*(target[0]-neg)+[(v,1)]*(target[1]-pos)
    assert len(deficit)==24*m-4*n
    a=0
    while len(deficit)%3:
        q=g.var(0);a+=1;deficit += [(q,0)]*2+[(q,1)]*3
    fresh=[]
    for lit in deficit:
        u=g.var(0);v=g.var(0);fresh.extend((u,v))
        g.row(lit,(u,0),(v,0))
    for i in range(0,len(fresh),3):
        u,v,w=fresh[i:i+3]
        for positives in ({u,v},{v,w},{u},{w}):
            g.row(*[(q,int(q in positives)) for q in (u,v,w)])
    assert len(set(tuple(sorted(row)) for row in g.rows))==len(g.rows)
    assert len(g.word)==75*m-16*n+11*a and 3*len(g.rows)==5*len(g.word)
    counts=[[0,0] for _ in g.word];adj=[set() for _ in g.word]
    for row in g.rows:
        ids=[v for v,b in row]
        for v,b in row:counts[v][b]+=1;adj[v].update(ids)
    assert all(sorted(c)==[2,3] for c in counts)
    seen={0};stack=[0]
    while stack:
        v=stack.pop()
        for u in adj[v]-seen:seen.add(u);stack.append(u)
    assert len(seen)==len(g.word)
    assert g.defect()==f.defect()
    assert all(g.defect(U)==f.defect(W_i) for U,W_i in zip(supports,W))
    return {"n":len(g.word),"m":len(g.rows),"n0":n0,"m0":m0,"dummies":a,"deficit":len(deficit),
            "word_defect":g.defect(),"support_sizes":[len(U) for U in supports],
            "supports_disjoint":True,"balanced_proper_distinct_connected":True,
            "raw_sha256":hashlib.sha256(json.dumps(g.rows,separators=(',',':')).encode()).hexdigest()}
results=[]
for L in (1,2):
    for yes in (False,True):
        f,W,Vs=raw(L,yes)
        z=complete(f,W,Vs);z.update(L=L,semantic_YES=yes,raw_n=len(f.word),raw_m=len(f.rows))
        results.append(z)
print(json.dumps(results,sort_keys=True,indent=2))
