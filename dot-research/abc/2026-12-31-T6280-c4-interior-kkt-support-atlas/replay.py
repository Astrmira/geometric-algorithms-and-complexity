"""Exact rank-one projection-order disjunction for eight-site reciprocal forms.
The checker enumerates all candidate order pairs and regenerates every affine row.
"""
from itertools import combinations, permutations
from functools import lru_cache
from collections import defaultdict

N=8; E=list(combinations(range(N),2)); EN={e:i for i,e in enumerate(E)}; T=sorted(combinations(range(N),3),key=lambda t:(t[2],t[0])); TN={t:i for i,t in enumerate(T)}; Q=tuple(combinations(range(N),4)); C=28 # constant zero angle

def parity(t):return (-1)**sum(a>b for a,b in combinations(t,2))
def ori(code,t):return (1 if code>>TN[tuple(sorted(t))]&1 else -1)*parity(t)
def cross_edges(code,q):
    a,b,c,d=q
    for x,y in [((a,b),(c,d)),((a,c),(b,d)),((a,d),(b,c))]:
        if ori(code,x+(y[0],))*ori(code,x+(y[1],))<0 and ori(code,y+(x[0],))*ori(code,y+(x[1],))<0:return x,y
    return None
@lru_cache(None)
def determinants(code):
    g=defaultdict(list);A=[]
    for q in Q:
        r=cross_edges(code,q)
        if r is not None:
            x,y=r;g[x].append(y);g[y].append(x);A.append((q,x,y))
    col={}
    for e in g:
        if e in col:continue
        assert not col # all seven necessary eight-point charts have one component
        col[e]=0;stack=[e]
        while stack:
            u=stack.pop()
            for v in g[u]:
                if v in col:assert col[v]!=col[u]
                else:col[v]=1-col[u];stack.append(v)
    dx={};dy={}
    for q,e,f in A:
        if col[e]:e,f=f,e
        w=e+f;sg=ori(code,e+(f[0],));dx[q]=-sg*parity(w);dy[q]=sg*parity(w)
    for q in Q:
        if q in dx:continue
        inside=[]
        for d in q:
            a,b,c=(x for x in q if x!=d);z=ori(code,(a,b,c))
            if all(ori(code,t)==z for t in ((a,b,d),(b,c,d),(c,a,d))):inside.append((a,b,c,d,z))
        assert len(inside)==1
        *w,z=inside[0];dx[q]=dy[q]=z*parity(w)
    return dx,dy,col

def signed_monotone(code,D,P):
    # For four x-ordered nodes, the second divided differences in omit-descending
    # order are monotone with sign of the third divided difference. For the y
    # projection both second and third signs reverse, so same test applies.
    for w in combinations(P,4):
        vals=[ori(code,t) for t in combinations(w,3)];s=D[tuple(sorted(w))]*parity(w)
        if any(s*(b-a)<0 for a,b in zip(vals,vals[1:])):return False
    # For any five nodes, third divided differences are a3+a4*sum(nodes).
    for w in combinations(P,5):
        vals=[D[tuple(sorted(t))]*parity(t) for t in combinations(w,4)]
        if sum(a!=b for a,b in zip(vals,vals[1:]))>1:return False
    return True
@lru_cache(None)
def axis_orders(code,axis):
    D=determinants(code)[axis]
    return tuple(P for P in permutations(range(N)) if P[0]<P[-1] and signed_monotone(code,D,P))

def pair_ok(code,X,Y):
    y={a:i for i,a in enumerate(Y)}
    for a,b,c in combinations(X,3):
        z=ori(code,(a,b,c))
        if y[b]>max(y[a],y[c]) and z>0:return False
        if y[b]<min(y[a],y[c]) and z<0:return False
    return True
@lru_cache(None)
def order_pairs(code):
    return tuple((x,y) for x in axis_orders(code,0) for y0 in axis_orders(code,1) for y in (y0,y0[::-1]) if pair_ok(code,x,y))

def direction_poset(code):
    A=[set() for e in E]
    for a,b,c in T:
        P=[EN[a,b],EN[a,c],EN[b,c]][::ori(code,(a,b,c))]
        for i,j in combinations(P,2):A[i].add(j)
    for k in range(len(E)):
      for i in range(len(E)):
        if k in A[i]:A[i]|=A[k]
    assert all(i not in A[i] for i in range(len(E)))
    return A

