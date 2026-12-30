# 2154　把同一标号的各条行写在一张短表上，分母可以逐行改变

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [438](438_rank_thresholds_and_shared_histories_on_long_rows.md) · [1511](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md) · [1512](1512_a_shared_list_of_unresolved_layers_by_splitting_failed_intervals.md) · [2153](2153_one_agreement_budget_for_nested_stopping_intervals.md) · [有限核验](../experiments/handbook_20261223/rational_prefix_jets_directions_and_letters.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两套次数分开选

用 [2153](2153_one_agreement_budget_for_nested_stopping_intervals.md) 的行内参数。各行 $E$ 权重 $\omega_E\ge0$，都至少有 $q$ 项。记
$$
 I=\sum_E\omega_E|E|,\qquad
 D_*=\sum_p\max_i\sum_{E\ni p,\ \ell(E)=i}\omega_E,\qquad
 B_E\le\beta|E|.
$$
设 $I>0,\ \beta<1$。去掉空层和零权行，$L\le N$。确实每个新列在本层一行上不可能是常数和此前各列的线性组合。置 $H=1+\lceil\log_2 L\rceil$。

取 $A\ge2$，正整数 $t,t'$，实数 $V,V'>1$，并要求 $V/t\le2$。写
$$
 h=\left\lceil\frac{\ln(2AN)}{\ln V}\right\rceil,\quad
 h'=\left\lceil\frac{\ln(2AN)}{\ln V'}\right\rceil,\quad
 k=h-1+\lfloor AhV/t\rfloor,\qquad
 r=h'-1+\lfloor Ah'V'/t'\rfloor .
$$

