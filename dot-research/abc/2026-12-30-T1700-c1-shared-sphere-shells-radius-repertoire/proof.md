# Lacunary sphere-shell stocks: sharp finite shell/radius profile, and a separate log-bit structured lower

This generalizes the radial comb to arbitrarily many actual sites at each radial scale, provided each scale is a true sphere. An actual ball may cut boundary shells nontrivially; those traces are ordinary spherical caps and can be handled by linear nets. Between them the exact signed-direction argument applies. This gives a precise shell-count and radius-repertoire profile under sufficient common lacunarity. A separate explicit lower construction compresses many copies into bounded angular coordinates with rational log-bit controls; that lower does not silently assume the stronger uniform lacunarity required by the upper.

## 1. Generic concentric shells and exact interior signs

Let $P=\{0\}\cup\bigcup_{j=1}^m \rho_j D_j$ in three dimensions, where $\rho_j=\lambda^j$, each $D_j$ is a finite subset of the unit sphere in $\mathbb R^3$, and all direction labels across all shells are distinct with every three independent. The case of fewer than three directions is trivial. Choose a sufficiently small common $\lambda$ relative to this finite direction stock. Let $N=|P|$ and $R=N/r$.

A ball containing zero is handled by that anchor. Otherwise its power is $D+B\cdot x+\|x\|^2$ with $D\ge0$; nonempty hits imply $L=\|B\|>0$, and write $g=B/L$. Suppose its first and last occupied shells are $a$ and $b$. If $a=b$, its whole trace is one-shell. If $a<b$, the occupied endpoints give the necessary inequalities $D/(\rho_bL)<1$, $\rho_a/L<1$ from their true hits. For any interior shell $a<j<b$ one has $\rho_j\ge\rho_b/\lambda$, $\rho_j\le\lambda\rho_a$, so
\[
           \frac{D}{\rho_j L}+\frac{\rho_j}{L}<2\lambda .
\]
Every true interior hit has $g\cdot d_i<0$, while every interior miss has $g\cdot d_i\ge-2\lambda$. On all the labels of the entire shell interval $(a,b)$, take the signed bank with $+d_i$ for hits and $-d_i$ for misses. As in the exact radial-comb theorem, if a strict separating hemisphere does not exist, then no weak homogeneous separator exists either: zero directions number at most two and are linearly independent, so strict perturbation of a weak separator would be possible. The origin would then be in the interior of its signed convex hull, whose support has a fixed positive minimum over unit directions. There are finitely many shell intervals and signed masks, hence a single sufficiently small $\lambda$ excludes this possibility using the uniform upper dot-product error $2\lambda$. Thus the true interior trace is **exactly** an origin-hemisphere trace on that contiguous shell interval. This includes the case of an empty interior trace when the interval is nonempty; our net argument only needs it when there are interior hits.

The endpoint shell traces may not be origin hemispheres, but on a fixed sphere $\|d\|=1$ any ordinary ball cuts an affine spherical cap, hence a true halfspace trace on its actual shell labels in three dimensions. The standard strong net bound for 3D halfspaces is linear. This holds even for highly many labels per shell.

## 2. Actual all-ball upper, with a finite radius repertoire

For every shell choose a local halfspace net at threshold $\lceil r/3\rceil$, using actual shell labels. Their total size is $O(R)$ by summing the linear bounds over the shell masses. Any ball having at least a third of its required mass in one of two endpoint shells is already hit. Otherwise a genuine $r$-heavy ball has at least $\lceil r/3\rceil$ hits in the interior shell interval. Within the finite direction stock order all labels by shell index, breaking ties arbitrarily. A whole-shell interval is an ordinary contiguous index interval in this label order. By central projection as in the earlier radial-comb theorem, use the ordered planar halfplane nets on the two projected halves to catch these hemisphere-interval ranges. Their possible left starts are at most $m$ shell boundaries, rather than the total number of labels $N$. This already gives $O(R\ln(2+\ln(2+\min(m,R))))$ for arbitrary allowed radii.

More precisely for a ball of prescribed radius $R_0$ avoiding zero that hits at least two different shells, let $\ell$ be the first shell with $\rho_\ell\le4R_0$. Necessarily $a\ge\ell$: two occupied endpoint-shell labels are at distance at least $\rho_a(1-\lambda)\ge\rho_a/2$, while the ball diameter is $2R_0$. If the first such shell is absent, no multishell hit is possible. Since the ball avoids zero, $L=2\|c\|\ge2R_0$. For all shells $\ell<j<b$, the quadratic normalized contribution $\rho_j/L\le2\lambda$, and the last occupied shell gives $D/(\rho_j L)<\lambda$. Exactly the same finite signed-hull argument therefore proves that the trace on the whole interval of shells $(\ell,b)$ is a strict origin hemisphere. This remains valid when $a>\ell$ and some early shells of the interval are completely missed. The only other actual hits are from at most two shell groups, $\ell$ and $b$ (one may have no hits). If the ball occupies only one shell it is already handled by its local cap net regardless of $\ell$.

