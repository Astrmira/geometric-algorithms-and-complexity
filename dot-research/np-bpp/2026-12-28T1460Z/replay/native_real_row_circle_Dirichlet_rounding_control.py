# Fixed actual row-circle nonlinear numerical optimization control. True rounded words checked.
# No global min, no exact real certificate or generic algorithm claim.
import json,sys,hashlib,random,collections,math,numpy as np
from scipy.optimize import minimize
raw=open(sys.argv[1],'rb').read();D=json.loads(raw);R=np.asarray(D['rows'],dtype=np.int32);n=len(R);adj=[[] for _ in range(n)]
for r,row in enumerate(R):
 for i,v in enumerate(row):adj[v].append((r,i))
assert all(len(a)==3 for a in adj);P=np.array([(a,b) for g in adj for i,a in enumerate(g) for b in g[i+1:]],dtype=np.int32);ar,ai=P[:,0,0],P[:,0,1];br,bi=P[:,1,0],P[:,1,1];offset=2*np.pi*np.arange(3)/3
rowids=np.arange(n)
def objective(th):
 V=th[:,None]+offset;v=np.cos(V);s=np.sin(V);d=v[ar,ai]-v[br,bi];E=float(np.dot(d,d));g=np.zeros(n);np.add.at(g,ar,-2*d*s[ar,ai]);np.add.at(g,br,2*d*s[br,bi]);return E,g
def evaluate(t):
 cnt=np.bincount(R[rowids,t],minlength=n);C=int(2*np.sum((cnt==1)|(cnt==2)));x=(cnt>=2).astype(np.int8);e=max(0,int(x.sum())-n//3);q=np.sum(x[R],axis=1)%2
 for _ in range(e):
  v=min(np.flatnonzero((cnt==2)&(x==1)),key=lambda i:(sum(int(2*q[r]-1) for r,j in adj[i]),int(i)));x[v]=0
  for r,j in adj[v]:q[r]^=1
 D=int(n-q.sum());assert D==sum(sum(int(x[i]) for i in r)%2==0 for r in R);assert x.sum()<=n//3 and 3*D<=2*C
 return {'C':C,'W':int(x.sum()),'D':D,'word_sha256':hashlib.sha256(x.tobytes()).hexdigest(),'word':x.tolist()}
def round_circle(th):
 A=np.cos(th[:,None]+offset);T=np.cos(3*th);mx=A.argmax(axis=1);mn=A.argmin(axis=1)
 # t<-1-equivalent initial choose max; as threshold crosses T_r change r to min.
 cur=mx.copy();cnt=np.bincount(R[rowids,cur],minlength=n);f=lambda k:int(k in (1,2));score=int(np.sum((cnt==1)|(cnt==2)));best=score;bestt=-1.1;bestchoice=cur.copy();events=sorted(range(n),key=lambda j:(T[j],j))
 for pos,j in enumerate(events):
  a=int(R[j,cur[j]]);b=int(R[j,mn[j]]);score-=f(cnt[a])+f(cnt[b]);cnt[a]-=1;cnt[b]+=1;score+=f(cnt[a])+f(cnt[b]);cur[j]=mn[j]
  if pos+1==n or T[events[pos+1]]>T[j]+1e-12:
   if score<best:best=score;bestt=float(T[j]);bestchoice=cur.copy()
 z=evaluate(bestchoice);assert z['C']==2*best;z['threshold_after_event']=bestt;return z
initial=[]
if len(sys.argv)>3:
 J=json.load(open(sys.argv[3]));Y=np.asarray(J['best']['ternary_y']);z=Y[R];t=np.stack((z[:,1]==z[:,2],z[:,0]==z[:,2],z[:,0]==z[:,1]),axis=1).argmax(axis=1)
 initial.append(('GF3_affine_seed',-offset[t]))
for j in range(3):initial.append(('random'+str(j),np.random.default_rng(40010+j).uniform(-np.pi,np.pi,size=n)))
out={'raw_sha256':hashlib.sha256(raw).hexdigest(),'N':n,'scope':'finite nonconvex row-circle optimizer numeric energy only; all actual legal words verified, no global solver','records':[]};best=None
for tag,th in initial:
 start=round_circle(th);startE=objective(th)[0];o=minimize(objective,th,jac=True,method='L-BFGS-B',options={'maxiter':700,'ftol':1e-12,'gtol':1e-6});s=round_circle(o.x);E=objective(o.x)[0];r={'seed':tag,'initial_energy_numeric':startE,'initial_rounded_D':start['D'],'initial_rounded_C':start['C'],'LBFGS_status':int(o.status),'iterations':int(o.nit),'energy_numeric':E,**{k:v for k,v in s.items() if k!='word'}};out['records'].append(r);print(r,flush=True)
 if best is None or s['D']<best['D']:best={**s,'theta_numeric':o.x.tolist(),'energy_numeric':E,'seed':tag}
out['best']=best;open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
