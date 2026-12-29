import sympy as S,json
t,s=S.symbols('t s')
P=t**3+t;D=s**2+s
# Persistent cubic triple but exact convex-combination row removable.
f=[0,(P+D)/2,P+D];assert S.expand(2*f[1]-f[0]-f[2])==0
assert S.gcd(P+D,(P+D)/2)==P+D or S.expand(2*S.gcd(P+D,(P+D)/2)-(P+D))==0 or S.degree(S.gcd(P+D,(P+D)/2),t)==3
assert len({S.expand(z.subs(t,0)) if hasattr(z,'subs') else S.Integer(z) for z in f})==3
# Nonproportional cubic and quadratic pair cannot retain common curve in this exact control.
A=t**3+t-s**2;B=t*t+t-s
r=S.resultant(A,B,t);assert r!=0 and S.Poly(r,s).degree()<=9
assert S.gcd(A,B)==1
# Persistent quadratic-only triple and no affine relation of the old profiles.
Q=[S.Integer(0),t,t*t];d=[S.Integer(0),-s,-s*s]
assert all((q+x).subs(t,s)==0 for q,x in zip(Q,d))
assert S.Poly(Q[2]-Q[0],t).degree()==2 and S.Poly(Q[1]-Q[0],t).degree()==1
assert S.expand(S.gcd(t-s,t*t-s*s)**2-(t-s)**2)==0
# Degree multiplication independent direct composition examples.
degree=[]
for g in [s,s+s*s,s**3-s+1,1/s,(s*s+1)/(s-1)]:
 q=S.cancel((t**3+t).subs(t,g));n,dn=S.fraction(q)
 n0,d0=S.fraction(S.cancel(g)); dg=max(S.degree(n0,s),S.degree(d0,s))
 out=max(S.degree(n,s),S.degree(dn,s));assert out==3*dg
 degree.append([str(g),int(dg),int(out)])
print(json.dumps({'persistent_cubic_convex_combination':True,'persistent_quadratic_only':True,'nonproportional_resultant':str(S.expand(r)),'composition_degrees':degree},indent=2))
