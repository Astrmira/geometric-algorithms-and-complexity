# A5 higher dimension savings: an exact grouped threshold and a sharp general growing-saving leading law

In the sharp unit-sphere complete multipartite association model, take c≥2 dominant parts of equal size M=K+h, with integer h≥1 and one smaller part of size K. Define δ=1/(2M−1), a=(M−1)δ, b=Mδ. All vectors are actual unit vectors; distinct vectors in one part have dot ≤a, vectors in different parts have dot ≥b. The dominant parts force the rigid dimension d₀=1+c(M−1). We ask for total dimension at most d₀+K−1−r, i.e. at least r free dimensions saved below the naïve K−1, with 1≤r≤K−1. Put α=c h²/K. This is an ordinary geometric representation problem, not a complexity-class algorithm claim.

The earlier A5-all-fixed-gaps-first-saving-exact result gave the exact asymptotic unrestricted r=1 threshold α_1=h+4+2sqrt(2h+4) for fixed h as K→∞. Here we prove:

1. **Unrestricted finite lower:** every actual r-saving realization has α>4r−h/2.
2. **Grouped T=r+1 exact fixed-(h,r) threshold:** if exactly T specified smaller labels have one common free vector and all other smaller labels have zero old-height increment, the asymptotic least α is
       α_T = h+2T+2sqrt(T(T+h)).
   The upper is a genuine construction, so it also bounds unrestricted r-saving limsup from above. No grouped assumption is needed for the general finite lower.
3. **Unrestricted sharp growing-saving law:** for fixed h, if r=r(K)→∞ with r=o(K^(2/3)), the least feasible c_min(K,h,r) satisfies
       c_min(K,h,r) h² /(4Kr) → 1.
   Along sequences where T=r+1 divides M, this extends to r=o(K). Also in sequential limits (fixed r first as K→∞, then r→∞), upper and lower normalized by 4r converge to 1, whether or not a fixed-r unrestricted limit exists.
4. For each fixed r≥2, the unrestricted fixed-r asymptotic lower limit is strictly larger than α_1 (the first saving). We do NOT prove the full fixed-r unrestricted constant equals α_T.

## 1. Rigid decomposition and exact free inequalities

As in the prior first-saving proof, each dominant part average has squared norm at most a+b/M=b, while cross-part average dot is at least b. Cauchy forces all those averages to coincide in sqrt(b)e, with norm sqrt(b), exact equality of their in-part distinct dots a and across-part dots b. Each dominant part's contrasts f_j form a regular M-vertex simplex of norm² a, mutual dot −δ, sum zero; distinct contrast spaces are orthogonal. Their total forced dimension is d₀.

Write each smaller vector as

    y_i=(sqrt(b)+s_i)e+W_i+z_i,

where W_i belongs to the old contrast spaces, z_i to the free orthogonal space, and s_i≥0 by its averaged cross-part dot constraints. Write S=Σs_i. In a dominant contrast simplex the scores W_i·f_j sum to zero and each is at least −sqrt(b)s_i. Adding sqrt(b)s_i makes them all nonnegative with sum M sqrt(b)s_i. The simplex frame identity Σ f_j f_j^T=b I then gives cross product of two old contrasts ≥−M s_i s_j per dominant part. Therefore with C=cM−1, the true free vectors obey

    z_i·z_j ≤ −δ−sqrt(b)(s_i+s_j)+C s_i s_j      (i≠j),
    ||z_i||² ≤ a−2sqrt(b)s_i−s_i²,
    ||zbar||² ≤ hδ/K−2sqrt(b)S/K.

The mean bound follows from the full smaller-part mean squared norm ≤a+b/K, subtracting its e coordinate squared and old contrast norm squared. In particular 0≤θ=2sqrt(b)S/(hδ)≤1.

## 2. Any r-dimensional affine kernel forces a low-height comparison

If at least r free dimensions are saved, the K×(free dimension plus 1) affine coordinate matrix of the free z_i has coefficient kernel

    E={x∈R^K : Σ x_i=0, Σ x_i z_i=0}

