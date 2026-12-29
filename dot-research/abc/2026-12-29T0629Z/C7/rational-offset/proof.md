# Rational offsets can lose every equal-width pair on a fixed list of three rational cubics

## The claim, and which optimum it concerns

For a fixed list of rational cubics consider the whole-real-line upper envelopes before and after adding one constant per label. Count disjoint pairs of finite strict winning runs having the same owner, with endpoints \(a<c<b<d\) and \(b-a=d-c\), as in Chapter 4. There exists a fixed list of **three** rational cubics on which some real offsets produce a pair but **no rational offsets produce any pair at all**, even if the order of the offsets is left free, the end competitors may change, and no displacement is prescribed. The real witness also satisfies one fixed strict ordering of the offsets (add a common constant to make them positive if desired). In particular the maximum for a fixed input need not transfer from real to rational offsets. This does not assert a gap between the extremal functions maximized over all input lists.

The reference question is in the book's closing section “Prescribing the shape” and Chapters 04-paired-times, 04-many-pairs, 04-offset-fields, checked on main 80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e. The previously recorded large field degrees for fixed displacements do not themselves exclude rational offsets when displacements are unconstrained. No literature-wide priority claim is made.

## Input and real pairing

Put
\[
 u=x^3+x^2-2x-1,\qquad v=(x-7)^3-3(x-7)+1
\]
and take \(p_H=-u,\ p_I=0,\ p_R=v\). (Add \(2x^3\) to every score if degree exactly three is required.) All roots are simple; the three roots \(a_1<a_2<a_3\) of \(u\) each precede the three \(b_1<b_2<b_3\) of \(v\). They respectively lie in \((-2,-1),(-1,0),(1,3/2)\) and \((5,11/2),(7,15/2),(17/2,9)\). Thus \(p_H,p_R\) never both exceed zero, and the complete old word is
\[
                         H\,I\,H\,I\,R\,I\,R .
\]
Of its five finite runs four are bounded by consecutive roots of the *same* cubic comparison; the central run of \(I\) is bounded by \(a=a_3,b=b_1\). Take \(h=1/10\) or any sufficiently small \(h>0\). Give \(I,H,R\) respective offsets \(0,u(a+h),-v(b+h)\). The new interval \((a+h,b+h)\) is a strict winning run of \(I\): both \(u,v\) are strictly increasing from \(a+h\) to \(b+h\) (\(u'>0\) on \(x>1\), \(v'>0\) on \(x<6\)). The endpoint ties are simple, the offsets have order \(d_R<d_I<d_H\), and \(h<b-a\). This proves existence of a real pair.

## Arithmetic tools

The monic pair-comparison polynomials, up to a scalar and constant, are
\[
 u,\quad v,\quad w=(u+v)/2=x^3-10x^2+71x-161.
\]
If \(z\) of degree three takes a rational value under \(f=x^3+Bx^2+Cx+D\), its rational minimal polynomial is \(f-f(z)\). Hence its trace is \(s_f=-B\) and its centered conjugate squared norm is \(V_f=\operatorname{Tr}((z-s_f/3)^2)=2B^2/3-2C\). Here the three signatures \((s_f,3V_f)\) are
\[
                   (-1,14),\quad(21,18),\quad(10,-226).
\]
Traces distinguish the three polynomials and the three centered norms distinguish them too. The negative norm in the third pair is consistent with \(w\) being strictly monotone and having no three-real-root level.

