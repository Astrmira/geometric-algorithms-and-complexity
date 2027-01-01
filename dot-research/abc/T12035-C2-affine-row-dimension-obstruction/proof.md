# C1/C2: near-linear piecewise-affine row complexity obstruction to the line-prefix grid in true R³ balls

This isolates and makes quantitative a natural attempted three-dimensional downgrade of the Hoshen–Samotij line-prefix bank used by main Chapter 10. It is a finite **stock-dependent** obstruction, uniform over arbitrary affine row locations, lengths, orientations, sphere centers and radii. In this model it already holds for the underlying line incidence, without any prefix refinements, and remains for the random retained half-grid used for logarithmic hardness. Conversely a clean exact rational R⁴ model realizes arbitrary true line strips on affine data rows with no limiting argument. The fourth coordinate supplies exactly the missing quadratic degree of freedom in this model. We do not claim obstruction for arbitrary nonlinear embeddings or solve free C2.

## 1. A six-query rank obstruction, uniform even under vanishing row scales

Take three distinct real row parameters \(x_i∈[0,1]\), i=0,1,2, pairwise separated by at least 1/4. Their three physical straight rows in R³ are arbitrary affine maps
\[
                    P_i(y)=a_i+y v_i,\qquad v_i\ne0.
\]
The line-strip query in normalized coordinates has row center \(b x_i+c\). Fix any b₀,c₀∈R and any s>0. Use the following six query parameter pairs:
\[
  (b,c)=(b_0,c_0)+s(\beta,\gamma),\qquad
  (\beta,\gamma)∈\mathcal T=\{(0,0),(1,0),(2,0),(0,1),(1,1),(0,2)\}.
\]
Suppose for every pair there is a genuine ball in R³ whose actual intersection with the i-th physical line is a nonempty interval of center μ_i in its y parameter and halfwidth ω_i≥0, such that simultaneously on all three rows
\[
    |\mu_i-(b x_i+c)|≤h,\qquad \omega_i≤h .
                                                                    \tag{1}
\]
(For closed balls a single tangent point is allowed with halfwidth zero.) Then necessarily
\[
                              h/s ≥ 1/4000.                         \tag{2}
\]
In particular exact line-strips with arbitrarily narrow widths on a two-dimensional open query box cannot be embedded in three affine physical rows in R³.

To prove it, let \(l_i=\|v_i\|²>0\), choose the index of smallest l_i as reference, and relabel it 0 (the x_i can be in any order). For an actual center C and radius r, expansion of the **genuine** physical row power yields
\[
 |P_i(y)-C|²-r²
   =l_i y²+2v_i\cdot(a_i-C)y+|a_i-C|²-r² .
\]
Comparison of coefficients in the actual interval gives
\[
 \mu_i=\frac{v_i\cdot(C-a_i)}{l_i},\qquad
       \mu_i²-\omega_i²=\frac{|a_i-C|²-r²}{l_i}.                      \tag{3}
\]
In particular μ_i is an affine function of the three center coordinates. Put \(y_{i0}=b_0x_i+c_0\), \(r_i=l_0/l_i∈(0,1]\), and consider actual query-value functions
\[
 m_i=(\mu_i-y_{i0})/s,\qquad
 z_i=m_i²-(\omega_i/s)²-r_i\bigl(m_0²-(\omega_0/s)²\bigr),\quad i=1,2.
\]
These **five** functions \(1,m_0,m_1,z_1,z_2\) are affine in C. For the z terms, expand, use (3), and subtract the midpoint linear corrections:
\[
 s²z_i=\frac{|a_i-C|²-|a_0-C|²}{l_i}
       -2y_{i0}\mu_i+2r_i y_{00}\mu_0+y_{i0}²-r_i y_{00}² .
\]
The common \(r²\) and \(|C|²\) cancel exactly. No bound on C, r, a_i, v_i, relative row scales or their conditioning has been assumed. The 5-by-6 matrix of these affine functions evaluated at the six actual centers therefore has rank at most four.

