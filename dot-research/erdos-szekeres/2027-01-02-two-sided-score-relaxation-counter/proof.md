# Two-sided independent cup/cap score relaxation fails even at minimum cost one

The forward row proof defines e_i as the maximum score of an increasing vertex sequence ending at i, with score equal to its number of edges minus the costs of its internal slope-descent vertices. Define a dual f_i as the maximum score of an increasing vertex sequence starting at i, with score equal to its number of edges minus the costs of its internal slope-ascent vertices. Singletons have zero score. Every actual legal table has e_i<=E_i and f_i<=F_i by splitting into cup and cap segments respectively and telescoping the legal endpoint inequalities. Hence its D is at least
[
D_{rel}=\max(0,\max_i(e_i+f_i-t_i)).
]
A natural possible improvement over the successful min-cost-two one-sided argument would be to prove the full weighted bound with this stronger two-sided lower bound on D alone. The following two exact real GP/no-four-cap examples refute that relaxation.

1. Five points x=0,...,4, y=(35894,44460,64888,478,87904), t=(0,1,4,1,0). The exact scores are e=(0,1,2,1,2), f=(2,2,1,1,0). Thus D_rel=2, yet W=49/16>3. The actual minimum fully legal D is 3.
2. Seven points x=0,...,6, y=(14637,27430,2806,91728,16767,16294,50714), t=(1,1,1,2,1,1,1). Exact scores e=(0,1,1,2,2,2,3), f=(3,2,2,1,1,1,0) give D_rel=2, again W=13/4>3, while the full minimum legal D is 3. This second example has all costs at least one.

The replay computes each score by exact edge-state dynamic programming (append to a longest weighted path, paying the cost at the turning vertex iff the specified slope transition occurs), verifies strict GP and maximum actual cap rank at most two, and independently recomputes the full legal minimum D from U+C-1. No randomized search premise is needed.

Thus incorporating both independent one-sided path-score bounds is still insufficient for a universal min-cost-one proof; the full paired endpoint interaction or other global constraints matter. This does not refute the original weighted claim nor the min-cost-one full legal inequality.
