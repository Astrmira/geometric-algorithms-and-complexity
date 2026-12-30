#!/usr/bin/env python3
"""Use the frozen five/six-letter witness files, any order."""
import sys,json,pathlib,itertools,base64,zlib,hashlib
def ds(s):
    if any(a==b for a,b in zip(s,s[1:])):return False
    for a,b in itertools.combinations(set(s),2):
        r=[c for c in s if c in (a,b)]
        if 1+sum(x!=y for x,y in zip(r,r[1:]))>4:return False
    return True
W=set()
for f in sys.argv[1:]:
    x=json.loads(pathlib.Path(f).read_text())
    if 'encoding' in x:
        b=zlib.decompress(base64.b64decode(x['cert'],validate=True));assert hashlib.sha256(b).hexdigest()==x['sha256'];K=json.loads(b)
    else:K=x['witnesses']
    assert set(K).isdisjoint(W);W.update(K)
def run(W):
    out={}
    for n in sorted({len(set(w)) for w in W}):
        M=[w for w in W if len(set(w))==n];k=0
        for w in M:
            for i in range(len(w)-1):
                assert not ds(w[:i+1]+w[i+1]+w[i]+w[i+1:]);k+=1
        out[n]={"words":len(M),"doubleInsertionSlots":k,"validDoubleInsertions":0}
    return out
if __name__=="__main__":print(json.dumps(run(W),sort_keys=True))
