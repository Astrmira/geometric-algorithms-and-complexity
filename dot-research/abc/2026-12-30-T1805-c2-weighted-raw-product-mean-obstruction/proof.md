# The established product table violates the bare mean-height budget in its raw parabolic lift

This is an exact negative control for the abstract mean-height reduction in c2_fixed_parabolic_mean_height_transfer. The existing product table in main, paper/geometric-transversals/chapters/11-product-precision.tex, has precisely the parabolic-cylinder score form and thus shows why the base dimension alone cannot explain a mean-height theorem. However its ordinary raw height coordinate has a severe moment-to-margin obstruction. This note quantifies it under arbitrary unweighted column/row restrictions and affine rescaling/translation of that height coordinate. It does not exclude alternate coordinates, row weights with huge replication, or a different incidence construction.

## 1. Exact abstract form of the existing table

Use the main exact construction at depth $d$ and alphabet $Q\ge2$. Keep its notation $A=4Q$, $D_0=A^d$, $B_0=4096Q D_0^2$. For a row of height $j$ the main formula uses $U=B_0^j$, $V=A^{d-j}$, $T_0=D_0+w$, and
\[
                     Z=\frac{U^2}{T_0^2-V^2/4},\quad H=ZT_0 .
\]
For horizontal coordinate $X$ and query column parameters $(S,T)$ the pre-rounding score is
\[
 P=2HT-ZT^2-256(X-S)^2
   =512SX-256X^2+2T H-T^2 Z-256S^2.
\]
This is exactly an abstract score on features $(X,H,X^2,Z)$ of the new parabolic-cylinder reduction, where $Z$ is the proposed height ordinate. Normalize each query by its positive $T^2$ to give height coefficient $-1$. This is the maximal possible normalization maintaining a height-coefficient absolute value at most one: shrinking a query more can only decrease its absolute margin. Thus the normalized score is $P/T^2$; the height $Z$ is independent of the query.

On every prescribed true hit, the exact main identity says
\[
 P/Z=V^2/4-(T-T_0)^2+(T_0^2-V^2/4)(1-(1-16e)^2),
\]
with the last term of absolute value less than $1/32$ for horizontal matching. Since $V\le D_0\le T$, the positive score on a true hit satisfies
\[
                       0<P/T^2\le Z. \tag{1}
\]
We use this as an upper bound on a possible common strict margin, not as a lower bound on slack. This elementary relation is valid before physical rounding; it concerns the abstract raw score table itself.

The denominators $T_0^2-V^2/4$ are in $[3D_0^2/4,16D_0^2/9]$ uniformly in all rows, by the main vertical-digit bounds. Consequently, for any rows of heights $j<k$,
\[
                        \frac{Z_k}{Z_j}\ge\frac{27}{64}B_0^{2(k-j)}. \tag{2}
\]
This is an actual numerical scale separation of the height ordinate, not a counting estimate.

## 2. Mean-height obstruction on any restriction with a multisheight true query

Take any unweighted subset of the exact row labels and any subset of its columns, and suppose a chosen column retains $h\ge2$ prescribed true hits at distinct heights. Let $j,k$ be the lowest and highest such heights; then $k-j\ge h-1$. Write $N$ for the number of retained row labels. Any common absolute strict margin $\gamma$ on the restricted normalized scores is at most the normalized true-hit value on the lowest of these rows, hence at most $Z_j$ by (1). Meanwhile the actual retained mean of the positive height coordinate is at least $Z_k/N$. Thus
\[
 \frac{N^{-1}\sum Z_i}{\gamma}
                 \ge \frac{27}{64N}B_0^{2(h-1)} . \tag{3}
\]
The lower uses only two actual retained labels, so no distributional assumption or number of retained query columns is needed.

Even if the raw height coordinate is translated and rescaled by a nonzero factor, this cannot cure the obstruction on the same sign table. Indeed use $\widehat Z=\alpha Z+\beta$, and absorb the resulting constant shift into the query threshold. To enforce absolute height-coefficient at most one the query's positive multiplier before normalization is at most $|\alpha|/T^2$. Thus the common margin is at most $|\alpha|Z_j$, again by (1). On the other hand the two retained rows obey
\[
 \sum_i |\widehat Z_i|\ge
                  |\widehat Z_j|+|\widehat Z_k|
               \ge|\alpha|(Z_k-Z_j).
\]
The resulting translated-rescaled mean-to-margin ratio is at least
\[
       \frac{Z_k/Z_j-1}{N}
         \ge \frac{27B_0^{2(h-1)}/64-1}{N}. \tag{4}
\]
This also allows independently chosen smaller positive query multipliers (they only weaken the margin). It is not a claim about arbitrary linear mixing of the height with other base features, nor about arbitrary affine or projective transformations of the cylinder.

