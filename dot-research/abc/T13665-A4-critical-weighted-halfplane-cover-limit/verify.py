"""Exact critical-cover replication, minimum witnesses and odd-strip weighted vertices."""
from fractions import Fraction as F
from itertools import combinations
from math import gcd
import json
DATA=[{"k":3,"m":5,"r":3,"H":[["10000006","-10","-10000024"],["-10000024","-1","21180358"],["3090185","9510559","-9999995"],["-3090164","-9510586","21180354"],["-8090181","5877872","-9999994"],["8090184","-5877845","21180361"],["-8090155","-5877877","-9999994"],["8090150","5877837","21180331"],["3090162","-9510557","-9999979"],["-3090188","9510548","21180354"]]},{"k":5,"m":9,"r":5,"H":[["9999983","25","-9999985"],["-10000011","2","50851212"],["7660469","6427901","-10000005"],["-7660433","-6427892","50851238"],["1736477","9848054","-9999980"],["-1736503","-9848070","50851204"],["-5000007","8660252","-9999988"],["4999997","-8660272","50851229"],["-9396906","3420204","-10000004"],["9396929","-3420182","50851208"],["-9396916","-3420198","-10000019"],["9396926","3420178","50851247"],["-4999997","-8660234","-9999992"],["4999976","8660235","50851223"],["1736488","-9848079","-9999990"],["-1736486","9848086","50851233"],["7660449","-6427851","-10000002"],["-7660464","6427882","50851212"]]},{"k":7,"m":13,"r":7,"H":[["9999998","8","-10000007"],["-9999977","-9","78210895"],["8854572","4647212","-10000022"],["-8854582","-4647223","78210873"],["5680625","8229860","-10000012"],["-5680661","-8229824","78210862"],["1205362","9927071","-10000016"],["-1205362","-9927094","78210885"],["-3546055","9350168","-9999979"],["3546068","-9350142","78210860"],["-7485122","6631250","-10000015"],["7485120","-6631245","78210878"],["-9709441","2393156","-10000013"],["9709413","-2393178","78210879"],["-9709438","-2393168","-9999977"],["9709395","2393164","78210891"],["-7485107","-6631242","-9999990"],["7485119","6631205","78210878"],["-3546063","-9350164","-10000007"],["3546048","9350139","78210864"],["1205388","-9927098","-10000000"],["-1205376","9927067","78210887"],["5680665","-8229834","-9999983"],["-5680634","8229829","78210901"],["8854553","-4647253","-9999989"],["-8854541","4647209","78210905"]]},{"k":9,"m":17,"r":9,"H":[["9999993","-14","-9999992"],["-9999994","-21","104720218"],["9324700","3612409","-9999979"],["-9324705","-3612409","104720211"],["7390086","6736939","-9999992"],["-7390069","-6736963","104720207"],["4457408","8951656","-9999986"],["-4457404","-8951627","104720184"],["922665","9957335","-10000005"],["-922681","-9957323","104720177"],["-2736644","9618270","-9999993"],["2736629","-9618252","104720222"],["-6026339","7980197","-10000005"],["6026350","-7980177","104720215"],["-8502184","5264346","-9999990"],["8502157","-5264308","104720223"],["-9829737","1837507","-10000007"],["9829736","-1837500","104720213"],["-9829711","-1837474","-10000019"],["9829738","1837513","104720218"],["-8502163","-5264331","-10000013"],["8502182","5264332","104720192"],["-6026323","-7980175","-10000004"],["6026335","7980162","104720189"],["-2736623","-9618250","-10000005"],["2736630","9618235","104720214"],["922700","-9957344","-10000004"],["-922669","9957334","104720211"],["4457364","-8951618","-10000009"],["-4457405","8951656","104720217"],["7390088","-6736957","-10000018"],["-7390103","6736965","104720203"],["9324708","-3612398","-10000014"],["-9324705","3612413","104720211"]]},{"k":13,"m":25,"r":13,"H":[["10000016","1","-9999981"],["-9999989","-19","156757986"],["9685807","2486912","-10000023"],["-9685837","-2486885","156758013"],["8763052","4817550","-10000017"],["-8763044","-4817555","156758005"],["7289664","6845485","-9999983"],["-7289669","-6845469","156757982"],["5358262","8443280","-10000007"],["-5358279","-8443293","156757969"],["3090146","9510554","-10000003"],["-3090146","-9510559","156757972"],["627887","9980254","-9999981"],["-627894","-9980281","156758008"],["-1873811","9822880","-10000015"],["1873829","-9822894","156757998"],["-4257770","9048275","-10000021"],["4257816","-9048260","156758002"],["-6374229","7705138","-9999994"],["6374250","-7705108","156757978"],["-8090160","5877878","-9999986"],["8090173","-5877864","156757985"],["-9297786","3681258","-9999986"],["9297756","-3681225","156758000"],["-9921161","1253314","-10000014"],["9921159","-1253309","156757987"],["-9921138","-1253311","-9999989"],["9921155","1253357","156757997"],["-9297760","-3681225","-10000013"],["9297751","3681267","156757999"],["-8090175","-5877863","-10000018"],["8090193","5877830","156757989"],["-6374226","-7705125","-10000016"],["6374261","7705137","156757989"],["-4257772","-9048267","-10000011"],["4257807","9048274","156758004"],["-1873833","-9822893","-9999994"],["1873801","9822894","156758007"],["627884","-9980254","-10000004"],["-627908","9980266","156757985"],["3090181","-9510549","-9999993"],["-3090146","9510556","156757985"],["5358248","-8443268","-9999993"],["-5358281","8443278","156758008"],["7289671","-6845461","-9999992"],["-7289695","6845475","156757997"],["8763069","-4817526","-9999987"],["-8763065","4817548","156757992"],["9685810","-2486897","-9999992"],["-9685838","2486910","156758008"]]}]
def v(s,L):return L[0]*s[0]+L[1]*s[1]-L[2]
def meet(p,q):
    a,b,c=p;d,e,f=q;D=a*e-b*d
    return None if not D else (F(c*e-b*f,D),F(a*f-c*d,D))
