# 2216　同一组步号下重抽中间读数，稀疏多表按每个可删坐标收费

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1448](1448_decomposing_a_translation_table_by_conditional_entropy.md) · [2103](2103_weighted_tail_witnesses_for_overlapping_shift_labels.md) · [2215](2215_overlap_through_one_intermediate_reading.md) · [有限核验](../experiments/handbook_20261223/sparse_marker_copies_overlap_and_three_slot_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　允许中间状态任意大

用自然对数。给旁信息 $P$ 和一组步号 $C=(C_1,\ldots,C_s)$，它取值于任意由 $N$ 个不同的 $s$ 元组组成的集合 $\mathcal A$。可另有任意标签 $T$。在交换群中给定
$$
 B=W-\sum_{j=1}^s x_j(C_j)-y_T,\qquad F=2W-B .
$$
各表可随 $P$ 而变，表项可重复。各变量任意相关。取 $0<r<1,\ \ell=1-r$，
$$
 \mathcal E=-r\ln r-\ell\ln\ell,\qquad
 Q(A\mid R)=rI(A;W\mid R)+\ell I(A;B\mid R).
$$
令
$$
 D=Q(C,T\mid P),\qquad d=H(W,C,T\mid F,P),\qquad
 \Delta=\ln N-H(C\mid P,T).
$$
删去坐标 $j$ 的投影记为 $\pi_{-j}\mathcal A$，设
$$
             m_j=N/|\pi_{-j}\mathcal A|,\qquad n=1+\ln N .
$$

**定理。** 取一批 $b$ 个收费坐标，每个都满足 $\ln m_j\ge9L$，$L\ge1$。对任意整数 $k\ge1$，
$$
 Q(C\mid P)\ge b\mathcal E-
       C_{r,s}\frac{1+\ln(2L)}{L}
          \left[(1+k)(1+D+\Delta+d)+\frac n k\right].               \tag{1}
$$
可以取 $k=\lceil\sqrt n\rceil$。若 $\ln m_j\ge n^{3/4}$，误差为
$O_{r,s}((1+\ln n)n^{-1/4}(1+D+\Delta+d))$。这里既没有给表的密度设正下界，也没有限制任何中间状态的值数。若有两张长度至多 $M$ 的表且 $N\ge M^{1+\theta}$，$\theta>0$ 固定，则两个坐标均可收费，误差中的 $n^{-1/4}$ 还能换成 $n^{-1/2}$，常数可依赖 $\theta$。

<a id="s2"></a>

## 2　预备一批独立读数

按预定次序读这 $b$ 个坐标，可设为 $1,\dots,b$。对每个 $j$ 记
$$
                      V_j=B+x_j(C_j).
$$
另取 $k$ 份 $Z_{j,1},\ldots,Z_{j,k}$，它们在给定 $(C,P)$ 后分别按 $V_j$ 的条件律独立重抽。所有这些读数在给定 $(C,P)$ 后彼此独立，并独立于 $(W,B,T)$。特别地，这一步只按当前整组步号重抽，**不能固定实际的尾部 $T$**。

令 $A_0$ 为空。读第 $j$ 项前已有旁信息 $R=(P,A_{j-1},C_{<j})$，其中 $A_{j-1}$ 包含以前保留的重抽读数。对 $0\le h<k$，给定 $R,Z_{j,1},\ldots,Z_{j,h}$ 后，$C_j$ 与下一份读数的联合条件律，等于 $C_j$ 与真实 $V_j$ 的联合条件律。这个等式由先给定 $(P,C)$ 再平均得到。于是
$$
 \sum_{h=0}^{k-1} I(C_j;V_j\mid R,Z_{j,1},\ldots,Z_{j,h})
           = I(C_j;Z_{j,1},\ldots,Z_{j,k}\mid R)\le\ln N .
$$
选定一个使被加项至多 $n/k$ 的 $h$，把这前 $h$ 份添入 $A_{j-1}$ 得 $A_j$。选的是分布给出的固定整数，无须查看样本。令 $R_j=(P,A_j,C_{<j})$，则
$$
                        I(C_j;V_j\mid R_j)\le n/k.                 \tag{2}
$$

**信息总账。** 若将这批新读数记为 $Z$，给定 $R$ 和剩余坐标 $C_{\ge j}$ 后，它们独立于真实两端。故
$$
 \begin{aligned}
 Q(C_{\ge j}\mid R)
 &=Q(Z\mid R)+Q(C_{\ge j}\mid R_j)\\
 &\ge Q(C_j\mid R_j)+Q(C_{>j}\mid R_j,C_j).
 \end{aligned}
$$
依次相加，得到 $Q(C\mid P)\ge\sum_{j\le b}Q(C_j\mid R_j)$。同样的条件独立性给
$$
 Q(C_{\ge j},T\mid R_j)\le D,\qquad
 H(W,C_{\ge j},T\mid F,R_j)\le d .                                 \tag{3}
$$
这里允许给定新读数后单个坐标与端点的互信息升高。只对整组作比较，随后再分出当前一项，便没有遗漏这个效应。

<a id="s3"></a>

## 3　重抽消耗多少可选步号

记 $C_{-j}$ 为其余所有坐标。需要上界
$$
                      I(C_j;A_j\mid P,C_{-j},T).
$$
因 $A_j$ 在给定 $(P,C)$ 后与 $T$ 独立，可以去掉条件中的 $T$ 作上界。由重抽读数的条件独立性再用熵次可加，
$$
 I(C_j;A_j\mid P,C_{-j},T)
         \le k\sum_{l\le j} I(C_j;V_l\mid P,C_{-j}).
$$
对 $l\ne j$，已知 $C_l$，所以该项等于 $I(C_j;B\mid P,C_{-j})\le D/\ell$。对 $l=j$，
$$
 V_j=W-\sum_{l\ne j}x_l(C_l)-y_T .
$$
加入 $T$ 后，互信息至多
$$
 I(C_j;T\mid P,C_{-j})+I(C_j;W\mid P,C_{-j},T)
                         \le \Delta+D/r .
$$
用到了 $I(C;T\mid P)\le\Delta$。所以全部重抽造成的这项损失至多 $C_{r,s} k(D+\Delta)$。

为估计 [2215 第四节](2215_overlap_through_one_intermediate_reading.md#s4) 中的坏质量，建立如下参考律。先按实际边缘取 $(P,T)$，再独立均匀取 $\mathcal A$ 上的 $C$，最后按实际条件律给定 $(P,T,C_{-j})$ 抽 $A_j$，不查看 $C_j$。实际律没有定义处任选。参考律下给定 $(P,T,C_{-j},A_j)$，当前坐标均匀分布在可补全的值上。其最大条件概率的参考平均恰为 $1/m_j$。实际联合律相对这份参考律的散度为
$$
           \Delta+I(C_j;A_j\mid P,C_{-j},T)
                          \le\Delta+C_{r,s} k(D+\Delta).
$$
故该节的 $z$ 至多为 $C_{r,s}(1+k)(1+D+\Delta)/L$。

<a id="s4"></a>

## 4　按同一条真实边收费

对第 $j$ 项用 [2215 式 (1)](2215_overlap_through_one_intermediate_reading.md#s1)。旁信息取 $R_j$，当前标签取 $C_j$，尾部取 $(C_{>j},T)$。已经给定的平移项只须加进尾部的常量，因而中间读数仍恰为 $V_j$。取 $\delta=1/L$，代入 (2)、(3) 以及第三节的坏质量，再用第二节的信息总账，即证 (1)。$\square$

**为何要换读数。** 若步号是有限射影平面中的关联点线对，一条线留下许多点，两条不同的线就唯一确定交点。直接按同一个点独立抽两条线，很容易猜出点。这是 [2103](2103_weighted_tail_witnesses_for_overlapping_shift_labels.md#s1) 中双尾部成功率可能很大的例子。这里重抽的是 $B+x_j(C_j)$，本身只用来分离共享的信息。最终恢复见证只用一份尾部，故该例的两个坐标都能收费。
