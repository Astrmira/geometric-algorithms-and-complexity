# 248. Logarithmic strong nets at logarithmic bit precision for physical 3D slabs and congruent spherical shells

## Scope
This is an independent positive construction of the full Pach–Tardos even-even binary rectangle incidence at O(L) coordinate bits, **not yet for a single ordinary ball**. The ranges are actual ordinary Euclidean slabs or shells between two concentric ordinary spheres in R³. In particular a shell construction uses both its inner and outer boundary: dropping either boundary is not justified. These range families have fixed descriptive complexity, hence the usual logarithmic strong-net upper. The lower is exact and has polynomial relative clearance; it avoids the quadratic address-bit stretch of the known ordinary-ball realization. It isolates a possible C2 mechanism in high-overlap traces, rather than asserting a short-bit single-ball result.

For each L>=1, let Q=2^L. The source table has cell queries (s,t), s,t=0,...,Q-1. A data label R=(i,a,b), i=0,...,L, has a,b even and denotes the aligned rectangle
 [a 2^i,(a+1)2^i) times [b 2^(L-i),(b+1)2^(L-i)).
Only blocks within the Q by Q table are retained. There are m=(L+3)Q/4 distinct labels. We give two different physical slab realizations, one on a saddle and one on a hyperbolic cylinder. The saddle realization subsequently gives actual congruent spherical shells.

## 1. Saddle: a two-sided tangent plane captures each dyadic rectangle

Write A_s=[s]_8 for the base-eight reading of the L binary digits of s, and D=8^L=Q³. For rectangle R put U=8^i, V=8^(L-i), so UV=D, and X0=A_(a 2^i), Y0=A_(b 2^(L-i)). Define integer data

 X=14X0+U, Y=14Y0+V, p_R=(X,Y,XY).

For query (s,t), put x=14 A_s and y=14 A_t. We claim that

   |(X-x)(Y-y)| < 2D                                   (1)

holds exactly for the source incidence.

Indeed, the free lower i digits of an address inside the horizontal block contribute a sum S in [0,(U-1)/7]. For i>=1, the leading free digit is zero or one. In the first case S <= (U/8-1)/7; in the second case S >= U/8. Therefore
       3U/4 <= |14S-U| <= U .
For i=0 there is no free digit and the distance equals U=1, so the same inequality holds. For an outside address, the different fixed prefix start differs by at least U (it is a distinct multiple of U), while any free suffix is smaller than U/7. Consequently the absolute distance from the chosen center before multiplying by 14 is at least U-U/7-U/14=11U/14. Thus
 inside horizontal: 3U/4 <= |X-x| <= U;
 outside horizontal:             |X-x| >= 11U.
The vertical statement is identical with V. Every factor is bounded away from zero, even on one coordinate inside and the other outside. Hence inside both gives product magnitude <=D; outside at least one gives magnitude >=(33/4)D. The threshold 2D gives strict slack on both sides.

Now n=(-y,-x,1) is an actual tangent-plane normal at (x,y,xy) of the hyperbolic paraboloid z=XY. Its signed affine functional is

        n dot p_R+xy = (X-x)(Y-y).

Thus (1) is a genuine symmetric slab around this tangent plane, not a bounding box or a surrogate distance. Both sides are necessary in this rule. All data coordinates, normal coordinates and affine offsets are integers with O(L) bits: X,Y<=3D, x,y<2D, XY<=9D². Distinct labels give distinct data points. Different layers have distinct X: if 14X0+8^i=14X0'+8^j with i>j, both X0,X0' are multiples of 8^j, so division by 8^j equates an even integer to the odd integer 8^(i-j)-1. Within each layer the two prefix starts determine X,Y distinctly.

The construction exploits the **central gap between the two top free Cantor digits**. It uses a lower as well as upper bound on each inside absolute displacement. Without the lower bound, multiplying by the second displacement would not exclude points outside only one coordinate. Neither a univariate threshold of a signed product nor a one-sided tangent halfspace realizes this table in general.

## 2. Interleaving: a different exact dual slab realization on a hyperbolic cylinder