def patterns(m,r):
    I=lambda j:1<<(2*(j%m))
    A=[sum(I(j+i) for i in range(r)) for j in range(m)]
    J=[sum(I(j+i) for i in range(r-1)) for j in range(m)]
    # The orbit of inward short blocks associated with central outward
    # labels; outward j excludes the negative block centered at j.
    h=(r-1)//2
    B=[(1<<(2*j+1))|sum(I(j+h+1+i) for i in range(r-1)) for j in range(m)]
    return set(A),set(B)
def exact_trace_bank(H,k):
    n=len(H);S=set();W={};verts=0
    for i,j in combinations(range(n),2):
        s=meet(H[i],H[j]);assert s is not None;verts+=1
        B=0;V=[v(s,l) for l in H]
        assert not V[i] and not V[j] and all(V[h] for h in range(n) if h not in (i,j))
        for h,z in enumerate(V):
            if z>0:B|=1<<h
        for a in (0,1<<i,1<<j,(1<<i)|(1<<j)):S.add(B|a)
        if B.bit_count()==k and B not in W:
            # Direction goes strictly outside both tied H.
            d=meet((H[i][0],H[i][1],-1),(H[j][0],H[j][1],-1));assert d is not None
            eps=F(1)
            for h,z in enumerate(V):
                g=H[h][0]*d[0]+H[h][1]*d[1]
                if z*g<0:eps=min(eps,abs(z/g)/2)
            x=tuple(a+eps*b for a,b in zip(s,d));assert all(v(x,l) for l in H)
            assert sum(1<<h for h,l in enumerate(H) if v(x,l)>0)==B
            W[B]=x
    ant=[]
    for M in sorted(S,key=lambda M:(M.bit_count(),M)):
        if not any(M&A==A for A in ant):ant.append(M)
    return set(ant),W,verts
