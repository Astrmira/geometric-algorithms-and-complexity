# Arithmetic necessity for sub-square density in periodic all-shear covers

In the local thin-ellipse all-shear model of the preceding theorem, an arbitrary periodic stock covers all translates of the unit disk after every shear S_t(x,y)=(x,y−t x), t∈R. The exact lattice optimum is 1/2; the previous arbitrary-periodic lower was approximately 0.422. The following structural result shows a broad sharp subclass and pinpoints a necessary arithmetic obstruction to beating 1/2.

Every such periodic cover has a primitive vertical period (0,h), horizontal-period spacing d>0, and finitely many vertical-column cosets per horizontal period, as established previously. Suppose for every horizontal x the actual distinct **positive-width eligible column coordinates** x_i with |x_i−x|<1 are rationally affinely independent, i.e.

    no nonzero integer vector k has sum_i k_i=0 and sum_i k_i x_i=0.

Then the stock density is at least 1/2, sharp even in this class (the ordinary square lattice of spacing √2). In particular any putative periodic all-shear stock of density <1/2 must contain a local group of at least three distinct columns within an open horizontal interval of length two possessing a nontrivial integer affine dependence. This is a necessary, not sufficient, condition for lower density; it indicates why random perturbations may not exploit nonlattice phase cooperation. We make no assertion about the full large-κ rotating-ellipse problem.

## 1. Independent phases force at least one column to cover alone

Fix a physical horizontal location x. For an eligible column x_i, its vertical points are finite offsets modulo h. Let W_i be the closed union of intervals in R/hZ of halfwidth sqrt(1−(x_i−x)²) around these offsets. Every shear and vertical query is covered iff the bands

    (y−t(x_i−x)) mod h ∈ W_i

cover the entire (t,y) cylinder.

Columns of zero width (|x_i−x|=1) contribute only finitely many intercept point residues, and their bands are closed sets with empty interior in the cylinder. They are unnecessary when testing whether the remaining bands cover: otherwise the complement of the finite union of the positive-width closed bands is a nonempty open set, which cannot be covered by a finite union of those nowhere-dense zero-width bands. Thus retain only positive-width eligible columns.

Consider the joint phase orbit (y/h − (t/h)(x_i−x))_i mod1 as t,y range over the reals. This is a continuous additive subgroup of the K-dimensional torus. It is dense in the whole torus if there is no nonzero integer vector k annihilating both direction vectors, i.e. if sum k_i=0 and sum k_i(x_i−x)=sum k_i x_i=0 only for k=0. A direct proof uses averaging of torus characters over growing parameter rectangles: for each nonzero integer k at least one of its two frequencies is nonzero, so its average tends to zero, and trigonometric approximation implies no nonempty torus open set can be omitted by the orbit. This requires no generic density assertion about one shear parameter alone.

If all W_i are proper closed subsets of the respective circle, their open complements have a nonempty open Cartesian product. The dense phase orbit therefore hits that product, giving an actual missed vertical query for an actual shear. Contradiction. Hence **at least one column alone is full at every x** under the independence assumption.

## 2. Column-wise resource and sharp bound

For each column type i let n_i be its number of points per vertical period h and q_i=n_i/h. Its full vertical coverage at a horizontal distance u can occur only when 2 n_i sqrt(1−u²)≥h. This requires q_i≥1/2 and

    |u|≤r_i=sqrt(1−1/(4q_i²)) ≤q_i,

where the last inequality follows from (q_i−1/(2q_i))²≥0, equivalently q_i²+1/(4q_i²)≥1. The set of x at which one column can cover alone is therefore contained in a union of periodic intervals with total length per horizontal period at most 2 sum_i r_i ≤2 sum_i q_i. By §1 these intervals cover the real line, so d≤2 sum_i q_i=2N/h where N is total points per period, proving N/(dh)≥1/2.

For sharp attainment choose the square lattice of spacing √2. It covers after every shear by nearest column and nearest vertical point, as already proved. Each eligibility interval of diameter two contains at most two of its columns, which are rationally affinely independent (two distinct real coordinates cannot have a nontrivial affine relation).

More generally if minimum horizontal column separation is at least one, every open eligibility interval |x_i−x|<1 contains at most two distinct columns. The boundary zero-width cases were addressed above. Thus this whole subclass obeys the sharp bound. Another natural case is horizontal period d>2 with generic real column offsets: same coset repeats cannot be simultaneously positive-width eligible; for any finite subset of distinct cosets and integer shifts, a nontrivial affine relation is one proper affine hyperplane in the offset parameters. Outside a countable union of such hyperplanes no local affine relation occurs. This is an almost-everywhere statement about the column offsets, not a claim that every vertical phase placement then covers.

Contrapositively, if density<1/2 then the individual full intervals cannot cover the line, so at some x no one column is full despite universal cover; its positive-width eligible column coordinates have a nontrivial integer affine dependence. At least three are necessary, and all those columns span strictly less than two.

## 3. Real independent controls

The replay checks actual phase avoidance for two real columns by exact solution of two linear equations, and for a genuinely irrational affinely independent triple by a concrete algebraic √2 phase recurrence and exact gap intervals (the recurrence finds a real t,y, not an abstract choice of arbitrary phases). It also rechecks the genuinely dependent 0,1,2 three-band cover of total length two from the preceding theorem to illustrate why the independence hypothesis matters. Finally actual two-column square/sheared disk power comparisons and column-radius estimates verify the elementary lower-stock resource calculation. The three-band control is for the local cylinder model only: it is not evidence of an actual global periodic density below 1/2.
