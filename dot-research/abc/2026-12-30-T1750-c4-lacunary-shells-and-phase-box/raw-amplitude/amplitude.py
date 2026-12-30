from atan_helper import F,P0,P1,atan,math,lru_cache
@lru_cache(None)
def sin_lower(z):
 assert 0<=z<F(1571,1000)
 # 12 terms, negative last, alternating decreasing.
 v=sum((-1)**j*z**(2*j+1)/math.factorial(2*j+1) for j in range(12));assert v>=0;return v
@lru_cache(None)
def bound(t,RL,RH,mode):
 t,RL,RH=map(F,(t,RL,RH));assert 0<t<=F(1,4) and 1<RL<RH and mode in ('sum','max')
 S0=(RL-1/RL)/2;S1=(RH-1/RH)/2
 if mode=='sum':
    Dlo=atan(S1)[0]/P1
    H=S0*Dlo/S1*sin_lower(2*P0*t)
 else:
    H=atan(S0*sin_lower(P0*t))[0]/P1
 return F(math.floor(H*10**6),10**6)

def rawdiff(i):return ((28+i,F(1)),(56+i,F(-1)),(84,F(-1)),(85,F(1)))
def neg(row):return tuple((i,-v) for i,v in row)
def scale(row,s):return tuple((i,s*v) for i,v in row)
def amplitude_rows(i,j,k,half,t,mode,RL,RH):
 assert all(type(x)==int for x in (i,j,k,half)) and 0<=i<28 and 0<=j<28 and i!=j and k in (0,1) and half in (0,1)
 t=F(t);H=bound(t,RL,RH,mode);assert H>0
 a=F(half,2)+t;b=F(half+1,2)-t;assert a<=b
 A=((j,F(1)),(i,F(-1)),(87,F(k)))
 X,Y=rawdiff(i),rawdiff(j)
 R=[A+((87,-a),),neg(A)+((87,b),)]
 if mode=='sum':
    for sg in (-1,1):
       for zz in (-1,1):R.append(scale(X,sg)+scale(Y,zz)+((87,H),))
    # signs arbitrary: rows are H-sign*D <=0; all four choices present.
 else:
    for D in (X,Y):
       for sg in (-1,1):R.append(scale(D,sg)+((87,H),))
 return R

def find_amplitude(x,OP,RL,RH):
 S0=float((RL-1/RL)/2);S1=float((RH-1/RH)/2);Dmax=math.atan(S1)/math.pi;c=S0*Dmax/S1
 U=[float(x[28+i]-x[56+i]-x[84]+x[85]) for i in range(28)]
 best=None
 for i,j,k in OP:
    i,j,k=int(i),int(j),int(k);a=float(x[j]-x[i]+k)
    if not 0<a<1:continue
    half=int(a>=.5);dist=min(a-half*.5,(half+1)*.5-a)
    if dist<1e-5:continue
    for mode in ('sum','max'):
       mag=abs(U[i])+abs(U[j]) if mode=='sum' else max(abs(U[i]),abs(U[j]))
       H=lambda t:c*math.sin(2*math.pi*t) if mode=='sum' else math.atan(S0*math.sin(math.pi*t))/math.pi
       if H(dist)<=mag:continue
       lo=0.;hi=dist
       # t=dist-gapmargin balances candidate violation of band and amplitude.
       for _ in range(22):
          z=(lo+hi)/2
          if H(z)-mag>dist-z:hi=z
          else:lo=z
       t=F(math.floor((lo+hi)/2*10**6),10**6)
       if t<=0:continue
       try:R=amplitude_rows(i,j,k,half,t,mode,RL,RH)
       except AssertionError:continue
       y=list(x)+[1.];m=min(sum(float(w)*y[q] for q,w in row) for row in R)
       if m>1e-7 and (best is None or m>best[0]):best=(m,[i,j,k,half,str(t),mode,str(RL),str(RH)],R)
 return best
