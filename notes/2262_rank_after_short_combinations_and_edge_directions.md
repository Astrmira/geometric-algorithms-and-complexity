# 2262　任意短整数行变换之后，消息列只能增加一小部分秩

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2261](2261_bounded_residual_and_carry_in_two_position_encoding.md) · [有限核验](../experiments/handbook_20261223/common_heights_phase_synchronization_and_modular_rank.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个由整除给出的相对误差

用 [2261 式 (1)](2261_bounded_residual_and_carry_in_two_position_encoding.md#s1)。写
$$
                     B=P+p C,\qquad AX=p^{r-1} B+E .
$$
给任意整数矩阵 $R$，可对各边作任意整数行组合。置 $D=RA,\ F=RE$，令 $K\ge1$ 同时控制 $[D,F]$ 各列的欧氏长度，并设
$$
             \epsilon=\frac{\ln K}{(r-1)\ln p}<1 .
$$
则
$$
 \boxed{\quad
    \operatorname{rank}_{\mathbb F_p}[RA,RP]
      \le \operatorname{rank}_{\mathbb Q}[D,RB]
       =  \operatorname{rank}_{\mathbb Q}[D,F]
      \le \frac{\operatorname{rank}_{\mathbb Q} D}{1-\epsilon}.
       \quad}                                                       \tag{1}
$$
只要 $R$ 的行数至多 $m^{O(1)}$，每行一范数至多 $\exp(o(L))$，就有 $\epsilon=o(1)$。不要求 $R$ 在取 $p$、选边或者编码以前确定。这里的素数 $p$ 仅需满足矩阵等式。

**证明。** 第一个不等式用 $B\equiv P\bmod p$，取模不会增秩。等号来自 $F=DX-p^{r-1}RB$。令 $d=\operatorname{rank}_{\mathbb Q}D$，选 $d$ 列 $D$ 的基，再取 $t$ 列 $F$ 补到全秩 $d+t$。取这些列的非零方形小式。在该小式中，$F$ 的每列可减去 $D$ 基的有理组合，换成 $-p^{r-1}RB$ 的对应列。故原整数行列式为 $p^{(r-1)t}$ 的倍数。另一方面其绝对值至多 $K^{d+t}$，所以 $t\le\epsilon(d+t)$。

例如 $d<(1-\epsilon)/\epsilon$ 时完全不许有新秩。若 $d$ 很大，上式仍然只按 $D$ 的实际秩付费。特别是对 $R$ 取任意边子集的抽取矩阵，(1) 同时限制该子集上能出现的消息方向。

<a id="s2"></a>

## 2　把每条边放进许多方向

给每条边一个整数向量 $v_e$，共同维数 $l$。把一个矩阵 $U$ 的第 $e$ 行换成 $U_e\otimes v_e$，所得记为 $U^v$。仍有
$$
        A^v(X\otimes I_l)=p^{r-1}B^v+E^v .
$$
故第 1 节对带上标 $v$ 的矩阵全部成立，$K$ 改由 $[RA^v,RE^v]$ 计算。允许 $l$ 为 $m$ 的固定次幂，各向量的项至多 $\exp(o(L))$。

特别地，$R$ 取恒等矩阵时，由各层在 $P^v$ 中有不交的列块，
$$
 \sum_i \dim_{\mathbb F_p}\langle v_e:e\in M_i\rangle
 \le\frac{\operatorname{rank}_{\mathbb Q} A^v}{1-\epsilon}
 \le\frac1{1-\epsilon}\sum_u
     \dim_{\mathbb Q}\langle a_{u,e}\otimes v_e:e\ni u\rangle .      \tag{2}
$$
这里 $M_i$ 为第 $i$ 层的匹配，$a_{u,e}$ 为 $A$ 在位置 $u$ 的有符号系数块。左边逐层计方向，右边逐位置计方向。更强的 (1) 还把 $A^v$ 本身的列保留在左边，因此在 $A^v$ 模 $p$ 不降秩时，消息方向在已有列空间之外的维数至多 $\epsilon/(1-\epsilon)$ 乘原秩。

仅取 $v_e=1$，当位置多于消息很多时，(2) 不足以排除这种表。要用它得到矛盾，需同时在很多层保留不同方向，而控制每个位置上带系数的局部维数。