Its ideal target values are \(m_i^*=x_i\beta+\gamma\), \(z_i^*=(x_i\beta+\gamma)^2-r_i(x_0\beta+\gamma)^2\). The six query positions constitute an unisolvent evaluation set for all quadratic polynomials in β,γ. Here is an explicit rank stability bound, including arbitrary ratios r_i∈[0,1]. Suppose a combination
\[
              F=A+B m_0^*+D m_1^*+E z_1^*+G z_2^*
\]
has absolute value ≤δ at all six positions. Its constant coefficient has magnitude ≤δ, its linear β,γ coefficients have magnitude ≤4δ, its β²,γ² coefficients magnitude ≤2δ, and its βγ coefficient magnitude ≤4δ. These follow by exact first and second differences along the coordinate axes and the (1,1) position. Write the quadratic part as \(\sum_{i=0}^2 \lambda_i(x_i\beta+\gamma)^2\), with \(\lambda_1=E,\lambda_2=G,\lambda_0=-r_1E-r_2G\). The three moments \(\sum\lambda_i x_i^j\) for j=0,1,2 each have magnitude ≤2δ. Lagrange interpolation at the x_i (separation ≥1/4, values in [0,1]) gives \(|\lambda_i|≤128δ\): the coefficient absolute sum of each cardinal quadratic is at most \(4/(1/4)^2=64\). Thus |E|,|G|≤128δ. From the two linear coefficients \(Bx_0+Dx_1\) and B+D, solve to get |B|≤32δ and |D|≤36δ. Also |A|≤δ. Hence
\[
                           |A|+|B|+|D|+|E|+|G|≤325δ.             \tag{4}
\]

Write e=h/s. If e<1/4000 then e≤1, |m_i−m_i^*|≤e, and |m_i^*|≤2 at all six queries. Consequently
\[
             |z_i-z_i^*|≤(1+r_i)(5e+e²)≤12e .
\]
Take a nonzero dependence among the five actual rows and normalize its coefficients with absolute sum one. The same combination of the five ideal rows has absolute value ≤12e at each of the six positions. By (4), \(1≤3900e<1\), a contradiction. This proves (2), uniformly even if some physical row directions or scales approach degeneracy.

The argument's key centering correction is what makes the bound scale-invariant: error is h/s, not h/s². The ideal quadratic directions are independent modulo the two line coordinates because the three rank-one squares \((x_i\beta+\gamma)^2\) have an exact Vandermonde coefficient basis.

## 2. Consequence for an actual full integer line grid: almost linear piecewise-affine row complexity

Use the source grid of main paper/geometric-transversals/chapters/10-four.tex, blob d94d71f6f0089299f1083c983991a5fa4ecf7450f41cf633ed0c5f3a625dc197, Section "A finite family of lines with many avoidances". Write k≥4 for the number of grid rows, M for the number of columns, and take \(A=\lfloor M/(4k)\rfloor\) slopes (the source exact parameters are powers as below). The underlying lattice incidence is
\[
  (i,j):0≤i<k,\ 0≤j<M,\qquad
  \mathcal L_{b,c}=\{(i,j):j=bi+c\},\quad
                0≤ b<A,\quad 0≤ c<M/2
\]
with integer b,c. Write \(x_i=i/(k-1)\), \(y=j/M\), normalized slope B=b(k−1)/M and intercept C=c/M. Then the selected site in row i has y=B x_i+C.

Suppose points of this grid are assigned to distinct physical sites in R³, with the only additional model constraint that in each of three well-separated rows \(i=0,\lfloor(k-1)/2\rfloor,k-1\), the site map \(y\mapsto P_i(y)\) is affine on finitely many successive intervals of the y-axis. We do not require continuity at breakpoints; the affine maps, breakpoint locations and all other row/point coordinates may depend arbitrarily on M,k and the entire incidence bank. Equivalently, the row labels admit a partition into consecutive parameter intervals, with a possibly different nonconstant physical affine formula on each nontrivial part. Extra row maps are unrestricted. Suppose further that every \(\mathcal L_{b,c}\) is realized as the exact strict ordinary ball trace (or exact closed ball trace, with the same argument), selecting precisely all its present grid labels, no other grid labels. Then for M/k sufficiently large, the total number L of breakpoints across those three rows is at least
\[
                                  L≥ c_* M/k                     \tag{5}
\]
for an absolute positive constant. Thus the total number of affine pieces on just these three rows is already almost the number of columns when k=Θ(ln M). This is a mathematical obstacle to a low-complexity row-line encoding of the source bank, independent of coordinate precision.

Proof: the three normalized x are in [0,1] with pairwise separation ≥1/3 for k≥4. Work in the fixed normalized query rectangle \([1/16,1/8]\times[1/8,3/16]\) of B,C, inside the allowable source domain for M/k sufficiently large. Let its smaller concentric rectangle have side 1/32, and choose \(\delta=c_1/(L+1)\) with a sufficiently small absolute c₁. Each forbidden condition \(|B x_i+C-t|<\delta\) for a breakpoint t removes area at most \(2\delta\) times the smaller rectangle's B width. The union of all L forbidden bands therefore occupies less than half of that smaller rectangle (e.g. c₁=1/4096 suffices). Choose an interior point avoiding all of them. A centered coordinate square of side δ/4, still in the original query rectangle, now has all three target values \(B x_i+C\) at distance at least \(3\delta/4\) from their respective row breakpoints, by the Lipschitz bound \(|x_i|\le1\). Hence on this square each of the three target coordinates is in one fixed affine piece, including its immediate neighboring \(1/M\)-spaced y labels if \(1/M\) is sufficiently smaller than δ.

