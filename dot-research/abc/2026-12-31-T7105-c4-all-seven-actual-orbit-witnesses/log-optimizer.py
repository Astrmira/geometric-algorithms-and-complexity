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

"""Bounded numerical search over the exact necessary projection orders; only exact Fraction controls count."""
from pathlib import Path
import sys,math,json
from fractions import Fraction as F
import numpy as np
from scipy.optimize import linprog
rng=np.random.default_rng(6233);W=[11259033427116627,28099140433384273,562937067976513,3588788773021710,30328992650626643,27021617719842801,30394929302078209]

def vand(x,a,b,c):return (x[b]-x[a])*(x[c]-x[a])*(x[c]-x[b])
def linear(v,axis,code,order):
    dx,dy,_=determinants(code);M=[]
    for a,b,c in T:
        z=np.zeros(8);z[a]=v[c]-v[b];z[b]=v[a]-v[c];z[c]=v[b]-v[a];z*=ori(code,(a,b,c))*(1 if axis==1 else -1);M.append(z)
    for q in Q:
        z=np.zeros(8);sg=(dx if axis==1 else dy)[q]
        for k,i in enumerate(q):
            a,b,c=[j for j in q if j!=i];z[i]=sg*((-1)**(k+(1 if axis==1 else 0)))*vand(v,a,b,c)
        M.append(z)
    for a,b in zip(order,order[1:]):z=np.zeros(8);z[b]=1;z[a]=-1;M.append(z)
    M=np.asarray(M);scale=np.max(np.abs(M),axis=1)
    if min(scale)<1e-14:return None
    M/=scale[:,None];obj=[0.]*8+[-1.];bounds=[(0.,1.)]*8+[(0,None)];bounds[order[0]]=(0,0);bounds[order[-1]]=(1,1)
    res=linprog(obj,A_ub=np.column_stack([-M,np.ones(len(M))]),b_ub=np.zeros(len(M)),bounds=bounds,method='highs')
    if not res.success or res.x[-1]<1e-7:return None
    return res.x[:8],float(res.x[-1])

def bank(order,gaps=None):
    if gaps is None:gaps=np.ones(7)
    z=np.r_[0,np.cumsum(gaps)];z/=z[-1];out=np.zeros(8)
    for a,b in zip(order,z):out[a]=b
    return out

def verify(x,y,code):
    dx,dy,col=determinants(code);sub=lambda a,b:(a[0]-b[0],a[1]-b[1]);cr=lambda a,b:a[0]*b[1]-a[1]*b[0]
    for sc in (10**6,10**8,10**10,10**12):
        P=[(F(round(a*sc),sc),F(round(b*sc),sc)) for a,b in zip(x,y)]
        if any(ori(code,(a,b,c))*cr(sub(P[b],P[a]),sub(P[c],P[a]))<=0 for a,b,c in T):continue
        def det(q,o):
            a,b,c,d=q;U,V,W=(sub(P[i],P[d]) for i in (a,b,c));z=[P[i][o]**2-P[d][o]**2 for i in (a,b,c)];return cr(U,V)*z[2]+cr(V,W)*z[0]+cr(W,U)*z[1]
        if any(dx[q]*det(q,0)<=0 or dy[q]*det(q,1)<=0 for q in Q):continue
        ts=[]
        for q in Q:
            cross=cross_edges(code,q)
            if cross is None:continue
            e,f=cross
            if col[e]:e,f=f,e
            a,b=(P[i] for i in e);c,d=(P[i] for i in f);u=sub(b,a);v=sub(d,c);D=cr(u,v);t=cr(sub(c,a),v)/D;s=cr(sub(c,a),u)/D;assert 0<t<1 and 0<s<1
            A=t*(1-t)*u[0]**2;B=t*(1-t)*u[1]**2;C0=s*(1-s)*v[0]**2;H=s*(1-s)*v[1]**2;assert A<C0 and B>H;ts.append((C0-A)/(B-H))
        g2=max(ts)/min(ts);L=min(ts)*F(999999,1000000);H=max(ts)*F(1000001,1000000)
        # Exact independent center half-plane interval verification for all 28 pairs.
        def edges(rho):
            S=set()
            for i,j in E:
                a,b=P[i],P[j];d=sub(b,a);v=(-d[1],d[0]);LL=[];UU=[]
                for k,p in enumerate(P):
                    if k in (i,j):continue
                    h=2*(v[0]*(p[0]-a[0])+v[1]*(p[1]-a[1]));assert h
                    c=(p[0]-a[0])*(p[0]-b[0])+rho*(p[1]-a[1])*(p[1]-b[1]);(UU if h>0 else LL).append(c/h)
                if LL and UU and max(LL)>=min(UU):continue
                lo=max(LL) if LL else None;hi=min(UU) if UU else None;z=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0)
                cc=((a[0]+b[0])/2+z*v[0],(a[1]+b[1])/2+z*v[1]/rho);power=lambda q:(q[0]-cc[0])**2+rho*(q[1]-cc[1])**2;R=power(a);assert R==power(b)>0 and all(power(p)>R for k,p in enumerate(P) if k not in (i,j));S.add((i,j))
            return S
        low,high=edges(L),edges(H);assert len(low|high)==28
        return {'P':[[str(t) for t in a] for a in P],'rho_low':str(L),'rho_high':str(H),'g2':str(g2),'g':math.sqrt(float(g2)),'strict_g':math.sqrt(float(H/L)),'edges':[len(low),len(high)]}
    return None



