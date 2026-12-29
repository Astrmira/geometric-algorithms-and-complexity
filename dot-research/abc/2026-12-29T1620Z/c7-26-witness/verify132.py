#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from collections import Counter
import json
C=Counter()

def trim(p):
 p=list(map(F,p))
 while len(p)>1 and p[-1]==0:p.pop()
 return p or [F(0)]
def add(p,q):
 return trim([(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(max(len(p),len(q)))])
def sc(p,a):return trim([a*x for x in p])
def mul(p,q):
 r=[F(0)]*(len(p)+len(q)-1)
 for i,x in enumerate(p):
    for j,y in enumerate(q):r[i+j]+=x*y
 return trim(r)
def power(p,n):
 r=[F(1)]
 for _ in range(n):r=mul(r,p)
 return r
def evalp(p,x):
 a=F(0)
 for z in reversed(p):a=a*x+z
 return a
def divrem(p,q):
 p=trim(p);q=trim(q);assert any(q)
 r=[F(0)]*max(1,len(p)-len(q)+1)
 while any(p) and len(p)>=len(q):
    k=len(p)-len(q);a=p[-1]/q[-1];r[k]+=a
    p=add(p,sc([0]*k+q,-a))
 return trim(r),trim(p)
def der(p):return trim([i*p[i] for i in range(1,len(p))])
def comp(p,q):
 r=[F(0)]
 for z in reversed(p):r=add(mul(r,q),[z])
 return r
def sturm(p):
 p=trim(p)
 if len(p)==1:return [p]
 s=[p,der(p)]
 while True:
    _,r=divrem(s[-2],s[-1])
    if not any(r):break
    s.append(sc(r,-1))
 return s
def var(s,x):
 v=[p[-1] if x is None else evalp(p,x) for p in s]
 sign=[(a>0)-(a<0) for a in v if a]
 return sum(a!=b for a,b in zip(sign,sign[1:]))
def strict(p,l,r):
 assert evalp(p,l)>0
 if r is not None:assert evalp(p,r)>0
 s=sturm(p)
 assert var(s,l)==var(s,r)
 if r is None:assert p[-1]>0
 C['exact_sturm_quotient_checks']+=1


from itertools import combinations
from collections import Counter

def isolate(p):
 assert len(p)==4 and p[-1]!=0
 s=sturm(p);assert len(s[-1])==1
 R=F(2)+max(abs(a)/abs(p[-1]) for a in p[:-1])
 assert evalp(p,-R) and evalp(p,R)
 N=var(s,-R)-var(s,R)
 todo=[(-R,R,var(s,-R),var(s,R))];out=[]
 while todo:
    a,b,va,vb=todo.pop()
    if va==vb:continue
    assert va>vb
    if va-vb==1 and b-a<F(1,2**64):
        out.append((a,b));continue
    mid=(a+b)/2
    while not evalp(p,mid):mid=(a+mid)/2
    z=var(s,mid);assert va>=z>=vb
    todo.append((a,mid,va,z));todo.append((mid,b,z,vb))
 assert len(out)==N
 C['squarefree_pair_polynomials']+=1
 return out

def verify(W):
 n=W['n'];P=[list(map(int,p[::-1])) for p in W['coefficients']];T=W['time_den'];Ts=W['times'];word=W['word']
 assert len(P)==n and len(Ts)==len(word) and len(set(word))==n
 assert all(a<b for a,b in zip(Ts,Ts[1:]))
 mg=None
 for t,c in zip(Ts,word):
    vals=[sum(a*t**i*T**(3-i) for i,a in enumerate(p)) for p in P]
    k=ord(c)-65;g=vals[k]-max(vals[:k]+vals[k+1:]);assert g>0
    mg=g if mg is None else min(mg,g)
 assert mg==int(W['mingap'])
 rr=[]
 for i,j in combinations(range(n),2):
    q=add(P[i],sc(P[j],-1))
    rr.extend((a,b,i,j) for a,b in isolate(q))
 rr.sort()
 assert all(a[1]<b[0] for a,b in zip(rr,rr[1:]))
 pts=[rr[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(rr,rr[1:])]+[rr[-1][1]+1]
 win=[]
 for t in pts:
    V=[evalp(p,t) for p in P];h=max(V);assert V.count(h)==1;win.append(V.index(h))
 # At a root, only the isolated pair can tie. If one is maximal, a simple crossing must switch them.
 for k,(_,_,i,j) in enumerate(rr):
    if win[k]!=win[k+1]:assert {win[k],win[k+1]}=={i,j}
    else:assert win[k] not in (i,j)
 actual=''.join(chr(65+x) for i,x in enumerate(win) if not i or x!=win[i-1])
 assert actual==word
 assert all(sum(a!=b for a,b in zip([x for x in word if x in (i,j)],[x for x in word if x in (i,j)][1:]))<4 for i,j in combinations(set(word),2))
 C['real_pair_roots']+=len(rr);C['strict_probe_comparisons']+=len(Ts)*(n-1);C['strict_root_sector_comparisons']+=len(pts)*(n-1)
 C['word_length']=len(actual);C['labels']=n
 return {'counts':dict(C),'minimum_integer_probe_gap':mg,'word':actual}

if __name__=='__main__':
 print(json.dumps(verify(json.loads("{\"n\":26,\"time_den\":1073741824,\"times\":[0,4194304,20466504,34865152,49942847,65798144,88866816,93323264,102498304,108003328,111149056,113246208,124518400,134742016,142344192,149422080,154664960,161480704,170393600,177471488,179830784,182976512,184549376,186908672,188481536,190316544,191940001,192151552,195559424,207093760,212336640,221249536,224657408,236453888,243793920,256376832,262668288,263979008,264961188,265289728,265487357,266862592,268173312,274464768,283377664,299106304,306970624,319291392,333709312,340525056,343670784,346816512,349437952,350748672,357302272,367788032,377225216,388759552,407371776,423100416,431489024,432275456,433848320,435421184,438566912,449052672,457441280,479723520,498073600,505151488,506724352,511442944,519307264,528220160,541851648,589561856,602406912,646447104,653524992,657719296,659554304,661127168,663748608,670826496,683671552,727711744,737411072,746061824,753401856,783810560,789839872,794558464,796131328,797966336,799277056,800587776,801898496,808452096,825491456,841744384,852230144,856162304,862191616,871366656,877395968,887357440,894435328,898105344,899416064,900464640,901775360,903086080,904134656,906756096,913047552,920911872,931921920,941096960,947650560,952369152,957087744,964165632,969146368,974389248,979369984,982515712,984875008,991952896,999030784,1044381696,1059586048,1073741824],\"coefficients\":[[0,0,0,0],[171237600000,-30820900000,186400000,-100000],[294753900000,-88075400000,7611500000,-203400000],[357245300000,-123999500000,13529000000,-473000000],[384411500000,-142300300000,16938600000,-655100000],[397876900000,-152438600000,18956500000,-770300000],[427201600000,-178064000000,24486300000,-1112800000],[444372200000,-195507500000,28551100000,-1384500000],[460278800000,-213555100000,32988800000,-1696600000],[427330600000,-187543200000,31811500000,-2108400000],[449393700000,-210489600000,38676900000,-2736500000],[461684200000,-225027000000,43361400000,-3192000000],[476090600000,-243698200000,49704400000,-3837100000],[457169900000,-222610200000,44535000000,-3563700000],[469133200000,-238388300000,50674300000,-4304400000],[484589900000,-260585300000,59838300000,-5471000000],[470794200000,-245240400000,56494200000,-5528900000],[480236200000,-259268200000,63002600000,-6491400000],[496662000000,-285588400000,75933100000,-8503100000],[492259900000,-282992200000,78010100000,-9477100000],[508831200000,-311836700000,93918600000,-12302700000],[518517800000,-333447200000,109458200000,-15849100000],[557972700000,-427098600000,182537400000,-34542000000],[660858100000,-689215900000,403831100000,-96463400000],[838860800000,-1192348600000,876483700000,-243985800000],[210729110935,-48146741758,2161877521,-25174511]],\"word\":\"ABAZACADAEAFAGAHAIAIHGFEDCZBJBKBLBMBMLKZKJCNCOCPCPONJDQDRDSDSRQJETEUEUTJFVFVJVTQNKGWGWKWNWQWTROLHXHXLXOXRXTXWVUSPMIYIYMYPYSYUYVYWYXY\",\"mingap\":\"505862326804940253391547976375\"}")),indent=2))
