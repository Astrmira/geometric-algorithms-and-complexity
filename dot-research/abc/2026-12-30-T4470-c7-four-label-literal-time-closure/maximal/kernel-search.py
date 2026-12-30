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

def pathwalks(k):
    out=[]
    def rec(w,c):
        if sum(c)==3*k:
            if w[-1]==k:out.append(w)
            return
        x=w[-1]
        for y in (x-1,x+1):
            if 0<=y<=k and c[min(x,y)]<3:
                e=min(x,y);c[e]+=1;rec(w+[y],c);c[e]-=1
    rec([0],[0]*k);return out
def enumerated_cycles(n):
    k=n-2;v=n-1;out=[]
    for w in pathwalks(k):
        for i,a in enumerate(w):
            if a!=0:continue
            for j,b in enumerate(w):
                if b!=k or j<=i:continue
                z=w[:i+1]+[v,0]+w[i+1:j+1]+[v,k]+w[j+1:]
                if ds(z):out.append(z)
    assert all(tight(w) for w in out)
    assert len({tuple(w) for w in out})==len(out)
    return out
def product_roots(rr):
    p=[F(1)]
    for t in rr:p=mul(p,[-t,F(1)])
    return p
def make_cycle(w,T):
    n=len(set(w));k=n-2;v=n-1
    assert set(w)==set(range(n)) and w[0]==0 and w[-1]==k and tight(w)
    at=[i for i,x in enumerate(w) if x==v]
    assert len(at)==2 and w[at[0]-1]==w[at[0]+1]==0 and w[at[1]-1]==w[at[1]+1]==k
    l,r=T[at[0]-1],T[at[0]]
    u,z=T[at[1]-1],T[at[1]]
    R=[[] for i in range(k)]
    for i,(a,b) in enumerate(zip(w,w[1:])):
        if v in (a,b):continue
        assert abs(a-b)==1
        R[min(a,b)].append(T[i])
    assert all(len(z)==3 for z in R)
    anchors=[e for e,rr in enumerate(R) if r<rr[0] and rr[-1]<u]
    assert anchors
    e=anchors[0];Q=[product_roots(rr) for rr in R];L=product_roots([l,r])
    for eps_power in range(1,300):
        eps=F(1,2**eps_power)
        P={0:[]}
        for j in range(k):P[j+1]=add(P[j],sc(Q[j],F(1) if j==e else eps))
        A=ev(P[k],u)/ev(L,u);B=ev(P[k],z)/ev(L,z)
        slope=(B-A)/(z-u);g=[A-slope*u,slope];P[v]=mul(L,g)
        # Verify the entire literal word independently, not only selected probes.
        ok=verify(P,w,T)
        if ok:return P,eps_power,e,ok
    raise ArithmeticError('no epsilon found within finite control cap')

def block_chain_cases():
    # Create chain of local words. Overlaps at a single articulation.
    # Interleave legitimate visits at shared articulations as an additional case.
    rng=random.Random(928173)
    for sizes in ([3,3],[2,4,3],[5,2,4],[3,4,5,2],[4,4,4],[6,3,2,5]):
        W=[];block_words=[];labels=[];last=0;next_id=1
        for n in sizes:
            if n==2:w=[0,1,0,1];end=1
            else:w=rng.choice(enumerated_cycles(n));end=n-2
            mapping={0:last}
            for x in range(1,n):
                mapping[x]=next_id;next_id+=1
            ww=[mapping[x] for x in w];block_words.append((w,mapping))
            if W:W.extend(ww[1:])
            else:W.extend(ww)
            last=mapping[end]
        yield W,block_words
    # Two blocks interleaved at their articulation: ABAB and BCBC.
    yield [0,1,2,1,0,1,2], [([0,1,0,1],{0:0,1:1}),([0,1,0,1],{0:1,1:2})]

def solve_block_chain(W,blocks,T):
    P={};maxpow=0
    E=inventory(W);assert tight(W)
    for w,M in blocks:
        vv=set(M.values())
        gateT=[T[i] for i,(a,b) in enumerate(zip(W,W[1:])) if a in vv and b in vv]
        if len(set(w))==2:
            Q={0:[],1:product_roots(gateT)};pw=0
            assert len(gateT)==3
        else:Q,pw,_,_=make_cycle(w,gateT)
        maxpow=max(maxpow,pw)
        shared=[x for x,y in M.items() if y in P]
        if shared:
            assert len(shared)==1
            a=shared[0];shift=sub(P[M[a]],Q[a])
        else:shift=[]
        for x,y in M.items():
            z=add(Q[x],shift)
            if y in P:assert P[y]==z
            else:P[y]=z
    ok=verify(P,W,T)
    assert ok is not None
    return maxpow,ok

