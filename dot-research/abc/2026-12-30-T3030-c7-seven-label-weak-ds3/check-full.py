#!/usr/bin/env python3
"""Replay all uniform yes banks, with positive exact integer checks.
Input stdin: maximal canonical words, one per line, from enumerate.js.
No numeric infeasibility decision is used; exceptions.json contains exact negatives
and separate nonuniform positives, independently checked by check-exceptions.py.
--emit-witnesses prints exact positive JSONL banks to stdout, summary to stderr.
"""
import scipy.optimize as so
import numpy as np,json,time,sys,hashlib,math,collections
N=7;start=time.time();st=collections.Counter();H=hashlib.sha256();K=hashlib.sha256()
minscaled=None;nr=nc=0;seen=set();EX=set(json.load(open(sys.argv[1]))["words"]);E=set()
obj=np.zeros(4*N+1);obj[-1]=-1.;emit='--emit-witnesses' in sys.argv
for line in sys.stdin:
    w=line.strip()
    if not w:continue
    assert w not in seen
    seen.add(w);K.update((w+'\n').encode())
    if w in EX:E.add(w);continue
    D=len(w)-1;T=list(range(-D,D+1,2));A=np.zeros((len(w)*(N-1),4*N+1));k=0
    for v,t in zip(w,T):
        v=ord(v)-65;x=t/D;p=np.array([1.,x,x*x,x*x*x])
        for u in range(N):
            if v==u:continue
            A[k,4*v:4*v+4]=-p;A[k,4*u:4*u+4]=p;A[k,-1]=1.;k+=1
    l=so.linprog(obj,A_ub=A,b_ub=np.zeros(len(A)),bounds=[(-1,1)]*(4*N)+[(0,None)],method='highs')
    assert l.success and l.x[-1]>0,("proposal failed; no mathematical conclusion",w)
    C0=(l.x[:-1].reshape(N,4)-l.x[:4]).tolist()
    for prec in range(2,12):
        F=10**prec;C=[[int(round(y*F)) for y in c] for c in C0]
        g=max(1,math.gcd(*[abs(y) for c in C for y in c]));C=[[y//g for y in c] for c in C]
        V=lambda c,x: ((c[3]*x+c[2]*D)*x+c[1]*D**2)*x+c[0]*D**3
        mg=min(V(C[ord(v)-65],t)-V(C[u],t) for v,t in zip(w,T) for u in range(N) if u!=ord(v)-65)
        if mg>0:
            item=json.dumps([w,D,C],separators=(',',':'))+'\n'
            H.update(item.encode())
            if emit:sys.stdout.write(item)
            st[prec]+=1;nr+=len(w);nc+=len(w)*(N-1);minscaled=mg if minscaled is None else min(minscaled,mg)
            break
    else:raise AssertionError(("exact rational rounding did not pass",w))
assert E==EX and len(seen)==51155 and sum(st.values())==len(seen)-len(EX)
assert K.hexdigest()=="d028e5c8a353039147f301eb527e275e40134a984c2e32ea66fa18733d6472e6"
out={"total":len(seen),"uniformStrictBanks":len(seen)-len(EX),"uniformExceptions":len(EX),"precisionHistogram":dict(st),"rows":nr,"comparisons":nc,"minimumScaledGap":minscaled,"orderedKeySHA256":K.hexdigest(),"witnessSHA256":H.hexdigest(),"elapsed":time.time()-start}
print(json.dumps(out,sort_keys=True),file=sys.stderr if emit else sys.stdout)