of dimension at least r. Force the coordinates of the r−1 largest heights s_i to be zero (ties arbitrary). These are at most r−1 homogeneous linear conditions on E, so a nonzero remaining x exists. Its positive and negative supports are disjoint nonempty sets P,N; normalize each to sum-one nonnegative probability weights. Their free barycenter is one common z*. Let u,v denote their weighted mean heights, renamed so 0<u≤v. Their strict positivity follows from the cross free dot upper bound: if one is zero the average cross-free dot ||z*||² would be strictly negative. Thus S>0 and θ>0. Put

    p=u/S, q=v/S, A=αθ²/4, z=||z*||²/(Kδ).

Every one of the r−1 excluded largest heights is at least the largest height remaining in P or N, hence at least v. Unweighted sums on P,N are at least u,v. Since these sets and the excluded labels are disjoint,

    S ≥ u+r v,     0<p≤q,      p+r q≤1,      q<1/r.

This is a new constraint on the SAME actual higher-dimensional kernel, not an assumption on support concentration. In particular it is valid for arbitrary geometry of the smaller part's contrasts and any affine dependence after the exclusion.

The cross free inequality averaged over P×N (never a self row) gives

    0≤z≤Apq

by dropping negative terms and replacing C≤cM. Independently compare each free vector z_i to z*: use the N barycenter on P labels and the P barycenter on all others. Again no self row occurs. Let S_P=Σ_{i∈P} s_i≤S−v. Summing the exact cross upper bounds, dropping only the negative height terms, gives

    K zbar·z* ≤ −Kδ + cM [v S_P + u(S−S_P)]
              ≤ −Kδ + cM S² q(1−q+p).

By Cauchy's lower bound zbar·z*≥−||zbar||||z*|| and the mean norm bound, divide by Kδ to obtain

    1 ≤ A q(1−q+p)+sqrt(h z(1−θ)).

These are finite inequalities, independent of the asymptotic fixed-h arguments needed for the prior sharper r=1 constant.

Since p≤q<1/r, A>0, and z≤A/r², we obtain the *strict* bound

    r < αθ²/4 + (sqrt(hα)/2) θ sqrt(1−θ).

Complete the square. Put E₀=α(1−θ²)/4≥0. The right side equals

    α/4 − E₀ + [sqrt h θ/sqrt(1+θ)] sqrt(E₀)
      ≤ α/4 + hθ²/[4(1+θ)]
      ≤ α/4 + h/8.

The last scalar inequality holds for 0≤θ≤1. Hence α>4r−h/2. This holds for all integers K,h,r in the stated finite model, including tied heights and arbitrarily concentrated contrast scores. It is not a claimed better single-saving constant when 4r−h/2 is weaker than the known α_1.

## 3. A natural grouped r-saving subfamily: exact lower

Let T=r+1≥2, K−T≥2. Suppose T specified smaller labels share exactly one actual free vector z_* of squared norm Z. All remaining smaller labels are required to have s_i=0; then their old contrast scores are zero (nonnegative entries summing zero), so W_i=0. This is an explicit model restriction for the following fixed-r exact lower, not a claim about all r-saving realizations.

The mean of the T full special vectors has squared norm at most a+b/T. Removing its e coordinate and old contrast mean gives

    Z ≤ a+b/T−b = b/T−δ < b/T.

For special pair i≠j, its common free dot is Z. Dropping negative terms in the actual pair inequality gives Z≤C s_i s_j. Among these T heights with total S, the minimum product of a distinct pair is at most their average pair product, which is at most (S/T)² by Cauchy. Thus Z≤cM(S/T)².

For any of the N=K−T other labels, its free vector is of norm² a and its dot to z_* is at most −δ−sqrt(b)s_max where s_max is the largest special height. The remaining free mean has squared norm at most

    [a−(N−1)δ]/N = (h+T)δ/N

by their internal free dot constraints. Cauchy applied between that mean and z_* therefore gives

    Z ≥ N(δ+sqrt(b)s_max)²/[(h+T)δ].

