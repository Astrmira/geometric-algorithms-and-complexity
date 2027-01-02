# Genuine tight count stocks refute generic coefficient-rank and ideal-height upper-to-lower bridges

**Theorem.** For every k≥1 and m≥2 there is a genuine strict additive rank stock X with n=m k³ labels, whose complete feasible count body is exactly

K_X=[0,mk]×[0,k]×[0,k]∩Z³,

so |D_X⁺|=n. Nevertheless its direct positive compatible-copy coefficient map (even using an independent scalar for every individual role copy) has Jacobian rank everywhere at most

q(k,m)=k³+2[(k+1)²−1]+(m−2)[2((k+1)²−1)−k]
      =k³+(2m−2)k²+(3m−2)k.

Its positive-coefficient ideal over C also has height at most q(k,m). In particular for k=4,m=2 this is a true 128-root stock with coefficient Jacobian rank and ideal height at most 112, strictly below n. Taking m=k→∞ makes q/n→0, indeed q(k,k)/(k⁴)=3/k+1/k²−2/k³.

This rigorously falsifies the previous direct global independent-copy generic rank≥n conjecture, its stronger single-root weight rank conjecture, the grouped-lex leader rank sufficient conjecture (which would imply independent-copy rank), and the recent ideal-height=n conjecture. It also rules out any universal strictly positive constant lower fraction of n for the rank or height. The exact original root count-body inequality is NOT falsified; these stocks attain equality. The proven two-median-role single-root rank theorem is in its narrower scope and is not contradicted (these children use all three median roles for k≥2). All transfer matrix and other algebraic *identities* remain valid.

## 1. Genuine complete k×k×k child stock

Use stage coordinate vector s=(a,−c,−b) with c=a−b, hence s0+s1+s2=0. The three orders σ_r increase in s_r. Let

d0=(1,1,−2), d1=(−2,1,1), d2=(1,−2,1).

For each integer tuple (i,j,l) in {0,...,k−1}³, set
s(i,j,l)=i M² d0 + j M d1 + l d2,
where M=10(k+1), and take its actual planar coordinates (a,b)=(s0,−s2).

For any distinct two triples compare them in ordinary lexicographic order (first i, then j, then l). At the first differing digit r=0,1,2, every sign of their three stage coordinate differences equals the corresponding sign in d_r (for the earlier-to-later orientation), since its leading magnitude is at least M², M or one and the remaining terms have strictly smaller magnitudes (M²>2(k−1)M+2(k−1) and M>2(k−1)). Each d_r gives positive difference in stages r and r+1 and negative difference in the third. Thus all three stage orders are strict and every pair has exactly one same-role compatibility, namely the first differing digit r. In the actual maxdiff-class notation C[v,w] this is the median role. More precisely a forward first difference r yields forbidden class r+1 (mod 3) and the reverse forbidden class r+2, by checking signs of da,db,da−db. Hence the three-level lex blocks are genuine two-way modules at their successive levels, with uniform cross classes in both directions.

Every same-role r chain must have its earlier digits fixed (otherwise some pair has different first differing digit) and all its r-th digits distinct (otherwise a pair differs later), so its length is ≤k. This bounds each coordinate of the entire count body by k, including zero-coordinate tuples.

For the matching lower witness, consider at the bottom the k-root chain of role 2 (vary l). Select all k singleton roots with one role-2 copy each; the first/last roots can also supply the other two roles one each, since the earlier-to-later forbidden role and its reverse are distinct. Thus this bottom block realizes (1,1,k), and its max chain bounds show the full downward box. At the next level, vary j across k child blocks with median role 1. Each has box (1,1,k). Select all, supply one role-1 copy from each, use the first block to supply role 0=1 and last to supply role 2=k (these are respectively the nonforbidden endpoint roles). This realizes (1,k,k). At the top, vary i across k such blocks with median role 0; select all, supply one role-0 count per block, first block role 2=k and last block role 1=k. Realizes (k,k,k). The exact two-way substitution means these macro count choices are witnessed by actual compatible inner-root copy sets: compatibility within each child is realized by its box witnesses, and its permitted role mask automatically satisfies every uniform cross-child class. For k=1 the single root has all three copies. Therefore the complete count body of this genuine k³-root child is exactly [0,k]³∩Z³.

## 2. Outer macro chain of m child modules

Take m translated copies of the same child stock. In stage coordinates move the h-th copy by h L d0 for h=0,...,m−1, where L=100 k M². Its inner coordinate spread is smaller than L in every stage. Thus all coordinates remain strict and every earlier-to-later cross-module pair has signs of d0, median role 0, outgoing forbidden role 1 from the earlier module, and forbidden role 2 from the later module. Within each child nothing changes. The explicit planar coordinates are (a,b)=(s0,−s2). Consequently these are genuine two-way modules of the actual stock, not abstract block class labels.

Role 0 chains can concatenate across the m modules, length at most mk. Role 1 or 2 chains cannot combine labels from different modules, each bound k. Select all the modules: each supplies k role-0 copies, the first supplies k role-2 copies, the last k role-1 copies, all as allowed by the two-way masks and their complete child boxes. This attains (mk,k,k). Every count vector below it is feasible by downwardness, and the chain bounds exclude all larger ones. Hence K_X is the full box stated at the outset; |D_X⁺|=mk³=n exactly.