def case_rows(X,Y,h):
    """Each (i,j,a) means theta_i-theta_j<=a/2, theta_C=0.
    Formula derived by eliminating the common eigenaxis angle alpha.
    The actual strict generic case satisfies all the strict versions.
    """
    x={a:i for i,a in enumerate(X)};y={a:i for i,a in enumerate(Y)}
    nx={i for i,(a,b) in enumerate(E) if x[a]>x[b]};ny={i for i,(a,b) in enumerate(E) if y[a]>y[b]};px=set(range(C))-nx;py=set(range(C))-ny
    if h==0: # alpha in (0,1/2), x positive below alpha+1/2, y negative below alpha
        L=[(C,0)]+[(i,0) for i in ny]+[(i,-1) for i in px]
        U=[(C,1)]+[(i,0) for i in py]+[(i,-1) for i in nx]
    else: # alpha in (1/2,1), x negative below alpha-1/2, y negative below alpha
        L=[(C,1)]+[(i,0) for i in ny]+[(i,1) for i in nx]
        U=[(C,2)]+[(i,0) for i in py]+[(i,1) for i in px]
    return frozenset((i,j,b-a) for i,a in L for j,b in U)

@lru_cache(None)
def cases(code,vertical,bound):
    # Reduce only by known strict order constraints and the exact vertical angle.
    A=direction_poset(code);fixed={C:0,vertical:2*bound};res=set();skipped=0;raw=0
    for x0,y0 in order_pairs(code):
      for x,y in ((x0,y0),(x0[::-1],y0[::-1])):
       for h in (0,1):
        raw+=1;r=case_rows(x,y,h);rows=set();possible=True
        for i,j,a0 in r:
            a=a0
            # Substitute fixed angle, keeping one shared constant column.
            if i in fixed:a-=fixed[i];i=C
            if j in fixed:a+=fixed[j];j=C
            if i==j:
                if a<=0:possible=False;break
                continue
            # Integer half-turn bounds: -2 < theta differences*2 < 2 (unless both fixed).
            low,high=(-2,2) if i!=C and j!=C else (0,2) if j==C else (-2,0)
            if i!=C and j!=C:
                if j in A[i]:high=0
                elif i in A[j]:low=0
            if a<=low:possible=False;break
            if a>=high:continue
            rows.add((i,j,a))
        if not possible:skipped+=1;continue
        res.add(tuple(sorted(rows)))
    assert res
    return tuple(sorted(res)),raw,skipped

def verify_cover(code,vertical,bound,selected):
    R,_,_=cases(code,vertical,bound);ss=set(map(tuple,selected));assert ss
    assert all(type(i)==type(j)==type(a)==int and 0<=i<=C and 0<=j<=C and i!=j and -2<a<2 for i,j,a in ss)
    assert ss<=set().union(*map(set,R))
    assert all(ss.intersection(r) for r in R)
    return tuple(sorted(ss))

@lru_cache(None)
def rowbank(code,vertical,bound):
    R,_,_=cases(code,vertical,bound);M=defaultdict(int)
    for k,r in enumerate(R):
        for z in r:M[z]|=1<<k
    return tuple(sorted(M)),tuple(M[z] for z in sorted(M)),(1<<len(R))-1

def choose(code,vertical,bound,theta):
    """Floating chooser only. Exact verify_cover is the trusted step."""
    rows,masks,full=rowbank(code,vertical,bound);T=tuple(theta)+(0.,);viol=[T[i]-T[j]-a/2 for i,j,a in rows]
    remaining=full;selected=[];gap=float('inf');candidates=[k for k,v in enumerate(viol) if v>1e-8]
    covered=0
    for k in candidates:covered|=masks[k]
    if covered!=full:return None
    # Avoid tiny gaps if a stronger common violating row has the same coverage.
    while remaining:
        q=max(candidates,key=lambda k:((masks[k]&remaining).bit_count()*min(viol[k],.1)**.45,viol[k],-k))
        assert masks[q]&remaining;selected.append(rows[q]);remaining&=~masks[q];gap=min(gap,viol[q])
        if len(selected)>16:return None
    # Remove any redundant selected row, while preserving literal coverage.
    for q in tuple(selected):
        S=[r for r in selected if r!=q];B=0
        for r in S:B|=masks[rows.index(r)]
        if B==full:selected=S
    verify_cover(code,vertical,bound,selected)
    return gap/max(1,len(selected))**.5,selected

def gp_check(D,r):
 fail=[]
 for S in combinations(range(8),r-2):
    rem=[a for a in range(8) if a not in S]
    for a,b,c,d in combinations(rem,4):
      p=[D(S+(a,b))*D(S+(c,d)),-D(S+(a,c))*D(S+(b,d)),D(S+(a,d))*D(S+(b,c))]
      if min(p)==max(p):fail.append((S,a,b,c,d,p))
 return fail

