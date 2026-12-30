# Critical common ellipse scale: sharp leading 3n/4 for full threshold-two strong hitting on a circle

## Theorem and scope

Fix a>0 equal to the unit-circle radius, so after normalization a=1. Let kappa>1 and minor semiaxis 1/kappa. Let tau_2(P) be the minimum cardinality of a strong point net H subset P meeting every **closed** translate or rotation of this one ellipse shape that contains at least two of the distinct n circle labels of P. Then

      floor(3 n/4) <= max_(|P|=n) tau_2(P)
                   <= 3 n/4 + 6 kappa + 1.                        (T)

Thus for every fixed noncircular aspect, the worst threshold-two strong-net size is 3n/4+O_kappa(1), or leading (3/2)R with R=n/2. The same lower and upper order hold for the strict trace convention and for the vertex cover of the exact-pair graph alone. The upper in (T) is for the full heavy-range family, **not** merely its exactly-two-label traces.

For general even threshold k=2 ell, a cloud expansion of the lower constructions gives worst strong-net lower (3/2)R-O(1) at n=m ell, R=n/k=m/2; this is only a lower bound for those higher thresholds. No 3R/2 upper is claimed for k>2.

## 1. Closed boundary pair geometry

The restriction of the actual ellipse score (x-c)^T Q(x-c)-1 to the circle is a real trigonometric polynomial of degree exactly two when kappa>1. It is not identically zero, since the noncircular quadratic harmonic is nonzero. It has at most four roots counting multiplicities (multiply by exp(2i theta) to get a polynomial of degree four). Hence the closed intersection with the circle, unless empty or the entire circle, has at most two connected components: each proper closed interval component uses at least two boundary roots, and an isolated zero component has even multiplicity >=2. The same at-most-two-run statement holds for strict range traces (with open arcs).

If a closed ellipse contains exactly two nonadjacent stock labels, each chosen label must belong to one of two separate components; otherwise the circular arc component would contain another label between them in one of the two cyclic directions. Each component has two endpoints counted with multiplicity, so all four roots are used. Write the endpoints as u±alpha, v±beta with alpha,beta>=0; alpha=0 or beta=0 denotes an isolated tangency, i.e. a double root. The endpoints belong to the corresponding two adjacent stock gaps closed at the chosen labels but excluding the unselected neighboring label. The two components are separated by positive intervals containing excluded labels, so alpha+beta<2t with t=min(d,pi-d), d=(v-u)/2.

The exact four-root physical scale law previously proved for distinct strict roots remains valid here with these double/endpoint roots. This follows directly from the quartic polynomial root multiplicities: the degree-two trigonometric score is a positive multiple of

      2(cos(theta+d)-cos(alpha))(cos(theta-d)-cos(beta))

in the midpoint-axis frame. The sign of the multiple is positive from the positive score outside both components. The product includes double zero when a half-width vanishes; the physical matrix factorization with L=cos²(t)+kappa²sin²(t)>0 and K>=kappa^-2>0 is unchanged. Equivalently it extends by continuous coefficients from valid positive-width arcs, retaining the physical axes formula. Therefore its normalized scale Z=(a²-kappa^-2)/(1-kappa^-2)=1 is

      1 = sin²(t)+E,
      E=L[1-(A+B)²/4]+L*kappa²(A-B)²/4,
      A=cos(alpha), B=cos(beta).

Let M=max(alpha,beta). If M<=1/kappa, the direct cosine estimates give E<=(17/16)kappa²M². Since E=cos²(t), we obtain pi-2t<=pi sqrt(E)<4 kappa M for M>0; it is zero when M=0. Denote circular arc-distance between the two labels by dist. Their distances from their root midpoints are <=alpha and <=beta, including closed equalities. Hence

      pi - dist <= pi-2t + alpha+beta <= 6 kappa M.                 (1)