def cover_min(H):
    seen=set()
    for a,b in combinations(H,2):
        s=meet(a,b)
        if s is not None:seen.add(s)
    assert seen
    return min(sum(v(s,l)>0 for l in H) for s in seen),len(seen)
def perturb_clone(H,W,k,t,pad):
    n=len(H)
    # Entire ordering arrangement of original margin functions. Because
    # differences of normals span R² every chamber is pointed; minimum
    # positive kth margin is attained at one of its vertices.
    L=[tuple(a[h]-b[h] for h in range(3)) for a,b in combinations(H,2)]
    V={x for a,b in combinations(L,2) if (x:=meet(a,b)) is not None}
    gap=min(sorted((v(s,l) for l in H),reverse=True)[k-1] for s in V)
    assert gap>0
    witnessgap=min(abs(v(x,l)) for x in W.values() for l in H)
    eps=min(gap,witnessgap)/100
    # Distinct inward threshold shifts across every original+copy pair.
    A=[(l[0],l[1],l[2]+eps*F(i+1,t*n+1)) for i,l in enumerate(H*t)]
    assert len(set(A))==len(A)
    # Padding on a nonempty gap between strict min witness projections.
    h=0;xs=sorted(set(s[h] for s in W.values()))
    if len(xs)<2:h=1;xs=sorted(set(s[h] for s in W.values()))
    assert len(xs)>=2
    a,b=xs[0],xs[1];N=len(A)
    for j in range(pad):
        low=a+(b-a)*F(2*j+1,2*pad+2);high=a+(b-a)*F(2*j+2,2*pad+2)
        assert low<high
        right=(1,0,low) if h==0 else (0,1,low)
        left=(-1,0,-high) if h==0 else (0,-1,-high)
        A.extend((right,left))
    assert len(set(A))==len(A)
    m,verts=cover_min(A);assert m==t*k+pad
    union=set()
    for x in W.values():
        T={i for i,l in enumerate(A) if v(x,l)>0}
        assert len(T)==m;union|=T
    assert union==set(range(len(A)))
    return dict(k=m,n=len(A),t=t,pad=pad,vertices=verts,margin_vertices=len(V))
def solve(A,b):
    a=[[F(x) for x in row]+[F(z)] for row,z in zip(A,b)]
    n=len(a)
    for j in range(n):
        p=next((i for i in range(j,n) if a[i][j]),None)
        if p is None:return None
        a[p],a[j]=a[j],a[p];q=a[j][j];a[j]=[x/q for x in a[j]]
        for i in range(n):
            if i==j:continue
            q=a[i][j]
            if q:a[i]=[x-q*y for x,y in zip(a[i],a[j])]
    return [a[i][-1] for i in range(n)]
def direct_small(m,r):
    A=[sum(1<<((j+i)%m) for i in range(r)) for j in range(m)]
    J=[sum(1<<((j+i)%m) for i in range(r-1)) for j in range(m)]
    B=A+J;best=F(0);vertices=set();systems=0
    for mask in range(1,1<<m):
        S=[i for i in range(m) if mask>>i&1];s=len(S)
        rows={tuple((a>>i)&1 for i in S) for a in B if a&mask}
        for C in combinations(rows,s):
            systems+=1;w=solve(C,[1]*s)
            if w is None or min(w)<=0:continue
            x=[F(0)]*m
            for i,a in zip(S,w):x[i]=a
            if any(sum(x[i] for i in S if a>>i&1)<1 for a in A):continue
            y=[max(F(0),1-sum(x[i] for i in S if a>>i&1)) for a in J]
            # All positive coordinates have a tight trace (critical), and
            # the chosen independent tight x equations ensure vertex rank.
            if not all(any((a>>i&1) and sum(x[j] for j in S if a>>j&1)==1 for a in B) or any((a>>i&1) and y[j]>0 for j,a in enumerate(J)) for i in S):continue
            vertices.add(tuple(x+y));best=max(best,sum(x)+sum(y))
    assert best==F(2*m,r)
    assert all(len(set(z for z in x[:m] if z))==1 for x in vertices)
    return dict(m=m,exact_systems=systems,critical_vertices=len(vertices),maximum=str(best))