For the unweighted exact table or any row restriction, $N\le(d+1)Q^d$. Already $h=2$ makes the right side of (4) grow exponentially in $d\ln Q$: indeed $B_0\ge A^{2d}$ and $B_0^2/N\ge A^{4d}/[(d+1)Q^d]$. Thus the raw product-table realization cannot satisfy a fixed bare mean-height budget if even one retained query must hit two distinct heights in an asymptotic stock. This helps explain why the known full product table does not automatically convert, through the new fixed parabolic scaling reduction, to a counterexample to the fixed-system mean endpoint.

The obstruction is specific to this height coordinate and original exact realization. Replacing it with a nontrivial linear combination of other features, altering the geometric realization, using a different hard incidence family, or adding many copies with nonuniform weights changes the analysis. We do not infer any general impossibility theorem for abstract scores or true spherical stocks.

The replay evaluates exact rational rows and columns of the main product construction, checks all signed raw scores and the normalized hit bound, verifies exact denominator and cross-height ratios, and tests the affine translation/rescaling mean bound on actual row pairs and restrictions.


## 3. Stronger obstruction to arbitrary base-preserving affine mixing

The raw-height obstruction can also exclude a broad class of nontrivial changes of the two ordinate coordinates, under explicit retained-row/column separation conditions. Keep the parabolic key $X$ (an affine rescaling of it makes no difference) and set
\[
   q'=aH+bZ+P_2(X),\qquad
   h'=cH+d'Z+Q_2(X),\qquad
   \Delta=a d'-b c\ne0 ,
\]
with arbitrary real quadratic polynomials $P_2,Q_2$. This is a general invertible affine mixing of the two ordinate directions plus shifts by the existing quadratic key features. The normalized score family still has the form required by the abstract height problem; the coefficient of new height in the original true power is
\[
 D'(T)=\frac{-2Tb-T^2a}{\Delta}.
\]

