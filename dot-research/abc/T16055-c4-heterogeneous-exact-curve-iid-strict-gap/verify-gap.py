from fractions import Fraction as Q
import json
def check():
 n=0;mins={}
 for d in range(2,18):
  cs=Q(1,2**(d-1));ratio_min=Q(1)
  for j in range(1,100):
   C=cs*Q(j,100);F=C/(1+C/cs);a=F/cs;b=1-2*a
   K=d*(2+C/cs);H=1/cs+4*K/C;eta=a*b/16
   tau=min(eta/H,F*b/32,b*F*F/(128*d*K))
   assert tau>0 and H*tau<=eta and 2*tau<=F*b/16
   assert (a+eta)**2*2*cs/(F*(1-b/16))<=(1-b)*(1+b/16)**2/(1-b/16)<=1-b/2
   assert 32*K*(d-1)*tau/(b*F)<=F/4
   assert 0<cs*tau<F
   for x in range(101):
    q=Q(x,100);assert q**d+(1-q)**d>=cs
    n+=1
   ratio_min=min(ratio_min,cs*tau/F)
  mins[str(d)]=str(ratio_min)
 return {'aspect_constants':16*99,'iid_monochrome_probability_controls':n,'min_relative_gaps_on_grid':mins}
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
