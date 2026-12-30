from amplitude import F,P0,P1,math,lru_cache,rawdiff,neg
def add(*A):return sum(x[0] for x in A),sum(x[1] for x in A)
def mul(A,k):return (A[0]*k,A[1]*k) if k>=0 else (A[1]*k,A[0]*k)
def prod(A,B):
 v=[x*y for x in A for y in B];return min(v),max(v)
def sq(A):
 a,b=A;return (F(0) if a<=0<=b else min(a*a,b*b),max(a*a,b*b))
def sl(z):
 v=sum((-1)**j*z**(2*j+1)/math.factorial(2*j+1) for j in range(16))
 return v,v+z**33/math.factorial(33)
def cl(z):
 v=sum((-1)**j*z**(2*j)/math.factorial(2*j) for j in range(16))
 return v,v+z**32/math.factorial(32)
@lru_cache(None)
def tanpi(x):
 x=F(x)
 if x<0:return mul(tanpi(-x),-1)
 assert 0<=x<F(1,2)
 if not x:return F(0),F(0)
 a=P0*x;b=P1*x
 # In practical rational thresholds b is safely below true pi/2.
 assert b<P0/2
 S=(sl(a)[0],sl(b)[1]);C=(cl(b)[0],cl(a)[1]);assert C[0]>0
 return S[0]/C[1],S[1]/C[0]
@lru_cache(None)
def cos2pi(x):
 x=F(x);assert 0<=x<=1
 t=2*min(x,1-x)
 if t==0:return F(1),F(1)
 if t==1:return F(-1),F(-1)
 a=P0*t;b=P1*t
 lo=cl(b)[0] if b<P0 else F(-1)
 hi=cl(a)[1]
 return max(F(-1),lo),min(F(1),hi)
def cos_box(A):
 a,b=A;assert 0<=a<=b<=1
 x=cos2pi(a);y=cos2pi(b)
 return (F(-1) if a<=F(1,2)<=b else min(x[0],y[0]),max(x[1],y[1]))
def residual(A,X,Y,RL,RH):
 A=tuple(map(F,A));X=tuple(map(F,X));Y=tuple(map(F,Y));RL,RH=F(RL),F(RH)
 assert 0<=A[0]<A[1]<=1 and -F(1,2)<X[0]<X[1]<F(1,2) and -F(1,2)<Y[0]<Y[1]<F(1,2)
 assert 1<RL<RH
 U=(tanpi(X[0])[0],tanpi(X[1])[1]);V=(tanpi(Y[0])[0],tanpi(Y[1])[1]);C=cos_box(A)
 S0=(RL-1/RL)/2;S1=(RH-1/RH)/2;S=(S0*S0,S1*S1)
 C2=sq(C);D=(1-C2[1],1-C2[0])
 return add(sq(U),sq(V),mul(prod(prod(U,V),C),-2),mul(prod(S,D),-1))
def box_rows(i,j,k,alo,ahi,xlo,xhi,ylo,yhi,RL,RH):
 assert all(type(v)==int for v in (i,j,k)) and 0<=i<28 and 0<=j<28 and i!=j and k in (0,1)
 A=tuple(map(F,[alo,ahi]));X=tuple(map(F,[xlo,xhi]));Y=tuple(map(F,[ylo,yhi]))
 L,H=residual(A,X,Y,RL,RH);assert L>0 or H<0
 ar=((j,F(1)),(i,F(-1)),(87,F(k)));xr=rawdiff(i);yr=rawdiff(j)
 out=[]
 for z,(a,b) in ((ar,A),(xr,X),(yr,Y)):
    out+=[z+((87,-a),),neg(z)+((87,b),)]
 return out
def float_res(A,X,Y,RL,RH):
 U=tuple(math.tan(math.pi*x) for x in X);V=tuple(math.tan(math.pi*x) for x in Y)
 a,b=A;x=math.cos(2*math.pi*a);y=math.cos(2*math.pi*b)
 C=(-1. if a<=.5<=b else min(x,y),max(x,y))
 C2=sq(C);D=(1-C2[1],1-C2[0])
 S=(((RL-1/RL)/2)**2,((RH-1/RH)/2)**2)
 return add(sq(U),sq(V),mul(prod(prod(U,V),C),-2),mul(prod(S,D),-1))
def find_box(x,OP,RL,RH):
 U=[float(x[28+i]-x[56+i]-x[84]+x[85]) for i in range(28)]
 cand=[];RR=float(RL);HH=float(RH)
 for i,j,k in OP:
    i,j,k=int(i),int(j),int(k);a=float(x[j]-x[i]+k);u=U[i];v=U[j]
    if not 1e-7<a<1-1e-7 or max(abs(u),abs(v))>=.49:continue
    lo,hi=float_res((a,a),(u,u),(v,v),RR,HH)
    if not (lo>1e-7 or hi< -1e-7):continue
    l=0.;h=.95*min(a,1-a,.49-abs(u),.49-abs(v))
    for _ in range(20):
       z=(l+h)/2;L,H=float_res((a-z,a+z),(u-z,u+z),(v-z,v+z),RR,HH)
       if L>0 or H<0:l=z
       else:h=z
    if l>2e-6:cand.append((l,i,j,k,a,u,v))
 best=None
 for d,i,j,k,a,u,v in sorted(cand,reverse=True)[:8]:
    for f in (.9,.7,.5):
       B=[q for z in (a,u,v) for q in (F(math.floor((z-f*d)*10**6),10**6),F(math.ceil((z+f*d)*10**6),10**6))]
       try:R=box_rows(i,j,k,*B,RL,RH)
       except AssertionError:continue
       y=list(x)+[1.];score=min(sum(float(w)*y[t] for t,w in row) for row in R)
       if score>1e-7 and (best is None or score>best[0]):best=(score,[i,j,k,*map(str,B),str(RL),str(RH)],R)
       break
 return best
