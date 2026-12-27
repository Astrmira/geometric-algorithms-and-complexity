#!/usr/bin/env python3
"""Actual noncontiguous clone chart, independently enumerate reduced signed graph/dual Tjoin."""
import itertools, collections, json, hashlib, math
FANO=sorted({tuple(sorted((u,v,u^v))) for u in range(1,8) for v in range(u+1,8)})
assert min(sum(len({(x>>(u-1))&1 for u in line})==1 for line in FANO) for x in range(128))==1
class F:
    def __init__(self):self.word=[];self.rows=[]
    def var(self,b=0):self.word.append(int(b));return len(self.word)-1
    def row(self,*lits):
        assert len(lits)==3 and len({v for v,b in lits})==3
        self.rows.append(tuple(lits));return len(self.rows)-1
    def xor(self,u,v,w):
        for s in range(8):
            b=[s>>i&1 for i in range(3)]
            if sum(b)%2:self.row((u,1-b[0]),(v,1-b[1]),(w,1-b[2]))
    def defrow(self,r,w=None,ov=None):
        w=self.word if w is None else w;ov={} if ov is None else ov
        return not any(ov.get((r,v),w[v])==b for v,b in self.rows[r])
def build():
    f=F();s=f.var();pins=[];modules=[]
    for _ in range(2):
        a,b=f.var(),f.var();rr=[f.row((s,0),(a,A),(b,B)) for A,B in itertools.product((0,1),repeat=2)]
        pins.append((a,b,rr))
    for _ in range(2):
        start=len(f.rows);x={u:f.var(u not in FANO[0]) for u in range(1,8)}
        ts=[];ps={};mark=None
        for i,line in enumerate(FANO):
            t=f.var();ts.append(t);q=[]
            for j,u in enumerate(line):
                if i==0 and j==0:
                    h=f.var(f.word[x[u]]);p=f.var(f.word[h]^1);f.xor(x[u],t,h)
                    r0=len(f.rows);f.xor(h,s,p);rr=list(range(r0,r0+4));mark=(h,p,rr,u)
                else:
                    p=f.var(f.word[x[u]]);f.xor(x[u],t,p)
                ps[i,u]=p;q.append(p)
            f.row(*[(p,1) for p in q]);f.row(*[(p,0) for p in q])
        modules.append(dict(x=x,ts=ts,ps=ps,mark=mark,rows=list(range(start,len(f.rows)))))
    assert len(f.word)==77 and len(f.rows)==212
    return f,s,pins,modules
f,s,pins,mods=build()
def val(f,row,var):
    return next(b for v,b in f.rows[row] if v==var)
active=[];irrelevant=[]
for d in mods:
    rr=d['mark'][2];active.append([r for r in rr if val(f,r,s)==1]);irrelevant.append([r for r in rr if val(f,r,s)==0])
    assert len(active[-1])==len(irrelevant[-1])==2
def module_witness(d,signalvals):
    h,p,rr,u=d['mark'];w=f.word[:];pos=[r for r in rr if val(f,r,s)==1]
    chosen=next((r for r in pos if signalvals[r]),pos[0])
    # Critical row is the one with its other two literals false.
    hh=1-val(f,chosen,h);pp=1-val(f,chosen,p);assert hh!=pp
    w[d['ts'][0]]=w[d['x'][u]]^hh
    for (i,v),q in d['ps'].items():w[q]=w[d['x'][v]]^w[d['ts'][i]]^(i==0 and v==u)
    w[h]=hh;assert w[p]==pp
    ov={(r,s):b for r,b in signalvals.items()}
    D=sum(f.defrow(r,w,ov) for r in d['rows'])
    assert D==int(not any(signalvals[r] for r in pos))
    return w,D
module_cases=0
for d in mods:
    rr=d['mark'][2]
    for bb in itertools.product((0,1),repeat=4):
        module_witness(d,dict(zip(rr,bb)));module_cases+=1
