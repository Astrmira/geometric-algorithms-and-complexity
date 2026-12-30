"""LP-candidate search only. The exact rows_cover proof checks selected packages."""
import numpy as np
from cover import rows_cover,T
class Finder:
 def __init__(self,D):
    self.D=D;self.n=len(D['cells']);self.all=(1<<self.n)-1
    self.supp=np.array([d['support'] for d in D['cells']],dtype=np.int64)
    self.shift=np.array([d['shift'] for d in D['cells']],dtype=np.int64)
    self.tr=np.array([d['transfer'] for d in D['cells']],dtype=np.int64)
    self.th=np.array(D['thresholds'],dtype=np.int64)/T
    self.N=np.array(D['normals'],dtype=float)
    self.norm=np.maximum(1,np.abs(self.N).max(axis=1))
 def _mask(self,b):return int.from_bytes(np.packbits(b,bitorder='little').tobytes(),'little')
 def candidates(self,x,tau):
    C={}
    def add(p,mask,cost,margin):
       if not mask:return
       old=C.get(mask)
       if old is None or (cost,-margin)<(old[1],-old[2]):C[mask]=(p,cost,margin)
    def find(vals,X,typ,args,norm,first_margin=None):
       for sg in (-1,1):
          if typ=='transfer' and args[-1]!=sg:continue
          m=tau*norm
          B=X[:,1 if sg==1 else 0]
          good=(B<=(vals-m)*T) if sg==1 else (B>=(vals+m)*T)
          if not np.any(good):continue
          bound=int(B[good].max() if sg==1 else B[good].min())
          mg=sg*(vals-bound/T)/norm
          if first_margin is not None:mg=min(mg,first_margin)
          p=[typ]+list(args[:-1] if typ=='transfer' else args)+[sg,bound]
          add(p,self._mask(good),2 if typ=='transfer' else 1,mg)
    for k in range(2):find(1-x[84+k],self.shift[:,k,:],'shift',[k],1)
    X=np.stack([x[:28],x[28:56],x[56:84]],axis=1)
    W=X@self.N.T
    for i in range(28):
       for k in range(len(self.N)):find(W[i,k],self.supp[:,k,:],'support',[i,k],self.norm[k])
       for sg in (-1,1):
          # nearest threshold with strict theta0 side violation at least tau.
          if sg==1:
             ks=np.flatnonzero(self.th[:,0]>=x[i]+tau)
             ks=ks[(ks>0)&(ks<len(self.th)-1)][:2]
          else:
             ks=np.flatnonzero(self.th[:,1]<=x[i]-tau)
             ks=ks[(ks>0)&(ks<len(self.th)-1)][-2:]
          for k in ks:
             fm=sg*(self.th[k,0 if sg==1 else 1]-x[i])
             for end in (0,1):
                find(x[28*(1+end)+i],self.tr[:,k,end,:],'transfer',[i,int(k),end,sg],1,fm)
    return C
 def find(self,x):
    best=None;miss=None
    for tau in (0.0001,.001,.003,.006,.01):
       C=self.candidates(x,tau);union=0
       for m in C:union|=m
       N=(self.all&~union).bit_count()
       if miss is None or N<miss:miss=N
       if union!=self.all:continue
       remain=self.all;P=[]
       while remain:
          m,v=max(C.items(),key=lambda z:((z[0]&remain).bit_count()/z[1][1],z[1][2]))
          assert m&remain;P.append(v[0]);remain &= ~m
       R=rows_cover(self.D,P);y=np.r_[x,1.]
       margin=min(sum(float(a)*y[i] for i,a in r)/max(1,max(abs(float(a)) for i,a in r)) for r in R)
       if margin<=1e-8:continue
       score=margin/len(R)**.65
       if best is None or score>best[0]:best=(score,P,R)
    return best,miss
