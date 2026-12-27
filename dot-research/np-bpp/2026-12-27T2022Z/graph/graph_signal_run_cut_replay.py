#!/usr/bin/env python3
"""Fixed local table checks + exact cut/backfill for contiguous-run balanced-five signals."""
import itertools, collections,json,hashlib
P=list(itertools.permutations(range(4)))
BITS=list(itertools.product((0,1),repeat=4))
FANO=sorted({tuple(sorted((u,v,u^v))) for u in range(1,8) for v in range(u+1,8)})
assert len(FANO)==7
assert min(sum(len({(w>>(u-1))&1 for u in line})==1 for line in FANO) for w in range(128))==1
def chaincost(bits,order):return sum(bits[a]!=bits[b] for a,b in zip(order,order[1:]))
def equality_sem(u,v,g,h):
    return sum((u[i]==(1 if i<2 else 0)) and (v[i]==(0 if i<2 else 1)) and ((g[i] if i<2 else h[i-2])!=(1 if i%2==0 else 0)) for i in range(4))
def eqtable(a,b,c,d):
    return int(a!=b)+int(c!=d)+int(a==b and c==d and a!=c)
def check_equality_tables():
    # Exhaust all occurrence-copy choices, include exact disagreement cost of private guard chains.
    base={}
    for u in BITS:
      for v in BITS:
        base[u,v]=min(equality_sem(u,v,g,h)+int(g[0]!=g[1])+int(h[0]!=h[1])
              for g in itertools.product((0,1),repeat=2) for h in itertools.product((0,1),repeat=2))
    n=0
    for pu in P:
      for pv in P:
        best={}
        for u in BITS:
          cu=chaincost(u,pu);a,b=u[pu[0]],u[pu[-1]]
          for v in BITS:
            c,d=v[pv[0]],v[pv[-1]]
            key=a,b,c,d
            q=base[u,v]+cu+chaincost(v,pv)
            best[key]=min(best.get(key,99),q)
        assert len(best)==16
        assert all(w==eqtable(*z) for z,w in best.items())
        n+=16
    return n
def check_pin_tables():
    # original good s=0, a=b=0; false row after flip s alone is (a+,b+).
    signs=list(itertools.product((0,1),repeat=2))
    bad=signs.index((1,1))
    orders=[o for o in P if o[0]!=bad and o[-1]!=bad]
    assert len(orders)==12
    # exact min over actual signal and private spare occurrence clones; spare paths natural row order.
    base={}
    for s in BITS:
       base[s]=min(sum(s[i]==1 and a[i]!=signs[i][0] and b[i]!=signs[i][1] for i in range(4))
            +chaincost(a,range(4))+chaincost(b,range(4)) for a in BITS for b in BITS)
    n=0
    for o in orders:
       best={}
       for s in BITS:
          key=s[o[0]],s[o[-1]]
          best[key]=min(best.get(key,99),base[s]+chaincost(s,o))
       assert all(v==int(any(k)) for k,v in best.items())
       n+=4
    return n
class F:
    def __init__(self):self.word=[];self.rows=[];self.owners=[]
    def var(self,b):self.word.append(int(b));return len(self.word)-1
    def row(self,g,*lits):
        assert len(lits)==3 and len({v for v,b in lits})==3
        self.rows.append(tuple(lits));self.owners.append(g);return len(self.rows)-1
    def xor(self,g,u,v,w):
        for s in range(8):
            b=[s>>i&1 for i in range(3)]
            if sum(b)%2:self.row(g,(u,1-b[0]),(v,1-b[1]),(w,1-b[2]))
    def defect(self,word=None,ids=None):
        if word is None:word=self.word
        if ids is None:ids=range(len(self.rows))
        return sum(not any(word[v]==a for v,a in self.rows[q]) for q in ids)