# active layout P1 four, P2 four, A1 B1 B2 A2, irrelevant clones deliberately interleaved.
p1,p2=[x[2] for x in pins]
a,b=active
reduced=p1+p2+[a[0],b[0],b[1],a[1]]
raworder=[p1[0],irrelevant[0][0],p1[1],p1[2],irrelevant[1][0],p1[3],p2[0],p2[1],irrelevant[0][1],p2[2],p2[3],a[0],irrelevant[1][1],b[0],b[1],a[1]]
assert [r for r in raworder if r in reduced]==reduced and len(set(raworder))==16
# Pair and unary signed graph, scaled by two. Path vertices in this order, ground below, A chord above.
# nodes 0=P1first,1=Pin1centre,2=P1last,3=P2first,4=Pin2centre,5=P2last,6=A1,7=B1,8=B2,9=A2,10=ground.
G=10;E=[(i,i+1,0,2) for i in range(9)]
E += [(6,9,1,1),(7,8,1,1)]
E += [(j,G,1,1) for j in (6,7,8,9)]
E += [(j,G,0,2) for j in (1,4)]
constant=-2
# Coalesce parallel signs: positive cost2 plus negative cost1 on B pair becomes constant1 and positive1.
by=collections.defaultdict(lambda:[0,0])
for u,v,c,w in E:by[tuple(sorted((u,v)))][c]+=w
E=[]
for (u,v),(a0,a1) in sorted(by.items()):
    constant+=min(a0,a1)
    if a0!=a1:E.append((u,v,int(a1>a0),abs(a0-a1)))
assert constant==-1
# direct actual signed graph enumerate ground0
best=10**9;bestbits=None
for z in range(1<<10):
    w=[z>>i&1 for i in range(10)]+[0]
    cost=constant+sum(c*((w[u]^w[v])!=par) for u,v,par,c in E)
    if cost<best:best=cost;bestbits=w
assert best==2
# explicit planar rotation: path below negative A chord, ground spokes below path.
adj=[[] for _ in range(11)]
for i,(u,v,p,c) in enumerate(E):adj[u].append((v,i));adj[v].append((u,i))
def ang(u,v):
    if u==G:return math.atan2(10,v-4.5)
    if v==G:return math.atan2(-10,4.5-u)
    if {u,v}=={6,9}:return math.pi/2
    return 0 if v>u else math.pi
for u in range(11):adj[u].sort(key=lambda x:ang(u,x[0]))
faces=[];dart={}
for i,(u,v,p,c) in enumerate(E):
  for x,y in ((u,v),(v,u)):
    if (x,y,i) in dart:continue
    face=[];cur=(x,y,i)
    while cur not in dart:
        a1,b1,e=cur;dart[cur]=len(faces);face.append(cur)
        j=adj[b1].index((a1,e));a2,e2=adj[b1][(j-1)%len(adj[b1])];cur=(b1,a2,e2)
    assert cur==(x,y,i)
    faces.append(face)
assert 11-len(E)+len(faces)==2
T=[sum(E[e][2] for u,v,e in F)%2 for F in faces]
assert sum(T)%2==0 and any(T)
need=sum(v<<i for i,v in enumerate(T));dual=[]
for i,(u,v,p,c) in enumerate(E):
    x=dart[u,v,i];y=dart[v,u,i];dual.append((1<<x ^ 1<<y,c))
tbest=10**9
for m in range(1<<len(E)):
    mask=0;cost=0
    for i,(b1,c) in enumerate(dual):
        if m>>i&1:mask^=b1;cost+=c
    if mask==need:tbest=min(tbest,cost)
assert tbest+constant==best
# restore actual port values, pins via exact full-port min
signal={}
for i,(_,_,rr) in enumerate(pins):
    l,r=[(0,2),(3,5)][i];A,B=bestbits[l],bestbits[r]
    signal.update(dict(zip(rr,[A,A,A,B] if A==B else [0,A,B,0])))  # endpoints fixed below
    signal[rr[0]]=A;signal[rr[-1]]=B
    if A!=B:signal[rr[1]]=signal[rr[2]]=0
for rr,B in zip(active,[(bestbits[6],bestbits[9]),(bestbits[7],bestbits[8])]):signal.update(zip(rr,B))
prev=signal[raworder[0]]
for r in raworder:
    if r not in signal:signal[r]=prev
    prev=signal[r]
word=f.word[:]
for a0,b0,rr in pins:
    chosen=next((r for r in rr if signal[r]==0),rr[0])
    word[a0]=1-val(f,chosen,a0);word[b0]=1-val(f,chosen,b0)
