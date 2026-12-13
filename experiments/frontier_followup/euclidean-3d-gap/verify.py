"""Rational-only verifier for the 4.88 upper certificate. Run with repo root path."""
import sys,json
from pathlib import Path
from fractions import Fraction as F
from math import comb
from functools import lru_cache

sys.path.insert(0,str(Path(sys.argv[1]).resolve()/'experiments'))
from verify_anchor_moments import average,bernstein,ramp,separation,ratio,required
from verify_halfspace_gap import cap,depth,deficit

D=json.loads(Path(__file__).with_name('CERTIFICATES.json').read_text())

def degree(x):
    d=x['last']+1
    for key in x['extras']:
        if key[0] in ('depth','deficit'):d=max(d,key[1]-3)
    return d

def compile(k,xs):
    n,m,T=xs['n'],xs['m'],xs['last']
    q=F(122,25*k)
    assert n%2==0 and T>m>=6
    mixed=[]
    for t in range(m-1,T+1):
        js=xs['tent'][str(t)]
        assert len(js)>0 and all(0<j<n and w>0 and required(q,n,j)>0 for j,w in js)
        cost=F(m,4) if t==m-1 else F(49,10)/q if t==T else 1
        ws=sum(w for _,w in js)
        mixed.extend((t,j,q*cost*F(w,ws)) for j,w in js)
    extr=[]
    for kind,*vals,w in xs['extras']:
        W=F(w,10**6)
        assert W>=0
        if kind=='r':
            j,=vals;assert 0<=j<n//2
            extr.append((kind,j,W));continue
        if kind=='s':
            s,=vals;assert 1<=s
            extr.append((kind,s,W));continue
        mm,rr=vals
        assert 0<=2*rr<=mm-4 and kind in ('depth','deficit')
        ext=(depth(mm,rr) if kind=='depth' else deficit(mm,rr))
        den=1 if kind=='depth' else sum(cap(mm,j) for j in range(rr+1))
        extr.append(('poly', ext,W/den))
    def eval(x):
        Hm=m*separation(m-1,1,x);Hm1=(m-1)*separation(m-2,1,x)
        out=((4-m)*Hm+m*Hm1)/4-k
        out+=sum(w*ratio(t,n,j,x,q) for t,j,w in mixed)
        for kind,i,w in extr:
            if kind=='r':out+=w*ramp(n,i,x)
            elif kind=='s':out+=w*(separation(k-1,i,x)/q**i-1)
            else:out+=w*sum(c*comb(d,a)*x**a*(1-x)**(d-a) for (d,a),c in i.items())
        return out
    return eval

def halve(a):
    left=[];right=[]
    while a:
        left.append(a[0]);right.append(a[-1]);a=[(u+v)/2 for u,v in zip(a,a[1:])]
    return left, list(reversed(right))

def measure(coef,splits=0):
    hi=max(coef)
    if hi<0:return hi
    assert splits<8 and max(coef[0],coef[-1])<0,(splits,str(hi))
    return max(measure(c,splits+1) for c in halve(coef))

def verify(k):
    inp=D[str(k)]
    n=inp['n']; d=degree(inp)
    # Every extra separation term presently used has degree k+s-4.
    d=max(d,max((k+item[1]-4 for item in inp['extras'] if item[0]=='s'),default=0))
    evaluate=compile(k,inp)
    last=evaluate(F(0));top=F(-10000)
    for j in range(n//2):
        vals=[last]+[evaluate(F(j*d+i,n*d)) for i in range(1,d+1)]
        last=vals[-1]
        top=max(top,measure(bernstein(vals)))
    assert top<0
    print(k,n,d,n//2,-((-top*10**6)//1),flush=True)
if __name__=='__main__':
    for k in map(int,sys.argv[2:] or range(6,13)):verify(k)