def build(L,yes):
    f=F(); sig=[f.var(0) for _ in range(L)]; gadgets=[]; bysig=[[] for _ in sig]
    for k,s in enumerate(sig):
      for j in range(2):
        G=len(gadgets);start=len(f.rows);a=f.var(0);b=f.var(0)
        for sa,sb in itertools.product((0,1),repeat=2):f.row(G,(s,0),(a,sa),(b,sb))
        gadgets.append(dict(kind='P',s=[k],rows=list(range(start,len(f.rows))),private=[a,b],good=0))
        bysig[k].append(G)
      for j in range(2):
        G=len(gadgets);start=len(f.rows);startvar=len(f.word);g=int(not yes)
        x={u:f.var(u not in FANO[0]) for u in range(1,8)}
        meta=None
        for i,line in enumerate(FANO):
          t=f.var(0);ps=[]
          for l,u in enumerate(line):
            if i==0 and l==0:
              h=f.var(f.word[x[u]]);p=f.var(f.word[h]^g);f.xor(G,x[u],t,h);f.xor(G,h,s,p);meta=p
            else:
              p=f.var(f.word[x[u]]);f.xor(G,x[u],t,p)
            ps.append(p)
          signs=[1,1,1]
          if i==0 and yes: signs[0]=0
          f.row(G,*zip(ps,signs)); f.row(G,*[(p,1-a) for p,a in zip(ps,signs)])
        gadgets.append(dict(kind='M',s=[k],rows=list(range(start,len(f.rows))),private=list(range(startvar,len(f.word))),
                            good=g,marked=meta))
        bysig[k].append(G)
    for k in range(L-1):
      G=len(gadgets);start=len(f.rows);u,v=sig[k:k+2];g=f.var(0);h=f.var(0)
      f.row(G,(u,0),(v,1),(g,1));f.row(G,(u,0),(v,1),(g,0))
      f.row(G,(u,1),(v,0),(h,1));f.row(G,(u,1),(v,0),(h,0))
      gadgets.append(dict(kind='E',s=[k,k+1],rows=list(range(start,len(f.rows))),private=[g,h],good=0))
      bysig[k].append(G);bysig[k+1].append(G)
    assert len(f.word)==79*L-2 and len(f.rows)==216*L-4
    # The true original all-zero-signal word has 2L defects in NO, zero in YES.
    w=f.word[:]
    for G,d in enumerate(gadgets):
        if d['kind']=='M' and d['good']!=0:w[d['marked']]^=1
    assert f.defect(w)==(0 if yes else 2*L)
    W=[]
    for k in range(L):
        p=next(G for G in bysig[k] if gadgets[G]['kind']=='P')
        m=next(G for G in bysig[k] if gadgets[G]['kind']=='M')
        W.append(set(gadgets[p]['rows']+gadgets[m]['rows']))
    Vs=[{v for q in S for v,a in f.rows[q]} for S in W]
    assert all(len(S)==39 for S in Vs) and sum(map(len,Vs))==len(set.union(set(),*Vs))
    return f,sig,gadgets,bysig,W,Vs
def row_false(f,r,overrides,word):
    return not any(overrides.get((r,v),word[v])==a for v,a in f.rows[r])
def good_order(f,d,v):
    rs=[r for r in d['rows'] if any(u==v for u,a in f.rows[r])]
    assert len(rs)==4
    if d['kind']=='E':return rs
    own={(r,v):d['good'] for r in rs}
    assert all(not row_false(f,r,own,f.word) for r in d['rows'])
    safe=[]
    for r in rs:
        oo=dict(own);oo[r,v]=1-d['good']
        if not any(row_false(f,j,oo,f.word) for j in d['rows']):safe.append(r)
    assert len(safe)==3
    order=[safe[0]]+[r for r in rs if r not in (safe[0],safe[-1])]+[safe[-1]]
    for a,b in itertools.product((0,1),repeat=2):
        # Verify all endpoint cases with an explicit local witness, cost semantic+signal-run aliases.
        vals=[d['good']]*4;word=f.word[:]
        if a==b:
            vals=[a]*4
            if d['kind']=='M' and a!=d['good']:word[d['marked']]^=1
        else:vals[0]=a;vals[-1]=b
        ov={(r,v):x for r,x in zip(order,vals)}
        defect=sum(row_false(f,r,ov,word) for r in d['rows'])+chaincost(vals,(0,1,2,3))
        assert defect==int(a!=d['good'] or b!=d['good'])
    return order
class Flow:
    def __init__(self):self.adj=[]
    def node(self):self.adj.append([]);return len(self.adj)-1
    def arc(self,a,b,c):self.adj[a].append([b,c,len(self.adj[b])]);self.adj[b].append([a,0,len(self.adj[a])-1])
    def edge(self,a,b):self.arc(a,b,1);self.arc(b,a,1)
    def cut(self,S,T):
      total=0
      while True:
        prev={S:None};q=collections.deque([S])
        while q and T not in prev:
          u=q.popleft()
          for i,(v,c,rev) in enumerate(self.adj[u]):
            if c and v not in prev:prev[v]=(u,i);q.append(v)
        if T not in prev:return total,{u:0 if u in prev else 1 for u in range(len(self.adj))}
        v=T
        while v!=S:
          u,i=prev[v];e=self.adj[u][i];e[1]-=1;self.adj[v][e[2]][1]+=1;v=u
        total+=1