for d in mods:
    w,D=module_witness(d,{r:signal[r] for r in d['mark'][2]})
    for v in list(d['x'].values())+d['ts']+list(d['ps'].values())+[d['mark'][0]]:word[v]=w[v]
ov={(r,s):b for r,b in signal.items()}
semcost=sum(f.defrow(r,word,ov) for r in range(len(f.rows)))
aliascost=sum(signal[a]!=signal[b] for a,b in zip(raworder,raworder[1:]))
assert semcost+aliascost==best//2==1
# Complete exact5 with actual noncontiguous order; lower support any pin + module with full signal links.
g=F();chains=[[] for _ in f.word];copies={};sem=[]
for r,row in enumerate(f.rows):
    out=[]
    for v,b in row:
        c=g.var(ov.get((r,v),word[v]));chains[v].append(c);copies[r,v]=c;out.append((c,b))
    sem.append(g.row(*out))
chains[s]=[copies[r,s] for r in raworder]
def force():
    q,a,b,c=[g.var(0) for _ in range(4)]
    g.row((q,0),(a,1),(b,1));g.row((q,0),(a,0),(b,0));g.row((q,0),(a,1),(b,0))
    g.row((a,0),(b,1),(c,1));g.row((a,0),(b,1),(c,0));return q
own=[]
for chain in chains:
    R=[]
    for u,v in zip(chain,chain[1:]):
        start=len(g.rows);p,q=force(),force()
        g.row((u,0),(v,1),(p,1));g.row((u,1),(v,0),(q,1));R.extend(range(start,len(g.rows)))
    own.append(R)
# actual lift of one pin+one module contradiction
core=set(pins[0][2]+mods[0]['rows']);Vs={v for r in core for v,b in f.rows[r]}
support={sem[r] for r in core}|{q for v in Vs for q in own[v]}
counts=[[0,0] for _ in g.word]
for row in g.rows:
    for v,b in row:counts[v][b]+=1
deficit=[]
for v,(neg,pos) in enumerate(counts):
    N,P=next((N,P) for N,P in ((2,3),(3,2)) if neg<=N and pos<=P)
    deficit += [(v,0)]*(N-neg)+[(v,1)]*(P-pos)
while len(deficit)%3:
    q=g.var();deficit +=[(q,0)]*2+[(q,1)]*3
fresh=[]
for lit in deficit:
    u,v=g.var(),g.var();fresh.extend((u,v));g.row(lit,(u,0),(v,0))
for i in range(0,len(fresh),3):
    u,v,w=fresh[i:i+3]
    for positives in ({u,v},{v,w},{u},{w}):g.row(*[(q,int(q in positives)) for q in (u,v,w)])
assert len(g.word)==14679 and len(g.rows)==24465
assert len(set(tuple(sorted(r)) for r in g.rows))==len(g.rows)
cnt=[[0,0] for _ in g.word];adj=[set() for _ in g.word]
for row in g.rows:
    for v,b in row:cnt[v][b]+=1;adj[v].update(u for u,a in row)
assert all(sorted(c)==[2,3] for c in cnt)
seen={0};q=[0]
while q:
    for v in adj[q.pop()]-seen:seen.add(v);q.append(v)
assert len(seen)==len(g.word)
assert sum(g.defrow(r) for r in range(len(g.rows)))==sum(g.defrow(r) for r in support)==1
out=dict(module_full_port_constructive_cases=module_cases,active_pair_layout='P1,P2,A1,B1,B2,A2',raw_order=raworder,
         graph_vertices=11,graph_edges=len(E),planar_faces=len(faces),frustrated_faces=sum(T),scaled_constant=constant,
         scaled_min_signed_graph=best,dual_min_cost=tbest,actual_semantic_false=semcost,actual_signal_alias_disagreements=aliascost,
         n=len(g.word),m=len(g.rows),physical_defect=1,support_size=len(support),proper_distinct_balanced_connected=True,
         raw_sha256=hashlib.sha256(json.dumps(g.rows,separators=(',',':')).encode()).hexdigest())
print(json.dumps(out,indent=2,sort_keys=True))