W0=[11259033427116627,28099140433384273,562937067976513,3588788773021710,30328992650626643,27021617719842801,30394929302078209]
def det5(code,dx,dy):
 D5={}
 for T in combinations(range(8),5):
   vals=[]
   for S in combinations(T,3):
    a,b=[x for x in T if x not in S]
    u=dx(S+(a,))*dy(S+(b,));v=dx(S+(b,))*dy(S+(a,))
    if u!=v:vals.append(u*ori(code,S)*parity(S+(a,b)))
   assert len(set(vals))==1;D5[T]=vals[0]
 return D5
def threshold_order(code):
 X,Y,_=determinants(code)
 dx=lambda t:X[tuple(sorted(t))]*parity(t)
 dy=lambda t:Y[tuple(sorted(t))]*parity(t)
 D5=det5(code,dx,dy)
 Qs=[q for q in Q if cross_edges(code,q) is not None]
 A={q:set() for q in Qs}
 for p,q in combinations(Qs,2):
    S=tuple(sorted(set(p)&set(q)))
    if len(S)!=3:continue
    a=next(iter(set(p)-set(S)));b=next(iter(set(q)-set(S)))
    # A(p)*D_Y(q)-A(q)*D_Y(p) sign = ori(S)*D5(S,a,b).
    # r(p)-r(q)= -this / (D_Y(p)*D_Y(q)), with signs in same local row orders.
    sg=-ori(code,S)*D5[tuple(sorted(S+(a,b)))]*parity(S+(a,b))*dy(S+(a,))*dy(S+(b,))
    if sg<0:A[p].add(q)
    else:A[q].add(p)
 edges0=sum(map(len,A.values()))
 for k in Qs:
    for i in Qs:
      if k in A[i]:A[i]|=A[k]
 cyc=[i for i in Qs if i in A[i]]
 reverse={q:{p for p in Qs if q in A[p]} for q in Qs}
 return Qs,edges0,A,reverse,cyc

def schedule(code):
 X,Y,col=determinants(code);Q0=[q for q in Q if cross_edges(code,q) is not None]
 links={q:cross_edges(code,q) for q in Q0}
 old=sorted(e for e,k in col.items() if k==0);new=sorted(f for f,k in col.items() if k==1)
 avail={e:[] for e in old};qmap={}
 for q,(e,f) in links.items():
   if col[e]:e,f=f,e
   avail[e].append(f);qmap[e,f]=q
 match=[]
 def rec(i,S,cur):
   if i==len(old):match.append(cur);return
   e=old[i]
   for f in avail[e]:
     if f not in S:rec(i+1,S|{f},cur+[(e,f)])
 rec(0,set(),[]);assert len(match)==1
 M=match[0];em={e:qmap[e,f] for e,f in M};fm={f:qmap[e,f] for e,f in M}
 events=set(em.values());A={q:set() for q in Q0}
 for q,(e,f) in links.items():
   if col[e]:e,f=f,e
   if q not in events:A[em[e]].add(q);A[q].add(fm[f])
 def closure(A):
   for k in Q0:
    for i in Q0:
     if k in A[i]:A[i]|=A[k]
   assert all(q not in A[q] for q in Q0)
 closure(A)
 return Q0,events,A
def extent(Q,A):
 return sum(map(len,A.values())),[q for q in Q if not any(q in A[p] for p in Q)],[q for q in Q if not A[q]]

from fractions import Fraction as F
import json
def powerset(A):
 return [tuple(A[i] for i in range(len(A)) if m>>i&1) for m in range(1,1<<len(A))]
def grad_sign(code,Y,q,side,i):
 return Y[q]*(1 if side else -1)*(-1)**q.index(i)*ori(code,tuple(j for j in q if j!=i))
