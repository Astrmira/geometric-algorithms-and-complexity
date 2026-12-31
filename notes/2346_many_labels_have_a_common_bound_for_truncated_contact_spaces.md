# 2346　保留足够多标号，在每点用固定维空间容下低阶变化

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2324](2324_finite_contact_pieces_for_affine_functions.md) · [2325](2325_peeling_half_pieces_with_polynomial_selectors.md) · [有限核验](../experiments/handbook_20261223/two_sided_rank_contact_and_flag_derivations.py)

<a id="main"></a>

<a id="s1"></a>

## 1　截到指定阶

给 $m\to\infty$，非空标号集 $E$，$|E|\le m^C$，每个标号有 $w_e\in\mathbb R^M$，允许重复。固定正整数 $a$。在 $Y\subset E$ 上记 $I_T(Y)$ 为整批消失的次数至多 $T$ 的实多项式空间，$R_t(Y)$ 为次数至多 $t$ 的多项式求值秩。

给 $e\in Y$，写 $J^a_e$ 为在 $w_e$ 处截到 $a$ 阶的 Taylor 多项式，含常数项。令
$$
 \begin{split}
   D_e(Y,T)&=\{L:\ L \text{ 为仿射函数},\
                               J_e^a L\in J_e^a I_T(Y)\},\\
   U_e(Y,T)&=\{z\in\mathbb R^M:\ L(z)=0\ \forall L\in D_e(Y,T)\}.
 \end{split}                                                        \tag{1}
$$
后者是含 $w_e$ 的仿射空间，缩小 $Y$ 或增加 $T$ 只会使它变小。$a=1$ 时其方向空间是所有消失式梯度的公共核。

**引理。** 给任意固定 $\epsilon,\eta>0$，可取 $Y$ 满足
$$
        |Y|\ge m^{-\eta}|E|,\qquad
        \dim U_e(Y,\lfloor m^\epsilon\rfloor)
                     \le D(C,a,\epsilon,\eta)\quad(e\in Y).          \tag{2}
$$
结论对充分大 $m$ 成立，$D$ 与 $M$ 无关。

<a id="s2"></a>

## 2　按求值秩挑整批

对任意非空 $Z$，在次数 $t\ge1$ 的求值行中选一组基 $S$。令 $T=(a+1)t+a+1$。有
$$
          \sum_{e\in S}(1+\dim U_e(Z,T))\le R_T(Z).                 \tag{3}
$$
为每个 $e\in S$ 取选择多项式 $f_e$，次数不超过 $t$，在 $S$ 上只在 $e$ 取一，其余取零。考虑
$$
                  \sum_{e\in S} f_e^{a+1} L_e
$$
在 $Z$ 上的求值，其中 $L_e$ 任意仿射。若该和在 $Z$ 上恒零，固定任一 $e$，在该点乘上 $1/f_e^{a+1}$ 的 $a$ 阶 Taylor 多项式，所得消失式的 $a$ 阶截断就是 $L_e$ 的截断。故 $L_e\in D_e(Z,T)$。每份仿射函数空间中这一条件的余维为 $1+\dim U_e$，即得 (3)。

取固定 $p>2(C+1)/\eta$，令
$$
             b(t)=\min_{\varnothing\ne Z\subset E}
                                      R_t(Z)/|Z|^p .
$$
在 $1$ 与 $\lfloor m^\epsilon\rfloor$ 之间按 $t\mapsto(a+1)t+a+1$ 取相邻项。因
$$
                   |E|^{-p}\le b(1)\le b(t)\le |E|^{1-p},
$$
至少有一对 $t,T$ 满足 $b(T)\le B b(t)$，$B$ 仅依赖 $C,a,\epsilon$。在 $T$ 处取到最小值的 $Z$ 至少有 $|E|^{1-1/p}$ 个标号。

若至少半数标号有 $\dim U_e(Z,T)>2^p B$，取它们在次数 $t$ 的求值行基，补全为 $Z$ 的行基。来自这半数的基行至少有 $b(t)(|Z|/2)^p$ 条，代入 (3) 超过 $R_T(Z)$。所以至少半数满足界，留下它们作 $Y$，利用单调性即得 (2)。若 $|E|=1$ 也直接成立。

<a id="s3"></a>

## 3　从有限表算出这些空间

以下 $M$ 固定，可以很大。在 (1) 中只须 $O_{M,a}(1)$ 个共同消失式即可同时给出全部 $J^a_e I_T(Y)$。其像维数至多 $\binom{M+a}{a}$，取这么多个一般线性组合即可，有限多个满秩开条件可以同时成立。

将这些列在变动点 $w$ 处的截断排成矩阵。对线性方程组按非零子式选主元，分成 $O_{M,a}(1)$ 种情形。矩阵条目是 $w$ 的次数至多 $T$ 的多项式。在每种情形中可用次数 $O_{M,a}(T)$ 的有理式给出 (1) 里的仿射空间及其线性张成的一组基。实际分母都非零。这里只需在满足所选情形的点上读对，允许有理式在其余地方给出不同维数的候选空间。

还有一种用途。若若干标号的列在一个至多 $a$ 维仿射空间中，可以先按 [2324](2324_finite_contact_pieces_for_affine_functions.md#s1) 在这批标号内以次数 $T$ 划片。任取一片 $B$ 和 $e\in B$，只要用来作 (1) 的 $Y$ 含全片，就有
$$
                     \{w_f:f\in B\}\subset U_e(Y,T).               \tag{4}
$$
确实每个 $L\in D_e$ 在 $Y$ 上等于 $L-P$，其中 $P\in I_T(Y)$ 且 $L-P$ 在 $w_e$ 处消失到 $a+1$ 阶。限制到原小仿射空间仍有这一性质，接触引理给出 $L|_B=0$。
