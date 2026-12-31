import sys,json,itertools,hashlib
from pathlib import Path
from collections import Counter
import numpy as np
C=itertools.combinations
sys.path.insert(0,sys.argv[1]);from core import det,dot,mask
from codim import truth_witnesses
def check(bank):
 P=bank['P'];n=len(P);J5=list(C(range(n),5));J6=list(C(range(n),6));O=2**n-1
 A=[[1,*p,dot(p,p)]for p in P];base=np.array([det([A[i]for i in J])>0 for J in J5],dtype=bool)
 assert all(det([A[i]for i in J])!=0 for J in J5)
 ids={mask(J):i for i,J in enumerate(J5)}
 gp=[]
 for B in C(range(n),3):
  z=mask(B)
  for a,b,c,d in C([i for i in range(n)if i not in B],4):
   gp.append([ids[z|(1<<a)|(1<<b)],ids[z|(1<<c)|(1<<d)],ids[z|(1<<a)|(1<<c)],ids[z|(1<<b)|(1<<d)],ids[z|(1<<a)|(1<<d)],ids[z|(1<<b)|(1<<c)]])
 gp=np.array(gp,dtype=np.int16)
 circ=np.array([[ids[mask(J)^(1<<i)]for i in J]for J in J6],dtype=np.int16)
 def adj(mat):
  order=np.argsort(mat.ravel(),kind='stable');ends=np.r_[0,np.cumsum(np.bincount(mat.ravel(),minlength=len(J5)))]
  return [order[ends[i]:ends[i+1]]//6 for i in range(len(J5))]
 ga=adj(gp);ca=adj(circ)
 def gpsigns(g):return np.column_stack((g[:,0]==g[:,1],g[:,2]!=g[:,3],g[:,4]==g[:,5]))
 gd=gpsigns(base[gp]);assert not np.any((gd[:,0]==gd[:,1])&(gd[:,1]==gd[:,2]))
 z=base[circ]^(np.arange(6)%2==1)[None,:]
 s=z.sum(1);assert np.all((s>=2)&(s<=4))
 gpblock=np.zeros(len(J5),dtype=np.int64);exblock=gpblock.copy()
 for j in range(3):
  minor=gd[:,(j+1)%3]==gd[:,(j+2)%3]
  # Necessary GP equality of other two signs is unique when GP valid.
  gpblock+=np.bincount(gp[minor,2*j:2*j+2].ravel(),minlength=len(J5))
 exbad=((s==2)[:,None]&z)|((s==4)[:,None]&~z)
 exblock+=np.bincount(circ[exbad],minlength=len(J5))
 block=gpblock+exblock
 TT=sorted(mask(J)for J in C(range(n),3));TI={t:i for i,t in enumerate(TT)}
 J6a=np.array(J6,dtype=np.int64);Q=1<<np.arange(6);tpat=np.array([((t>>J6a)&1)@Q for t in TT],dtype=np.uint8)
 def counts(z):
  pat=z@Q
  return ((tpat==pat[None,:])|(tpat^63==pat[None,:])).sum(1)
 bad=counts(z);true=bad==0
 tr,_,_=truth_witnesses(P)
 assert all(bool(true[i])==bool(tr[t])for i,t in enumerate(TT)),(bank['name'],sum(true))
 FF=sorted(mask(J)for J in C(range(n),5))
 Ftri=np.array([[TI[mask(T)]for T in C([i for i in range(n)if f>>i&1],3)]for f in FF],dtype=np.int16)
 coverage=true[Ftri].sum(1)
 tcover=np.array([[f&t==t for f in FF]for t in TT],dtype=bool)
 changes=[];hist=Counter();allhits=0
 for i,B in enumerate(J5):
  g=base[gp[ga[i]]]^(gp[ga[i]]==i);v=gpsigns(g)
  gfail=((v[:,0]==v[:,1])&(v[:,1]==v[:,2])).sum()
  j6=ca[i];zz=z[j6]^(circ[j6]==i);ss=zz.sum(1);efail=((ss<2)|(ss>4)).sum()
  assert (gfail,efail)==(gpblock[i],exblock[i]),(bank['name'],i,gfail,efail,gpblock[i],exblock[i])
  if block[i]:continue
  bm=mask(B);sigma=None;U=0
  for j in j6:
   J=J6[j];a=J.index(B[0]);p=z[j] if z[j,a] else ~z[j]
   v=mask(t for t,q in zip(J,p)if q)
   if sigma is None:sigma=v&bm
   else:assert sigma==v&bm
   U|=v
  assert sigma is not None;V=U^(O^bm)
  H=[t for t in (U,U^O)if t.bit_count()==3];L=[t for t in (V,V^O)if t.bit_count()==3];assert len(H)<=1 and len(L)<=1
  gain=H[0]if H and bad[TI[H[0]]]==n-5 else None
  loss=L[0]if L and bad[TI[L[0]]]==0 else None
  if H:assert bad[TI[H[0]]]>=n-5
  assert not(gain is not None and loss is not None)
  # Independent global reconstruction (full 6-circuit by all triples catalogue).
  zz=z.copy();zz[j6]^=(circ[j6]==i);nt=counts(zz)==0
  gals=[TT[j]for j in np.flatnonzero(nt&~true)];los=[TT[j]for j in np.flatnonzero(true&~nt)]
  assert gals==([]if gain is None else [gain]);assert los==([]if loss is None else [loss]),(B,gals,los,H,L)
  pred=-(np.count_nonzero(tcover[TI[gain]]&(coverage==0)) if gain is not None else 0)+(np.count_nonzero(tcover[TI[loss]]&(coverage==1)) if loss is not None else 0)
  actual=int(np.count_nonzero(nt[Ftri].sum(1)==0)-np.count_nonzero(coverage==0));assert pred==actual
  hist['gain'if gain is not None else 'loss'if loss is not None else 'neutral']+=1
  hist['potential_gain']+=bool(H);hist['potential_loss']+=bool(L);hist['nonzero_safe_delta']+=pred!=0
  changes.append([i,gain,loss,int(pred)])
  allhits+=int(len(TT)*len(J6))
 out=dict(name=bank['name'],n=n,bases=len(J5),gp=len(gp),circuits=len(J6),true_triples=int(sum(true)),safe_fives=int(np.count_nonzero(coverage==0)),blocked=int(np.count_nonzero(block)),valid=int(np.count_nonzero(block==0)),checks={k:int(v)for k,v in hist.items()},full_reconstruction_comparisons=allhits,min_delta=min((x[-1]for x in changes),default=None),max_delta=max((x[-1]for x in changes),default=None),changes=changes,gp_blocked=int(np.count_nonzero(gpblock)),extreme_blocked=int(np.count_nonzero(exblock)),gp_incidence=int(gp.size),extreme_incidence=int(circ.size))
 print('bank',bank['name'],out['valid'],dict(hist),out['min_delta'],out['max_delta'],flush=True)
 return out
if __name__=='__main__':
 banks=json.load(open(Path(sys.argv[1])/'banks.json'));S=[check(b)for b in banks]
 s=json.dumps(S,sort_keys=True,separators=(',',':'))+'\n'
 print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest(),flush=True)
 print('RAW',s,end='')