There is also a useful independent construction whose query-plane normal has fixed third coordinate -1 and whose physical data lie on u1 u2=1. Fix B=4 and read each binary address in base B². Write x_s=[s]_(B²), y_t=[t]_(B²). At layer i put S_i=B^(2i) and lambda_i=B^(4i-2L+1). Let X,Y be the two prefix start addresses for the rectangle (with all free lower digits zero) and z_R=X+lambda_i Y.

In projected address x_s+lambda_i y_t, the x bits occupy even integer exponents of B; the y bits occupy odd integer exponents after the indicated shift. The least significant fixed x exponent is 2i and the least significant fixed y exponent is 2i+1. Thus the fixed prefix union has no carries or overlapping exponents, and all free suffix exponents are strictly below 2i.

If both prefixes match, the difference from z_R is a nonnegative sum of digits at positions strictly below 2i, so it is < S_i/(B-1)=S_i/3. If a fixed prefix differs, take the largest changed digit exponent h>=2i. All lower-position signed differences have magnitudes at most one per position, including the free suffix positions. Therefore the first changed digit dominates their sum, giving absolute difference >(1-1/(B-1)) B^h >= 2S_i/3. Consequently the exact source rectangle equivalence is

            |x_s+lambda_i y_t-z_R| < S_i/2.             (2)

The layer-dependent width satisfies the useful identity S_i/sqrt(lambda_i)=B^L/2. The physical data and query normal can now be written

     u_R=(1/sqrt(lambda_i), sqrt(lambda_i),z_R/sqrt(lambda_i)),
     v_(s,t)=(x_s,y_t,-1).

All coordinates are rational powers and sums of powers of 2 with O(L) numerator/denominator bits; one common power of 2 also turns the entire physical data stock into integers with O(L) bits. Its labels are distinct: lambda_i distinguishes the layer, and fixed prefix digit interleaving distinguishes z_R within the layer. The physical point lies on the hyperbolic cylinder u1 u2=1. The slab

                |v_(s,t) dot u_R| < B^L/4               (3)

has exactly the true incidences by (2). This route replaces the highly stretched single-axis address by interleaving with a layer-dependent slope. The width-squared/slope relation is exact. Squaring (3) does not, however, make it an ordinary ball: its quadratic form depends on the query normal. The slab-to-ball step remains a mathematical obstacle.

## 3. Actual rational-center congruent shells on the saddle stock

The saddle realization has a direct conversion to two concentric-sphere tests, even with identical rational inner and outer radii for the entire finite query family.

Rescale the source x,y,X,Y from section 1 by the common factor 1/(16D); let x',y',X',Y' be these normalized coordinates and put
        p'=(X',Y',X'Y').
These actual rational data have O(L) bits and remain distinct. They have norm less than 1. Write
        n'=(-y',-x',1), nu=n'/||n'||, a=x'y'/||n'||.
Since 0<=x',y'<1/8, one has 1<=||n'||<2. With w=1/(256D), the actual signed distance
        d=nu dot p'+a
to the query tangent plane has |d|<=w for internally matching labels and |d|>4w for all externally nonmatching labels, by the product bounds. Also |d|<2.

Fix the same R=4096D for all queries. At the real center c=(R-a)nu, decomposing p' into normal and perpendicular components gives the exact identity

        |p'-c|²=(R-d)²+|p'_perp|².

Because R-d>=R-2>0 and |p'|<1, it follows by the difference-of-squares identity that

        0 <= |p'-c|-(R-d) <= 1/(R-2) < w/8.

Therefore the actual spherical shell with this center and the fixed inner and outer radii R-2w and R+2w contains every matching data label strictly and excludes every nonmatching label strictly. The inclusion margin in radial distance is at least 7w/8; the exclusion margin exceeds 15w/8.

The center c involves a norm square root, but choose a rational coordinate approximation c_hat with Euclidean error <w/8, e.g. sufficiently fine fixed dyadic grid of step <=w/32. The reverse triangle inequality gives an absolute change of point distance at most this error, preserving every strict sign. The resulting centers and the two common radii are rational with O(L) bits (norm c=O(D), spacing Theta(1/D)), and all actual included labels have radial clearance >3w/4 from both boundaries. All excluded labels have radial distance from the shell >7w/4. This is a polynomial relative margin of order w/R=Theta(D^-2), or Theta(Q^-6), and hence N^-O(1) in the number of data labels. Rescaling makes the shared shell thickness one if desired. The two concentric balls themselves are ordinary Euclidean balls; their set difference, not either one alone, is the desired range.