The explicit integer coordinates may be additionally perturbed rationally within the open strict-rank neighborhood to avoid every three-point collinearity determinant, then scaled by a common denominator. All class, coefficient-polynomial and count statements depend only on the strict projection orders/all preserved pair classes, so they survive a general-position realization if desired.

## 3. Exact compatible-copy polynomial composition

Give each actual root-role copy its own independent symbolic weight; no weights are identified between modules. For child module v let G_v(z0,z1,z2) be its complete compatible-copy generating polynomial INCLUDING the empty clique's constant 1. Its coefficients are polynomials in that child module's copy weights. Let F_v⁺ be its strictly positive degree part, of exactly k³ coefficient positions by the child box equality.

In the parent every compatible copy set has a unique set S of modules with nonempty internal selections. If S consists of a single module v, the generating contribution is exactly G_v−1. If |S|≥2, the first selected module must avoid role 1 everywhere; the last must avoid role 2 everywhere; any strictly intermediate selected module must avoid both. This follows from the uniform cross-child classes already proved. Conversely any nonempty compatible internal selections with those precise masks combine to a valid global clique. Thus for S sorted in increasing module index, first a and last b, |S|≥2, its contribution is exactly

(G_a|_{z1=0}−1) · (G_b|_{z2=0}−1) · ∏_{v∈S\{a,b}} (G_v|_{z1=z2=0}−1).

These products count every compatible clique once, because S and all its nonempty internal copy sets are determined by that clique. Empty-module choices are excluded by the subtraction of 1; restrictions set variables z, not copy weights, to zero, eliminating precisely the forbidden roles. No overcount or loss of cliques arises. Sum all singleton and larger-module contributions and the constant 1 for the complete parent polynomial.

In particular the parent positive-degree coefficient vector depends only on the following intermediate polynomial parameters:

* The k³ coefficients u_α = Σ_v f^v_α for all positive α∈{1,...,k}³, where f^v_α is the positive coefficient of child v. Every full-positive child clique can occur only in a singleton module contribution; hence these same-degree coefficients add and never occur individually in any mixed term.
* For the first macro module, all nonconstant coefficients of its z1=0 face polynomial; for the last, all nonconstant coefficients of its z2=0 face polynomial. Each face has at most (k+1)²−1 such degree positions (indeed all are available).
* For each nonendpoint module, the union of those two sets of proper-face nonconstant coefficients. Their intersection is the common role-0 axis with k nonconstant positions; hence at most 2((k+1)²−1)−k parameters. The z1=z2=0 axis terms needed for intermediate selected modules are already contained in these data.

The mixed positive coefficient contribution is an ordinary polynomial in these face parameters by multiplication and extraction of positive degrees. The singleton contribution is exactly the u_α. This proves a factorization of the **entire** parent positive coefficient map through q(k,m) polynomial parameter coordinates. It uses actual polynomial identities, not merely equality of count supports or their sizes.

## 4. Rank and ideal-height obstruction

The chain rule for the polynomial factorization gives rank of the parent positive coefficient Jacobian ≤q(k,m) at every weight evaluation, even in the independent 3n-copy-variable model. Specializing to one variable per root cannot increase this upper bound. For k=4,m=2 the intermediate vector has 64 summed positive-child coefficients and 24+24 nonconstant face coefficients, total 112<128. Thus generic rank below n is not a numerical phenomenon or a failed leader search. The previously proposed lex incidence criterion implies rank≥n when it succeeds, so for this stock no priority order (not only the 64 grouped ones) can attain that incidence rank.

Let I be the polynomial ideal in C[all copy weights] generated by all nonzero positive parent coefficient polynomials. Let J0 be the ideal generated by the q intermediate parameter polynomials just enumerated. Because the mixed terms have no constant term in these nonconstant face coefficients, each output polynomial belongs to J0 (it is a u_α plus mixed products, or just mixed products). J0 is proper because all its generators vanish at all copy weights zero. Therefore I⊂J0 and by Krull's height theorem

height(I) ≤ height(J0) ≤ q(k,m).

For k=4,m=2 this is strictly less than n, disproving height(I)=n as well. For the asymptotic family m=k, q/n=3/k+1/k²−2/k³→0. No lower bound rank≥c n or height≥c n with fixed c>0 can hold for this unmodified direct coefficient map over all actual stocks.

The cause is transparent: a large child's k³ positive degree functions are isolated in singleton-module contributions and enter the parent only via same-degree sums of these functions. The between-module interactions can inspect only the child proper-face coefficient data, of order k² per child. This is a genuine loss of algebraic identifiability even when the *count body itself* attains the desired exact lower equality. A future module-resolved rank method would require a different connection to the actual single D⁺; simply adding separate module coefficient outputs would enlarge the output coordinate space and would not prove the original bound.

## 5. Replay

Run node check.js and compare JSON to control.json. The checker independently generates the actual additive coordinates of the k³ modules and all cross/internal classes, computes all exact positive coefficient supports and proper-face coefficient supports using the previously proved stage-chain trace recurrence, and compares the actual parent coefficients (modulo prime 1000003 at nonzero independent copy weights) against the full explicit selected-module product decomposition just proved, including all separate nonempty subsets. Tested (k,m)=(1,2),(2,2),(3,2),(4,2),(2,3),(3,3),(3,4). The 128-root k4,m2 bank's explicit coordinates are retained. The recurrence is capped by the analytic maximum chain lengths, while the checker confirms all those maxima and the full positive box sizes. The rank/height bound itself is the exact polynomial parameter factorization proof and does not depend on a sampled Jacobian rank.
