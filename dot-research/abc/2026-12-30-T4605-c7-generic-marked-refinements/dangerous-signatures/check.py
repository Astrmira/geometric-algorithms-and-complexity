from fractions import Fraction as F
import itertools, random, json, collections

def trim(p):
    p=list(p)
    while p and p[-1]==0:p.pop()
    return p
def add(a,b):
    z=[F(0)]*max(len(a),len(b))
    for i,x in enumerate(a):z[i]+=x
    for i,x in enumerate(b):z[i]+=x
    return trim(z)
def neg(a):return [-x for x in a]
def sub(a,b):return add(a,neg(b))
def mul(a,b):
    if not a or not b:return []
    z=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):z[i+j]+=x*y
    return trim(z)
def sc(a,b):return trim([x*b for x in a])
def ev(a,t):
    z=F(0)
    for x in a[::-1]:z=z*t+x
    return z
def der(a):return trim([i*a[i] for i in range(1,len(a))])
def divmodp(a,b):
    a=trim(a); b=trim(b)
    if not b:raise ValueError('division by zero')
    q=[F(0)]*max(0,len(a)-len(b)+1)
    while a and len(a)>=len(b):
        i=len(a)-len(b);c=a[-1]/b[-1];q[i]=c
        for j,x in enumerate(b):a[i+j]-=c*x
        a=trim(a)
    return trim(q),a
def sign(x):return (x>0)-(x<0)
def vseq(seq,t,side):
    z=[]
    for p in seq:
        if t is None:s=sign(p[-1])*(-1 if side<0 and (len(p)-1)%2 else 1)
        else:s=sign(ev(p,t))
        if s:z.append(s)
    return sum(a!=b for a,b in zip(z,z[1:]))
def rootfree(q,a,b):
    # Strip exact endpoint roots, then count roots in the open interval by Sturm.
    q=trim(q)
    if not q:return False
    for t in (a,b):
        if t is not None:
            while len(q)>1 and ev(q,t)==0:
                q,r=divmodp(q,[-t,F(1)]);assert not r
    if len(q)<=1:return True
    S=[q,der(q)]
    while True:
        _,r=divmodp(S[-2],S[-1])
        if not r:break
        S.append(neg(r))
    return vseq(S,a,-1)==vseq(S,b,1)
def interval_positive(q,a,b):
    x=b-1 if a is None else a+1 if b is None else (a+b)/2
    return ev(q,x)>0 and rootfree(q,a,b)

def ds(w):
    if any(a==b for a,b in zip(w,w[1:])):return False
    A=set(w)
    for a,b in itertools.combinations(sorted(A),2):
        r=0;last=None
        for c in w:
            if c in (a,b) and c!=last:r+=1;last=c
        if r>4:return False
    return True
def inventory(w):
    return collections.Counter(tuple(sorted((a,b))) for a,b in zip(w,w[1:]))
def tight(w):
    E=inventory(w);return ds(w) and len(w)==len(E)+2*len(set(w))-1
def verify(P,w,T):
    assert len(T)==len(w)-1 and all(a<b for a,b in zip(T,T[1:]))
    if set(P)!=set(w):raise AssertionError('labels')
    comp=0;ties=0
    for i,x in enumerate(w):
        a=T[i-1] if i else None;b=T[i] if i<len(T) else None
        for y in P:
            if x==y:continue
            if not interval_positive(sub(P[x],P[y]),a,b):return None
            comp+=1
    for i,t in enumerate(T):
        x,y=w[i:i+2];q=sub(P[x],P[y])
        if ev(q,t)!=0 or ev(der(q),t)==0:return None
        for z in P:
            if z!=x and z!=y:
                if ev(sub(P[x],P[z]),t)<=0:return None
                ties+=1
    return comp,ties


def signatures(P):
    S={}
    for i,j in itertools.combinations(range(len(P)),2):
        a=P[i][0]-P[j][0]
        if not a:continue
        b=F(P[i][1]-P[j][1],a);c=F(P[i][2]-P[j][2],a)
        mu=-b/3;nu=2*b*b/3-2*c
        if nu>0:S[(i,j)]=(mu,nu)
    bad=set();danger=set();Psets={};Rsets={}
    for i in range(len(P)):
        star=[e for e in S if i in e]
        side=lambda e:sign(P[i][0]-P[e[1] if i==e[0] else e[0]][0])
        for e in star:
            pe=set();re=set()
            for f in star:
                if e==f or S[e][1]!=S[f][1]:continue
                bad.add(e)
                if side(e)==side(f):
                    h=S[f][0]-S[e][0]
                    if h>0:pe.add(h)
                else:re.add(S[f][0]+S[e][0])
            Psets[(i,e)]=pe;Rsets[(i,e)]=re
        for e,f in itertools.combinations(star,2):
            if side(e)==side(f):continue
            if Psets[(i,e)]&Psets[(i,f)] or Rsets[(i,e)]&Rsets[(i,f)]:
                danger.add(tuple(sorted((e,f))))
    assert all(e in bad and f in bad for e,f in danger)
    return bad,danger,Psets,Rsets
def coeff(p):return (p+[F(0)]*4)[3],(p+[F(0)]*4)[2],(p+[F(0)]*4)[1]
def translate(p,a,sgn=1):
    z=[]
    for j,x in enumerate(p):
        q=[F(1)]
        for _ in range(j):q=mul(q,[a,F(sgn)])
        z=add(z,sc(q,x))
    return z