def schedule(L,mode,seed):
    rng=random.Random(seed);s=F(-7);T=[]
    for i in range(L):
        if mode==0:g=F(1)
        elif mode==1:g=F(1,127) if i%2 else F(91)
        else:g=F(rng.randrange(1,301),rng.randrange(1,301))
        s+=g;T.append(s)
    return T

def main():
    total=comp=ties=0;maxpow=0;stats={}
    for n in range(3,13):
        W=enumerated_cycles(n);assert len(W)==2**(n-1)-n
        if n<=7:chosen=W
        else:chosen=[W[(i*(len(W)-1))//7] for i in range(8)]
        loc=0
        for i,w in enumerate(chosen):
            for mode in range(3):
                T=schedule(len(w)-1,mode,10000*n+11*i+mode)
                P,pow,e,ok=make_cycle(w,T)
                total+=1;loc+=1;maxpow=max(maxpow,pow);comp+=ok[0];ties+=ok[1]
        stats[n]=[len(W),loc]
        print(json.dumps(dict(n=n,canonical_cycles=len(W),physical=loc),separators=(',',':')),flush=True)
    chains=0
    for W,blocks in block_chain_cases():
        for mode in range(3):
            T=schedule(len(W)-1,mode,43911+len(W)*7+mode)
            pw,ok=solve_block_chain(W,blocks,T)
            chains+=1;maxpow=max(maxpow,pw);comp+=ok[0];ties+=ok[1]
    print(json.dumps(dict(cycle_stocks=total,chain_stocks=chains,strict_interval_comparisons=comp,strict_outsider_tie_comparisons=ties,max_epsilon_power=maxpow),separators=(',',':')))

def kernel(A):
 A=[list(map(F,r)) for r in A];m=len(A);n=len(A[0]);piv=[];k=0
 for j in range(n):
    i=next((i for i in range(k,m) if A[i][j]),None)
    if i is None:continue
    A[i],A[k]=A[k],A[i];c=A[k][j];A[k]=[x/c for x in A[k]]
    for i in range(m):
     if i!=k and A[i][j]:
      c=A[i][j];A[i]=[x-c*y for x,y in zip(A[i],A[k])]
    piv.append(j);k+=1
    if k==m:break
 out=[]
 for j in range(n):
  if j in piv:continue
  v=[F(0)]*n;v[j]=F(1)
  for i,k in enumerate(piv):v[k]=-A[i][j]
  out.append(v)
 return out
def switch_matrix(w,T):
 n=len(set(w));rows=[]
 for i,(a,b) in enumerate(zip(w,w[1:])):
  t=T[i];r=[F(0)]*(4*(n-1))
  for x,sgn in ((a,1),(b,-1)):
   if x:
    for k in range(4):r[4*(x-1)+k]+=sgn*t**k
  rows.append(r)
 return rows
def check_single_kernel(w,T):
 V=kernel(switch_matrix(w,T))
 if len(V)!=1:return None
 n=len(set(w))
 for v in [V[0],neg(V[0])]:
  P={0:[]}
  for j in range(1,n):P[j]=trim(v[4*(j-1):4*j])
  ok=verify(P,w,T)
  if ok:return True
 # Return exact contradiction: required winner gaps with opposite sign in single kernel.
 v=V[0];P={0:[]}
 for j in range(1,n):P[j]=trim(v[4*(j-1):4*j])
 signs={}
 for i,x in enumerate(w):
  a=T[i-1] if i else None;b=T[i] if i<len(T) else None
  t=b-1 if a is None else a+1 if b is None else (a+b)/2
  for y in P:
   if y==x:continue
   z=ev(sub(P[x],P[y]),t)
   if sign(z) not in signs:signs[sign(z)]=[i,x,y,str(t),str(z)]
 if -1 in signs and 1 in signs or 0 in signs:
  return dict(T=list(map(str,T)),signs=signs,ker=list(map(str,v)))
 # Otherwise may fail only at hidden crossing; still exact via root count; find specific.
 return dict(T=list(map(str,T)),signs=signs,ker=list(map(str,v)),hidden=True)
words=["ABACACBDBDCD","ABACADADBDCD","ABACADADCBCD","ABACADADCDBD","ABCBADADBDCD"]
rng=random.Random(743179)
for ww in words:
 w=[ord(c)-65 for c in ww];ok=0
 for j in range(1000):
    if j<3:T=schedule(len(w)-1,j,177)
    else:
       t=F(0);T=[]
       for i in range(len(w)-1):
        t+=F(rng.randrange(1,100),rng.randrange(1,100))*10**rng.randrange(0,7);T.append(t)
    res=check_single_kernel(w,T)
    if res is True:ok+=1;continue
    if res is None:continue
    print(json.dumps(dict(word=ww,test=j,**res),separators=(',',':')),flush=True);break
 else:print(json.dumps(dict(word=ww,ok=ok),separators=(',',':')),flush=True)