In particular Z>0. With α,θ as above, z=Z/(Kδ), ρ=M/K and s_max≥S/T, the three finite inequalities imply

    (1−T/K) (1+hθ/(2T))²/(h+T) ≤ z
    z≤min(αθ²/(4T²), ρ/T).

For fixed h,T and K→∞ along any bounded α subsequence, take a further subsequence to have θ converge (it cannot converge to zero because the lower z tends to 1/(h+T)>0 while the upper αθ²/(4T²) would vanish). The limiting bound is

    (1+hθ/(2T))²/(h+T) ≤ z ≤ min(αθ²/(4T²), 1/T).

The latter cap implies θ≤θ_T=2/[sqrt(1+h/T)+1]. The former then requires

    α ≥ (2T/θ+h)²/(h+T) ≥ (2T/θ_T+h)²/(h+T)
      = T [sqrt(1+h/T)+1]²
      = h+2T+2sqrt(T(T+h)).

This proves the exact candidate asymptotic lower within the grouped/zero-height remainder restriction.

## 4. Parity-balanced actual Euclidean construction

The matching construction handles arbitrary M, even when not divisible by T, and later permits T growing with K. Assume T≤M and K−T≥2. Divide each old M-simplex's vertices into T disjoint bins of balanced sizes n_j∈{floor(M/T),ceil(M/T)}. All special labels have the same height s>0. Label j has old score sqrt(b)s(M/n_j−1) on its designated bin and −sqrt(b)s on all other old vertices. Scores sum zero, satisfy all lower bounds, and define a unique actual contrast in the old simplex span via its tight frame. Its norm² in that old part is M(M/n_j−1)s². Different special labels' positive shifted score arrays have disjoint support, so their old contrast dot is exactly −M s².

Choose c a multiple of T, cycling bin assignments so each special label sees every bin size equally often. Then all special labels have the same total old contrast norm² cM κ_{M,T} s², where

    κ_{M,T}+1 = (M/T) Σ_{j=1}^T 1/n_j,

and every special pair has old dot −cM s². For fixed T, κ_{M,T}→T−1. These actual old contrast vectors lie in the already forced span, whose different simplex subspaces are mutually orthogonal.

Give all T special labels the same free vector sqrt(Z)g for one unit free direction g and impose their exact unit-norm equality

    Z=a−2sqrt(b)s−[1+cM κ_{M,T}] s².

Their within-part dot constraints reduce to Z≤−δ−2sqrt(b)s+(cM−1)s². We may impose this with equality by choosing

    s²=b/[cM(κ_{M,T}+1)]=δ/[c(κ_{M,T}+1)],
    x=sqrt(b)s/δ = sqrt[M/(c(κ_{M,T}+1))].

The exact Z is then

    Z/δ = M/(κ_{M,T}+1)−1−2x−x²/M.                (Z)

For each of the remaining N=K−T labels take height and old contrast zero, free g coordinate −v₀ where v₀=(δ+sqrt(b)s)/sqrt Z, and in g-perpendicular dimension N−1 take a centered regular N-vertex simplex of norm² a−v₀². Every full vector is then exactly unit. Its dot with every special label is a, and two remaining labels have free dot (N v₀²−a)/(N−1), so all their in-part dots are permitted iff

    Z/δ≥(K−T)(1+x)²/(h+T).                          (R)

If (R) holds, Z>0 and the prescribed perpendicular simplex has nonnegative squared radius when (h+T)δ/(K−T)≤a (true for all sufficiently large K in our regimes). Cross inequalities to old labels follow by the old score bounds. New free dimension is 1+(N−1)=K−T=K−1−r, exactly the allowed saving. Distinctness holds because the special old score arrays differ strictly and remaining simplex vectors have positive radius in the large-K regimes. Thus this is a genuine realization, not just a free Gram feasibility relaxation.

For fixed h,T and any α>α_T, choose c multiples of T with c h²/K→α. From the exact pair equality choice, x→h/sqrt(αT), θ=(2T/h)x→2sqrt(T/α)<θ_T. Equation (Z) divided by K tends to 1/T, whereas (R)'s right side divided by K tends to (1+hθ/(2T))²/(h+T)<1/T. The strict gap then holds in the actual finite geometry for all sufficiently large K. This proves the matching grouped threshold, and the unrestricted r-saving upper limsup.

