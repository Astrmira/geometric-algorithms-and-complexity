from fractions import Fraction as F
p=F(13,25);r=F(477,500);delta=2*p*(1-p)*(1-r)
kap=F(25993,46875); lower=kap-5*delta
assert delta==F('0.0229632')
assert lower > F('0.4397') > F(1,3)
print('pairing success lower',lower,'strict improvement over blind',lower-F(1,3))