def support_bank(m,r):
    A=[sum(1<<((j+i)%m) for i in range(r)) for j in range(m)]
    J=[sum(1<<((j+i)%m) for i in range(r-1)) for j in range(m)]
    supports=0;cases=0;verts=0;odd=0;best=F(0)
    for S in range(1,1<<m):
        s=S.bit_count();cnt=[(a&S).bit_count() for a in A];tmax=min(cnt)
        if not tmax:continue
        supports+=1
        ca=[(a&S).bit_count() for a in J]
        for t in range(1,tmax+1):
            cases+=1
            if gcd(s,t)!=1:continue
            # A true vertex has a tight interval starting at each active
            # support position. Determine starts independently from traces.
            seen=0
            for a,(N,L) in enumerate(zip(A,cnt)):
                if L==t:
                    i=next((a+h)%m for h in range(r) if S>>((a+h)%m)&1);seen|=1<<i
            for a,L in enumerate(ca):
                if L==t:
                    i=next((a+h)%m for h in range(r-1) if S>>((a+h)%m)&1);seen|=1<<i
            if seen!=S:continue
            verts+=1;R=F(s+sum(max(0,t-c) for c in ca),t);best=max(best,R)
            assert s<=2*t+1 and R<=F(2*m,r)
            if s==2*t+1:
                odd+=1;assert max(cnt)<=t+1 and R==F(2)+F(1,t)
    assert best==F(2*m,r)
    return dict(m=m,r=r,supports=supports,cases=cases,critical_vertices=verts,odd_support_vertices=odd,maximum=str(best))
def rational_nonuniform():
    # Complementary overlapping pairs x and y; weights 2/3 and 5/7,
    # μ=29/21, denominator clearing gives 14,14,15,15 copies.
    H=[(1,0,-1),(-1,0,-1),(0,1,-1),(0,-1,-1)];A=[]
    for i,(a,b,c) in enumerate(H):
        w=(14 if i<2 else 15)
        for j in range(w):A.append((a,b,F(c)+F(j+1,100+i)))
    assert len(set(A))==58
    m,verts=cover_min(A);assert m==29
    union=set()
    for a in (-2,2):
        for b in (-2,2):
            T={i for i,l in enumerate(A) if v((a,b),l)>0};assert len(T)==m;union|=T
    assert len(union)==58
    return dict(n=58,k=m,vertices=verts,ratio="2")
R=[];C=[]
for q in DATA:
    H=[tuple(map(int,l)) for l in q["H"]];m=q["m"];r=q["k"]
    a,b=patterns(m,r);ant,W,verts=exact_trace_bank(H,r)
    assert ant==a|b and set(W)==ant
    assert all((M&sum(1<<(2*i+1) for i in range(m))).bit_count()<=1 for M in ant)
    union=0
    for M in b:union|=M
    assert union==(1<<(2*m))-1
    R.append(dict(m=m,r=r,vertices=verts,patterns=len(ant),min_witness_cover=m))
    if r in (3,5):
        for t,pad in ((2,0),(3,1),(4,2)):C.append(perturb_clone(H,W,r,t,pad))
Q=[support_bank(2*r-1,r) for r in (3,5,7,9)]
out=dict(traces=R,replication=C,weighted_nonuniform=rational_nonuniform(),direct_small=direct_small(5,3),weighted_vertices=Q)
print(json.dumps(out,sort_keys=True))
