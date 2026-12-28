import json,sys,hashlib,itertools
d=json.load(sys.stdin)
def diagnostic(inp,old,ver):
    n=inp['n'];rows=inp['rows'];counts=[[0,0] for _ in range(n)]
    for r in rows:
        for v,s in r:counts[v][s]+=1
    gauge=[0 if x[0]<x[1] else 1 for x in counts]
    roots=[];child=[];horn=[];negative=[]
    for r in rows:
        p=[v for v,s in r if s==gauge[v]];m=[v for v,s in r if s!=gauge[v]]
        if len(p)==3: roots.append(p)
        elif len(p)==2:child.append(m+p)
        elif len(p)==1:horn.append(m+p)
        else:negative.append(m)
    sizes=[3]*len(roots)+[2]*len(child);keys=[(i,j) for i,s in enumerate(sizes) for j in range(1,s)];ids={x:i+1 for i,x in enumerate(keys)}
    M=1+len(keys);pairs={}
    for i,k in enumerate(keys):
        for l in keys[i+1:]:
            if k[0]!=l[0]:pairs[(ids[k],ids[l])]=M;M+=1
    def vec(p):
        active=[ids[(i,j)] for i,j in enumerate(p) if j];z=1
        for a in active:z|=1<<a
        for a,b in itertools.combinations(active,2):z|=1<<pairs[a,b]
        return z
    def closure(p,proof=False):
        x=[0]*n;why=[None]*n
        def add(v,g,m,parents):
            if x[v]:return False
            x[v]=1;why[v]=(g,m,parents);return True
        for g,m in enumerate(p[:len(roots)]):add(roots[g][m],g,m,[])
        while True:
            changed=False
            for i,(a,b,c) in enumerate(child):
                g=len(roots)+i;m=p[g]
                if x[a]:changed=add(c if m else b,g,m,[a]) or changed
            for a,b,c in horn:
                if x[a] and x[b]:changed=add(c,None,None,[a,b]) or changed
            if not changed:break
        actual=[r for r in negative if all(x[v] for v in r)];q=len(actual)
        direct=sum(all(x[v]!=int(s==gauge[v]) for v,s in r) for r in rows)
        assert direct==q
        if not proof:return q
        assert q>0
        fixed={};seen=set()
        def back(v):
            if v in seen:return
            seen.add(v);g,m,parents=why[v]
            if g is not None:
                assert g not in fixed or fixed[g]==m
                fixed[g]=m
            for u in parents:back(u)
        for v in actual[0]:back(v)
        return q,fixed
    basis={};innov=[];traces=[];evals=0
    def add(p,q,where):
        v=vec(p)
        while v:
            j=v.bit_length()-1
            if j not in basis:
                basis[j]=v;innov.append({'point':p,'q':q,'pivot':j,'box':where});return
            v^=basis[j]
    # Predeclared: first ten extra exact D=1 counterexample policies in recorded order.
    for bi,a in enumerate(ver['extra'][:10]):
        p=a['p'];q,fixed=closure(p,True);free=[i for i in range(len(sizes)) if i not in fixed]
        before=len(basis);num=0
        choices=[(i,x) for i in free for x in range(sizes[i]) if x!=p[i]]
        for edits in [()] + [(t,) for t in choices] + [(a,b) for a,b in itertools.combinations(choices,2) if a[0]!=b[0]]:
            z=p[:]
            for i,m in edits:z[i]=m
            v=closure(z);assert v>0
            evals+=1;num+=1;add(z,v,bi)
            if len(basis)==M:break
        traces.append({'box':bi,'fixed':sorted(fixed.items()),'baseQ':q,'free':len(free),'evaluations':num,'beforeRank':before,'afterRank':len(basis)})
        if len(basis)==M:break
    return {'seed':inp['seed'],'M':M,'rank':len(basis),'fullRank':len(basis)==M,'evaluations':evals,'traces':traces,'innovations':innov}
a=[diagnostic(s,o,v) for s,o,v in zip(d['src'],d['old'],d['verified'])]
json.dump(a,sys.stdout,separators=(',',':'))
