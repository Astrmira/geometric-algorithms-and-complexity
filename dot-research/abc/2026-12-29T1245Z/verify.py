#!/usr/bin/env python3
"""Independent complete spatial two-flip 13-site finite geometry verifier."""
import itertools as it,json,pathlib,sys
N=13
def mask(I):return sum(1<<i for i in I)
def rev(m):return mask(N-1-i for i in range(N) if m&(1<<i))
def key(Q,R):return (min(Q,R),max(Q,R))
def rep(Q,R):return min(key(Q,R),key(rev(Q),rev(R)))
def pairs():
    W=[mask((i+j)%N for j in range(4)) for i in range(N)]
    out=set()
    for i in range(N):
        for j in range(i+1,N):
            if j-i not in (1,N-1):out.add(key(W[i],W[j]))
        out.add(key(W[i],mask((i+j)%N for j in (-1,1,2,3))))
        out.add(key(W[i],mask((i+j)%N for j in (0,1,2,4))))
    assert len(out)==91
    return out
def model(Q,R,separated):
    sep=lambda L:all((i+1)%N not in L for i in L)
    V=[v for v in it.combinations(range(N),3) if not separated or sep(v)]
    ind={v:i+1 for i,v in enumerate(V)}
    A=[tuple(ind[t] for t in it.combinations(f,3))
       for f in it.combinations(range(N),5) if not separated or sep(f)]
    B=[]
    for f in it.combinations(range(N),6):
        for p in it.combinations(range(6),3):
            if 0 not in p:continue
            T=tuple(f[i] for i in p);U=tuple(i for i in f if i not in T)
            if T not in ind or U not in ind:continue
            for skip in range(6):
                J=f[:skip]+f[skip+1:];m=mask(J)
                s=[(-1 if j%2 else 1)*(-1 if (m^(1<<i)) in (Q,R) else 1)*(1 if i in T else -1) for j,i in enumerate(J)]
                if all(x==s[0] for x in s):B.append((-ind[T],-ind[U]));break
    return V,A,B
def verify_rup(B,P,n):
    db=list(B)
    def rup(C):
        z=set(-x for x in C)
        if any(-x in z for x in z):return True
        while True:
            changed=False
            for row in db:
                if any(x in z for x in row):continue
                u=[x for x in row if -x not in z]
                if not u:return True
                if len(u)==1 and u[0] not in z:z.add(u[0]);changed=True
            if not changed:return False
    assert P[-1]==[]
    for j,C in enumerate(P):
        assert all(isinstance(x,int) and 1<=abs(x)<=n for x in C)
        assert len(C)==len(set(C)) and rup(C),("RUP",j,C)
        db.append(tuple(C))
def main(prior,new,roster,weak):
    expected={rep(*p) for p in pairs()};assert len(expected)==48
    assert {key(x['Q'],x['R']) for x in roster}==expected
    newmap={key(x['Q'],x['R']):x for x in new};assert len(newmap)==17
    reused=constructed=full=adds=litcount=0
    for S in roster:
        Q,R=key(S['Q'],S['R']);which=S['reused']
        if which is not None:
            p=prior['original'] if which=='original' else prior['windows'][which]
            separated=True;reused+=1
        else:
            q=newmap[(Q,R)];p=q['proof'];separated=q['separated'];constructed+=1
            adds+=len(p);litcount+=sum(map(len,p))
            if not separated:full+=1
        V,A,B=model(Q,R,separated)
        assert len(V)==(156 if separated else 286)
        assert len(A)==(91 if separated else 1287)
        if separated:assert len(A+B)==S['base']
        else:assert len(A+B)==6435
        verify_rup(A+B,p,len(V))
        print(Q,R,'separated' if separated else 'full','verified',len(p),'RUP additions',flush=True)
    assert (reused,constructed,full,adds,litcount)==(31,17,2,1761,18053)
    assert len(weak)==2
    for S in weak:
        V,A,B=model(S['Q'],S['R'],True)
        chosen={i+1 for i,t in enumerate(V) if mask(t) in set(S['chosen'])}
        assert len(chosen)==len(S['chosen'])
        check=lambda row:any((i>0 and i in chosen) or (i<0 and -i not in chosen) for i in row)
        assert all(map(check,A+B))
        print("weak SAT but full UNSAT:",S['Q'],S['R'],"selected",len(chosen),flush=True)
    print("91 actualizable orientation patterns / 48 reversal classes independently refuted: 31 reused, 15 new separated, 2 new full; 1761 new additions, 18053 literals.",flush=True)

if __name__=='__main__':
    if len(sys.argv)>1 and sys.argv[1]=='--stdin':
        lines=[]
        for line in sys.stdin:
            if line.strip()=='END':break
            lines.append(line)
        S=json.loads(''.join(lines));main(S['prior'],S['new'],S['roster'],S['weak'])
    else:
        root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.')
        read=lambda name:json.loads((root/name).read_text())
        main(read('prior-certificates.json'),read('new-certificates-00.json')+read('new-certificates-01.json'),read('roster.json'),read('weak-sat-controls.json'))
