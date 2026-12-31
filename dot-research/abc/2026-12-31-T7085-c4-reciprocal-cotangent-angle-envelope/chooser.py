
# Floating row chooser, independently revalidated by exact branch functions.
SUM_TAN=sum_tangent_bank(q0);SUM_M=np.array([float(m) for m,h in SUM_TAN]);SUM_H=np.array([float(h) for m,h in SUM_TAN])
def pair_deltas(x):
 e,f=PAIR0[:,0],PAIR0[:,1]
 return np.column_stack([x[off+f]-x[off+e] for off in (0,28,56)])
def choose_pair_sum(x):
 D=pair_deltas(x);A=2*D[:,0];B=D[:,1]+D[:,2]
 sg=(A>1);X=np.where(sg,2-A,A);Y=np.where(sg,2-B,B)
 V0=Y[:,None]-X[:,None]*SUM_M-SUM_H;V1=X[:,None]-Y[:,None]*SUM_M-SUM_H
 V=np.maximum(V0,V1)
 score=np.minimum(np.abs(A-1)[:,None],V/(1+SUM_M))/2
 j,k=map(int,np.unravel_index(np.argmax(score),score.shape));gap=float(score[j,k])
 if gap<.001:return None
 e,f=map(int,PAIR0[j]);which=int(V1[j,k]>V0[j,k])
 b=['reciprocal_pair_sum_tangent',e,f,int(sg[j]),k,which];C=pair_sum_args(w,b[1:])
 if not all(sum(float(a)*v for a,v in zip(rr[-1],x))>1e-9 for rr in C):return None
 return gap,b,gap
def choose_pair_cot(x):
 D=pair_deltas(x);ids=np.flatnonzero(np.min(np.minimum(D,1-D),axis=1)>2e-6)
 if not len(ids):return None
 D=D[ids];L0,H0=map(float,TRACE);lo=np.zeros(len(D));hi=np.min(np.minimum(D,1-D),axis=1)*.999
 for _ in range(17):
  mid=(lo+hi)/2;al=D-mid[:,None];ah=D+mid[:,None]
  cl=1/np.tan(np.pi*ah);ch=1/np.tan(np.pi*al)
  m=np.minimum.reduce([L0*cl[:,0],H0*cl[:,0],L0*ch[:,0],H0*ch[:,0]])
  M=np.maximum.reduce([L0*cl[:,0],H0*cl[:,0],L0*ch[:,0],H0*ch[:,0]])
  good=(cl[:,1]+cl[:,2]-M>1e-8)|(ch[:,1]+ch[:,2]-m< -1e-8)
  lo=np.where(good,mid,lo);hi=np.where(good,hi,mid)
 for j in np.argsort(lo)[-6:][::-1]:
  width=float(lo[j])*.8
  if width<.001:return None
  n=10**6;B=[]
  for d in D[j]:B.extend([str(F(math.floor(n*(d-width)),n)),str(F(math.ceil(n*(d+width)),n))])
  e,f=map(int,PAIR0[ids[j]]);b=['reciprocal_pair_cot_box',e,f,B]
  try:C=pair_cot_args(w,b[1:])
  except AssertionError:continue
  if not all(sum(float(a)*v for a,v in zip(rr[-1],x))>1e-9 for rr in C):continue
  return width/6**.7,b,width
 return None
def pair_preview(x,ex,pp,kind):
 ch=(choose_pair_sum if kind=='sum' else choose_pair_cot)(x)
 if ch is None:return None
 cnt['pair_'+kind+'_offered']+=1;q,b,gap=ch;C=branchrows(b)
 z=screened_preview(C,ex,pp,'pair_'+kind+'_preview')
 if z is None:return None
 n,result=z
 if n>=max(1,len(C)-1):
  cnt['pair_'+kind+'_chosen']+=1;return n,b,C,result,gap
 return None