The splitting fields \(A\) and \(B'\) of \(u,v\) are distinct totally real cyclic cubic fields: the defining monic cubics \(u(x)\) and \(v(x+7)=x^3-3x+1\) have no rational root and discriminants \(49,81\). The first field is totally ramified at seven by the Eisenstein polynomial \(u(x+2)=x^3+7x^2+14x+7\); the second is unramified there since seven does not divide its listed polynomial discriminant. Thus they are linearly disjoint, with compositum \(K\) of Galois group \(C_3^2\). All the field arguments below are independent of numerical approximations.

For two distinct conjugate roots \(s,t\) in one cyclic cubic field the gap \(L=t-s\) is nonzero, has trace zero, and has degree three. Moreover
\[
 \operatorname{Tr}(L^2)=3\operatorname{Tr}\bigl((s-\operatorname{Tr}(s)/3)^2\bigr).
\]
Indeed the three squared conjugate gaps run through the three unordered pairs of the three roots. This norm is 14 for a gap of \(u\) and 18 for a gap of \(v\).

We use one elementary descent lemma. If \(E/\mathbb Q\) is cyclic cubic, \(L\in E\setminus\mathbb Q\), \(c,d\) have individual degree at most three and \(d-c=L\), then \(c,d\in E\). Otherwise both are outside \(E\). Their respective rational minimal polynomials of degree at most three remain irreducible over \(E\): a factorization would give a root in \(E\), impossible since \(E\) is normal and containing any one rational conjugate would contain them all. Over \(E\), the two minimal polynomials are translates by \(L\) and have the same degree. Comparing their next-to-leading coefficients makes \(L\) rational, a contradiction.

## No rational pairing on any short run

At a finite endpoint on the changed envelope the owner ties a competitor. Under rational offsets the corresponding comparison \(u,v,\) or \(w\) therefore has a rational value there. In particular each such endpoint has degree at most three. For one of the four old short runs \((a,b)\), the width \(L=b-a\) generates its old cyclic cubic field \(E\). The descent lemma implies that any candidate endpoints \(c,d\) with \(d-c=L\) must lie in \(E\).

If one endpoint is rational the other has centered squared norm \(\operatorname{Tr}(L^2)=14\) or 18. Neither equals any of \(V_u,V_v,V_w\). Both cannot be rational. Thus \(c,d\) are nonrational degree-three field elements. Their traces agree since \(\operatorname{Tr}L=0\); distinct trace signatures force the same comparator polynomial \(f\) at both new endpoints. For a fixed owner the three monic polynomials correspond to distinct rival pairs. In particular the offsets give *the same level* at the endpoints. So \(c,d\) are distinct roots of the same irreducible translated cubic, conjugate in \(E\). The norm-of-gap formula yields \(3V_f=\operatorname{Tr}(L^2)\), which by distinct norms forces \(f\) to be the *old* comparator too.

A nonzero translate of an old cubic lobe cannot realize directed domination against that same competitor at the same width. In coordinates with the inflection at \(s\), a monic cubic is odd about \(s\) up to a constant. If \(f(a)=f(b)\) and \(f(a+h)=f(b+h)\), subtraction of the divided differences gives \(3h(a+b-2s+h)=0\). When \(h\ne0\), the new endpoints are \(2s-b,2s-a\). Reflection reverses the strict sign of the margin *relative to its endpoint level* throughout the interval, contradicting the same owner's strict win. This rules out all four short runs for every rational offset choice.

## No rational pairing on the central run

Let \(a=a_3\in A\), \(b=b_1\in B'\). The nine independent conjugates \(b_j-a_i\) are distinct: an equality would make a conjugate difference in \(A\) equal one in \(B'\), hence rational and of trace zero, hence zero. Thus \(L=b-a\) generates \(K\) of degree nine. As before, candidate \(c,d\) each have degree at most three. Their compositum contains \(L\), hence equals \(K\); both have degree three. In \(K\) the centered parts of the four cubic subfields are independent. More explicitly the relative average \(P_F(x)=\frac13\operatorname{Tr}_{K/F}(x)\) fixes \(F\) and sends an element of any other cubic subfield to its rational mean. Applying this projection for \(F=A,B'\) to \(d-c=b-a\), the two nonzero centered projections force
\[
       \{\mathbb Q(c),\mathbb Q(d)\}=\{A,B'\}.
\]

If \(c\in A,d\in B'\), then \(c-a=d-b=h\in\mathbb Q\). The centered norm of \(c\) is \(V_u\), so the rational value at \(c\) must be a value of \(u\); its required trace \(-1\) forces \(h=0\). In the other order \(c+b=d+a=r\in\mathbb Q\). The centered norms force \(v(c)\) and \(u(d)\) rational, hence their traces force \(r=14\) and \(r=-2/3\), respectively, an impossibility. This exhausts the remaining old run.

The independent replay performs exact discriminant, conjugation, trace, centered-norm and orbit checks, root isolation by endpoint signs and separation, and the entire old envelope sign check. No search over a finite denominator bound is used to infer irrationality; that assertion is the preceding field proof.
