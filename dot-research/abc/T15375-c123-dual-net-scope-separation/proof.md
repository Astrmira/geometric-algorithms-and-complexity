# 322. Scoped duality counterexample and exact hereditary caveat

This is a finite-unweighted full-stock statement, **not** a claimed resolution of the stronger hereditary or weighted duality question. It relates to Problem 4.5 of Keller–Smorodinsky, arXiv:2507.07269v2, §4, printed PDF p. 12, which asks whether the existence of linear epsilon-nets in H implies the same in H*. Its surrounding class/range-space context may intend hereditary or all-weight guarantees. Our construction deliberately separates these interpretations. No external-open-problem closure/priority claim is made for Problem 4.5.

We use the already established primary result of Hoshen and Samotij, *Optimal lower bounds for epsilon-nets for lines in the plane*, arXiv:2608.11457v1, https://arxiv.org/html/2608.11457v1, Theorem 1.2 and §4 (Lemma 4.1, Theorem 1.1 deduction). We use their theorem, not claim a new proof of its line lower bound.

A simpler general observation, suggested during internal review, already negates the weak full-unweighted formulation: start with any sequence of hard finite range systems F on point labels X, append each singleton range so that the dual incidence edges corresponding to distinct x∈X are distinct, and append the all-X range. The dual H then has a universal vertex (the all-X range) meeting every H edge, so its full-stock net size is at most one. H* is naturally identified with X, since singleton incidence signatures prevent duplicate vertices under double dualization; it retains every originally hard F range. This elementary padding makes clear why hereditary/all-weight interpretations are essential. The construction below is less artificial: it uses actual planar lines, no universal line, and a constant number of extreme slope classes for the easy full-stock guard. It moreover gives an explicit hard restriction of the same easy-full-stock H.

## 1. Their actual selected geometric line bank

Fix sufficiently small constant gamma>0 as in §4, a growing prime M, even r=2 floor(gamma ln M), n=rM, N=n², H=floor(M/2). Original grid V=[n]². The selected line vertices are indexed by triples

    (h,x,y0) with 1≤h≤H, 1≤x≤n/2, 1≤y0≤M.

The actual line goes through (x,y0) in direction (h,M). Its grid points are exactly

    (x+t h, y0+tM),  t=0,...,r−1,

using M prime and gcd(h,M)=1. Let L be their bank, with L_h each fixed slope class; |L_h|=L0=(n/2)M=N/(2r), and |L|=HL0. The bank is r-uniform, linear, max degree≤H and average H/2. The cited theorem with p=1/2 and epsilon=r/(4N) gives a set P⊂V, |P|=Theta(N), on which the actual restricted line bank requires every epsilon-net to have ≥alpha N/2 labels for an absolute positive alpha. Indeed the proof in §3 gives this event with probability bounded away from zero for independent half-sampling P (upper bound 49/50+o(1) on its complement); the hard conclusion forces |P|≥alpha N/2.

For each p∈P choose one distinct true private line l_p through p and no other P label, not in L. This can be done simultaneously using a common slope outside the finite pair-point slope set and all L slopes. Let S=L∪{l_p:p∈P}. Define G's vertex set to be these actual line labels S, and for each p∈P one range E_p consisting of lines of S incident to p. All E_p are distinct because l_p belongs only to E_p. Thus the dual G* has vertices canonically identified with the actual P labels; its ranges are exactly original line traces L|P and singleton private traces (identical traces may be merged without affecting hitting). Empty traces needn't be hit at any positive threshold.

## 2. Full-stock uniform linear nets in G

At height y0+tM, membership in slope class h is possible exactly for integer X coordinate in

    I_h(t)=[1+t h, n/2+t h].

At t=0 all intervals coincide. For t≥1, the two extreme intervals I_1,I_H overlap or meet with no integer gap since t(H−1)≤(r−1)(M−1)/2<n/2. Their union contains all intermediate I_h. Therefore every point of P lying on some selected original line is hit by the union of the two entire extreme slope classes L_1∪L_H. This guard has size ≤2L0.

Every E_p has at most H+1 labels (one per slope and one private line). For a uniform epsilon threshold on the full S, if epsilon>(H+1)/|S| there is no heavy E_p. If epsilon|S|≤1, all of S costs |S|≤1/epsilon. In the remaining case epsilon|S|>1, every heavy E_p has at least two labels and so includes some original L line; the extreme slope guard hits it. Its cardinality is bounded by

    2L0 ≤ 2(H+1)/H · |S|/(H+1) ≤ 4/epsilon.

