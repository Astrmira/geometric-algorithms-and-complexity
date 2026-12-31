
SUM_GLOBAL=sum_global_bank(q0);SGM=np.array([float(m) for m,h in SUM_GLOBAL]);SGH=np.array([float(h) for m,h in SUM_GLOBAL])
def choose_pair_global(x):
 D=pair_deltas(x);A=(2*D[:,0])[:,None];B=(D[:,1]+D[:,2])[:,None]
 V=np.stack((B-A*SGM-SGH,A-B*SGM-SGH,(2-B)-(2-A)*SGM-SGH,(2-A)-(2-B)*SGM-SGH),axis=2)
 ids=np.argwhere(V>2e-7)
 if not len(ids):return None
 vl=V[ids[:,0],ids[:,1],ids[:,2]]/(1+SGM[ids[:,1]])
 top=np.argsort(vl)[-64:];bank=[]
 for k in top:
  p,j,mode=map(int,ids[k]);e,f=map(int,PAIR0[p]);bank.append([e,f,j,mode])
 b=['reciprocal_pair_sum_global',bank];C=pair_sum_global_args(w,b[1:])
 if not all(sum(float(a)*v for a,v in zip(row,x))>1e-9 for row in C[0]):return None
 return float(max(vl)),b,float(max(vl))
