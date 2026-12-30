#!/usr/bin/env python3
# Numerically rediscover 48 from the 47 layout; exact proof does not depend on this.
from pathlib import Path
CERT=(Path(__file__).resolve().parent/"baseline46.txt").read_text()
XA=[[0.15230405975977085,0.25918991995510926,0.953564808092393,0.018390637348219732],[0.04789502626813088,-0.14797771919000163,-0.7624361659235687,-0.6280921540457806],[0.022549577824944128,0.4542690635012835,0.6805536255392302,0.5744370263579751],[-0.8092256734005965,-0.15950502682234863,-0.39856426279277984,-0.4010716698449307],[0.25123423639155307,-0.2362650302170779,-0.24199723657488925,0.9069164964049302],[-0.5326098448026376,-0.7167406267151429,0.3717309918008676,-0.25382217588311223],[0.5076398339353521,-0.29864038154808337,-0.7417938877577761,-0.32071412441005326],[0.2780046819184467,-0.2147981413380576,-0.7710395196532551,-0.5311056528055568],[0.104458360712381,0.3801645003502066,0.8998963486218872,0.18641342571755531],[-0.17107711556238722,-0.10199532583455684,-0.7284793137245378,-0.6554749907618005],[0.05225589793289612,0.2139082931724421,0.23504751454777406,0.9467128546440009],[-0.631186149626823,-0.691747813240348,0.2217812763230323,-0.27184935694054785],[0.6495147941564732,-0.36985675588976874,-0.664116448310803,-0.016907258134147094],[0.1730128544303756,-0.12685170765840237,0.9405977017188301,-0.2631561513384321],[0.27308036982940154,0.0025279779536970808,0.9148567856467229,-0.2974185311937521],[0.04450552252013175,0.5109694080737269,0.7803973871669642,0.3576442933711799],[-0.7383665180719671,0.20825406772714578,-0.4870097451708266,-0.41745255583601754],[-0.9336948736650484,0.12289641754879517,-0.32426721459396896,0.08922514771492639],[-0.27459005899896727,-0.6105792966948264,-0.008379768670060557,0.7427805876728547],[0.061882778819516,-0.9584381114675725,0.2483302793776481,0.126091159548429],[0.6401700137353299,-0.5259856232307387,0.24375390504874772,-0.5040887932122327]]
XB=[[0.15511591172540226,0.2431024051125436,0.9571011629894985,-0.028242492139382187],[0.03207309977342438,-0.08620611258209522,-0.7782918049703919,-0.621129365543392],[0.025527975630122136,0.4309150695459689,0.6107071692946011,0.6638503435794818],[-0.7766068862020122,-0.10882048895559208,-0.428362122657249,-0.4489384560935458],[0.2012531090352416,-0.30753780804610636,-0.23692132641134483,0.8993252847648254],[-0.4057044882449693,-0.7044241987130359,0.45804199346468666,-0.35970536374688794],[0.349055026889056,-0.20483183358036713,-0.7860343781347904,-0.46728413684378206],[0.229782370396094,-0.15400002209656022,-0.7909424330610744,-0.5457967781444288],[0.09915825763939375,0.3962892159997579,0.8820156303926684,0.23488491856064422],[-0.2189840521950907,-0.027697375075675313,-0.7312069427832025,-0.6454573937323651],[0.01863850579890391,0.34339390974738354,0.41079510411384984,0.8443817923700636],[-0.5523390058415799,-0.7002321709337144,0.25729859116181175,-0.37201339277173817],[0.613062625715862,-0.4155811329153062,-0.49788598098861714,0.45117190609589797],[0.17202608501365216,-0.20794464947005112,0.8938944922221645,-0.3579367061458379],[0.339042425829002,-0.011717343431870185,0.8514540514131393,-0.39992366231949356],[0.05026199319014373,0.49968637344356265,0.7646836852416765,0.40378969991888497],[-0.7382735601125588,0.26896781608683906,-0.5003382633374788,-0.36368954698841716],[-0.9287872911597999,0.09119382138774289,-0.3587721408022678,0.017899880024711726],[-0.25639107313769643,-0.6835289988927797,-0.07617360802736443,0.6791533749662356],[0.21753980339114745,-0.9534885467547205,0.02491918878750133,0.20715950178132134],[0.47790237817315384,-0.4806594473083719,0.5595712731727509,-0.4769232672972467]]