The B-grid step is \(\Delta_B=(k-1)/M\); the C-grid step is 1/M, which divides \(\Delta_B\). Whenever \(\delta≥C_0 k/M\) for a sufficiently large absolute constant \(C_0\), choose a positive common step s which is a multiple of \(\Delta_B\), with \(\delta/64≤s≤\delta/32\). This is possible by taking the largest such multiple ≤δ/32. Choose a starting B₀,C₀ from their respective grids in the lower interior of the clean square, so all six points \((B_0,C_0)+s\mathcal T\) remain in that square. For instance choose starting coordinate in the interval centered at offsets \([-\delta/16,-\delta/32]\) from the clean-square center, then 2s≤δ/16 leaves room. This yields genuine available integer line queries, with all chosen lattice sites away from the ends of their rows. It also leaves room for a common intercept translation by up to δ/32, used below.

For each of the six queries and each selected row, the true sphere trace includes exactly the site of y=B x_i+C and excludes the immediately preceding and following lattice sites at y±1/M. All three are in the same affine piece. Its actual physical line intersection therefore has nonempty interval with its endpoints trapped between those two excluded y neighbors (including possible boundary equalities in the open convention). Thus its midpoint satisfies (1) and its halfwidth is ≤h=1/M. The same affine piece works for all six queries on each row. By choosing C₀ sufficiently large, \(s≥\delta/64>4000h\), contradicting §1. So \(\delta<C_0 k/M\), implying (5) after adjusting constants for sufficiently large M/k. This proof is unaffected by the signs of true sphere powers on all other sites.

## 3. The same obstruction on the random retained HS-hard half-grid

The source uses a random retained subset of exactly half of the kM lattice labels, with \(k\) a large power of two and \(M=2^{4k}\), \(A=M/(4k)\). The main hardness proof begins with independent 1/2 retention and obtains failure \(o((kM)^{-1/2})\) before imposing exact half cardinality. We now show that, at this same random-retention stage, the piecewise-affine lower holds with failure \(o((kM)^{-1/2})\) as well. Thus the source can select a single exact retained half-grid satisfying **both** its hard-line property and this robust physical obstruction.

Use the same fixed three rows. For any valid six-query pattern of integer parameters determined by start b₀,c₀ and integer step t (normalized s=t(k−1)/M), allow common intercept shifts h in an integer interval \(0≤h<L_0\) with \(L_0=\lceil C_2\ln M\rceil\). Queries in a shifted pattern have integer pairs
\[
          (b,c)=(b_0+t\beta,\ c_0+h+t(k-1)\gamma),
              \qquad (\beta,\gamma)∈\mathcal T .
\]
Consider all such parameter triples (b₀,c₀,t) for which every shift is valid in the source line range and all required y-column neighbors are interior. There are at most M³ choices (each b₀,c₀,t <M). For any one triple, call a shift successful if the lattice labels at each of its six line hits on the three fixed rows, **and the immediate two column neighbors of each such hit**, are all retained. This is a set of at most 54 lattice labels per shift. Its Bernoulli-1/2 success probability is at least \(2^{-54}\), regardless of within-pattern coincidences. In each fixed row the required column positions for one shift are the translate of the baseline finite set by h. Two shifted patterns can overlap only if their h difference equals a difference of two of the at-most-54 baseline column positions on the same row. There are at most 54² such differences. Greedily we can choose at least \(L_0/(54²+1)\) shifts whose entire required label sets are pairwise disjoint. They have independent retention events. Thus probability that a given triple has no successful shift is at most
\[
                    \exp[-L_0/(2^{54}(54²+1))].
\]
Taking \(C_2=10\cdot2^{54}(54²+1)\) and union-bounding the at most M³ valid triples gives failure at most \(M^{-7}\). No independence between different parameter triples is asserted. This property is established before any possibly adaptive physical row model or breakpoints are chosen.

Now suppose a given retained half-grid satisfying this property has an exact piecewise-affine physical ball realization of all its underlying line queries. Form a clean query square from its actual arbitrary breakpoints exactly as in §2. Whenever \(\delta≥C_0 k/M\) with C₀ now a sufficiently large absolute constant also depending on the fixed C₂ (using \(\ln M=4k\ln2\)), the chosen six-query pattern permits **all** L₀ common intercept shifts inside the clean square: reserve δ/32 of intercept room, as above, and choose \(C_0\) so \(L_0/M≤\delta/32\). The universal retained-pattern property supplies a successful shift. All selected sites and their immediate excluded neighbors needed by §1 are therefore genuine retained labels, and all remain in their same affine pieces. The identical rank contradiction follows. This proves (5) for such random retained stocks, with a possibly smaller universal c_*.