Thus for any repertoire of $g$ positive radii there are at most $\min(m,g)$ effective left shell starts in the interior hemisphere problem. The same median-start ordered halfplane bound of c1_radial_comb_finite_radius_repertoire yields
\[
 \boxed{\qquad
  \tau_r(P)\le O\left(R\min\left\{r,
      \ln(2+\ln(2+\min(m,g,R)))\right\}\right)
                         \qquad} \tag{1}
\]
for this sufficiently lacunary generic shell model. For unrestricted radii interpret $g=\infty$. Indeed either a local endpoint-shell cap net hits, or a hemisphere range with one of those starts is heavy at a constant fraction of $r$. The anchor catches all other balls. No additive exceptional-label loss is required. Multiple labels can have exactly the same radial level; this is not reducible to the previous singleton radial comb just by assigning arbitrary close radii.

The finite genericity threshold in this proof is uniform over arbitrary ball centres and radii once the direction stock is fixed, but may depend on the entire direction stock's precision. We do not assert it holds for any visually sparse shells without the stated sufficiently small ratio.

## 3. Sharp structured lower, sharing both shell scales and radii

Use again the explicit rectangle witness stock in the proof of Pach–Tardos Theorem 4, primary reference https://users.renyi.hu/~pach/publications/EpsilonNetAMS041311.pdf . For integers $d,r_0>0$ with $4r_0 4^{r_0}\le d$ it has $n_0=r_0 2^d$ labels, all designated rectangle traces of mass exactly $r_0$, and transversal number at least $n_0/4$. Replace the vertical coordinates by ordered distinct rank values in $(0,1)$, assigning ranks within ties arbitrarily but keeping every designated vertical interval a union of complete original tied groups. Use interval boundaries midway in gaps of the rank grid. Then every finite designated trace is strict, all negative vertical polynomial values have magnitude between $c/n_0^2$ and one, and vertical positive signs also have margin at least $c/n_0^2$. These are elementary rank-spacing estimates, including when a query boundary is close to the first or last rank. Perturb any additional clones within a tiny fraction of a rank gap so that all positions are distinct and these inequalities retain fixed constants.

Let $U=\min(m,g,R)$ be the target scale. As in the previous repertoire lower, for large $U$ choose $2^d\asymp\sqrt U$ and $r_0=\Theta(\min(r,\ln\ln U))$ satisfying the witness condition, so $n_0\le\min(m,g)$ and $2^d\le R$. Take $L_c=\lfloor R/2^d\rfloor$ copies and clone each label $w=\lceil r/r_0\rceil$ times. The final label count is $L_c w n_0+1$, with actual inverse fraction within a constant of the prescribed $R$. All copies retain the **same** original first-coordinate rank groups. Each such rank is now assigned one common radial shell, shared by all copies and clones. The number of shell levels and distinct witness left starts is at most $n_0$, not multiplied by copy or clone count.

Place the angular coordinate of copy $c$ in a private interval
\[
                 y=a_c+q\,u,\qquad q=1/(4L_c),
\]
with all private intervals mutually separated by gaps at least $q$ inside $[0,1]$ (for example $a_c=(c-1)/L_c+1/(4L_c)$). Here $u$ is the base vertical rank coordinate after tiny clone perturbation. On that private interval the local rectangle's vertical cut is $(\alpha,\beta)$ where $\alpha=a_c+q\alpha_0,\ \beta=a_c+q\beta_0$.

Use the exact rational unit directions
\[
 d(y)=\left(\frac35\frac{2y}{1+y^2},\
           \frac35\frac{1-y^2}{1+y^2},\
           \frac45\right).
\]
They lie on a non-great small circle of the unit sphere. Any three distinct $y$ give three independent directions, since they are three distinct noncollinear points on that circle in a plane not through the origin. Distinct vertical label coordinates can be ensured even within tied ranks and clones. More importantly an arbitrary quadratic polynomial $A y^2+B y+C$ can be represented as $(1+y^2)g\cdot d(y)$ by taking
\[
      g_1=B/(2c_0),\quad g_2=(C-A)/(2c_0),\quad
      g_3=(C+A)/(2h_0),\qquad c_0=3/5,\ h_0=4/5.
\]
In particular use $(y-\alpha)(y-\beta)/q^2$. For labels in the chosen copy this has exactly the original vertical polynomial value $(u-\alpha_0)(u-\beta_0)$; in every other copy it is strictly positive. The selected direction's norm is between fixed positive multiples of $q^{-2}$ because its quadratic coefficient is exactly $q^{-2}$ and its endpoints lie in a bounded interval. After division by that norm, the negative dot products of the unit direction on the entire bank are between $-Cq^2$ and $-c q^2/n_0^2$; positive dot products have a lower bound $c q^2/n_0^2$ as well (other copies are separated by at least one normalized vertical gap). Choose a rational unit direction $u_g$ approximating $g/\|g\|$ to accuracy at most a fixed small multiple of $q^2/n_0^2$. All signs and these negative-value bounds survive. Such rational sphere approximations have bit height $O(\log N)$: choose a stereographic chart with bounded coordinates and round on a dyadic grid of that precision before mapping back. Here $q^{-1}$ and $n_0$ are at most polynomial in the final label count.