When M>1/kappa, (1) follows trivially from pi-dist<=pi<6 kappa M. This is a true circular angular metric restriction on every nonadjacent exact closed pair, including a=1 ellipses tangent at two antipodal labels with M=0: then dist=pi and both equalities are allowed.

For cyclic labels at angles theta_i, let w_i be the angular length of their closed immediate-neighbor arc [theta_(i-1),theta_(i+1)] through theta_i. As n>=4, each arc is proper and sum_i w_i=4pi (each elementary gap counted twice). Each root pair about label i has width <=w_i/2. Taking the endpoint i associated to the larger M in (1) yields

      pi - dist <= 3 kappa w_i.                                    (2)

No differentiability or minimum-gap assumption on the point stock is needed.

## 2. Weighted semicircle deletion and true strong hitting

Choose a uniformly random phase theta and take the semicircle [theta,theta+pi]; phases with a label at either endpoint form a finite exceptional set and can be ignored. Retain label i if it belongs to the semicircle and its angular distances to **both** endpoints of that semicircle are strictly greater than 3 kappa w_i. Each label belongs to the random semicircle with probability 1/2. The phase length within the containing-semicircle possibilities that is rejected by either endpoint buffer is at most 6 kappa w_i (if the buffers overlap, only a shorter interval is rejected). Its probability is thus at most (3 kappa/pi) w_i. Summing yields

      E[#retained] >= n/2 -(3 kappa/pi) sum_i w_i
                   = n/2-12 kappa.

Choose a generic phase attaining at least this many. No nonadjacent exact closed pair can have both endpoints retained: write their inside-semicircle angles p<q. The two positive distances p-theta and theta+pi-q have sum pi-(q-p)=pi-dist; whichever of these labels has the larger root width M would have its respective boundary distance <=pi-dist<=3 kappa w_i by (2), and would have been rejected. This argument includes arbitrarily large gaps or zero-width tangencies.

Among the retained labels select an independent set I in the original circular adjacency cycle. An induced subgraph of a cycle is a union of paths or the entire cycle, so one can choose at least floor(#retained/2) labels, giving

      |I| >= n/4 -6 kappa -1.

This I is independent not merely in the adjacency cycle but in the **entire closed exact-pair graph**, since the nonadjacent pairs were excluded by phase deletion.

Let H=P minus I. To prove H hits **every** heavy range with at least two labels, suppose a valid closed ellipse missed H. All its included stock labels lie in I. Each connected circular arc component of the ellipse intersection can contain at most one label of I: if two or more stock labels belonged to that arc, there would be two consecutive original stock labels in it, contradicting independence in the adjacency cycle. (The entire circle case also cannot have at least two and be contained in I for n>=4.) There are at most two components as shown in section 1. Thus any missed heavy range with at least two labels would have exactly two labels and would be an edge of the closed exact-pair graph in I, a contradiction. Hence H is a genuine full threshold-two strong net and |H|<=3n/4+6 kappa+1. For n<=3 the upper is trivial, and no interpretation of a tied root or boundary inclusion is omitted.

The argument also applies directly to strict ranges. Their negative-score set has at most two arc components, counting shared endpoints at isolated zero gaps with root multiplicity two. A unit-major, noncircle ellipse cannot have the entire circle in its closure because its minor-direction width is <2, so a positive-score open arc always exists. For a strict exact nonadjacent pair, the two required negative components use four roots counting multiplicity, hence the product formula with positive scalar still holds. A zero gap is allowed: alpha+beta may equal 2t, and endpoints can be excluded boundary labels, but each alpha,beta remains <=w_i/2 for its chosen label. The same inequalities (1)–(2) and semicircle deletion then exclude strict exact pairs. Finally each strict heavy trace entirely in I again has at most two labels by adjacency independence, so is an excluded exact pair. This repeats the argument for strict rather than assuming a closed net necessarily hits interiors.

## 3. Matching lower via real join of two path stocks

Split n labels into two clusters of sizes m=floor(n/2), l=ceil(n/2). Use angles x_i=x_1*10^(-(i-1)) and pi+y_j, y_j=(3/2)x_1*10^(-(j-1)), with x_1<=1/20 radians. This is the earlier strict K_(m,l) actual common unit-major ellipse construction. To recall its key fact, choose root centers exactly at these labels and widths (4lambda x_i/5,4lambda y_j/5), lambda in (0,1]. The normalized scale excess above a²=1 is negative at lambda=0 because x_i≠y_j, and positive at lambda=1 because the middle positive term L[1-(A+B)^2/4] is >=(192/625)(x_i²+y_j²), whereas cos²d <=(x_i²+y_j²)/4. Hence an intermediate positive width gives a²=1 for every cross pair, with proper gap roots and strict labels. The argument holds at every aspect kappa>1.

Within each cluster, any two adjacent labels in its local angle order are adjacent in the entire circular stock. Their positive angular gap is small. Orient an ellipse major axis tangent at the angular midpoint and choose center c=x0+b sqrt(1-y0²)>x0 radially, with b=1/kappa, x0,y0 the endpoints' radial and tangential coordinates. Its unit-circle score is (x-c)²/b²+(1-x²)-1, strictly decreasing for x<=x0. Both chosen labels have zero score, all other labels have strictly smaller radial coordinate and positive score. A sufficiently small inward shift puts both chosen labels strictly inside and leaves every other sign positive. Thus the same fixed shape realizes each internal adjacency path edge.

Consequently the exact strict pair graph contains the join of the two internal paths P_m and P_l (all cross edges plus each path). An independent set can occupy only one path and at most ceil(path_size/2) labels there, so its size is <=ceil(l/2)=ceil(n/4). Every point net meeting all heavy ranges must hit each of these pair ranges, regardless of its behavior at larger ranges, and is therefore at least n-ceil(n/4)=floor(3n/4). The small n cases can be obtained by the same finite construction or trivial singleton. Rational Cartesian circle stock may again be obtained by perturbing the finitely many strict witnesses' labels along the true circle without changing their axes or signs. This completes (T).

## 4. Higher even threshold lower without an upper extrapolation

For arbitrary positive integer ell replace each label of a chosen strict lower stock of size m by ell distinct rational unit-circle points arbitrarily close to it. All finitely many chosen pair ellipses are strict at original labels, so sufficiently close clouds have every original positive/negative sign simultaneously preserved. Each former chosen exact pair trace is now an actual range containing exactly 2 ell labels, the union of its two clouds. Any strong net meeting all ranges containing at least k=2 ell labels selects at least one point in every cloud belonging to a vertex cover of the original path-join graph. Thus its cardinality is >=floor(3m/4)=(3/2)R-O(1), n=m ell and R=n/k=m/2. No assumption about traces that split the clouds is used; such additional traces can only increase the net size. The threshold-two upper's adjacency-independent omission step does not establish a higher-threshold upper.

## 5. Exact controls

The companion replay separately tests genuine rational-circle strict critical pair joins, including the internal path ellipses (not just cross edges), with independent exhaustive masks for the path-join independence number. It uses physical score enclosures with 52 decimal outward-rounded rational arithmetic and rigorous Machin/cosine intervals. For closed boundary controls it tests actual rational antipodal double-tangent ellipses with exact zero score at both points; it also constructs single tangent plus proper-arc ellipses of a=1 at rational tangent and interior labels via monotone exact rational bracketing of cos(beta), with exact zero at the tangent and true strict signs elsewhere. Finally a separate exact rational circular-order test executes the retained-semicycle weighted phase selection by endpoint sweep and independently checks the absence of all candidate near-antipodal pairs in the chosen stock, including highly skew ordered angles. These validate the precise geometric and boundary mechanisms, not a finite guess at the asymptotic coefficient.