def run_cut(f,sig,gadgets,bysig):
    flow=Flow();source=flow.node();sink=flow.node();runs={};runorder=[]
    for k,v in enumerate(sig):
      order=sorted(bysig[k],key=lambda G:{'E':0,'P':1,'M':2}[gadgets[G]['kind']])
      runorder.append(order);prev=None
      for G in order:
        rr=good_order(f,gadgets[G],v);a,b,center=(flow.node() for _ in range(3))
        runs[G,k]=(rr,a,b,center);flow.edge(a,center);flow.edge(b,center)
        if prev is not None:flow.edge(prev,a)
        prev=b
        d=gadgets[G]
        if d['kind']!='E':
          if d['good']==0:flow.arc(source,center,1)
          else:flow.arc(center,sink,1)
    for G,d in enumerate(gadgets):
       if d['kind']=='E':
          a,b=d['s'];flow.edge(runs[G,a][3],runs[G,b][3])
    cut,z=flow.cut(source,sink);word=f.word[:];ov={};expected_cost=0;inter=0
    for G,d in enumerate(gadgets):
      info=[(k,*runs[G,k]) for k in d['s']]
      endpoints=[(z[a],z[b]) for k,rr,a,b,c in info]
      if d['kind'] in ('P','M'):
         k,rr,a,b,c=info[0];A,B=endpoints[0]
         vals=[d['good']]*4
         if A==B:
            vals=[A]*4
            if d['kind']=='M' and A!=d['good']:word[d['marked']]^=1
         else:vals[0]=A;vals[-1]=B
      else:
         (A,B),(C,D)=endpoints
         if A==B and C==D:vals1=[A]*4;vals2=[C]*4
         else:
            good=A if A==B else (C if C==D else 0)
            vals1=[good]*4;vals2=[good]*4;vals1[0]=A;vals1[-1]=B;vals2[0]=C;vals2[-1]=D
         vals=[vals1,vals2]
      opts=[vals] if d['kind']!='E' else vals
      for (k,rr,a,b,c),vv in zip(info,opts):
         ov.update({(r,sig[k]):x for r,x in zip(rr,vv)})
      if d['kind']=='E':
         g,h=d['private']
         best=None
         for bg,bh in itertools.product((0,1),repeat=2):
            word[g]=bg;word[h]=bh
            cost=sum(row_false(f,q,ov,word) for q in d['rows'])
            if best is None or cost<best[0]:best=cost,bg,bh
         cost,bg,bh=best;word[g]=bg;word[h]=bh
         expected_cost+=cost+sum(chaincost(vv,(0,1,2,3)) for vv in opts)
      else:expected_cost+=sum(row_false(f,q,ov,word) for q in d['rows'])+chaincost(vals,(0,1,2,3))
    for k,order in enumerate(runorder):
       v=sig[k]
       for G,H in zip(order,order[1:]):
          inter+=ov[runs[G,k][0][-1],v]!=ov[runs[H,k][0][0],v]
    assert expected_cost+inter==cut
    chains={v:[r for G in runorder[k] for r in runs[G,k][0]] for k,v in enumerate(sig)}
    return cut,word,ov,chains,expected_cost,inter