**定理。** 有只依赖 $a$ 的常数 $C_a$ 使
$$
 \begin{split}
 E_0&=C_a\big(H h t(A h+t)+(h'+k)h't'\big),\\
 \left(1-4/A-t\beta-E_0/q\right)I
   &\le \left(k+\binom{r+a+1}{a+1}-r-1\right)D_* .                 \tag{1}
 \end{split}
$$
第一轮认出首次偏离，第二轮只需读出偏离以前的曲线。相合比例 $\beta$ 只限制 $t$。第二轮的次数 $t'$ 可以更大。

<a id="s2"></a>

## 2　第一轮留下哪些层号

记 $\mu(p)=\sum_{E\ni p}\omega_E/I$。以下两轮均用同一份原表。在第一轮中对 $0\le j\le h$ 取 $d_j=jt,\ \lambda_j=V^j/2$。记 $r_i^d(S)$ 为总次数至多 $d$ 的多项式在 $Y_i(S)$ 上的求值秩。取
$$
             p_i^j=\min_S\big(r_i^{d_j}(S)-\lambda_j\mu(S)\big),
$$
取按包含最大的极小化集 $T_i^j$。秩次模保证存在。随 $i$ 增大，极小值不减，集合缩小。后一结论由 [1511](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md) 的商空间比较
$$
 r_i^d(U)-r_i^d(U\cap W)\ge r_{i-1}^d(U\cup W)-r_{i-1}^d(W)
$$
取新旧两极小化集即得。各集包含求值向量已在其张成内的全部标号。$T_i^0$ 为空，$\mu(p)\ge1/(AN)$ 时 $p\in T_i^h$。丢掉质量小于 $1/(AN)$ 的标号，损失至多 $I/A$。保留标号的历史
$$
                    j_i(p)=\min\{j:p\in T_i^j\}
$$
非降，从 $1$ 到 $h$ 最多跳变 $h-1$ 次。

层号补零到二的幂。对每个二叉树区间 $[u,v]$ 和 $j\ge1$，在独立参数域上取 [2153 式 (1)](2153_one_agreement_budget_for_nested_stopping_intervals.md#s1) 的所有关系，要求在 $T_v^j$ 上成立，形如
$$
          P_0(Y_{u-1})+\sum_{b=1}^t W^b P_b(Y_{u-1}),
       \qquad \deg P_0\le d_j,\quad \deg P_b\le d_{j-1}\ (b>0).
$$
令 $F$ 为 $T_v^j\setminus T_{u-1}^{j-1}$ 中固定前缀后所有这种关系均为零多项式的标号集。可取一条一般关系，在差集内所有非 $F$ 的标号同时有效。没有这种标号时无需选取。

如 [438](438_rank_thresholds_and_shared_histories_on_long_rows.md)，从左边在 $T_v^j$ 的求值可线性读出 $P_1,\ldots,P_t$ 在 $F$ 的求值。因为两个表示之差是关系。各读出可独立取值，且旧求值空间在核内。把 $F$ 添到 $T_{u-1}^{j-1}$，可知
$$
 p_v^j-p_{u-1}^j\ge
 r_v^{d_j}(T_v^j)-r_{u-1}^{d_j}(T_v^j)
 \ge t\,r_{u-1}^{d_{j-1}}(F)\ge t\lambda_{j-1}\mu(F).
$$
各深度的区间互不交，$-\lambda_j\le p_i^j\le0$。故按重数计，全部无效的质量至多 $hHV/t$，只算单叶至多 $hV/t$。各去掉超过对应均值上界 $A$ 倍的标号，合计损失至多 $2I/A$。

每个标号对不跳变的步取极大无跳变树区间，即 $j_{u-1}=\cdots=j_v=j$。有效则采用该段函数。无效则二分，直到有效或到达单叶。把跳变步和最后无效的单叶记入例外表，长度至多 $k$。其余步 $i$ 各有固定的局部函数 $g_{p,i}$，只依赖比 $i$ 早的列。

<a id="s3"></a>

## 3　同行用到的例外步合起来仍少

固定第 $\ell$ 层的一行。对每个 $j$，在 $i<\ell$ 时若 $T_i^j$ 含本行超过 $ad_j$ 项，则含原整行。因求值矩阵的各列限制后乘 $Q^{d_j}$ 都是次数至多 $ad_j$ 的多项式，故可插值。首次不超过的时刻删去这些项。以后集合只缩小，总计删去至多 $ah^2t$ 项。余项截至 $\ell-1$ 的历史一致。

按 [1512](1512_a_shared_list_of_unresolved_layers_by_splitting_failed_intervals.md#common) 在 $[1,\ell-1]$ 中从极大无跳变树区间开始，合计至多 $2hH$ 段。对每一段始终用本行刚同步完的同一份标号集检查。若有一项有效，无效项至多 $ad_h$ 个，因为某个系数沿行非零。删去这些无效项并停止细分。若全部无效，则非叶二分，单叶记入共同表。每次全无效都计到固定集的每个标号，故二分至多 $AhHV/t$ 次，记入的单叶至多 $\lfloor AhV/t\rfloor$ 个。固定集空时无需检查。

连同共同跳变，余下标号的例外表在 $\ell$ 以前的并集大小至多 $k$。的确，各自的细分如未在祖先处停止，就会在共同停止处停止或进入上述单叶。对所有可能采用的完整段，用 [2153](2153_one_agreement_budget_for_nested_stopping_intervals.md#s1) 的完整段结论。无效项和复原失败项合计至多 $O_a(AH h^2t)$，因为访问节点数为 $O(AhH)$。对可能跨过 $\ell$ 的段，等级全是 $j_{\ell-1}$，长段的右端不早于短段，故所用 $T_v^j$ 满足嵌套条件。这些段有至多 $H$ 个。由同一引理再删 $O_a(Hht^2)+tB_E$ 项。

至此在每个剩余关联上，非例外步 $i<\ell$ 的函数沿行局部复原本步。若 $\ell$ 本身非例外，$Q g_{p,\ell}$ 沿行的 $a+1$ 阶导数非零。

<a id="s4"></a>

## 4　第二轮只对共同表中的步要求复原

重新用带撇参数作第二节的构造。这次只检查单步，不用区间。去掉无效单步超过 $Ah'V'/t'$ 次的标号，损失至多 $I/A$。各标号第二份跳变及无效单步的表长至多 $r$。对每行照第三节同步带撇历史，损失至多 $a(h')^2t'$ 项。对本行第一轮的共同表中每一步 $i<\ell$，在第二轮未跳变且有效的标号上用完整段结论。其等级由已同步的历史确定，单步损失至多 $2ah't'$。因而第二轮的逐行总开销是 $O_a((h'+k)h't')$。

固定标号。仅把**两表交集**中的列当作自由坐标，不超过 $r$ 个。其他列依次用第一轮函数，第一轮例外时才用第二轮函数。如此把每列都写成自由坐标在原值附近的解析函数。对于每一条保留下来的行，在本行 $\ell$ 以前的全部列，这个共同写法在代入自由坐标的本行参数式后，确实局部等于相应的本行参数式。按列归纳即可。这里不要求当前层以后的列也沿行符合。

<a id="s5"></a>

## 5　用一次三角矩阵计数

补零到 $r$ 个自由坐标，变量 $w$ 取其相对本标号的增量。对每条保留行 $E$ 把本行参数移到 $x_p$，记增量为 $s$，把分母归一到 $Q(0)=1$。截至当前层之前，自由增量为
$$
                  w_j(s)=U_j(s)/Q(s),\qquad
                  \deg U_j\le a,\quad U_j(0)=0 .
$$
尚未到的自由坐标填零。取本行向量
$$
               \big([s^{a+1}]\,Q(s)w(s)^\nu\big)_{2\le|\nu|\le a+1}.
                                                                    \tag{2}
$$
对标号上每个仍有行的第一轮非例外层 $i$，选一条该层行。将第一轮函数 $g_{p,i}$ 按第四节复合为自由增量的函数。其 Taylor 系数作用在 (2) 上，恰为本函数乘本行分母后的 $a+1$ 次系数。常数项和一次项乘过分母次数至多 $a$，更高于 $a+1$ 次的项不贡献。

对所选的本层行，此系数非零。对所选的任一后续行，复合函数等于该行 $P_i/Q$，故系数为零。得到对角非零的三角矩阵，所选层数至多为 (2) 的宽度。再加第一轮至多 $k$ 个例外层。每个标号按原来的最大单层权重计费，扣掉前述关联损失，得 (1)。证毕。