The probability \(M^{-7}\) is \(o((kM)^{-1/2})\). The source's independent Bernoulli construction of its logarithmically hard line bank also has failure \(o((kM)^{-1/2})\), and the event of retaining exactly half has probability \(\Theta((kM)^{-1/2})\). Hence the intersection of both success events with exact half has positive probability for large k. The argument does not assert that every possible hard retained subset has the property. If one adds the source's prefix children at smaller vertical spacing, any line-prefix realization constrained to be affine in the same row parameter implies the underlying selected sites/neighbor constraints by using the full-prefix-empty query and a representative child per retained lattice label. Representatives can all use the same initial child word offset, absorbed into the row intercept, without changing the gap \(1/M\). Consequently the obstruction persists for that prefix encoding under the stated row model.

## 4. Converse exact ordinary ball construction with affine rows in R⁴

In four dimensions no limiting perturbation or high-bit hierarchy is necessary for the full continuous strip incidence itself. For each distinct real row parameter x_i define
\[
 l_i=\frac1{1+x_i²},\quad v_i=\frac{(x_i,1)}{1+x_i²},\quad
 q_i=\left(\frac{x_i²-1}{1+x_i²},\,\frac{2x_i}{1+x_i²}\right).
\]
Then \(\|v_i\|²=l_i\), \(\|q_i\|²=1\). Place the true data row in R⁴ at
\[
                       P_i(y)=(y v_i,\ q_i/2).
\]
Distinct x_i give distinct q_i (the rational circle parametrization), so distinct labeled row coordinates yield distinct actual points. For the line strip \( |y-(b x+c)|<w \) with w>0, set true center and squared radius
\[
          C=(b,c,\;-(b²-c²+w²)/2,\;-bc),\qquad
          r²=\tfrac14+\|C\|²-(b²+c²-w²)/2>0.
\]
The radius is positive because \(\|C\|²≥b²+c²\). Direct expansion gives
\[
                     |P_i(y)-C|²-r²
                           = l_i[(y-bx_i-c)^2-w²].                \tag{6}
\]
For example,
\[
 l_i[(b x_i+c)^2-w²]=(b²+c²-w²)/2
                              +q_{i,1}(b²-c²+w²)/2+q_{i,2}bc,
\]
which exactly supplies the constant term of the physical power; its linear term is \(-2l_i y(bx_i+c)\). Thus both open and closed strip tests are exact real ordinary ball tests, including arbitrary widths and prefixes. Rational input x_i,y,b,c,w of bit size B gives rational coordinates and squared radius with O(B) bits by fixed-degree rational formulas; if a rational radius instead of squared radius is desired on a finite strict bank, a rational approximation within the minimum positive power margin suffices, still O(B) bits because nonzero rational powers and norms have O(B) bits. This is an exact variable-radius R⁴ realization, not the single-unit-radius fixed-law theorem of main Chapter10. It gives a simpler constructive converse for the **affine row** model itself and exhibits why two independent remaining quadratic center coordinates suffice. In R³ §1 proved that even arbitrarily narrow strips on six well-spread queries cannot be simultaneously captured by just three affine data rows; in R⁴ the two q-coordinate terms in (6) supply both independent rank-one-square differences.

## 5. What this does and does not settle

The free C1 bounded-menu/all-polynomial-threshold problem and free C2 O(log N)-bit hard stock remain open. The proof excludes a wide natural construction class even if it uses arbitrary real coordinates, arbitrary stock-dependent row geometries, arbitrary variable radii, many affine pieces, or a random retained input. It does not exclude a genuinely nonlinear row map that changes on essentially every logarithmic block of columns, nor any arbitrary spatial stock not admitting this source-grid indexing, and it is not a complexity lower bound for all algorithms.

The source's line-prefix hard incidence is much more restricted than all planar strips, so a generic strip VC-dimension argument would not imply this obstruction. We use only six actual line queries in one adaptively chosen small clean box, and exact physical row intersections with neighboring labels. This differs from the earlier fixed-smooth-chart obstruction and from the general ellipse-map projective rigidity arguments. The native controls verify the exact target rank lower (including highly unequal row lengths), finite-grid six-query/neighbor extraction, and the actual rational R⁴ power identity on complete small banks. The asymptotic probability and rank arguments above are analytical.