Thus every full G in this sequence admits a strong uniform epsilon-net of size at most 4/epsilon for ALL epsilon∈(0,1], with an absolute constant independent of the instance.

But its dual G* has, at epsilon=r/(4N), the cited hard original trace bank, so every net costs ≥alpha N/2=Omega(epsilon^-1 ln(1/epsilon)). Adding singleton private traces does not remove any former requirement. This proves that the class statement "each full unweighted finite H has a uniformly linear epsilon-net for every epsilon" does NOT imply the analogous full-stock uniform bound for H*. Both sides have concrete geometric planar incidence interpretations (on the G side, equivalently planar duality of the finite selected lines and points; all slopes chosen finite). No assertion of hereditary or all-probability linear nets in G follows.

## 3. The construction can explicitly fail the hereditary hypothesis

This is stronger than merely observing that the proof of §2 does not treat restrictions. We can choose the original random P to have the cited hard lower and simultaneously ensure that G has an induced line-label substock with another logarithmic lower.

Let D=floor(r^(1/3)), and let b be an integer Theta(ln D), with sufficiently small fixed coefficient (e.g. b=floor(c ln D) for c>0 small and large D). Fix a single residue y0∈[M]. Restrict original line labels to the rectangular stock

    U_y0={(h,x,y0): 1≤h≤b, 1≤x≤2bD}.

These are among L for all sufficiently large r, since b≪H and 2bD≪n/2. Consider the query point labels

    (X,y0+tM), 1≤t≤D, bD+1≤X≤2bD.

They are actual V grid points since D<r and 2bD≤n. On U_y0 the original incidence edge of any such point is precisely x+t h=X, with one label for each h=1,...,b, hence size b. Their query labels are all distinct and there are bD² of them. Two such lines in the (h,x) plane are either parallel disjoint or meet in at most one point, so this bank is linear. There are |U_y0|=2 b²D labels, total incidence b²D², average degree D/2 and maximum ≤D (one query per t at each label). With independent half-sampling of U_y0, the Hoshen–Samotij Theorem 1.2 applies (K=2) when c is small: 2^-b D/2≫ln(2b²D), sample mean≫1. It yields some actual label substock U'_y0⊂U_y0 of size Theta(b²D) with strong-net lower Omega(b²D) at epsilon'=b/(4|U_y0|), i.e. Omega(epsilon'^-1 ln(1/epsilon')). This is a purely finite labeled line substock; no extra points are needed for the argument.

For each fixed y0, the probability under the independent half-sampling P of the original grid V that **all** bD² designated query point labels lie in P is q=2^(-bD²). Distinct y0 groups use disjoint original grid labels (their second coordinates have distinct residues modulo M in the convention 1..M), so these all-retained events are independent. Since bD²=O(r^(2/3) ln r)=o(r), while ln M=Theta(r), we have Mq→infinity. The probability no group is retained is ≤exp(-Mq)=o(1). Combine this with the original hard-P event of probability bounded away from zero in §1, by the union-bound intersection inequality. For every sufficiently large M there exists an original P satisfying BOTH.

Fix one such y0 and the hard substock U'_y0 given above. On this vertex restriction of G, every designated query point is a genuine range E_p because it was retained in P; its incidence on U'_y0 is exactly the rectangular line trace. The private lines are not in the chosen substock, and additional ranges cannot weaken a net lower. Therefore G itself, on this induced vertex restriction, has a logarithmically superlinear strong-net lower. This proves that these examples can be chosen to fail hereditary linear nets. In particular they do not give the stronger duality counterexample one would need if Problem 4.5 were intended to quantify over all finite restrictions or arbitrary probability measures.

## 4. Provenance and boundary

The two asymptotic lower bounds here are direct applications of the cited HS theorem to explicitly verified line banks; the new point is the extreme-slope full-stock guard and the independent many-residue argument exhibiting the exact difference from hereditary behavior. The construction is a scoped candidate relevant to printed Problem 4.5, not a ledgered external resolution. It has no direct unrestricted 3D ordinary ball consequence (the line bank is planar straight-line traces), and does not settle original C1/C2.

Native finite replay checks the original prime grid exact line incidences and extreme-slope covering, the rectangular bank incidence/linearity/degree bounds over several parameters and actual coordinate inclusion, plus disjoint residue labels. Asymptotic hardness uses the published theorem, not empirical toys.
