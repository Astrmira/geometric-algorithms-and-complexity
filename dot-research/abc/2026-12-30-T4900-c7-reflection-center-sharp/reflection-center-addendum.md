# C7 addendum: a reflection center lies inside the old run

This short refinement sharpens the generic bound in the
quadratic-norm leading family of the preceding polynomial
leading-curve packet. It uses the actual marked interval
ordering rather than any transfer-graph cycle estimate.

For an independent-field swapped reflection of a marked
old run \((a,b)\) and its new run \((c,d)\), the root
correspondence gives exactly
\[
c+b=d+a=r,\qquad r=\mu_{\rm old}+\mu_{\rm corresponding\,new}.
\]
Since \(a<c<b<d\), its reflection center satisfies
\[
r/2=(b+c)/2\in(c,b)\subset(a,b).
\]
Thus two independent reflected marks whose reflection
parameter \(r\) is the same cannot coexist with disjoint
old intervals. This remains true at the replacement offset
sample of the prior coefficient-sparse field argument:
the old intervals stay fixed, and that sample preserves
the strict overlap and forward-shift conditions. It does
not require a further disjoint-new-span condition at the
sample.

In the leading family
\(A_i=i>0,\ B(A)=A^2,\ C(A)=2A^3/5\), the norm collision
partner of donor \(j\) at owner \(i\) is necessarily
\(j'=4i-j\). An independent-field preserved-order transfer
cannot use the same color because its positive shift
would then be zero. Changing both endpoint colors to
their distinct partners would give two different mean
shifts \((2j-4i)/3\), since the old donor labels are
distinct. Hence every independent mark is a swapped
reflection, and its parameter is
\[
r=\mu_{ij}+\mu_{ij'}
=-(2i+j+j')/3=-2i.
\]
The reflection center is the same for every such mark
of one owner. Consequently there is **at most one
independent mark per owner**, without discarding any
norm collision and without partitioning transfer edges.

In the face-value original mark definition, an owner
must have both a greater-offset and a lesser-offset
competitor: just before the new run starts the owner
is still the strict old winner, so any different new
winner has strictly greater offset; just after the
old run ends the owner is still the strict new winner,
so an old winner has strictly lesser offset. The
same necessary condition need not be imposed at the
replacement weak midpoint sample, but the original
marks still contain neither minimum-offset nor
maximum-offset labels as owners. With distinct offsets
there are consequently at most \(N-2\) possible
original marked owners.

Apply the same endpoint-discard and coefficient-sparse
field reduction as in the previous theorem: at most
\(2(N-1)\) charged marks and at most
\((N-1)\log_3 11\) selected/dependent-field marks.
All surviving independent marks now number at
most \(N-2\). Thus the genuine quadratic-positive-norm
collision fiber enjoys the sharper generic bound
\[
M_{\rm pair}(N)\le
(2+\log_3 11)(N-1)+N-2
=(3+\log_3 11)(N-1)-1<5.183(N-1).
\]
The previous 7.559 constant in the general polynomial
packet was a valid but weaker graph bound.

More generally let \(B(A)=uA^2+vA+w\) and let
\(C(A)\) have degree at most three, so that the
centered norm at each owner \(\alpha\) is a quadratic
or lower-degree polynomial in donor leading value.
If its quadratic coefficient is nonzero, equality
with a distinct donor fixes the sum \(j+j'=S_\alpha\)
of their leading values, independent of \(j\).
The mean is \(\mu_{\alpha j}=-(u(\alpha+j)+v)/3\).
If \(u\ne0\), the two required translated mean shifts
for different old donors cannot agree; if \(u=0\)
every mean shift vanishes in any case.
Thus independent translations are impossible.
For every reflection the parameter
\(r=-(u(2\alpha+S_\alpha)+2v)/3\)
is fixed at that owner, giving the same at-most-one
independent mark per owner. This applies even at
owners with an even, but nonconstant, quadratic
norm polynomial: there is no need to discard such
owners. If the quadratic coefficient is zero,
a nonconstant linear norm polynomial allows no
distinct same-norm donor at all, so no independent
transfers. The norm can be constant for at most
one exceptional owner unless its dependence on
both donor and owner is constant, the case of
affine \(B,C\) already giving a linear envelope.
The one exceptional owner costs at most
\((N-1)/2\) uncharged marks and the same old-field
budget applies to all remaining owners.

This is still a generic-old-constant result for
the indicated leading families, not the unrestricted
marked-pair conjecture. Its new reflection-center
observation, however, applies at every actual or
sampled independent swapped reflection irrespective
of the leading family.