from scipy.optimize import minimize
seeds=json.loads("{\"0\":{\"P\":[[\"14987/200000\",\"0\"],[\"80103/1000000\",\"74021/250000\"],[\"15061/200000\",\"219773/500000\"],[\"76781/1000000\",\"625943/1000000\"],[\"19103/250000\",\"743381/1000000\"],[\"230343/1000000\",\"511277/1000000\"],[\"0\",\"1\"],[\"1\",\"73563/200000\"]],\"rho_low\":\"11911248904952183787/14550462518857370783000000\",\"rho_high\":\"62649366159827911765401241/5582545610900186216000000\",\"g2\":\"911576342562404801186786139470602341703/66495156789837252776865851920008\",\"g\":3702.5549758289135,\"strict_g\":3702.55867838574,\"edges\":[18,18]},\"1\":{\"P\":[[\"0\",\"1\"],[\"76921/250000\",\"959823/1000000\"],[\"1\",\"95219/100000\"],[\"26313/200000\",\"959421/1000000\"],[\"433833/1000000\",\"952993/1000000\"],[\"26311/125000\",\"952591/1000000\"],[\"178141/500000\",\"397549/500000\"],[\"129543/500000\",\"0\"]],\"rho_low\":\"68967165573679382163/1241446363555990750000\",\"rho_high\":\"172958787371379591188178423/511715693327549000000\",\"g2\":\"11165379831237325266174864427062954537/1835164044479347592779506358676\",\"g\":2466.603282037911,\"strict_g\":2466.6057486424265,\"edges\":[18,18]},\"2\":{\"P\":[[\"28831050797013/50000000000000\",\"1\"],[\"54932169921037/100000000000000\",\"71229262903283/100000000000000\"],[\"4695963725329/6250000000000\",\"8291813345329/50000000000000\"],[\"0\",\"2341038696339/20000000000000\"],[\"22741294349101/50000000000000\",\"3460793353847/25000000000000\"],[\"28831050296981/50000000000000\",\"12304343897403/100000000000000\"],[\"17502075661967/20000000000000\",\"11705192481689/100000000000000\"],[\"1\",\"0\"]],\"rho_low\":\"1066186011480670291787806997700184143778934243162158198359/33850637229913139522770186463605831533481497085827500000000\",\"rho_high\":\"113166425844151890074594047494461184306306585797366587259418923/503432996571033050219703883016775546452881131857624000000000\",\"g\":84.480193},\"3\":{\"P\":[[\"75676339363893/100000000000000\",\"1\"],[\"75521987627269/100000000000000\",\"2999860026631/3125000000000\"],[\"1930152312063/4000000000000\",\"7979643556957/12500000000000\"],[\"37838169181931/50000000000000\",\"22983147647973/50000000000000\"],[\"0\",\"8736289901401/20000000000000\"],[\"36380750241401/50000000000000\",\"44710146579531/100000000000000\"],[\"82124390196601/100000000000000\",\"21840725253507/50000000000000\"],[\"1\",\"0\"]],\"rho_low\":\"212224064028727794048563837405216132583645929057129686911/41079198295473465969883930735478219800219300903790000000000\",\"rho_high\":\"49874487451525755054297490089943640507070491280508266382439101/3588900762545531342657887012945649816786894041996928000000000\",\"g\":51.864736},\"4\":{\"P\":[[\"65154203567911/100000000000000\",\"0\"],[\"1\",\"56352812879089/100000000000000\"],[\"0\",\"55463890471861/100000000000000\"],[\"60546834581011/100000000000000\",\"28638556504299/50000000000000\"],[\"45152370410659/100000000000000\",\"60687764712973/100000000000000\"],[\"62953449084813/100000000000000\",\"34864846910457/50000000000000\"],[\"2158298915013/4000000000000\",\"15259695551881/20000000000000\"],[\"12761101613563/20000000000000\",\"1\"]],\"rho_low\":\"4289013552148753137719514462462711205919803888391418552523233/202640438403910198351032627083920607323101429584828240000000000\",\"rho_high\":\"473000046180144654619354836765166133580370030379089502073869809/14106901803115488224115961239236349143544716355393890000000000\",\"g\":39.80147061},\"5\":{\"P\":[[\"342619/1000000\",\"0\"],[\"86143/250000\",\"305727/500000\"],[\"342771/1000000\",\"662017/1000000\"],[\"345093/1000000\",\"711999/1000000\"],[\"0\",\"951213/1000000\"],[\"342927/1000000\",\"47643/62500\"],[\"68539/200000\",\"451213/500000\"],[\"1\",\"1\"]],\"rho_low\":\"100473664444144173/37656505258908898000000\",\"rho_high\":\"7442565948940260564754183/11901862538051281473000000\",\"g2\":\"3082868178888318474376099936101623674/13154074326067766267477307124881\",\"g\":484.11365407102136,\"strict_g\":484.11413818491746,\"edges\":[18,18]},\"6\":{\"P\":[[\"0\",\"0\"],[\"56897/250000\",\"124959/500000\"],[\"146897/250000\",\"1\"],[\"83957/200000\",\"246961/1000000\"],[\"506849/1000000\",\"125041/500000\"],[\"668327/1000000\",\"237763/1000000\"],[\"787619/1000000\",\"1/4\"],[\"1\",\"250657/1000000\"]],\"rho_low\":\"7922555525784143533408119/12470940533122617389500000\",\"rho_high\":\"67977415557149005604425803/321025077678047000000\",\"g2\":\"565160972844740172028796111172894534179/1695561030943361056549559646090938\",\"g\":577.3369701284188,\"strict_g\":577.3375474656776,\"edges\":[18,18]}}")
TT=np.asarray(T);QQ=np.asarray(Q)
cr=lambda a,b:a[:,0]*b[:,1]-a[:,1]*b[:,0]
def inc(P,power):
 a=P[QQ[:,:3]]-P[QQ[:,3]][:,None,:];q=power[QQ[:,:3]]-power[QQ[:,3]][:,None]
 return cr(a[:,0],a[:,1])*q[:,2]+cr(a[:,1],a[:,2])*q[:,0]+cr(a[:,2],a[:,0])*q[:,1]
