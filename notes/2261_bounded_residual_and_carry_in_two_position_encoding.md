# 2261　一个整数矩阵就够编码全部字母，余项也有统一上界

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2260](2260_simultaneous_prime_alphabet_without_a_known_prefix.md) · [1908](1908_two_queries_to_vector_symbols_with_the_entire_suffix_known.md) · [有限核验](../experiments/handbook_20261223/common_heights_phase_synchronization_and_modular_rank.py)

<a id="main"></a>

<a id="s1"></a>

## 1　列编码

取 [2260](2260_simultaneous_prime_alphabet_without_a_known_prefix.md#s1) 的数据。两侧共 $n=2N$ 个位置，每处存 $b$ 个整数。令 $q=p^r$。作整矩阵 $A$，每条边 $e=uv$ 占一行，在两位置的列块中各填 $a_e,-b_e$，其余为零。作整矩阵 $P$，每边只在自己所在的层 $i$ 有一个非零元，为 $\gamma_e$ 的 $[1,p-1]$ 内代表。

**结论。** 有 $nb\times k'$ 整矩阵 $X$，项在 $[0,q)$ 内，使
$$
          AX=q C+p^{r-1} P+E,\qquad
          \max(\|C\|_{\max},\|E\|_{\max})\le W=4\sqrt b\,e^M+4.     \tag{1}
$$
$C,E$ 均为整矩阵，$\ln W=o(\ln p)$。取 $r\ge3$，用 $X$ 一次编码全部字母。每处存 $b$ 个模 $q$ 的数。每个匹配内的任一对位置就能恢复所需字母，无须先读其他字母。

对每个标准基字母向量用 [2260 式 (1)](2260_simultaneous_prime_alphabet_without_a_known_prefix.md#s1)，得 $t_j$。将 $q t_j Y_u$ 的每个坐标就近舍入成整数再模 $q$，得第 $j$ 列。舍入给每行带来的误差至多 $\sqrt b e^M$，同步误差放大 $q$ 后至多 $p^{-2}$，故可取如上的 $E$。由 $X$ 的大小和 $P$ 的代表元范围即得 $C$ 的上界。

对字母向量 $x$ 取逐项代表元 $\widetilde x\in[0,p)^{k'}$。在各处写入
$$
                          X\widetilde x\bmod q .
$$
对边 $e$ 读出对应的 $A$ 行，结果在模 $q$ 的圆上与 $p^{r-1}\gamma_e x_i$ 相差至多 $k'pW$，小于 $p^{r-1}/2$。这里用 $r\ge3$ 和 $k'W=p^{o(1)}$。舍入到最近的 $p^{r-1}$ 倍数，再模 $p$ 除以 $\gamma_e$，即得 $x_i$。这给出 $b\lceil r\log_2 p\rceil$ 位以内的两位置读法。对 $r=2$，仍可逐份消息用 [2260](2260_simultaneous_prime_alphabet_without_a_known_prefix.md#s1) 后再舍入来读出，(1) 的逐列相加误差界不足以保证这一做法。

<a id="s2"></a>

## 2　同时压低进位和余项会得到什么

若矩阵在模 $q$ 下满足 (1) 且 $E=0$，不能直接把等式模 $p$ 就得到 $P$，因为 $p^{r-1}$ 自己也为零。以下给出对 $E$ 不要求为零的检验。对任意整数矩阵 $B$ 满足 $BA=0$，逐行有
$$
        \|\text{该行}\|_1 W < p^{r-1}
       \quad\Longrightarrow\quad
       (BE)_{\text{该行}}=0,\qquad (BP)_{\text{该行}}=0\bmod p .    \tag{2}
$$
由 (1) 先模 $p^{r-1}$，用绝对值界提升为整数零，再除去 $p^{r-1}$ 即可。这里的行范数指 $B$ 的对应行。

例如取任意一批边，若 $A$ 在这批边上的有理行秩为 $d$，且
$$
                  (d+1) W (2e^M)^d < p^{r-1},
$$
其每个非基行都可由基行通过一份满足 (2) 的关系消去。取任意非零 $d$ 阶小式解出关系，整数系数是 $d$ 阶小式，由 Hadamard 不等式得上述界。若基小式另有绝对值小于 $p$，相应消元在模 $p$ 后仍可执行。对空行基可直接取单位关系。

以上检验只适用于短关系。全表中的长关系和域上的线性编码之间还隔着一步，不能据此直接引用 [1908](1908_two_queries_to_vector_symbols_with_the_entire_suffix_known.md) 排除 $5/4$。