def roots(rr):
    p=[F(1)]
    for r in rr:p=mul(p,[-F(r),F(1)])
    return p
def exact_mark(P,winner,a,b,ld,rd):
    assert ev(sub(P[winner],P[ld]),a)==0
    assert ev(sub(P[winner],P[rd]),b)==0
    for j in P:
        if j==winner:continue
        assert interval_positive(sub(P[winner],P[j]),a,b)
        if j!=ld:assert ev(sub(P[winner],P[j]),a)>0
        if j!=rd:assert ev(sub(P[winner],P[j]),b)>0
    # Simple entering and exiting roots.
    assert ev(der(sub(P[winner],P[ld])),a)>0
    assert ev(der(sub(P[winner],P[rd])),b)<0
def make_bank(mode,h,S):
    # Distinct schedules: scale and translate base six switches.
    t=[S[1]+S[0]*F(i) for i in (1,2,4,7,8,13)]
    P=roots([t[0],t[3],t[4]]);Q=roots([t[1],t[2],t[5]])
    old={0:[],1:P,2:add(P,Q)}
    a,b=t[2],t[3];h=h*(b-a);c,d=a+h,b+h
    if mode=='translation':
        D=sub(P,translate(P,-h))
        E=add(P,translate(Q,-h))
    else:
        R=a+b+h
        D=add(P,translate(Q,R,-1))
        E=sub(P,translate(P,R,-1))
    # D is lower-leading new right donor, E higher-leading new left donor.
    # Choose large distinct shifts to suppress the other bank's donors
    # throughout both compact marked intervals and old strict witness stock.
    baseword=[0,1,2,1,0,1,2]
    T=t;Samp=[t[0]-1]+[(x+y)/2 for x,y in zip(t,t[1:])]+[t[-1]+1]
    for K in [F(10**j) for j in range(2,30)]:
        O={**old,3:add(D,[-K]),4:add(E,[-2*K])}
        N={0:[-3*K],1:P,2:add(old[2],[-4*K]),3:D,4:E}
        try:
            exact_mark(O,1,a,b,2,0);exact_mark(N,1,c,d,4,3)
            for x,u in zip(baseword,Samp):
                assert all(ev(O[x],u)>ev(v,u) for j,v in O.items() if j!=x)
        except AssertionError:continue
        assert a<c<b<d and b-a==d-c
        delta=[(N[i]+[F(0)]*4)[0]-(O[i]+[F(0)]*4)[0] for i in range(5)]
        assert len(set(delta))==5
        assert all((N[i]+[F(0)]*4)[1:4]==(O[i]+[F(0)]*4)[1:4] for i in range(5))
        C=[coeff(O[i]) for i in range(5)]
        bad,H,PP,RR=signatures(C)
        e=(0,1);f=(1,2)
        assert tuple(sorted((e,f))) in H
        if mode=='translation':assert h in PP[(1,e)]&PP[(1,f)]
        else:assert a+b+h in RR[(1,e)]&RR[(1,f)]
        return dict(mode=mode,leadings=[[str(x) for x in q] for q in C],old=[list(map(str,O[i])) for i in range(5)],new=[list(map(str,N[i])) for i in range(5)],endpoints=list(map(str,(a,b,c,d))),bad=len(bad),danger=len(H))
    raise ValueError('no K')
def main():
    prototypes=[(0,0,0),(1,1,-10),(2,4,-23),(3,9,-41)]
    for m in (2,3,5,9,17):
        P=[p for p in prototypes for _ in range(m)]
        bad,H,_,_=signatures(P)
        assert len(bad)==6*m*m and not H
        print(json.dumps(dict(stock='duplicated_full_rank_prototypes',N=len(P),norm_bad=len(bad),dangerous_pairs=0),separators=(',',':')))
    # Genuine different-mean collision at the owner but no opposite-side mate.
    total=0
    for a in (1,2,3):
      for b in (a+1,a+2):
        for nu in (1,2,5):
          donor=lambda u,mu,v:(F(u),-3*F(mu)*u,(3*F(mu)**2-F(v,2))*u)
          P=[(0,0,0),donor(a,0,nu),donor(b,1,nu),donor(-1,-3,nu+17)]
          bad,H,PP,RR=signatures(P)
          assert (0,1) in bad and (0,2) in bad and F(1) in PP[(0,(0,1))]
          if not H:total+=1
    print(json.dumps(dict(distinct_mean_collision_no_mate=total),separators=(',',':')))
    out=[]
    for mode in ('translation','reflection'):
        for h in (F(1,5),F(1,3),F(3,4)):
            for S in ((F(1),F(0)),(F(7,3),F(-9,5)),(F(2,11),F(8,7))):
                z=make_bank(mode,h,S);out.append(z)
    print(json.dumps(dict(physical_transfer_stocks=len(out),old_new_endpoint_intervals=2*len(out),old_strict_sample_rows=7*len(out),dangerous_types={m:sum(z['mode']==m for z in out) for m in ('translation','reflection')}),separators=(',',':')))
    print(json.dumps(dict(witness_translation=out[0],witness_reflection=out[9]),separators=(',',':')))
if __name__=='__main__':main()
