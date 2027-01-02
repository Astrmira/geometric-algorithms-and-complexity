# Addendum: localized two-stage pair monotonicity

For fixed outer cutoffs A,C, let f_i(A)=L_2(i,A) be the nonincreasing middle-suffix capacities and h_i(C)=L_1(C,i) the nondecreasing middle-prefix capacities. The compatible pair mass with the two outer bounds imposed is exactly

Q(A,C)=Σ_i [f_i(A)−f_(i+1)(A)] h_i(C)
      =Σ_i f_i(A)[h_i(C)−h_(i−1)(C)].

The first expression is monotone under pointwise increases of h when f is fixed; summation by parts gives the second, monotone under pointwise increases of f when h is fixed. Thus both tables pointwise increasing (e.g. add labels, keeping common threshold coordinates) implies the localized Q cannot decrease. This is the justification for the restricted-subset comparison in sections 2 and 3, not an assumption about individual support points surviving deletion.

In the reversed-block layer-cake argument, for each nonempty A_t choose its last label x in σ0. Since σ1 is the reverse on A_t, every label of A_t satisfies outer position conditions σ0≤position(x) and σ1≥position(x). The two-stage Q at these cutoffs in the original stock dominates the unrestricted two-stage Q of A_t. Every compatible pair counted in this original Q admits x in its outer role0 chain pool. Therefore the pair mass of pools having max w0>t is at least Σ_{z∈A_t} w1(z)w2(z). Integrate exactly as stated.