## 5. Same-radius physical realization with local-size, not copy-size, lacunarity

Let $\lambda=s^2$ with $s$ a small positive dyadic chosen below a fixed inverse polynomial in $n_0$ only. For a base rectangle with first-coordinate shell interval $[a,b]$, use the physical radius
\[
                          R_a=q^{-2}s^{2a-1}.
\]
This radius depends only on the common left shell index, not the copy, direction, right endpoint, or clone. Set the rational centre to $-(R_a+z)u_g$ with $z=\tfrac12 q^2 s^{2b+1}$. Its true power has
\[
 B=(2q^{-2}s^{2a-1}+q^2s^{2b+1})u_g,\qquad
 D=s^{2(a+b)}+\tfrac14 q^4 s^{4b+2}>0 .
\]
For labels on shells $a\le j\le b$, divide power by $s^{2a-1+2j}>0$. It becomes
\[
 (2q^{-2}+q^2s^{2(b-a+1)})u_g\cdot d(y)
   +s^{2j-2a+1}+s^{2b+1-2j}
   +\tfrac14 q^4 s^{4b-2a+3-2j}.
\]
The negative linear terms have magnitude bounded below by $c/n_0^2$ and above by an absolute constant, by the shared $q$ normalization. Positive terms from the other copies are automatically misses. The radial positive terms are at most a constant times $s$. Thus taking $s\ll1/n_0^2$ preserves every intended strict sign within the shell interval, independently of the number of copies or clones. For $j<a$ the quadratic term dominates the possible negative linear term with ratio $O(s)$, because negative dot products are at most $Cq^2$ in magnitude. For $j>b$ the constant term dominates similarly. Positive dot-product labels outside the interval are missed automatically. Thus **all** designated witnesses are genuine balls of exactly the specified radii, isolate the intended copy's rectangle in its shell range, and miss the anchor. Their construction requires only polynomial-in-base-size radial lacunarity. One can decrease $s$ further arbitrarily without changing these signs, in particular to meet the direction-stock-dependent exact upper hypothesis of §§1–2 when precision is unrestricted.

There are at most $n_0\le g$ distinct left starts and therefore allowed radii. Within each copy every designated witness contains $w r_0\ge r$ actual leaf labels, and a strong net projects to a base rectangle transversal of size at least $n_0/4$. The copies have disjoint labels and the witnesses strictly miss every other copy. Summing gives lower $\Omega(L_c n_0)=\Omega(R\min(r,\ln\ln U))$. Bounded $U$ is handled by disjoint vertical interval groups on one or a few shared shells, giving the usual linear lower. Consequently (1) is sharp in the same asymptotic parameter-comparable sense as the singleton repertoire theorem, with arbitrary high precision and the sufficiently-lacunary shell assumption when desired.

## 6. Separate quantitative log-bit lower and its limitation

The explicit choice of $s$ above has bit height $O(\log n_0)$, independent of the clone and copy count. Each $y$ and unit direction $d(y)$ has height $O(\log N)$; the rational approximated unit covectors have the same order, and $q^{-2}$ has height $O(\log N)$. Since the largest shell index is at most $n_0$ and both the physical powers and the finite witness centres and radii use powers of $s$ with exponents $O(n_0)$, the total height of actual sites and all designated physical witnesses is
\[
                        O(\log N+n_0\log(2+n_0)).
\]
For a fixed dimension this accounting includes rational denominators in the sphere parametrization and rational stereographic approximation, not just real arithmetic magnitudes. If $n_0=O(\log N/\log\log(2+N))$, this is $O(\log N)$ bits on both sides. A common similarity can also scale all positions and radii into a bounded ball if needed (the maximum radius is at most a fixed power of $N$ and can be bounded by a dyadic scaling with $O(\log N)$ bits). This still permits many shells and a $\ln\ln n_0$ gain, for example a triply iterated logarithm when $n_0$ is a suitable power of $\log N$. The gain is weaker than the strongest known unrestricted 3D log-bit lower; it is interesting here as a structured shell construction with an explicit radius repertoire.

It is important to distinguish this **structured log-bit lower** from the high-precision sharp upper class. The explicit polynomial-in-base-size ratio preserves all chosen hard witnesses, but it need not meet the smaller general-position margin threshold for the exact forward transfer on arbitrary balls of the entire many-copy direction stock. Thus we do not infer that (1) is a sharp upper on every stock satisfying only this weaker explicit ratio and logarithmic-bit cap. We also do not claim a logarithmic-bit solution to the free C2 problem. The exact replay independently controls unit directions, strict rational halfspace approximation, common radii and shell scales, and actual physical witness signs with increasing copy count while the lacunary ratio is held fixed by the base stock.
