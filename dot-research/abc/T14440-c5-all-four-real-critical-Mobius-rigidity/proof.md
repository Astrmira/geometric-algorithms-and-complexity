# Full real metric rigidity at all four Severi equalities via the cubic and the Lorentz form

## Theorem
Let S⊂R^d be a connected embedded real-analytic k-manifold. Assume its homogeneous norm-lift complex projective Zariski closure X is smooth, irreducible, nondegenerate and dim_C X=k. Suppose some ambient stock sequence has an area-AC weak limiting probability on S and positive normalized exact ordinary-ball pair-trace limsup. If equality holds in the conditional bound d+1=3k/2+2, then necessarily (k,d)=(2,4),(4,7),(8,13),(16,25), and the image of S in the conformal compactification of R^d is a relatively open subset of a Möbius image of the corresponding real **compact** rank-one projective plane over R,C,H,O.

Thus the smooth complex equality classification upgrades to a full real Möbius rigidity, including the exceptional octonionic case. The additional real-projective-compact-form hypothesis in the published T14415 packet is no longer necessary when the equality assumptions hold. No classification of general real forms of E6 or separate Tits-diagram argument is required. The algebraic smoothness and dimension assumptions remain essential here; no claim is made for arbitrary analytic transcendental embeddings or H(16,3).

## 1. Recover a real Jordan structure from the actual Lorentz quadric
By the conditional density–secant theorem the published T14320 packet and Zak's classification, at equality X is complex projectively equivalent to one of the four Severi varieties, equivalently the rank-one projective locus in the complexification J_C of J=Herm_3(A), with a=dim_R A∈{1,2,4,8}, N=dim_C J_C=3+3a=d+2. We use the usual complex rank-three Jordan determinant cubic D_0, whose zero hypersurface is the secant variety of X. The complex determinant-similarity group has three projective orbits: rank-one, rank-two and rank-three, represented by diag(1,0,0), diag(1,1,0), I. These classical facts, including the compact-plane complexifications and the rank strata, are stated explicitly in Atiyah–Berndt, Projective planes, Severi varieties and spheres (2002), §8 Appendix, https://arxiv.org/pdf/math/0206135 ; the exceptional case is also Iliev–Manivel §3.1, https://arxiv.org/pdf/1102.3618. We use them as known complex projective facts.

Choose a complex linear coordinate identification F:J_C→R^{d+2}⊗C realizing the given projective equivalence. Pull the physical complex conjugation back to an antilinear involution τ on J_C. Since the real norm lifts are Zariski dense in X, τ preserves the rank-one locus and consequently its irreducible cubic secant hypersurface. The determinant D_0 therefore has a nonzero complex scalar multiple D which is real under τ, meaning D(τ x)=overline(D(x)). Indeed conjugation of its polynomial gives another cubic equation of the same irreducible hypersurface, differing by a scalar of modulus one; choose a phase to normalize it.

The physical standard quadratic equation
   Q_phys(w)=w_0 w_{d+1}−sum_{i=1}^d w_i²
has one positive and N−1 negative directions. Its pullback Q to J_C is real under τ, nondegenerate and vanishes on X. All complex quadrics vanishing on the rank-one locus are exactly the derivatives of D. To justify the latter equality, the whole real quadric ideal on the compact chart was computed explicitly in the earlier normalization packet using weights 2/3/4; its basis consists of the N components of the polynomial adjoint x#. Complexifying gives the same complete complex ideal, since the real chart is Zariski dense. The standard rank-three Newton identity
   D_0(x)=(Tr x)^3/6−(Tr x)Tr(x²)/2+Tr(x³)/3
and associativity of the trace pairing give dD_0|_x(L)=<L,x#>, where x#=x²−Tr(x)x+q(x)I, q(x)=1/2[(Tr x)^2−Tr(x²)]. This is a polynomial identity of the original compact Jordan algebra and hence of its complexification, including O; the powers and trace product are Jordan operations. The trace pairing is nondegenerate and the adjoint components independent, so the directional derivative map is a linear isomorphism onto the N-dimensional quadric ideal.