def test(code,Y,U,V,P=None):
 Q0=[(q,0) for q in U]+[(q,1) for q in V]
 deg=[[j for j,(q,s) in enumerate(Q0) if i in q] for i in range(8)]
 if any(len(a)==1 for a in deg):return 0,()
 def share(a,b):return len(set(Q0[a][0])&set(Q0[b][0]))
 for i,d in enumerate(deg):
   if len(d)==2:
     a,b=d
     if Q0[a][1]==Q0[b][1] and share(a,b)>=2:return 1,()
 if len(set(tuple(d) for d in deg if len(d)==2))!=sum(len(d)==2 for d in deg):return 2,()
 for i,d in enumerate(deg):
   if len(d)!=2:continue
   a,b=d;q,s=Q0[a];r,t=Q0[b]
   sg=grad_sign(code,Y,q,s,i);tg=grad_sign(code,Y,r,t,i)
   if sg==tg and share(a,b)>=2:return 3,()
   if sg!=tg and s==t:return 3,()
 # Test the closed signed tangent-cone intersection at every vertex.
 for i,d in enumerate(deg):
   if not d:continue
   cones=[];ray=[]
   for j in d:
     q,s=Q0[j];sg=grad_sign(code,Y,q,s,i);r=[k for k in q if k!=i]
     C=[(a,b) for a,b in permutations(r,2) if ori(code,(i,a,b))>0 and all((k==a or ori(code,(i,a,k))>0) and (k==b or ori(code,(i,k,b))>0) for k in r)]
     assert len(C)==1
     a,b=C[0];cones.append((a,b,sg));ray += [(a,sg),(b,sg)]
   def O(a,b):
      return ori(code,(i,a,b)) if a!=b else 0
   for r,s in ray:
      yes=all(O(a,r)*t*s>=0 and O(r,b)*t*s>=0 for a,b,t in cones)
      if P is not None:
         def D(a,b):return (P[a][0]-P[i][0])*(P[b][1]-P[i][1])-(P[a][1]-P[i][1])*(P[b][0]-P[i][0])
         physical=all(D(a,r)*t*s>=0 and D(r,b)*t*s>=0 for a,b,t in cones)
         assert yes==physical
      if yes:return 4,()
 # At a degree-two tangency with a third common site, require opposite
 # signs of the products of the two common chord principal-coordinate increments.
 tang=[]
 for i,d in enumerate(deg):
    if len(d)!=2:continue
    q,r=Q0[d[0]][0],Q0[d[1]][0]
    S=sorted((set(q)&set(r))-{i})
    if len(S)==2:tang.append((i,S[0],S[1]))
 return 5,tuple(tang)

actual=json.loads("{\"class\": 4, \"orientation_code\": 30328992650626643, \"P\": [[\"6515421252161286566015786536991224107099272204662533058747394736008257/10000000000000000000000000000000000000000000000000000000000000000000000\", \"0\"], [\"1\", \"352205374641801109289450570105555789714102385042666288359697262912279/625000000000000000000000000000000000000000000000000000000000000000000\"], [\"0\", \"5546393585843346557012029715434457614785559726461771344655063758919743/10000000000000000000000000000000000000000000000000000000000000000000000\"], [\"6054684261396738741335584641968956584777428550702515702843606809206729/10000000000000000000000000000000000000000000000000000000000000000000000\", \"2863857910672758074843119125345362840953653475176118876541312656059661/5000000000000000000000000000000000000000000000000000000000000000000000\"], [\"1128809574358647512535979214320733043043592358835462197804755165101627/2500000000000000000000000000000000000000000000000000000000000000000000\", \"3034390417296276704314663185170384152805275618854348662886800708496891/5000000000000000000000000000000000000000000000000000000000000000000000\"], [\"1259069095240899795531398911985128929863973337909295082503819935945787/2000000000000000000000000000000000000000000000000000000000000000000000\", \"13945946556871851530215714597387009594394542136641190254770145414519/20000000000000000000000000000000000000000000000000000000000000000000\"], [\"2697874234532166739881357188460657479617465556797676920083829254201301/5000000000000000000000000000000000000000000000000000000000000000000000\", \"7629851241330186041414158131829371684446293688488365842278691527668571/10000000000000000000000000000000000000000000000000000000000000000000000\"], [\"1276110246485262015331584325270435672138378848961779300720270325012737/2000000000000000000000000000000000000000000000000000000000000000000000\", \"1\"]], \"rho_low\": \"6433502617795329995296044950946617702179922150235986933319834252463847819579031364735949487278174741080842807814724112310824059394361596234399680359086323155701712128393325983420791080012756365213672577305381411026602946785449355799430457369618518683487071421342403143560104448110257699992139635717392191756400369131/303959788514957033522565460521825211103026384375219908156834404473850515948289461915958406387257818444596159853714854756526399982912162969505721051241118429269516569567959582569463567469564595447610623884426060055871341661928346289832821707086019317699684521001841801005987156120000000000000000000000000000000000000000\", \"rho_high\": \"106857466869251984524170750187034519461608459652735222917077220652250978170577078522507969728978533685119450621543181718484839477454279555632531454512369998170717659757102330829253695369719875418237159846541425364576002530997503525731778927290372971465030074864063907317458222159187198865898752187863586257239067636033/3186950285163480270598525389632891130771557334927295341250561764308666471244892663907561407838189359949897186126736307609017466485756143716312462932862222700039340287783969311322038990415338910865673182725008512917449740056160540197588199344397762488875732751337378030665022640000000000000000000000000000000000000000\", \"claimed_upper\": \"39.8014705967588398853\"}")
P4=[tuple(map(F,p)) for p in actual['P']]
def A(P,t):
 a,b,c=[P[i] for i in t];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
