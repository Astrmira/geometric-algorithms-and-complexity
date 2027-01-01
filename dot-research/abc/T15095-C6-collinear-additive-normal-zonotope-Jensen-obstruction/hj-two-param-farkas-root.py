import itertools,numpy as np,json
from scipy.optimize import linprog
from scipy.sparse import csc_matrix,hstack,vstack
from fractions import Fraction as F

def solve(w):
    m=len(w);words=list(itertools.product(range(1,5),repeat=m)); W={s:i for i,s in enumerate(words)}; L=len(words);n=4*L*3
    def vec(r,s,A,D):
      a=np.zeros(n,dtype=int); i=3*((r-1)*L+W[s]);a[i:i+3]=[1,A,D];return a
    eq=[];ub=[]; ei=[];ui=[]
    for T in itertools.product(range(5),repeat=m):
      A=sum(w[i]*t for i,t in enumerate(T) if t); D=sum(w[i] for i,t in enumerate(T) if t==0);v=[]
      for r in range(1,5):
        s=tuple(r if t==0 else t for t in T);u=vec(r,s,A,D);v.append(u)
        for o in words:
          if o!=s:ub.append(vec(r,o,A,D)-u);ui.append((T,r,s,o))
      eq.extend((v[0]-2*v[1]+v[2],v[1]-2*v[2]+v[3]));ei.extend(((T,0),(T,1)))
    U=np.array(ub); E=np.array(eq);a=len(U);b=len(E)
    M=hstack((csc_matrix(U.T),csc_matrix(E.T),csc_matrix(-E.T)),format='csc');M=vstack((M,csc_matrix([np.r_[np.ones(a),np.zeros(2*b)]])),format='csc');rhs=np.r_[np.zeros(n),1.]
    opt=linprog(np.r_[np.zeros(a),np.ones(2*b)],A_eq=M,b_eq=rhs,bounds=(0,None),method='highs');print(w,opt.status,opt.message)
    if not opt.success:return
    y=[F(float(t)).limit_denominator(10000000) for t in opt.x[:a]];z=[F(float(t)).limit_denominator(10000000)-F(float(v)).limit_denominator(10000000) for t,v in zip(opt.x[a:a+b],opt.x[a+b:])]
    s=[F(0) for _ in range(n)]
    for mat,coef in ((U,y),(E,z)):
      for i,t in enumerate(coef):
        if t:
          for j in np.nonzero(mat[i])[0]:s[j]+=t*int(mat[i,j])
    ok=all(t==0 for t in s) and all(t>=0 for t in y) and sum(y)==1
    print('exact',ok,'ineq support',sum(bool(t) for t in y),'eq support',sum(bool(t) for t in z))
    if ok:
      out={'weights':list(w),'inequalities':[{'template':ui[i][0],'r':ui[i][1],'selected':ui[i][2],'outsider':ui[i][3],'coefficient':str(t)} for i,t in enumerate(y) if t], 'equalities':[{'template':ei[i][0],'second_difference':ei[i][1],'coefficient':str(t)} for i,t in enumerate(z) if t], 'negative_target':str(-sum(y))}
      open('/tmp/hj-farkas-'+str(w[0])+'-'+str(w[1])+'.json','w').write(json.dumps(out,indent=2))
      print(json.dumps(out,separators=(',',':')))
for w in [(1,5),(2,3),(1,100),(2,7)]:solve(w)
