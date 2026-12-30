# Constant derivatives, affine Walsh support, and exact XOR footprint under direct nonlinear pieces

Pure finite-dimensional Boolean Fourier algebra. This extends the preceding exact translation alphabet/stabilizer note, separating true anti-periods from nonlinear translation structure. No target-conditioned distribution, physical carrier, or generic acquisition claim.

## 1. Constant-derivative subspace and anti-period character

Let f:V→GF(2), V=GF(2)^d. Besides W_f={v:D_v f=0}, define

P_f={v:D_v f is a constant function}.

The set P_f is linear: translations commute, and if D_u f,D_v f are constants their sum is D_(u+v)f (the mixed difference of a constant vanishes). Write c_f(v) for the constant bit on P_f, an additive linear character of that subspace. Its kernel is W_f. Hence dim P_f−dim W_f is 0 or 1, with the second case precisely when f has an anti-period (constant derivative 1).

Let H_f=ann W_f as before, and K_f=ann P_f. Then K_f⊂H_f with codimension ε_f=0 or 1. Call K_f the constant-derivative footprint, which excludes any single linear anti-period contribution. For a quadratic f, P_f is exactly its polar radical and K_f is the image of the alternating polar (the homogeneous derivative rows), by the usual quadratic difference formula.

## 2. Affine Walsh support and exact linear-phase separation

Let S_f={λ∈V*:hat s_f(λ)≠0}, where s_f=(−1)^f and the Fourier-Walsh transform is normalized. This support is nonempty. Translation by v multiplies each Fourier coefficient by (−1)^{λ(v)}. It changes s_f by an overall sign precisely when these multipliers agree for all λ∈S_f, i.e. when v annihilates every difference λ+μ with λ,μ∈S_f. Therefore

K_f=span{λ+μ:λ,μ∈S_f}.

Equivalently choose any λ_f∈S_f; the affine hull of the support is λ_f+K_f, and the coset λ_f+K_f is independent of this choice. In particular

H_f=span S_f=K_f+<λ_f>.

The function g_f=f+λ_f (XOR with the homogeneous linear form) has sign Fourier support S_f+λ_f, which contains zero and spans K_f. Hence H_{g_f}=K_f, and its constant-derivative footprint is also K_f because shifting support preserves all differences. It follows that g_f has no anti-period, factors through exactly K_f readouts, and f=λ_f+g_f is an exact separation of its one linear phase from a no-anti-period function. More intrinsically any choice of linear form in the coset λ_f+K_f cancels the constant derivative character, but the choice from actual Fourier support ensures nonzero constant Fourier coefficient of g_f. This latter point will be useful in the direct convolution proof. The linear phase is unique only modulo K_f, not as a specific vector.

## 3. Exact XOR formula for mutually direct constant-derivative footprints

Take functions f_1,...,f_m on V such that their K_i=K_{f_i} are mutually direct as a linear sum; no requirement that their full H_i be direct. Choose actual Fourier frequencies λ_i∈S_{f_i}, let g_i=f_i+λ_i, and let G=sum_i g_i (Boolean XOR throughout). Each sign function s_{g_i} has support T_i⊂K_i, contains zero in its support, and span T_i=K_i.

Because s_G=product_i s_{g_i}, its Fourier coefficient at ξ is the convolution sum of products of coefficients over tuples (μ_i∈T_i) whose sum is ξ. Directness of K_i makes the addition map on the product of support sets injective: if two tuples sum to the same ξ, their componentwise differences lie in direct spaces and sum to zero, forcing equality. Consequently there is no cancellation in this Fourier convolution, and its support is exactly the Minkowski sum T_1+...+T_m. It contains zero (all chosen μ_i=0), and its span is K=sum_i K_i because each T_i embeds in it by setting other μ_j=0. With zero in the support, its difference span equals the same K.

Now f=sum_i f_i=G+sum_i λ_i. Multiplication by the corresponding character shifts the support by λ=sum_i λ_i; hence

K_f=K=direct sum_i K_i,
H_f=K+<λ>,
h_f=sum_i dim K_i + 1_{λ notin K}.

The phase sum λ modulo K does not depend on the particular frequencies chosen in each S_{f_i}. This is an exact alphabet rank formula (alphabet size 2^{h_f}) even if the individual linear phases overlap or cancel across groups. It does not follow from the cardinality of each individual alphabet alone without the stated directness of K_i.

## 4. Specialization to direct full footprints and exact loss

If the full footprints H_i themselves are mutually direct, then the K_i are direct as above. In that case λ=sum_i λ_i belongs to K iff every λ_i belongs to K_i, by componentwise uniqueness in the direct H_i decomposition. Write ε_i=dim H_i−dim K_i ∈{0,1}, and a=sum_i ε_i, the number of functions with an anti-period. Then

dim H_{sum_i f_i}=sum_i dim H_i−a+1_{a>0}.

Thus even under independent individual translation profiles, the derivative alphabet rank of the XOR sum need not add: exactly a−1 bits disappear when a>=1. For example independent coordinate linear functions each have a one-bit derivative alphabet and K_i=0; their nonzero XOR has only one-bit alphabet, even though the complete joint profile has dimension m. Conversely if none has anti-period then the sum alphabet rank is exactly the sum of the individual ranks.

If full footprints are not direct, linear phase cancellation can be complete, even though the K_i remain direct. For example f_1=f_2=x are two linear functions, K_1=K_2=0 (their sum is direct trivially), but their phase sum is zero and the XOR is constant; the general formula correctly gives rank zero.

These equalities are purely functional/linear-algebraic. They concern exact translation alphabets and Fourier supports, not uniformity of feasible-target distributions, candidate bank acquisition, or an asserted universal low-dimensional footprint representation.