Consequently there is a unique L∈J_C such that Q(x)=dD|_x(L) for all x. The reality of Q and D under τ implies τ L=L by differentiating that reality identity and using uniqueness. Also D_0(L)≠0: otherwise L=0 or is in one of the two rank-deficient complex orbits. By a determinant-similarity move and nonzero scaling, take it to diag(1,0,0) or diag(1,1,0). Such a move preserves degeneracy of the directional derivative quadric (up to nonzero scalar and invertible coordinate change). But for a diagonal L the quadric <L,x#> equals the sum
   λ1(st−|z|²)+λ2(rt−|y|²)+λ3(rs−|x|²)
in diagonal coordinates r,s,t and off-diagonal block coordinates x,y,z. A zero λ_i makes the corresponding a-dimensional off-diagonal block absent, so the quadric is degenerate over C, contrary to Q. Thus L lies in rank-three orbit.

By another complex determinant-similarity move g choose g L=I (first projectively, then rescale the linear operator). Transport the real structure to τ'=g τ g^{-1}; it now fixes I. The transported real cubic D'=D∘g^{-1} equals cD_0, where
   c=D'(I)=D(L)∈R\{0},
because D_0(I)=1. Thus the canonical complex cubic D_0 is real under τ'. The transported physical quadric is
   Q'=dD'|_x(I)=c q(x).