Suppose the retained stock has three rows at the same height $j_h$ and same horizontal prefix (thus exactly the same $X$), with their normalized vertical values $t_i=T_{0,i}/D_0$ pairwise separated by at least $\zeta>0$. Suppose also the retained column bank has two columns with normalized values $T/D_0$ separated by at least $\zeta$, and each has a retained prescribed true hit at height at most $j_l$. Then any abstract common margin after positive query normalization to $|D'(T)|\le1$ obeys
\[
 \boxed{\quad
       \frac{N^{-1}\sum |h'_i|}{\gamma}
           \ \ge\ c_*\,\frac{\zeta^4 B_0^{2(j_h-j_l)}}{N}
                   \quad} \tag{5}
\]
for an absolute positive constant. The statement is for unweighted retained labels; $\zeta$ measures real vertical separation after normalization and may depend on the restriction. It applies even if the coordinate mixing and polynomial shifts depend on the depth, stock and queries.

To prove it introduce $\widetilde a=aD_0,\widetilde c=cD_0$, and $\widetilde\Delta=\widetilde a d'-b\widetilde c=D_0\Delta$. On the designated high rows the horizontal coordinate $X$ and hence $Q_2(X)$ are fixed. Put $U_h=B_0^{j_h}$ and $\epsilon=V_h^2/(4D_0^2)\in[0,1/4]$. The exact new height there is
\[
 h'=\frac{U_h^2}{D_0^2}
        \left(\frac{\widetilde c t+d'}{t^2-\epsilon}+\xi\right),
 \qquad \xi=\frac{D_0^2 Q_2(X)}{U_h^2}.
\]
The three-row matrix of functions $(t/(t^2-\epsilon),1/(t^2-\epsilon),1)$ is invertible: multiplying each row by $t^2-\epsilon$ gives the polynomial Vandermonde matrix on $(t,1,t^2-\epsilon)$, with determinant absolute value $\prod_{i<j}|t_i-t_j|\ge\zeta^3$. All $t_i\in[1,4/3]$ and denominators in $[3/4,16/9]$; its inverse norm is at most a fixed multiple of $\zeta^{-3}$ (entries bounded by two and cofactor bound suffices). Therefore at least one retained high row has
\[
       |h'|\ge c_1\zeta^3 (U_h^2/D_0^2)
                                        \max(|\widetilde c|,|d'|).
\]
This supplies the same expression divided by $N$ as a lower bound on the original unweighted mean.

For the two chosen columns put $\tilde t=T/D_0$. The new height coefficient is
\[
              D'(T)=-D_0^2\,\tilde t(\widetilde a\tilde t+2b)/
                                                    \widetilde\Delta .
\]
For distinct normalized query values separated by at least $\zeta$, the maximum of $|\widetilde a\tilde t+2b|$ over these two is at least $c_2\zeta\max(|\widetilde a|,|b|)$: their difference bounds the slope, and evaluating at either point then bounds the intercept. Also $\tilde t\ge1$. Hence one of these columns has height coefficient at least the corresponding expression times $D_0^2/|\widetilde\Delta|$ in absolute value. That column is guaranteed to have a true retained low-height hit. The unnormalized raw score $P$ on any true hit at height at most $j_l$ is bounded above by $C_1 U_l^2$, with $U_l=B_0^{j_l}$, by the same product identity and denominator bounds in §1. Since its positive query multiplier must be at most $1/|D'|$, the actual common margin is at most $C_1 U_l^2/|D'|$. Multiplying the mean lower by this reciprocal margin bound gives (5), using
\[
 |\widetilde\Delta|\le
 2\max(|\widetilde a|,|b|)\max(|\widetilde c|,|d'|).
\]
For example a crude universal choice $c_*=1/1000$ suffices by the constant cofactor and two-point bounds above, since $P\le U_l^2$ on the relevant true hit.

In the full exact table with depth $d\ge2$ and fixed alphabet $Q\ge2$, select the three deepest rows with vertical words all zeros, leading digit one, and second digit one, all other digits zero. Their $X$ is the same (no horizontal prefix), and their normalized vertical separations are at least $1/A^2$, where $A=4Q$. Two columns with the first and second of those vertical choices and any common horizontal word supply separated query values and a true hit at height zero. Thus (5) gives an exponential-in-depth budget obstruction for **every** such invertible mixing and arbitrary quadratic ordinate shifts on the full table. More selective row/column families may fail the displayed separation hypotheses, and a projective reparameterization of the quadratic key is not covered. In particular this does not settle the abstract mean-height conjecture or rule out all potential representations of the hard incidence pattern.

The companion mixing replay verifies the exact coordinate and coefficient identities and lower ratio under a varied set of rational invertible transformations and quadratic shifts. The general bound above is uniform over real transformations, not only those tested.


## 4. Persistence under a fractional-linear reparameterization of the quadratic key

For the full exact product bank of fixed alphabet and depth at least two, the preceding mixing obstruction remains exponential even under arbitrary common fractional-linear changes of the key and the associated projective row reweighting. Specifically choose any two real affine expressions $J(X),L(X)$ giving a nonconstant ratio $t'=J(X)/L(X)$, with $L$ nonzero at the retained rows, and let
\[
 q'=\frac{aH+bZ+P_2(X)}{L(X)^2},\qquad
 h'=\frac{cH+d'Z+Q_2(X)}{L(X)^2},\quad ad'-bc\ne0.
\]
Divide each original raw score by the positive number $L(X)^2$ at its row. Any quadratic polynomial in $X$ divided by $L(X)^2$ is a quadratic polynomial in $t'$: the two affine forms $J,L$ are independent, so the three quadratics $J^2,JL,L^2$ span all degree-at-most-two polynomials in $X$. The transformed bank therefore still has the abstract parabolic cylinder form, and the new-height query coefficient is the same $D'(T)$ as in §3. All original strict incidence signs survive the positive row division. We analyze this entire explicit transformation family; no claim is needed about an arbitrary unrelated realization of the table.

At the deepest rows used in §3, all $X$ equal the fixed value $X_h=B_0^d/16$. Their height lower bound is now divided by $|L(X_h)|^2$. To control the possible gain from this factor, use two extreme shallow horizontal rows of height zero: all horizontal digits zero, and all horizontal digits $Q-1$. Their coordinates are
\[
 X_-=\frac1{16},\qquad
 X_+=(Q-1)(1+B_0+\cdots+B_0^{d-1})+\frac1{16}.
\]
They are separated by at least $B_0^{d-1}$. For any affine expression $L$, affine interpolation and extrapolation gives
\[
 |L(X_h)|\le3B_0\max\{|L(X_-)|,|L(X_+)|\}.
\]
For example write its affine value at $X_h$ using the two endpoint values; the absolute extrapolation coefficient is at most $|X_h-X_-|/(X_+-X_-)\le B_0$, so the sum of absolute coefficients is at most $1+2B_0\le3B_0$. Choose the shallow row $X_s$ realizing the larger absolute endpoint value. Both separated vertical query columns used previously may now be taken with this same prescribed shallow horizontal word, since a height-zero true row displays the entire horizontal word and no vertical digit. Their vertical values remain independent of that choice.

The raw score upper on the true shallow row is unchanged; after the positive row division its value is at most $C/|L(X_s)|^2$. Normalizing the query's height coefficient to at most one thus gives the earlier margin upper multiplied by $|L(X_s)|^{-2}$. Combining with the deep-row mean lower, divided by $|L(X_h)|^2$, yields the previous ratio with the extra factor
\[
                      |L(X_s)/L(X_h)|^2\ge1/(9B_0^2).
\]
Using the fixed-alphabet separated rows and columns from §3 we conclude
\[
                  \frac{N^{-1}\sum |h'_i|}{\gamma}
                     \ge c_Q\,\frac{B_0^{2(d-1)}}N .
\]
This is still exponentially large on the full bank. A pole or other fractional-linear reparameterization of the key cannot rescue the mean-height budget of the existing product realization by simply reweighting its rows in this projective manner, even together with arbitrary invertible ordinate mixing and quadratic shifts. It would take a different realization, a different restricted stock lacking these separated high/low rows, or a non-covered transformation. The replay checks real rational poles on either side and within the broad key range when nonsingular at the retained rows, along with the exact denominator reweighting and coefficient-normalized margin ratio.


## 5. Weighted raw table: dilution or uneven cloning cannot recover superlinear cost at the natural inverse fraction

There is a stronger conclusion for the **raw height coordinate** $Z$ with arbitrary translation and rescaling, allowing completely arbitrary positive clone weights on retained rows. Each designated column still has the exact prescribed incidence pattern, with at most one hit row at each height. A row's weight counts indistinguishable label copies of that row; all its copies are either fully hit or all missed in the prescribed trace bank. Let $N$ be the total weight, $r\ge1$ the absolute weighted threshold and $R=N/r$. Suppose the scores are normalized with height $h'=\alpha Z+\beta$, $\alpha\ne0$, absolute height coefficient at most one, a common strict margin $\gamma$, and weighted mean
\[
                          N^{-1}\sum w_i |h'_i|\le K\gamma .
\]
For $K R<B_0^2/32$ the designated heavy trace family has strong net number at most $2R$. In particular its natural inverse ratio of order $Q^d$ is well within this condition. This bound does not merely rely on the original unweighted number of table rows.

If no retained prescribed column has any hit, there is nothing to net. Otherwise let $j_*$ be the least height of any true hit among the retained columns and retained rows, and choose such a hit with raw height $Z_*$. Inequality (1) and the height normalization give $\gamma\le|\alpha|Z_*$. Mark a row **good** if $|h'|\le 2 K R\gamma$, and bad otherwise. Markov's inequality on the actual weighted labels gives total bad weight at most
\[
                         \frac{K\gamma N}{2KR\gamma}=r/2.
\]
In raw $Z$ coordinates all good rows belong to an interval of length at most $4KRZ_*$, regardless of the translation or the sign and scale of $\alpha$.

The disjoint height ranges above provide a much larger gap. Between successive heights $j,j+1$ the gap from the maximum possible $Z_j$ to the minimum possible $Z_{j+1}$ is at least
\[
 \left(\frac9{16}B_0^2-\frac43\right)\frac{U_j^2}{D_0^2}
                      \ge \frac14 B_0^2\frac{U_j^2}{D_0^2}.
\]
For $j\ge j_*$ this is at least $(3/16)B_0^2 Z_*$, since $Z_*\le(4/3)U_{j_*}^2/D_0^2$. Our numerical bound on $KR$ ensures the good interval is shorter than any such gap. It therefore meets at most one height among those at or above $j_*$. Earlier heights may occur in the retained stock, but no retained prescribed query hits them by the definition of $j_*$. Thus all **good hits** of all retained queries lie in at most one height.

Any $r$-heavy prescribed column has at least $r/2$ good hit weight. At that one height it hits at most one row label group. Consequently it hits a good row at this height of weight at least $r/2$. Selecting one representative from every such row group costs at most $2N/r=2R$ and hits all required weighted traces. This proves the bound. If there are no good active rows, no heavy trace can exist.

The conclusion is specific to the raw $Z$ ordinate up to affine translation/rescaling and the exact product-table incidence. It shows that padding the stock with arbitrarily many low-height dummy labels, cloning entire row groups, or choosing unevenly large raw row weights cannot turn this raw product representation into a superlinear counterexample at its natural inverse fraction while satisfying the bare mean-height budget. The broader invertible mixing and projective obstructions above still have their stated separation requirements and should not be conflated with this weighted raw-coordinate theorem.
