from atan_helper import F,P0,P1,angle,angle_grid,math,lru_cache
@lru_cache(None)
def support(Q,s):
 Q,s=F(Q),F(s);assert Q>=1 and s>=0
 H=max(F(0),1-s,(1-s)/2)
 for t in (Q,1/Q):
    z=t*(s*t-1)
    if not z:continue
    u=(t-s)/z
    if u<0:continue
    T=10**25;k=math.isqrt((u*T*T).__floor__());lo=F(k,T);hi=F(k+1,T)
    assert lo*lo<=u<hi*hi
    for L,U in ((lo,hi),(-hi,-lo)):
       H=max(H,angle(t*U)[1]-s*angle(L)[0])
 return F(math.ceil(H*10**6),10**6)
def mean_bounds(Q,m):
 Q,m=F(Q),F(m);assert Q>=1
 A=angle(Q*m);B=angle(m/Q)
 return F(math.floor(min(A[0],B[0])*10**6),10**6),F(math.ceil(max(A[1],B[1])*10**6),10**6)
def dif(i,j,k):return ((j,F(1)),(i,F(-1)),(87,F(k)))
def mean_dif(i,j,k):return ((28+j,F(1,2)),(28+i,F(-1,2)),(56+j,F(1,2)),(56+i,F(-1,2)),(87,F(k)))
def neg(row):return tuple((i,-w) for i,w in row)
def mean_rows(i,j,k,sg,m,Q):
 assert 0<=i<28 and 0<=j<28 and i!=j and k in (0,1) and sg in (-1,1)
 lo,hi=angle_grid(F(m));a,b=mean_bounds(Q,m);X=dif(i,j,k);Y=mean_dif(i,j,k)
 if sg==1:return [neg(X)+((87,lo),),Y+((87,-b),)]
 return [X+((87,-hi),),neg(Y)+((87,a),)]
def support_rows(i,j,k,Q,s):
 X=dif(i,j,k);Y=mean_dif(i,j,k);H=support(Q,s)
 D=tuple((i,-s*w) for i,w in X)+Y
 return [D+((87,-H),),neg(D)+((87,1-s-H),)]
def find_mean(x,OP,Q):
 best=None;q=float(Q)
 def env(a):
    m=math.tan(math.pi*(a-.5));p=.5+math.atan(q*m)/math.pi;r=.5+math.atan(m/q)/math.pi
    return min(p,r),max(p,r)
 for i,j,k in OP:
    i,j,k=int(i),int(j),int(k);a=float(x[j]-x[i]+k)
    b=float((x[28+j]-x[28+i]+x[56+j]-x[56+i])/2+k)
    if not 1e-8<a<1-1e-8:continue
    for sg in (-1,1):
       def cond(d):
          u,v=env(a+sg*d);return b>v if sg==1 else b<u
       if not cond(0):continue
       lo=0.;hi=.95*(1-a if sg==1 else a)
       for _ in range(20):
          d=(lo+hi)/2
          # also require margin at output, not only strict violation.
          u,v=env(a+sg*d)
          if (b-v>d if sg==1 else u-b>d):lo=d
          else:hi=d
       if lo<2e-6:continue
       for fac in (.9,.7,.5):
          t=a+sg*fac*lo;m=F(round(math.tan(math.pi*(t-.5))*10**6),10**6)
          R=mean_rows(i,j,k,sg,m,Q);y=list(x)+[1.]
          z=min(sum(float(w)*y[c] for c,w in row) for row in R)
          if z>1e-7 and (best is None or z>best[0]):best=(z,[i,j,k,sg,str(m)],R)
          break
 return best