For an entirely integer squared-distance construction without approximating normals, use unnormalized saddle data, M=128D^4 and c=M n from section 1. With H=M²||n||²+2M xy, one has

        |p-c|²-H = -2M(n dot p+xy)+||p||².

Take the shell between squared radii H-4MD and H+4MD. The lower squared radius is positive because ||n||>=1, xy>=0 and M>4D. Every data norm squared is <=99D^4. The inside product bound gives absolute squared-distance deviation at most 2MD+99D^4<3MD, and the outside product bound gives deviation greater than 16MD-99D^4>15MD. Thus this is another strict physical shell realization with integer centers, inner and outer squared radii of O(L) bits. The previous normalized construction is stronger in using the same actual inner/outer radii for every query.

## 4. Full logarithmic hitting lower and arbitrary finite parameters

The existing binary path partition theorem (repository main notes/45_joint_sample_threshold_bounds.md section 2; Pach–Tardos) states that for any selected label subset S, some Q/2 grid queries avoid S and partition all the m-|S| unselected labels. If |S|<m/2, one avoiding grid query hits more than m/Q labels. For threshold k=floor(m/Q)+1, every strong net for our actual slabs or actual congruent shells therefore has size at least m/2. Here k=Theta(L) and R=m/k=Theta(Q), whence the lower is Omega(R ln R), which matches the usual bounded-VC upper. Each of the two slab stocks and the congruent-shell stock also retains the exact path-partition guarantee for arbitrary deletion, not just an estimated hitting number.

The same theorem transfers to joint finite N,k with the usual order min{N,(N/k)(1+ln(N/k))}, and O(log(2N)) bit precision, allowing N and k to choose the stock. Namely use the argument of main note45 section 4: for N/k>=4 take Q the largest power of two at most (N/k)/2 (so Q>(N/k)/4). If m>N retain any N labels; the path partition lower is N-(k-1)Q/2 >=3N/4. Otherwise create floor(N/m) or ceil(N/m) distinct near copies of each label to make exactly N points. Every original strict trace is preserved on the whole cluster. With fewer than m/2 selected clusters, an avoiding path hits more than m/Q original labels, hence more than floor(N/m)*m/Q>=N/(2Q)>=k actual points. This proves the desired lower, and N/k<4 uses at least one chosen point. Existence of small rational distinct clusters with O(log N) bits here is quantitative: original data and query parameters have magnitude and denominators bounded by powers of Q<=N, and the shell's radial margin (or the slab's Euclidean plane-distance margin) and distinct data separation are at least inverse powers of Q. Choose a common finer dyadic grid spacing N^-C for a sufficiently large absolute constant exponent C and place at most N distinct rational tiny translations around each point. All original physical signs persist. Congruent shell radii remain unchanged. The actual coordinates for the exactly-critical original stock remain on the advertised saddle or hyperbolic cylinder, whereas the padded near-copy stocks need not lie exactly on those surfaces.

These are genuinely high-overlap PT traces; the known sparse-incidence obstruction for ordinary 3D balls does not apply to slabs or shells, nor is it a bound on all high-overlap PT patterns. This packet proves the short-bit full-log construction for slabs and shells, but it does not close free ordinary-ball C2. A single-ball transfer would have to remove the indispensable two-sided test without destroying the path partition or otherwise give a new actual hard incidence.

## Native control
The independent exact replay computes the true integer saddle slab powers and shell squared distances, the interleaved hyperbolic-cylinder slab inequalities by rational scaling, both node-center lower/upper displacement bounds, exact expected table incidences, and common-radius shell signs for rational centers computed by rigorously bounded integer square-root approximation (no floating sign tests). The analytic inequalities above hold for all L; the replay is a finite check, not an inference about growing-depth realizability.