## 5. Growing savings: genuine joint accuracy of the constant 4

Fix h, let T=r+1→∞ with T=o(K^(2/3)), and choose any fixed ε>0. Take c the least multiple of T not below (4+ε)TK/h². Then

    c h²/K ≤ (4+ε)T+Th²/K,
    x ≤ h/(T sqrt(4+ε)) * sqrt(M/K)

because κ+1≥T by the harmonic mean. Define θ₀=2/sqrt(4+ε)<1.

We need a quantitative bin nondivisibility bound. Set n̄=M/T and write n_j=n̄+e_j, |e_j|≤1, Σe_j=0. For n̄≥2,

    1/(n̄+e_j)=1/n̄−e_j/n̄²+e_j²/[n̄²(n̄+e_j)].

Summing gives κ+1 = n̄ Σ1/n_j ≤ T[1+1/(n̄(n̄−1))]≤T(1+2T²/M²). Hence

    M/(κ+1) ≥ M/T − 2T/M.

The relation (R) minus (Z) can now be tested exactly by taking the lower bound for their gap:

    Z/δ − (K−T)(1+x)²/(h+T)
       ≥ h M/[T(h+T)] − 2T/M − 2x − x²/M
          − (K−T)(2x+x²)/(h+T).                  (D)

The leading positive term D₀=hM/[T(h+T)] comes from the exact identity M/T−1−(K−T)/(h+T)=D₀.

The ratio of (K−T)2x/(h+T) to D₀ is at most θ₀ sqrt(M/K) (K−T)/M, tending to θ₀<1. The ratio of (K−T)x²/(h+T) to D₀ is O_h(1/T), tending to zero. The ratios 2x/D₀ and (x²/M)/D₀ are O_h(T/K) and smaller. The bin imbalance ratio is (2T/M)/D₀=O_h(T³/K²), tending to zero by the stated regime. Thus (D) is strictly positive for all sufficiently large K along any such sequence; the exact physical construction works. If T divides M, κ+1=T exactly and the bin term is absent, so the same proof requires only T=o(K).

Together with the unrestricted finite lower of Section 2, for r→∞, T=r+1, we get

    4r−h/2 < c_min h²/K ≤ (4+ε)(r+1)+(r+1)h²/K.

After dividing by 4r and taking limits, and then letting ε↓0, the normalized unrestricted threshold converges to 1 in both growing regimes. This is a true joint r,K result under the stated nondivisibility/size condition, not merely a sequential fixed-r asymptotic.

## 6. First-saving strict separation for every higher fixed saving

The earlier full fixed-h one-saving proof established that at its limiting threshold α_1 the necessary inequalities F1,F∞ can both hold only at the exact tuple p=q=1/2, θ=θ_h, and atomic mass σ=1 (see A5-all-fixed-gaps-first-saving-exact, Sections 3–5). For any higher saving r≥2, choose the affine dependence excluding the top r−1 heights as in Section 2. It satisfies p+r q≤1 and therefore p+2q≤1 for every K. If a sequence of such realizations with fixed h and r≥2 had c h²/K→α_1, the earlier compact subsequence/atomic-mass extraction applies unchanged to these chosen dependences. Its limiting necessary inequalities at α_1 force p=q=1/2, contradicting p+2q≤1. The earlier unrestricted r=1 lower already excludes smaller limiting α. Consequently the infimum fixed-r liminf is strictly above α_1 (nonquantitative here), even if r itself varies with K as long as r≥2. This uses the proved uniqueness of the limiting one-saving envelope maximizer, not an empirical stability estimate.

The general lower and joint leading law are independent of this strict-separation argument. For fixed r≥2, an exact unrestricted threshold and the possibility of improving on the grouped α_T by spreading heights among other labels remain open. Cases r comparable to K without the stated growth control are also not settled.