In particular on the real fixed vector space W=(J_C)^{τ'} this form has physical signature (1,N−1).

We next prove W is closed under the existing Jordan product, not merely a real vector space carrying the cubic. The canonical unit I is τ'-fixed; Tr(x)=dD_0|_I(x) and q(x)=dD_0|_x(I) are real under τ'. If q_b denotes the symmetric bilinear polarization, the trace pairing is recovered as
   β(x,y)=Tr(x)Tr(y)−2 q_b(x,y).
It is nondegenerate and real under τ'. The adjoint x# is the unique gradient of D_0 with respect to β, hence τ' preserves it. Using
   x²=x#+Tr(x)x−q(x)I
and polarization of squares shows τ' preserves the complex Jordan product. Therefore W is a real unital Jordan form whose complexification is the original simple complex J_C, with its original trace and rank-three characteristic identities. This argument does not assume the real form is Euclidean.

## 2. Lorentz signature forces the positive real form
The scalar c could prima facie have either sign, so we must exclude the negative case rather than silently choose a sign of the determinant.

The unit I satisfies q(I)=3, β(I,I)=3; q_b(I,x)=Tr(x), so the trace-zero hyperplane is q-orthogonal to I. Also β=−2q_b on that hyperplane. If c>0, q has signature (1,N−1), positive on I; hence β is positive definite on the trace-zero hyperplane and on I, and W is a Euclidean Jordan algebra.

Suppose instead c<0. Then q has signature (N−1,1), positive on I, and β on W has signature exactly (2,N−2). We show this is impossible by constructing three orthogonal positive trace-norm vectors.

There exists a real rank-one element with nonzero trace: the original real lift set, after the coordinate changes, is Zariski dense in the rank-one X, and its trace functional cannot vanish identically there (it does not vanish at the standard diagonal rank-one matrix). Normalize one such element to trace-one e∈W. Since e#=0 also q(e)=Tr(e#)=0, so e²=e. Its complex rank is one. Consequently its Peirce spaces have J_1(e)=C e and nonzero J_{1/2}(e); the corresponding real spaces in W have J_1(e)=R e and nonzero half-space. For clarity this dimension fact can be taken from the explicit complex automorphism orbit: the complexification of the compact Jordan automorphism group has two orbits on the projective rank-one locus, trace zero and its complement (Atiyah–Berndt, §8 near the end, the discussion of the hyperplane Tr=0), so a trace-one rank-one idempotent is conjugate to diag(1,0,0) by a trace-preserving Jordan automorphism. At that matrix the dimensions are explicitly 1 and 2a. Alternatively these are the standard primitive-idempotent Peirce dimensions. Since e is real, the real eigenspaces of L_e complexify to those complex eigenspaces.

The Peirce identities are polynomial Jordan identities (see Faraut–Korányi, Analysis on Symmetric Cones, Ch.IV; https://doi.org/10.1093/oso/9780198534778.001.0001), and hence hold in W by complexification. In particular the eigenspaces of L_e for 0,1/2,1 are pairwise β-orthogonal (trace pairing associative), and the product of two half-space elements lies in the sum of the 0- and 1-spaces.

Now e and I−e are orthogonal positive trace-norm vectors:
   β(e,e)=1, β(I−e,I−e)=2, β(e,I−e)=0.
Under assumed signature (2,N−2), their common β-orthogonal complement is negative definite. Pick nonzero real u in the Peirce half-space, which lies in this complement. Put λ=β(u,u)/2<0. By the Peirce square rule and associativity of the trace pairing,
   u²=λ e+v, v∈J_0(e),
because β(u²,e)=β(u,u∘e)=β(u,u)/2.

We have Tr u=0 and Tr u³=β(u²,u)=0 by orthogonality of distinct Peirce spaces. The Newton identity therefore gives D_0(u)=0, q(u)=−λ. The rank-three Jordan Cayley–Hamilton identity
   u³−Tr(u)u²+q(u)u−D_0(u)I=0
implies u³=λu. This identity holds polynomially on the starting compact rank-three algebra by its spectral theorem, then on J_C and on W. Jordan powers are associative, so (u²)²=u^4=λu². Since e∘v=0, comparing squares yields
   v²=λ v,  Tr(v)=Tr(u²)−λ=2λ−λ=λ.
Thus f=v/λ is a real trace-one idempotent with e∘f=0. Then h=I−e−f is also a real trace-one idempotent orthogonal to both. In the trace pairing e,f,h are three mutually orthogonal vectors of squared norm one, contradicting positive index two. This excludes c<0.

Hence c>0 always, so β is positive definite and W is a simple Euclidean Jordan algebra: simplicity follows from simplicity of its complexification and the associative positive trace pairing gives the Euclidean axiom. It has rank three because it is a real form of a rank-three complex algebra (equivalently apply the same Peirce construction with λ>0 to obtain a real three-frame, and complex rank excludes higher). By the classical classification of simple Euclidean Jordan algebras (Faraut–Korányi Ch.V), the simple rank-three forms are Herm_3(R), Herm_3(C), Herm_3(H), Herm_3(O), distinguished by dimensions 6,9,15,27. Therefore W is real Jordan-isomorphic to the compact J for this specific a. The isomorphism preserves trace, q, and rank-one locus.

## 3. Return to actual Möbius geometry
After the above complex coordinate move g, the physical homogeneous real space is identified with W, and the physical Lorentz form is c q with c>0. Compose the real Jordan isomorphism J→W with that physical coordinate identification. The resulting real linear isomorphism takes the compact rank-one locus to the actual real X locus, and takes the physical Lorentz form to c q on J.

The earlier explicit standard map
   F_0(M)=(r+s,(r−s)/2,bar(x),bar(y),z,(r+s)/4+t)
for M=[[r,bar(x),bar(y)],[x,s,z],[y,bar(z),t]], satisfies Q_phys(F_0(M))=q(M). Composing with F_0^{-1} thus gives a real projective transformation preserving the physical Lorentz quadric up to positive scalar and mapping the standard real compact locus to the actual X locus. Such a transformation acts as a Möbius transformation on the conformal sphere (fix infinity by a translation and inversion, then the remainder is an affine similarity; full elementary verification in the earlier compact normalization packet). The embedded real lift of S is relatively open in that smooth real locus because their manifold dimensions agree and the lift is an immersion.

This proves the claimed full real metric rigidity for ALL FOUR critical dimensions under the explicit complex smoothness and dimensional assumptions. The argument converts the ordinary-ball Lorentz condition into a positivity theorem for a reconstructed real Jordan form, rather than invoking a classification of the exceptional real Lie-group forms.

## 4. Prior-art boundary and dependencies
The four compact projective plane Hermitian embeddings in spheres, their complexification into Severi varieties, the cubic rank strata, and the spherical/projective quadrics representing plane incidence are classical; Atiyah–Berndt gives explicit discussion in §5, §7 remark 2, §8. We do not claim those classical constructions as new. This packet's argument is the specific Lorentz quadric → real Jordan form → positive signature → full real Möbius normalization, used in the earlier finite exact ordinary-ball density setting. It builds on the independently proved ordinary-trace weak-limit density-to-tangent criterion, entire quadratic ideal computation, and explicit real physical support theorem. Standard Jordan algebra and Zak results are used as stated; the negative-sign exclusion is an explicit new argument within those hypotheses.