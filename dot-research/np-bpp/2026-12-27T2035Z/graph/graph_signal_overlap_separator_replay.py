#!/usr/bin/env python3
"""Two-signal active-interleaved separator tables and true balanced-five backfill."""
import itertools,json,hashlib
FANO=sorted({tuple(sorted((u,v,u^v))) for u in range(1,8) for v in range(u+1,8)})
assert min(sum(len({(z>>(u-1))&1 for u in r})==1 for r in FANO) for z in range(128))==1
B2=list(itertools.product((0,1),repeat=2))
def cost_block(x,yes):
    u=x[:8];v=x[8:];E=[u[i] for i in (0,2,4,6)];P=[u[i] for i in (1,3,5,7)]
    F=[v[i] for i in (0,2,3,5)];A=[v[1],v[4]]
    return (sum(a!=b for a,b in zip(u,u[1:]))+sum(a!=b for a,b in zip(v,v[1:]))
            +int(all(P))+int(all(A) if yes else not any(A))
            +int(E[:2]==[1,1] and F[:2]==[0,0])+int(E[2:]==[0,0] and F[2:]==[1,1]))
def transfer(yes):
    best={}
    for x in itertools.product((0,1),repeat=14):
        key=(x[0],x[8]),(x[7],x[13]);c=cost_block(x,yes)
        if key not in best or c<best[key][0]:best[key]=(c,x)
    return best
def dp(L,yes):
    T=transfer(yes);R={s:0 for s in B2};history=[];responses=[]
    for i in range(L):
        F={};pointer={}
        for t in B2:
            v,s,x=min((R[s]+T[s,t][0],s,T[s,t][1]) for s in B2)
            F[t]=v;pointer[t]=(s,x)
        responses.append({''.join(map(str,k)):v for k,v in F.items()})
        if not yes:assert F=={k:i+1+int(k==(1,0)) for k in B2}
        R={s:min(F[t]+sum(a!=b for a,b in zip(t,s)) for t in B2) for s in B2}
        prev={s:min(B2,key=lambda t:(F[t]+sum(a!=b for a,b in zip(t,s)),t)) for s in B2}
        history.append((pointer,prev))
    t=min(B2,key=lambda k:(F[k],k));opt=F[t];blocks=[]
    for i in range(L-1,-1,-1):
        s,x=history[i][0][t];blocks.append(x)
        if i:t=history[i-1][1][s]
    return opt,list(reversed(blocks)),responses
# root-independent six-active interval exact boundary table, one pin+one pair.
short={}
for x in itertools.product((0,1),repeat=6):
    P=(x[0],x[2],x[4],x[5]);A=(x[1],x[3])
    c=sum(a!=b for a,b in zip(x,x[1:]))+int(all(P))+int(not any(A))
    key=x[0],x[-1]
    short[key]=min(short.get(key,99),c)
assert short=={k:1 for k in B2}
class F:
    def __init__(self):self.word=[];self.rows=[]
    def var(self,b=0):self.word.append(int(b));return len(self.word)-1
    def row(self,*lits):
        assert len(lits)==3 and len({v for v,b in lits})==3
        self.rows.append(tuple(lits));return len(self.rows)-1
    def xor(self,u,v,w):
        for z in range(8):
            b=[z>>i&1 for i in range(3)]
            if sum(b)%2:self.row((u,1-b[0]),(v,1-b[1]),(w,1-b[2]))
    def false(self,r,ov={}):return not any(ov.get((r,v),self.word[v])==a for v,a in self.rows[r])