import numpy as np, itertools, json
from scipy.optimize import linprog
from scipy.sparse import coo_matrix
A=[list(map(int,x.split())) for x in CERT.splitlines()]
P=np.array(A[1:22],dtype=float)/A[0][0]
X0=np.column_stack([2*P,np.sum(P*P,axis=1)-1])/(1+np.sum(P*P,axis=1))[:,None]
X0=np.vstack([X0,[0,0,0,1]])
Y=-np.ones((49,22))
for i in range(7):
 for j in range(7):Y[7*i+j,[i,7+j,14+4*(i+j)%7]]=1
def fit(X,rows,allneg=False,V0=None):
 H=np.column_stack([X,np.ones(22)])
 M=[];V=[]
 for k,i in enumerate(rows):
  y=Y[i]; A=np.column_stack([-y[:,None]*H,np.ones(22)])
  c=[0]*5+[-1]
  r=linprog(c,A_ub=A,b_ub=np.zeros(22),bounds=[(-1,1)]*5+[(None,None)],method='highs')
  if r.x[5]<=1.e-8:
   best=None
   # choose nontrivial caps, even among not-yet-realized rows
   inds=range(10) if V0 is None or allneg else [2*np.argmax(abs(V0[k]))+int(V0[k,np.argmax(abs(V0[k]))]>0)]
   for q in inds:
    b=[(-1,1)]*5+[(None,None)];s=1 if q%2 else -1;b[q//2]=(s,s)
    u=linprog(c,A_ub=A,b_ub=np.zeros(22),bounds=b,method='highs')
    if u.success and (best is None or u.x[5]>best.x[5]):best=u
   r=best
  M.append(r.x[5]);V.append(r.x[:5])
 return np.array(M),np.array(V)
def normX(X):
 X=X.copy();X[:21]/=np.linalg.norm(X[:21],axis=1)[:,None];return X
def solve(X,rows,V,M,radius):
 H=np.column_stack([X,np.ones(22)]);L=len(rows); K=84+5*L
 mat=Y[rows]*(V@H.T)
 dims=np.arange(L*22).reshape(L,22)
 # derivative signs
 I=[];J=[];D=[]
 ii=np.broadcast_to(dims[:,:21,None],(L,21,4));jj=np.broadcast_to(np.arange(84).reshape(1,21,4),(L,21,4))
 dd=-Y[rows,:21,None]*V[:,None,:4]
 I.extend(ii.ravel());J.extend(jj.ravel());D.extend(dd.ravel())
 ii=np.broadcast_to(dims[:,:,None],(L,22,5));jj=np.broadcast_to((84+np.arange(5*L)).reshape(L,1,5),(L,22,5))
 dd=-Y[rows,:,None]*H[None,:,:]
 I.extend(ii.ravel());J.extend(jj.ravel());D.extend(dd.ravel())
 I.extend(range(L*22));J.extend([K]*(L*22));D.extend([1.]*(L*22))
 # constraints: linearized signed >= t
 A=coo_matrix((D,(I,J)),shape=(L*22,K+1)).tocsr()
 E=coo_matrix((X[:21].ravel(),(np.repeat(np.arange(21),4),np.arange(84))),shape=(21,K+1)).tocsr()
 # anchor cap's largest component, do not let negative row collapse to zero
 bounds=[(-radius,radius)]*84
 for v in V:
  j=np.argmax(abs(v))
  bounds.extend([(0,0) if i==j else (max(-radius,-1-v[i]),min(radius,1-v[i])) for i in range(5)])
 bounds+=[(None,None)]
 c=np.zeros(K+1);c[-1]=-1
 r=linprog(c,A_ub=A,b_ub=mat.ravel(),A_eq=E,b_eq=np.zeros(21),bounds=bounds,method='highs')
 if not r.success:return None
 Z=X.copy();Z[:21]+=r.x[:84].reshape(21,4);Z=normX(Z)
 W=V+r.x[84:K].reshape(L,5)
 return Z,W,r.x[-1]
def run(X,rows,maxiter=150,thresh=1e-4):
 M,V=fit(X,rows,True)
 best=(M.min(),X.copy(),V.copy(),M.copy())
 radius=.005
 for it in range(maxiter):
  z=solve(X,rows,V,M,radius)
  if z is None:radius*=.5;continue
  Z,W,pred=z
  MM= (Y[rows]*(W@np.column_stack([Z,np.ones(22)]).T)).min(1)
  # deliberately allow normal refit to improve
  if MM.min()>M.min()-radius**2*4 or it%5==0:
   MM,W=fit(Z,rows,False,W)
  if MM.min()>M.min()+1e-9:
   old=M.min();X,V,M=Z,W,MM
   gain=M.min()-old
   if M.min()>best[0]:best=(M.min(),X.copy(),V.copy(),M.copy())
   radius=min(.03,radius*(1.35 if gain>.25*(pred-old) else .8))
   if M.min()>thresh:return best
  else:radius*=.5
  if it%15==0:print("step",it,"min",best[0],"radius",radius,flush=True)
  if radius<1e-8:break
 return best

from scipy.optimize import minimize
def softopt(X,V,rows,stages,maxit=1500):
 L=len(rows);YY=Y[rows];n=84
 x0=np.r_[X[:21].ravel(),V.ravel()]
 def eval(z,temperature,goal):
  x=z[:n].reshape(21,4);v=z[n:].reshape(L,5)
  xn=np.linalg.norm(x,axis=1)[:,None];vn=np.linalg.norm(v,axis=1)[:,None]
  XX=x/xn;VV=v/vn
  H=np.column_stack([np.vstack([XX,[0,0,0,1]]),np.ones(22)])
  margin=YY*(VV@H.T)
  E=(goal-margin)/temperature
  # smooth hinge, gradually enforcing every constraint
  val=temperature*np.logaddexp(0,E).sum()
  dM=-1/(1+np.exp(-np.clip(E,-80,80)))*YY
  gx=(dM.T@VV)[:21,:4];gv=dM@H
  gx=(gx-XX*np.sum(gx*XX,axis=1)[:,None])/xn
  gv=(gv-VV*np.sum(gv*VV,axis=1)[:,None])/vn
  # mild raw norm regularizer
  a=1e-4
  val+=a*(np.sum((xn-1)**2)+np.sum((vn-1)**2))
  gx+=2*a*(xn-1)*XX;gv+=2*a*(vn-1)*VV
  return val,np.r_[gx.ravel(),gv.ravel()]
 for temp,goal in stages:
  r=minimize(lambda z:eval(z,temp,goal),x0,jac=True,method='L-BFGS-B',options={'maxiter':maxit,'ftol':1e-13,'gtol':1e-10,'maxcor':20})
  x0=r.x
  x=x0[:n].reshape(21,4);v=x0[n:].reshape(L,5)
  X=np.vstack([x/np.linalg.norm(x,axis=1)[:,None],[0,0,0,1]])
  V=v/np.linalg.norm(v,axis=1)[:,None]
  M,refit=fit(X,rows,True)
  print("SOFT",temp,goal,"loss",r.fun,"steps",r.nit,"margin",M.min(),"positive",sum(M>1e-8),flush=True)
  if M.min()>1e-7:return (M.min(),X,refit,M)
 return (M.min(),X,refit,M)

trip=[(i,7+j,14+4*(i+j)%7) for i in range(7) for j in range(7)]
def plane_fit(X,I,J,anchor=False):
 ids=list(I)+list(J); h=np.column_stack([X[ids,:3],1-X[ids,3]])
 y=np.array([1,1,1,-1,-1,-1]);A=np.column_stack([-y[:,None]*h,np.ones(6)])
 r=linprog([0]*4+[-1],A_ub=A,b_ub=np.zeros(6),bounds=[(-1,1)]*4+[(None,None)],method='highs')
 if r.x[-1]<=1e-8:
  best=None
  for k in range(6):
   b=[(-1,1)]*4+[(None,None)]
   s=1 if k%2 else -1;b[k//2]=(s,s)
   t=linprog([0]*4+[-1],A_ub=A,b_ub=np.zeros(6),bounds=b,method='highs')
   if t.success and (best is None or t.x[-1]>best.x[-1]):best=t
  r=best
 return r.x[-1],r.x[:4]
def sphere(p):
 return np.vstack([np.column_stack([2*p,np.sum(p*p,axis=1)-1])/(1+np.sum(p*p,axis=1))[:,None],[0,0,0,1]])
def repair(X,I,J,margin=.0001):
 m,n=plane_fit(X,I,J);print("conflict before",m,n,flush=True)
 p=X[:21,:3]/(1-X[:21,3,None]);N=n[:3];b=n[3]
 for s,K in [(1,I),(-1,J)]:
  for i in K:
   val=s*(np.dot(N,p[i])+b)
   if val<margin:p[i]+=s*(margin-val)*N/np.dot(N,N)
 Z=sphere(p);m,n=plane_fit(Z,I,J);print("conflict repaired",m,flush=True)
 return Z
def bothopt(X,V,rows,pairs,stages,maxit=1800):
 L=len(rows);YY=Y[rows];n=84
 ids=np.array([list(trip[i])+list(trip[j]) for i,j in pairs])
 py=np.array([1.,1.,1.,-1.,-1.,-1.])
 W=np.array([plane_fit(X,trip[i],trip[j])[1] for i,j in pairs])
 x0=np.r_[X[:21].ravel(),V.ravel(),W.ravel()]
 def ev(z,t,g,wt):
  x=z[:n].reshape(21,4);v=z[n:n+5*L].reshape(L,5);w=z[n+5*L:].reshape(len(pairs),4)
  xn=np.linalg.norm(x,axis=1)[:,None];vn=np.linalg.norm(v,axis=1)[:,None];wn=np.linalg.norm(w,axis=1)[:,None]
  XX=x/xn;VV=v/vn;WW=w/wn
  H=np.column_stack([np.vstack([XX,[0,0,0,1]]),np.ones(22)])
  ma=YY*(VV@H.T);e=(g-ma)/t; val=t*np.logaddexp(0,e).sum()
  d=-YY/(1+np.exp(-np.clip(e,-80,80)));gx=(d.T@VV)[:21,:4];gv=d@H
  HP=np.concatenate([XX[ids,:3],1-XX[ids,3,None]],axis=2)
  mb=py[None,:]*np.einsum('ij,ikj->ik',WW,HP)
  e=(g-mb)/t
  val+=wt*t*np.logaddexp(0,e).sum()
  d=-wt*py[None,:]/(1+np.exp(-np.clip(e,-80,80)))
  gw=np.einsum("ik,ikj->ij",d,HP)
  G=np.einsum("ik,ij->ikj",d,WW);G[:,:,3]*=-1
  np.add.at(gx,ids.ravel(),G.reshape(-1,4))
  gx=(gx-XX*np.sum(gx*XX,axis=1)[:,None])/xn
  gv=(gv-VV*np.sum(gv*VV,axis=1)[:,None])/vn
  gw=(gw-WW*np.sum(gw*WW,axis=1)[:,None])/wn
  a=1e-4
  val+=a*(np.sum((xn-1)**2)+np.sum((vn-1)**2)+np.sum((wn-1)**2))
  gx+=2*a*(xn-1)*XX;gv+=2*a*(vn-1)*VV;gw+=2*a*(wn-1)*WW
  return val,np.r_[gx.ravel(),gv.ravel(),gw.ravel()]
 for t,g,wt in stages:
  r=minimize(lambda z:ev(z,t,g,wt),x0,jac=True,method='L-BFGS-B',options={'maxiter':maxit,'ftol':1e-13,'gtol':1e-10,'maxcor':30})
  x0=r.x;X=normX(np.vstack([x0[:n].reshape(21,4),[0,0,0,1]]));M,V=fit(X,rows,True)
  print("JOINT",t,g,wt,"loss",r.fun,"min",M.min(),"pos",sum(M>1e-8),flush=True)
  if M.min()>1e-7:return M,X
 return M,X
XA=np.vstack([XA,[0,0,0,1]]);XB=np.vstack([XB,[0,0,0,1]])
rows=np.array([i for i in range(49) if i!=27])
pairs=[(i,j) for i,j in itertools.combinations(rows,2) if not set(trip[i])&set(trip[j])]
for X,I,J in [(XA,trip[19],trip[29]),(XB,trip[31],trip[5])]:
 for seed in [0,1,2]:
  Z=repair(X,I,J,.0001*(seed+1)) if seed else X
  M,V=fit(Z,rows,True)
  print("start",seed,"pos",sum(M>1e-8),"min",M.min(),flush=True)
  # subset of near-conflicting physical triangle pairs, with wider relevant margin buffer
  if seed==0: PP=[p for p in pairs if plane_fit(Z,trip[p[0]],trip[p[1]])[0]<.025]
  elif seed==1:PP=[p for p in pairs if plane_fit(Z,trip[p[0]],trip[p[1]])[0]<.05]
  else:PP=pairs
  print("aux pairs",len(PP),flush=True)
  ans,XX=bothopt(Z,V,rows,PP,[(.002,.003,.2),(.0006,.001,.3),(.0002,.0005,.4),(.00005,.0002,.4),(.00001,.00005,.3)],1800)
  if ans.min()>1e-7:
   print("W48",json.dumps({"X":XX.tolist(),"rows":rows.tolist(),"M":ans.tolist()}),flush=True);raise SystemExit