assert all((A(P4,t)>0)-(A(P4,t)<0)==ori(W0[4],t) for t in T)
results=[]
for cl,w in enumerate(W0):
 X,Y,col=determinants(w)
 Q0,Ev,A0=schedule(w);_,_,B,_,cyc=threshold_order(w);assert not cyc
 for q in Q0:A0[q]|=B[q]
 for q in Q0:
   for p in Q0:
      if q in A0[p]:A0[p]|=A0[q]
 _,U,V=extent(Q0,A0);U=tuple(U);V=tuple(V)
 count=[0]*7;good=[];triples=0;axis_prunes=0;axis_checks=0;phys=0
 for u in powerset(U):
  for v in powerset(V):
   stage,req=test(w,Y,u,v,P4 if cl==4 else None)
   if cl==4:phys+=1
   for i in range(min(5,stage)+1):count[i]+=1
   if stage<5:continue
   if req:
     triples+=1
     n=0
     for XX,YY in order_pairs(w):
       xx={i:j for j,i in enumerate(XX)};yy={i:j for j,i in enumerate(YY)}
       n+=all((xx[q]-xx[p])*(yy[q]-yy[p])*(xx[r]-xx[p])*(yy[r]-yy[p])<0 for p,q,r in req)
       axis_checks+=1
     if n==0:axis_prunes+=1;continue
   count[6]+=1;good.append((u,v,req))
 assert (U,V,()) in good
 print('class',cl,'stage counts',count,'triple supports',triples,'axis tests',axis_checks,'axis pruned',axis_prunes,'actual class4 support controls',phys,'min active',min(len(u)+len(v) for u,v,r in good),flush=True)
 results.append((cl,count,good))
assert sum(r[1][0] for r in results)==1695
assert sum(r[1][-1] for r in results)==71
print('total',*[sum(r[1][i] for r in results) for i in range(7)],flush=True)
# Actual tangency controls: one triple-shared internal tangency IS possible
# for empty true conics of distinct axis shapes, and its common chords have opposite slopes.
p=(F(1),F(0));q=(F(0),F(1));r=(F(0),F(-1));s=(F(3,5),F(4,5));t=(F(-2),F(0))
def c0(p):x,y=p;return x*x+y*y-1
def c1(p):x,y=p;return x*x+2*y*y+x-2
assert all(c0(a)==c1(a)==0 for a in (p,q,r))
assert c0(s)==0 and c1(s)>0 and c1(t)==0 and c0(t)>0
assert (q[0]-p[0])*(r[1]-p[1])+(r[0]-p[0])*(q[1]-p[1])==0
# two tangent points for distinct shapes, nested and therefore impossible as two empty four-contact boundaries of this union
assert all(c0(a)==a[0]**2+4*a[1]**2-1==0 for a in [(F(1),F(0)),(F(-1),F(0))])
assert all(c0(a)<0 and a[0]**2+4*a[1]**2-1==0 for a in [(F(0),F(1,2)),(F(0),F(-1,2))])
# Independent exact gradient cofactor controls in both actual contact ellipses.
def det4(P,rho):
 rows=[[x,y,x*x+rho*y*y,F(1)] for x,y in P]
 return sum(parity(t)*mathprod(rows[i][t[i]] for i in range(4)) for t in permutations(range(4)))
def mathprod(a):
 p=F(1)
 for x in a:p*=x
 return p
checks=0
for PP,rho,aff in [([p,q,r,s],F(1),(F(0),F(0))),([p,q,r,t],F(2),(F(1),F(0)))]:
 assert det4(PP,rho)==0
 for i in range(4):
   area=A(PP,tuple(j for j in range(4) if j!=i));assert area
   for k in (0,1):
     Pp=[list(z) for z in PP];Pm=[list(z) for z in PP];Pp[i][k]+=1;Pm[i][k]-=1
     dd=(det4(Pp,rho)-det4(Pm,rho))/2
     grad=2*PP[i][k]*(rho if k else 1)+aff[k]
     assert dd==(-1)**i*area*grad;checks+=1
print('physical controls literal class4 determinant and tangent-cone comparisons, triple-shared tangency / nested two-tangency, gradient identities',checks,flush=True)
print('SURVIVORS',json.dumps(results,separators=(',',':')),flush=True)