def build(L,yes,blocks):
    f=F();u,v=f.var(),f.var();orders={u:[],v:[]};over={};owners=[]
    local_order=[]
    for x in blocks:
        start=len(f.rows);startvar=len(f.word);U=x[:8];V=x[8:]
        E=[U[i] for i in (0,2,4,6)];P=[U[i] for i in (1,3,5,7)]
        G=[V[i] for i in (0,2,3,5)];A=[V[1],V[4]]
        a,b=f.var(),f.var();pin=[f.row((u,0),(a,aa),(b,bb)) for aa,bb in B2]
        critical=next((i for i,t in enumerate(P) if t==0),0)
        f.word[a]=1-f.rows[pin[critical]][1][1];f.word[b]=1-f.rows[pin[critical]][2][1]
        g,h=f.var(),f.var()
        eq=[f.row((u,0),(v,1),(g,1)),f.row((u,0),(v,1),(g,0)),
            f.row((u,1),(v,0),(h,1)),f.row((u,1),(v,0),(h,0))]
        for r,aa,bb in zip(eq,E,G):over[r,u]=aa;over[r,v]=bb
        for r,t in zip(pin,P):over[r,u]=t
        _,gg,hh=min((sum(f.false(r,over) for r in [])+ # actual row expression below
                       sum(not any(({g:gg,h:hh}.get(q,over.get((r,q),f.word[q])))==k for q,k in f.rows[r]) for r in eq),gg,hh)
                    for gg,hh in B2)
        f.word[g]=gg;f.word[h]=hh
        # masked Fano module with chosen monochrome line fixed
        bits={w:f.var(w not in FANO[0]) for w in range(1,8)};ts=[];ps={};mark=None
        for i,line in enumerate(FANO):
            t=f.var();ts.append(t);Pids=[]
            for j,w in enumerate(line):
                if i==0 and j==0:
                    z=f.var(f.word[bits[w]]);p=f.var(f.word[z]^(not yes));f.xor(bits[w],t,z)
                    r0=len(f.rows);f.xor(z,v,p);mark=(z,p,list(range(r0,r0+4)),w)
                else:
                    p=f.var(f.word[bits[w]]);f.xor(bits[w],t,p)
                ps[i,w]=p;Pids.append(p)
            signs=[1,1,1]
            if i==0 and yes:signs[0]=0
            f.row(*zip(Pids,signs));f.row(*[(p,1-b) for p,b in zip(Pids,signs)])
        z,p,rr,w=mark
        relevant=[q for q in rr if next(b for t,b in f.rows[q] if t==v)==int(not yes)]
        irrelevant=[q for q in rr if q not in relevant]
        assert len(relevant)==len(irrelevant)==2
        chosen=next((q for q,b in zip(relevant,A) if b==int(not yes)),relevant[0])
        hz=1-next(b for t,b in f.rows[chosen] if t==z)
        pp=1-next(b for t,b in f.rows[chosen] if t==p)
        assert hz^pp==int(not yes)
        f.word[ts[0]]=f.word[bits[w]]^hz
        for (i,w),q in ps.items():f.word[q]=f.word[bits[w]]^f.word[ts[i]]^int(i==0 and w==mark[3] and not yes)
        f.word[z]=hz;assert f.word[p]==pp
        for q,b in zip(relevant,A):over[q,v]=b
        # actual active orders / insert irrelevant ports anywhere between active ones.
        ou=[eq[0],pin[0],eq[1],pin[1],eq[2],pin[2],eq[3],pin[3]]
        ov=[eq[0],relevant[0],irrelevant[0],eq[1],eq[2],relevant[1],irrelevant[1],eq[3]]
        prev=over[ov[0],v]
        for q in ov:
            if (q,v) not in over:over[q,v]=prev
            prev=over[q,v]
        orders[u].extend(ou);orders[v].extend(ov)
        actualcost=sum(f.false(q,over) for q in range(start,len(f.rows)))+sum(over[a,u]!=over[b,u] for a,b in zip(ou,ou[1:]))+sum(over[a,v]!=over[b,v] for a,b in zip(ov,ov[1:]))
        assert actualcost==cost_block(x,yes)
        owners.append((set(range(start,len(f.rows))),set(range(startvar,len(f.word))),{u:ou,v:ov}))
    assert len(f.word)==40*L+2 and len(f.rows)==110*L
    return f,over,orders,owners
