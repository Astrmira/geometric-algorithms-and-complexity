# 2211　标记数越过一次幂门槛，就多付一次完整的二元熵

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2210](2210_entropy_of_signed_bit_changes_from_the_smaller_endpoint.md) · [有限核验](../experiments/handbook_20261223/conditional_bit_changes_matching_weights_and_prefix_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　用一份短名单计算例外

沿用 [2210](2210_entropy_of_signed_bit_changes_from_the_smaller_endpoint.md) 的 $W,B,X,P,D,r,\ell,\mathcal E$。令 $b=1+\min(H(W\mid P),H(B\mid P))$。给 $(P,X)$ 的实际律 $\nu_0$ 任取一份参考概率 $\mu$，记 $\Delta=D_{\rm KL}(\nu_0\Vert\mu)$。设对所有随 $P$ 选取的集合 $S_P$ 都有
$$
       \mu\{X\in S_P\}\le L/m\qquad\text{只要各 }|S_P|\le L .       \tag{1}
$$
这里要求对所有正整数 $L$ 成立。例如可令 $X$ 在给定 $P$ 后均匀分布在至少 $m$ 个值上。也可让 $\mu$ 在更长的标记串上均匀，只看其 $(P,X)$ 边缘。

**定理。** 对任意整数 $t\ge1,\ 0<a\le1$ 和 $\Lambda\ge C_r t$，有
$$
 D+a\Delta\ \ge\ t\mathcal E-C_r t e^{-\Lambda}
          -a\ln\left(1+\frac{b^{t-1}}{m}
                         \exp(C_r t\Lambda+t\mathcal E/a)\right).     \tag{2}
$$
常数只依赖 $r$。在 $t,a$ 固定时，若 $m/b^{t-1}\to\infty$，则左端至少为 $t\mathcal E-o(1)$。取 $\Lambda=\ln(m/b^{t-1})/(2C_r t)$，误差对这个比值有固定幂的节省。与仅按平均熵判断的 [2210](2210_entropy_of_signed_bit_changes_from_the_smaller_endpoint.md) 相比，(2) 也适用于刚超过 $b^{t-1}$ 的门槛。

<a id="s2"></a>

## 2　三类位置

对调两端使 $b=1+H(W\mid P)$。取 $\delta=e^{-\Lambda}<1/4$。用 [2210 第三节](2210_entropy_of_signed_bit_changes_from_the_smaller_endpoint.md#s3) 的历史条件概率 $p,q$。在读第 $i$ 位**以前**，按历史将位置分成三类。

* 甲类为 $p\ge\delta$。记在甲类实际读到的各 $X_i$ 条件概率的负对数之和为 $L_1$。
* 乙类为 $p<\delta$ 且 $\min(q,1-q)<\delta$。令 $N_2$ 为其中 $X_i\ne0$ 的次数。
* 丙类为剩余位置。令 $G$ 为丙类总数，$N_3$ 为其中 $X_i\ne0$ 的次数。

由 [2210 式 (2)、(3)](2210_entropy_of_signed_bit_changes_from_the_smaller_endpoint.md#s2)，取只依赖 $r$ 的正常数 $c$，有
$$
 D\ge K+\frac{c}{1+\Lambda}\mathbb E L_1+
       c\Lambda\mathbb E N_2+(\mathcal E-\delta)\mathbb E N_3 .       \tag{3}
$$
丙类的 $H(W_i\mid\mathcal H_i=\text{当前历史})$ 至少为
$(1-\delta)h_2(\delta)\ge\delta$，故 $\mathbb E G\le b/\delta$。令
$$
       L_*=\frac{t\mathcal E(1+\Lambda)}c,\qquad G_*=b/\delta^2 .
$$
将 $N_3<t$ 的记录中同时满足
$$
             L_1\le L_*,\qquad N_2=0,\qquad G\le G_*
$$
者称为事件 $A$。由 Markov 不等式，$G>G_*$ 概率至多 $\delta$。只要 $c\Lambda\ge t\mathcal E$，前两项的超限概率乘 $t\mathcal E$ 都可由 (3) 中相应费用支付。以 $\nu$ 表示实际整份记录的律，就有
$$
                 D\ge K+t\mathcal E-O(t\delta)-t\mathcal E\,\nu(A). \tag{4}
$$

<a id="s3"></a>

## 3　逐位生成词，禁止提前查看未来

定义参考试验 $\widehat\nu$。先按 $\mu$ 取 $(P,X)$，再按顺序生成 $W_i$，每次只用实际律在 $(\mathcal H_i,X_i)$ 下的条件概率，置 $B_i=W_i-X_i$。零概率分支可任取符合数字的值。在判断 $A$ 时，离开真实支持即判为不通过。相对熵链式法则给
$$
                       D_{\rm KL}(\nu\Vert\widehat\nu)=\Delta+K.      \tag{5}
$$
确实实际律生成 $W_i$ 时还知道 $X_{>i}$，多出的信息正好是 $K$。若原本 $P$ 包括多个变量，则只需它在两种分布下都已给定。

把生成各位使用的独立均匀随机数预先固定。此时在参考试验中，给定 $P$ 及已经读过的标记前缀就能算出历史。在丙类的前 $\lfloor G_*\rfloor$ 次出现中，指定少于 $t$ 个非零的相对编号和符号，其余为零。编号是丙类序号，**不需要给出原词下标**。指定方法至多
$$
             (1+2\lfloor G_*\rfloor)^{t-1}
$$
种，可用至多 $t-1$ 个带号数字，不足补零。乙类全写零。甲类按实际历史的三个条件概率分支。对每份这样的指定，把非甲类的转移概率置一。于是所有剩余完整路径的概率之和至多一，满足 $L_1\le L_*$ 的路径每条至少 $e^{-L_*}$。条件律未定义的历史可直接剪去。因此对每个 $P$，候选 $X$ 的总数至多
$$
             e^{L_*}(1+2\lfloor G_*\rfloor)^{t-1}
                       \le b^{t-1}\exp(C_r t\Lambda).
$$
用 (1) 后对固定的随机数平均得 $\widehat\nu(A)\le b^{t-1}\exp(C_r t\Lambda)/m$。

最后以 $e^{t\mathcal E\,{\bf1}_A/a}$ 加权参考试验并归一化，非负相对熵和 (5) 给
$$
 t\mathcal E\,\nu(A)\le a(\Delta+K)
                +a\ln(1+(e^{t\mathcal E/a}-1)\widehat\nu(A)).
$$
代入 (4)，$a\le1$，即证 (2)。整个论证允许每一步的分类依赖已经读出的实际词位。