def complete(f,word,ov,order,W,Vs):
    g=F();chains=[[] for _ in f.word];copies={};sem=[]
    for r,row in enumerate(f.rows):
      out=[]
      for v,a in row:
         c=g.var(ov.get((r,v),word[v]));chains[v].append(c);copies[r,v]=c;out.append((c,a))
      sem.append(g.row(-1,*out))
    for v,rs in order.items():
      assert set(chains[v])=={copies[r,v] for r in rs}
      chains[v]=[copies[r,v] for r in rs]
    def force():
      q,a,b,c=[g.var(0) for _ in range(4)]
      g.row(-1,(q,0),(a,1),(b,1));g.row(-1,(q,0),(a,0),(b,0));g.row(-1,(q,0),(a,1),(b,0))
      g.row(-1,(a,0),(b,1),(c,1));g.row(-1,(a,0),(b,1),(c,0));return q
    own=[]
    for chain in chains:
       R=[]
       for u,v in zip(chain,chain[1:]):
          start=len(g.rows);p,q=force(),force();g.row(-1,(u,0),(v,1),(p,1));g.row(-1,(u,1),(v,0),(q,1));R.extend(range(start,len(g.rows)))
       own.append(R)
    n,m=len(f.word),len(f.rows)
    assert len(g.word)==27*m-8*n and len(g.rows)==37*m-12*n
    supports=[set(sem[r] for r in rows)|set(q for v in V for q in own[v]) for rows,V in zip(W,Vs)]
    assert sum(map(len,supports))==len(set.union(set(),*supports))
    counts=[[0,0] for _ in g.word]
    for r in g.rows:
       for v,a in r:counts[v][a]+=1
    deficit=[]
    for v,(neg,pos) in enumerate(counts):
       N,P=next((N,P) for N,P in ((2,3),(3,2)) if neg<=N and pos<=P)
       deficit += [(v,0)]*(N-neg)+[(v,1)]*(P-pos)
    a=0
    while len(deficit)%3:
       q=g.var(0);a+=1;deficit +=[(q,0)]*2+[(q,1)]*3
    fresh=[]
    for lit in deficit:
       u,v=g.var(0),g.var(0);fresh.extend((u,v));g.row(-1,lit,(u,0),(v,0))
    for i in range(0,len(fresh),3):
       u,v,w=fresh[i:i+3]
       for S in ({u,v},{v,w},{u},{w}):g.row(-1,*[(q,int(q in S)) for q in (u,v,w)])
    assert len(g.word)==75*m-16*n+11*a and 3*len(g.rows)==5*len(g.word)
    assert len(set(tuple(sorted(r)) for r in g.rows))==len(g.rows)
    counts=[[0,0] for _ in g.word];adj=[set() for _ in g.word]
    for r in g.rows:
       for v,b in r:counts[v][b]+=1;adj[v].update(u for u,a in r)
    assert all(sorted(c)==[2,3] for c in counts)
    stack=[0];seen={0}
    while stack:
       v=stack.pop()
       for u in adj[v]-seen:seen.add(u);stack.append(u)
    assert len(seen)==len(g.word)
    return dict(n=len(g.word),m=len(g.rows),dummies=a,defect=g.defect(),support_sizes=[len(S) for S in supports],
                support_false_rows=[g.defect(ids=S) for S in supports],raw_sha256=hashlib.sha256(json.dumps(g.rows,separators=(',',':')).encode()).hexdigest(),
                proper_distinct_balanced_connected=True)
# Independently minimize actual private forcing packet cost, then full guarded alias link cost.
guard_min={}
for q in (0,1):
    guard_min[q]=min(sum(not v for v in (not q or a or b,not q or not a or not b,not q or a or not b,not a or b or c,not a or b or not c))
                     for a,b,c in itertools.product((0,1),repeat=3))
assert guard_min=={0:0,1:1}
link_table={}
for u,v in itertools.product((0,1),repeat=2):
    link_table[str(u)+str(v)]=min(guard_min[p]+guard_min[q]+int(not (not u or v or p))+int(not (u or not v or q))
                                 for p,q in itertools.product((0,1),repeat=2))
assert link_table=={'00':0,'01':1,'10':1,'11':0}
eq=check_equality_tables();pin=check_pin_tables();results=[]
for L in (1,2):
  for yes in (False,True):
    f,sig,gadgets,bysig,W,Vs=build(L,yes)
    cut,word,ov,order,local,inter=run_cut(f,sig,gadgets,bysig)
    out=complete(f,word,ov,order,W,Vs)
    assert out['defect']==cut==(0 if yes else L)
    assert all(v==(0 if yes else 1) for v in out['support_false_rows'])
    out.update(L=L,YES=yes,cut=cut,local_run_cost=local,inter_run_cost=inter,original_exact_opt=0 if yes else 2*L,
        inconsistent_signal_groups=sum(len({ov[(r,v)] for r in order[v]})>1 for v in sig),
        actual_signal_alias_disagreements=sum(ov[(a,v)]!=ov[(b,v)] for v in sig for a,b in zip(order[v],order[v][1:])))
    assert out['inconsistent_signal_groups']==(0 if yes else L)
    results.append(out)
print(json.dumps(dict(actual_guard_min=guard_min,actual_guarded_alias_link_table=link_table,equality_endpoint_table_cases=eq,pin_safe_endpoint_table_cases=pin,results=results),indent=2,sort_keys=True))