def complete(f,over,order,owners):
    g=F();chains=[[] for _ in f.word];copies={};sem=[]
    for q,row in enumerate(f.rows):
        out=[]
        for v,a in row:
            c=g.var(over.get((q,v),f.word[v]));chains[v].append(c);copies[q,v]=c;out.append((c,a))
        sem.append(g.row(*out))
    for v,rs in order.items():
        assert set(chains[v])=={copies[r,v] for r in rs};chains[v]=[copies[r,v] for r in rs]
    def force():
        q,a,b,c=[g.var() for _ in range(4)]
        g.row((q,0),(a,1),(b,1));g.row((q,0),(a,0),(b,0));g.row((q,0),(a,1),(b,0));g.row((a,0),(b,1),(c,1));g.row((a,0),(b,1),(c,0));return q
    own=[];links={}
    for chain in chains:
        R=set()
        for u,v in zip(chain,chain[1:]):
            start=len(g.rows);p,q=force(),force();g.row((u,0),(v,1),(p,1));g.row((u,1),(v,0),(q,1))
            links[u,v]=set(range(start,len(g.rows)));R |= links[u,v]
        own.append(R)
    S=[]
    for rows,priv,ports in owners:
        support={sem[q] for q in rows}|set().union(*(own[v] for v in priv))
        for v,rs in ports.items():
            for a,b in zip(rs,rs[1:]):support |= links[copies[a,v],copies[b,v]]
        S.append(support)
    assert sum(map(len,S))==len(set().union(*S))
    cnt=[[0,0] for _ in g.word]
    for r in g.rows:
        for v,a in r:cnt[v][a]+=1
    deficit=[]
    for v,(neg,pos) in enumerate(cnt):
        N,P=next((N,P) for N,P in ((2,3),(3,2)) if neg<=N and pos<=P)
        deficit +=[(v,0)]*(N-neg)+[(v,1)]*(P-pos)
    while len(deficit)%3:
        i=g.var();deficit +=[(i,0)]*2+[(i,1)]*3
    fresh=[]
    for lit in deficit:
        a,b=g.var(),g.var();fresh.extend((a,b));g.row(lit,(a,0),(b,0))
    for i in range(0,len(fresh),3):
        a,b,c=fresh[i:i+3]
        for Q in ({a,b},{b,c},{a},{c}):g.row(*[(z,int(z in Q)) for z in (a,b,c)])
    assert 5*len(g.word)==3*len(g.rows)
    assert len(set(tuple(sorted(r)) for r in g.rows))==len(g.rows)
    cnt=[[0,0] for _ in g.word];adj=[set() for _ in g.word]
    for row in g.rows:
        for v,b in row:cnt[v][b]+=1;adj[v].update(u for u,a in row)
    assert all(sorted(c)==[2,3] for c in cnt)
    seen={0};q=[0]
    while q:
        for v in adj[q.pop()]-seen:seen.add(v);q.append(v)
    assert len(seen)==len(g.word)
    return dict(n=len(g.word),m=len(g.rows),defect=sum(g.false(q) for q in range(len(g.rows))),
       block_support_sizes=list(map(len,S)),block_support_defects=[sum(g.false(q) for q in Q) for Q in S],
       supports_disjoint=True,proper_distinct_balanced_connected=True,raw_sha256=hashlib.sha256(json.dumps(g.rows,separators=(',',':')).encode()).hexdigest())
results=[]
for L in (1,2):
    for yes in (False,True):
        opt,blocks,R=dp(L,yes);assert opt==(0 if yes else L)
        f,over,O,owners=build(L,yes,blocks)
        z=complete(f,over,O,owners)
        assert z['defect']==opt
        assert all(d==(0 if yes else 1) for d in z['block_support_defects'])
        z.update(L=L,YES=yes,right_endpoint_tables=R,exact_DP=opt)
        results.append(z)
print(json.dumps(dict(six_active_interval_table={''.join(map(str,k)):v for k,v in short.items()},results=results),indent=2,sort_keys=True))
