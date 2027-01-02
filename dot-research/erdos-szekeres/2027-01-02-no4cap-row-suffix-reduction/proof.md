# Exact suffix reduction by actual backward row index

Let P be any actual GP no-four-cap legal stock with nonnegative integer budget D and costs t. Use established backward state row lambda and actual edge states. For integer a in [0,D], retain precisely all points with lambda>=a, including entire tail. Let D'=D−a, E_i'=E_i−a, F_i'=F_i, t_i'=t_i.

These shifted labels are legal in the retained actual geometry. For any retained cup chain from i_0 to i_k, the singleton state lambda_(i_0)>=a extends along the initial edge and each subsequent cup edge, giving E_(i_k)>=a+k. Thus E'_i>=u'_i for all retained points, including the empty-chain lower bound. Every retained cap rank v'_i<=v_i, so old F_i suffices unchanged. For any retained pair, H'<=H (restricting paths), and E'_j+F'_i=E_j+F_i−a>=D+H_ij−1−a>=D'+H'_ij−1. Costs remain exactly t; no-four-cap and GP are inherited. Hence the retained mass is that of a legal stock in smaller budget D−a with identical cost alphabet.

Consequently fix any cost alphabet and suppose there is a counterexample W>D+1. Choose one with minimum D (D=0 tail comb known). For every a=1,...,D its lambda>=a suffix is a legal instance of the identical alphabet at strictly smaller budget, hence by minimality has mass<=D−a+1. Subtracting from total W>D+1 gives

    Σ_{lambda_i<a} 2^(−t_i) > a

for every a=1,...,D. In other words every regular prefix has strict positive debt; in particular row0 is overfull, and accumulated debt never returns to zero. This is stronger than merely having a positive debt interval somewhere. The prefix starts at genuine lowest row0, so no omitted negative-lambda rows may affect local backward-state constraints there. This can strengthen finite counterexample-guided automata by using true initial boundary constraints rather than arbitrary local-window omission.

The suffix lemma also allows direct use of any independently solved small-budget weighted theorem on last k regular rows plus entire tail (set a=D−k); no labels need be recomputed except the uniform E shift. If a positive debt interval is exactly that suffix's regular prefix, a small-budget bound certifies its terminal compensation directly. This reduction does not itself establish existence of a paid prefix or enough tail deficit for every stock, and hence does not solve the general conjecture.
