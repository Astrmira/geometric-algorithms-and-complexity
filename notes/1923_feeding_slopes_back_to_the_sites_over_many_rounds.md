# 1923　把相邻行的斜率传回点上，再读下一轮，多少轮以后才可能出现大量弯曲

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [每行自行停止](1922_recovering_all_prefix_slopes_with_a_different_stopping_time_on_each_row.md#main) · [第一次弯曲](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#main) · [应用于级数](1924_multiplying_by_the_row_dilation_to_preserve_the_first_bend.md#main) · [有限核验](../experiments/handbook_20261223/projected_velocities_and_slopes_on_stopped_rows.py) · [English proof](#english)

<a id="main"></a>

## 1　给每个点一组可反复使用的数据

用 [1922](1922_recovering_all_prefix_slopes_with_a_different_stopping_time_on_each_row.md#main) 的旗和 $R$。取 $I\to\infty$，$M=\log(2I)$，固定 $C\ge1,\ 0<\epsilon<1$。每面旗给初值 $A_f$。有 $r$ 轮，
$$
              1\le r\le(1-\epsilon)
                  \frac{\log M}{\log\log M}.                        \tag{1}
$$
每轮允许如下操作。

* 固定一个点，用初值和此前各轮得到的向量，按次数至多 $M^C$ 的有理式在各旗上给出一份新向量 $F=(x,z_1,\ldots,z_L)$。这个点本轮的所有式子共用一个分母，在所用数据处非零。不同点的式子可以不同。
* 每行有自己的截止处，要求这行 $x$ 互异，截止前指定的各 $z_j$ 是同行 $x$ 的仿射函数。把指定的斜率传回各旗，允许在每面旗独立任意填满其余斜率。保留本轮的 $F$ 和斜率向量，供以后读取。

轮内向量长度不限，行的截止处可随轮改变。所需后续操作须能在**任何**合法补值以后给出，允许根据已经选定的补值再选式子。最后所有读数的集合记作 $Y$，包括初值。

**定理。** 可选择各轮补值，使
$$
         \boxed{\quad R(Y,\lceil M^C\rceil)
               \le I^{o(1)}\,[J+R(A,I^{o(1)})].\quad}               \tag{2}
$$
这里的两处次幂误差均可只依赖 $I,C,\epsilon$。如 $A$ 在每个点是固定个标量的仿射函数，右端至多 $(J+|P|)I^{o(1)}$。这些标量可逐旗给出。

## 2　把次数预算从最后一轮向前分配

令 $Y_j$ 是前 $j$ 轮后的数据，$Y_0=A$。对第 $j$ 轮使用 [1922 式 (2)](1922_recovering_all_prefix_slopes_with_a_different_stopping_time_on_each_row.md#main)，参数为
$$
       D=M^{1/(r+1)},\qquad
       h_j=\lceil D^j\rceil,\qquad V_j=\exp(M/h_j).
$$
由 (1)，$D/\log M\to\infty$。对每次输入 $Y_{j-1}$，先加入本轮的 $F$ 再求 $u$ 次秩，只需在旧向量上取 $(1+\lceil M^C\rceil)u$ 次秩，逐旗清分母即可。于是取足够大的固定 $C_1=C_1(C)$，有
$$
 \begin{split}
 R(Y_j,k_j)&\le J M^{C_1}V_j^2+
            M^{C_1}\binom{k_j+h_j}{h_j} R(Y_{j-1},k_{j-1}),\\
 k_r&=\lceil M^C\rceil,\qquad
 k_{j-1}=\lceil k_j M^{C_1}V_j\rceil .
 \end{split}                                                       \tag{3}
$$
这里先定次数，再从第一轮选补法。$V_j$ 越往后越小，故
$$
  \log(k_j+1)\ll_C (r-j+1)\log M+M D^{-j-1}\quad (0\le j\le r).
$$
特别地 $k_0=I^{o(1)}$。所有二项式因子的对数和至多
$$
 \begin{split}
    \sum_{j=1}^r h_j\log(k_j+1)
      &\ll_C D^r\log M+r M/D\\
      &=O_C\big(M(\log M+r)/D\big)=o(M).
 \end{split}
$$
还用到 $\sum_{v\ge0}(v+1)D^{-v}=O(1)$。所有 $V_j^2\le\exp(2M/D)$。展开 (3) 得 (2)。$\square$

<a id="terminal"></a>

## 3　最后一次检验

给每行一层 $\ell_i$，令 $b_p$ 是同一层经过 $p$ 的最多行数。最后按点再用次数至多 $M^C$ 的有理式给出 $(x,Z_1,\ldots,Z_L)$，分母约定同上。每行 $x$ 互异，$t<\ell_i$ 时 $Z_t$ 关于 $x$ 仿射，到 $\ell_i$ 时每条直线至多通过 $B$ 个 $(x,Z_{\ell_i})$。要求这项检验也能在任意合法补值后进行。若初值来自每点固定个标量，则
$$
           I\le I^{o(1)}
               \big[BJ+(\max_p b_p)(J+|P|)\big].                    \tag{4}
$$
事实上在 (2) 中先增大固定的 $C$，足以再计入清分母和 [1819 式 (1)](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#main) 的对数次数，直接代入即可。若最后检验是两个端点的首次不同，换用 [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#main) 即可，此时可省去 $BJ$。

在 $|P|,J\le m^{a+o(1)}$，$I=m^{a+1+o(1)}$，$a>0$ 固定时，若 $\max b_p=m^{o(1)}$，$B\le m^{1-\eta}$，$\eta>0$ 固定，则 (1) 范围内的所有轮数都不够。每轮可以一次返回任意多项真正的斜率，递推限制来自这些读数在同一点的联合求值秩。

---

<a id="english"></a>

# 1923　Feeding the slopes back to the sites over many rounds

Use the flags and ranks $R$ of [1922](1922_recovering_all_prefix_slopes_with_a_different_stopping_time_on_each_row.md#english). Put $M=\log(2I)$ and fix $C\ge1$, $0<\epsilon<1$. Start with arbitrary data $A_f$ at each flag. Allow
$$
                     1\le r\le(1-\epsilon)\frac{\log M}{\log\log M}
$$
rounds as $I\to\infty$. In each round a site uses rational functions of degree at most $M^C$ on its previous data to supply new data $F=(x,z_1,\ldots,z_L)$ at its flags. All functions at a site in one round use a common denominator nonzero on the inputs. They may differ across sites. On each row the abscissae are distinct and a prescribed prefix of the new coordinates is affine in $x$. Return those slopes to the flags and complete the remaining slopes arbitrarily and separately at each flag. Keep $F$ and the completed slopes for later use.

There is no bound on the number of coordinates returned in one round. The cutoffs may change each round. The required later steps must be available after every legal completion, with formulas allowed to depend on the completions already chosen. Write $Y$ for the final data, including $A$.

**Theorem.** Completions can be chosen so that
$$
              R(Y,\lceil M^C\rceil)\le I^{o(1)}[J+R(A,I^{o(1)})].
$$
Both subpower losses may depend only on $I,C,\epsilon$. If the initial data are affine in a fixed number of flag parameters at each site, this is at most $(J+|P|)I^{o(1)}$.

**Proof.** Write $Y_j$ for the data after round $j$, $Y_0=A$. Apply [1922](1922_recovering_all_prefix_slopes_with_a_different_stopping_time_on_each_row.md#english) with
$$
       D=M^{1/(r+1)},\qquad h_j=\lceil D^j\rceil,\qquad
       V_j=\exp(M/h_j).
$$
The bound on $r$ gives $D/\log M\to\infty$. Including $F$ before taking the degree $u$ rank costs at most degree $(1+\lceil M^C\rceil)u$ on the old data by clearing denominators. For a sufficiently large fixed $C_1=C_1(C)$ this gives
$$
 \begin{split}
 R(Y_j,k_j)&\le J M^{C_1}V_j^2+
            M^{C_1}\binom{k_j+h_j}{h_j}R(Y_{j-1},k_{j-1}),\\
 k_r&=\lceil M^C\rceil,\qquad k_{j-1}=\lceil k_j M^{C_1}V_j\rceil .
 \end{split}
$$
Choose degrees backwards, then choose completions forwards. Summing the logarithms of the degree multipliers gives
$$
        \log(k_j+1)\ll_C(r-j+1)\log M+M D^{-j-1}\qquad(0\le j\le r).
$$
In particular $k_0=I^{o(1)}$. The logarithm of the product of the binomial factors is at most
$$
       \sum_{j=1}^r h_j\log(k_j+1)
          \ll_C D^r\log M+rM/D
          =O_C(M(\log M+r)/D)=o(M),
$$
using $\sum_{v\ge0}(v+1)D^{-v}=O(1)$. All $V_j^2\le\exp(2M/D)$. Expanding the recurrence proves the theorem. $\square$

**Terminal test.** Now assign a layer $\ell_i$ to each row and let $b_p$ be the largest number of rows in one layer through site $p$. At the end allow one further rational readout per site as above, again available after every legal completion, giving $(x,Z_1,\ldots,Z_L)$. On row $i$ the abscissae are distinct, the $Z_t$ for $t<\ell_i$ are affine in $x$, and every line contains at most $B$ of the pairs $(x,Z_{\ell_i})$. With a fixed number of initial parameters per flag at each site,
$$
                  I\le I^{o(1)}[BJ+(\max_p b_p)(J+|P|)].
$$
Increase the fixed $C$ to allow for the last readout and the polylogarithmic degree in [1819](1819_a_vertical_polynomial_rank_bound_for_first_bending_on_flags.md#english), then apply that bound. For a last test consisting of first differences of matched pairs, use [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#english) instead, omitting $BJ$.

Thus for $|P|,J\le m^{a+o(1)}$, $I=m^{a+1+o(1)}$ with $a>0$ fixed, $\max b_p=m^{o(1)}$ and $B\le m^{1-\eta}$ for fixed $\eta>0$, every allowed round count is insufficient.
