#!/usr/bin/env python3
"""Independent RUP checker, standard library only. No SAT solver."""
import base64,itertools as it,json,pathlib,sys,zlib,hashlib

def separated(A,n):
    return all((a+1)%n not in A for a in A)

def clauses(n):
    triples=[t for t in it.combinations(range(n),3) if separated(t,n)]
    var={t:i+1 for i,t in enumerate(triples)}
    cover=[tuple(var[t] for t in it.combinations(f,3))
           for f in it.combinations(range(n),5) if separated(f,n)]
    conflicts=[(-var[f[::2]],-var[f[1::2]]) for f in it.combinations(range(n),6)]
    return triples,cover,conflicts

def verify_encoded(encoded,verbose=True):
    encoded="".join(encoded.split())
    proof=json.loads(zlib.decompress(base64.b64decode(encoded,validate=True)))
    V,A,B=clauses(16)
    assert (len(V),len(A),len(B))==(352,672,8008)
    assert len(proof)==7212 and sum(map(len,proof))==165567 and proof[-1]==[]
    n=len(V); db=[]; occ=[[] for _ in range(2*n+1)]; units=[]
    def add(C):
        assert all(isinstance(x,int) and x and abs(x)<=n for x in C)
        assert len(C)==len(set(C))
        i=len(db);db.append(tuple(C))
        for x in C:occ[x+n].append(i)
        if len(C)<=1:units.append(i)
    for C in A+B:add(C)
    def rup(C):
        # This is deliberately not a watched-literal checker: it counts false
        # literals through full occurrences and reexamines candidate units.
        assignments=[0]*(n+1);false_count=[0]*len(db);queue=[]
        def put(l):
            j=abs(l);s=1 if l>0 else -1
            if assignments[j]!=0:return assignments[j]==s
            assignments[j]=s;queue.append(l);return True
        for l in C:
            if not put(-l):return True
        for i in units:
            if not db[i] or not put(db[i][0]):return True
        p=0
        while p<len(queue):
            f=-queue[p];p+=1
            for i in occ[f+n]:
                false_count[i]+=1
                row=db[i]
                if false_count[i]+1<len(row):continue
                # Some false assignments can already be queued but not yet
                # counted. Recompute surviving literals from actual assignments.
                left=[l for l in row if assignments[abs(l)]*(1 if l>0 else -1)>=0]
                if not left:return True
                if len(left)==1 and not put(left[0]):return True
        return False
    for k,C in enumerate(proof,1):
        assert rup(C),("RUP failure",k,C)
        add(C)
        if verbose and k%1000==0:print("checked",k,flush=True)
    digest=hashlib.sha256(encoded.encode("ascii")).hexdigest()
    assert digest=="cf866e8cfd34a606ada1eaaad9c430a69bc9e12bab137e078fbcc5d726f39b8e"
    print("UNSAT independently certified: 352 variables, 8680 base clauses,",
          len(proof),"RUP additions; SHA256 of joined ASCII certificate:",digest,flush=True)
    return digest

def verify_15():
    witness=[21,672,1288,2312,1184,2568,69,1296,4136,8258,16452,8449,8705,16424,16450,16514,21504,2128,37,4176,8232,5121,2562,4356,2208,9217,8260,4610,1168,2192,2306,2564,16404,4228,4232,4168,656,16642,16420,4354,9218,8452,8264,8324,8328]
    V,A,B=clauses(15); wanted=set(witness)
    mask=lambda t:sum(1<<i for i in t)
    chosen={i+1 for i,t in enumerate(V) if mask(t) in wanted}
    assert (len(V),len(A),len(B),len(chosen))==(275,378,5005,45)
    ok=lambda C:any((x>0 and x in chosen) or (x<0 and -x not in chosen) for x in C)
    assert all(map(ok,A+B))
    print("15-label abstract SAT control: 45 chosen triples, 378 cover and 5005 conflict clauses",flush=True)

if __name__=="__main__":
    if len(sys.argv)>1 and sys.argv[1]=="--stdin":
        data=[]
        for line in sys.stdin:
            if line.strip()=="END":break
            data.append(line)
        encoded="".join(data)
    else:
        root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else ".")
        paths=sorted(root.glob("proof64-*.txt"))
        assert len(paths)==8, paths
        encoded="".join(p.read_text() for p in paths)
    verify_encoded(encoded)
    verify_15()