for cl in (0,1,5,6):
 w=W[cl];rec=seeds[str(cl)];P0=np.array([[float(F(x)) for x in p] for p in rec['P']])
 P0=(P0-P0.min(axis=0))/(P0.max(axis=0)-P0.min(axis=0))
 order=[np.argsort(P0[:,o]) for o in (0,1)];V=[(int(i),o) for o in (0,1) for i in order[o][1:-1]]
 dX,dY,_=determinants(w);D1=np.array([dX[q] for q in Q]);D2=np.array([dY[q] for q in Q]);S=np.array([ori(w,q) for q in T]);C=np.array([cross_edges(w,q) is not None for q in Q])
 def vals(P):
    ori0=cr(P[TT[:,1]]-P[TT[:,0]],P[TT[:,2]]-P[TT[:,0]])*S
    U=inc(P,P[:,0]**2)*D1;V=inc(P,P[:,1]**2)*D2
    return ori0,U,V
 def unpack(z):
    P=np.array(P0,dtype=z.dtype)
    for k,(i,o) in enumerate(V):P[i,o]=z[k]
    return P
 def optimize(P1):
    O,U,Y=vals(P1);assert min(O)>0 and min(U)>0 and min(Y)>0
    r=np.log(U[C])-np.log(Y[C]);l,h=min(r)-1e-6,max(r)+1e-6
    SO=np.maximum(O,1e-10);SX=np.maximum(U,1e-10);SY=np.maximum(Y,1e-10)
    SL=np.maximum(U[C],1e-10);SH=np.maximum(math.exp(h)*Y[C],1e-10)
    def cons(z):
        P=unpack(z);A,X,B=vals(P);a,b=z[-2:]
        X0,Y0=X[C]/SX[C],B[C]/SY[C]
        def log_cont(v):
           out=np.empty_like(v);good=np.real(v)>1e-7
           out[good]=np.log(v[good]);out[~good]=math.log(1e-7)+(v[~good]-1e-7)/1e-7
           return out
        k0=log_cont(X0)-log_cont(Y0)+np.log(SX[C])-np.log(SY[C])
        G=np.r_[np.diff(P[order[0],0]),np.diff(P[order[1],1])]
        return np.r_[A/SO-1e-6,X/SX-1e-6,B/SY-1e-6,G-1e-12,k0-a,b-k0,b-a]
    def jac(z):
       J=np.empty((len(cons(z)),len(z)))
       for i in range(len(z)):
          zz=z.astype(complex);zz[i]+=1e-25j;J[:,i]=np.imag(cons(zz))/1e-25
       return J
    z=np.r_[[P1[i,o] for i,o in V],l,h]
    assert min(cons(z))>=0
    g=np.zeros(len(z));g[-2:]=[-1,1]
    res=minimize(lambda z:z[-1]-z[-2],z,jac=lambda z:g,bounds=[(max(0,z0-.15),min(1,z0+.15)) for z0 in z[:-2]]+[(l-3,h+3),(l-3,h+3)],constraints=[{'type':'ineq','fun':cons,'jac':jac}],method='SLSQP',options={'maxiter':450,'ftol':1e-10,'disp':False})
    # Never trust the solver's convergence flag: literal actual strict stock only.
    cand=unpack(res.x);print('NUMERIC',cl,res.success,res.nit,math.exp((res.x[-1]-res.x[-2])/2),float(min(cons(res.x))),flush=True)
    best=None
    for t in (1,.99999,.9999,.999,.99,.95,.9,.75,.5,.25):
       P=P1+(cand-P1)*t
       try:z0=verify(P[:,0],P[:,1],w)
       except (AssertionError,ValueError,OverflowError):z0=None
       if z0 and (best is None or z0['g']<best['g']):best=z0
    return best
 best=rec
 for iteration in range(6):
    P1=np.array([[float(F(x)) for x in p] for p in best['P']])
    try:z=optimize(P1)
    except (AssertionError,OverflowError,ValueError) as err:print('FAILED',cl,str(err),flush=True);break
    if z and z['g']<best['g']*(1-1e-8):
      best=z;print('EXACT',cl,iteration,z['g'],json.dumps(z,separators=(',',':')),flush=True)
    else:break
 print('CLASS',cl,'best',best['g'],flush=True)
