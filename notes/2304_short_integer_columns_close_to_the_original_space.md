# 2304　所有短整关系的公共零空间，由贴近原空间的短整向量覆盖

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2259](2259_prescribing_separated_phases_with_one_real_parameter.md) · [2300](2300_short_relations_and_the_height_of_the_restricted_kernel.md) · [有限核验](../experiments/handbook_20261223/short_relations_nearby_columns_and_determinant_orders.py)

<a id="main"></a>

<a id="s1"></a>

## 1　从正交补回到原空间

给 $V\subset\mathbb R^n$ 为整数矩阵 $A$ 的列空间。记 $M\ge1$，设 $A$ 的每列欧氏长度不超过 $e^M$。给 $L\ge20\ln(2n)$，定义
$$
 \begin{split}
   V_L&=\{x:\ v^\top x=0\text{ 对所有 }v\in V^\perp\cap\mathbb Z^n,
                                      \ \|v\|_2\le e^L\},\\
   \epsilon&=128 n e^{-L}.
 \end{split}
$$
有一个整矩阵 $Q$，独立列至多 $n$ 根，满足
$$
 \boxed{\quad V\subseteq V_L\subseteq\operatorname{col} Q,\qquad
     \|Q_j\|_2\le 2n e^M,\qquad \operatorname{dist}_2(Q_j,V)
                                      \le\epsilon .\quad}           \tag{1}
$$
可以只取独立列，并保留 $A$ 的任意一组列基。特别地，在 [2300 式 (1)](2300_short_relations_and_the_height_of_the_restricted_kernel.md#s1) 中用 $A^\top$ 的列空间作 $V$，则 $P$ 的全部行都在 $\operatorname{col}Q$ 内，即使 $P$ 的系数任意大。此结论不保证把那些行写成 $Q$ 的线性组合时系数仍短。

<a id="s2"></a>

## 2　定量逼近整向量

先证任给 $x\in V_L$ 和 $t\in\mathbb R$，有 $y\in V$ 和 $z\in\mathbb Z^n$ 使
$$
                          \|t x-y-z\|_2\le\epsilon/4 .             \tag{2}
$$
取 $b=\lfloor e^L/(4\sqrt n)\rfloor$。考虑圆上的三角多项式
$$
          D(u)=\left|b^{-1}\sum_{j=0}^{b-1} e^{2\pi\mathrm i ju}\right|^2,
                        \qquad F(u)=D(u)^2 .
$$
有两个逐项比较
$$
            \|u\|_{\mathbb T}^2 F(u)\le (4b^2)^{-1}D(u),
               \qquad \widehat D(k)\le64\,\widehat F(k).           \tag{3}
$$
第一式由几何级数和 $|\sin\pi u|\ge2\|u\|_{\mathbb T}$。第二式用
$\widehat D(k)=(b-|k|)_+/b^2$。对 $|k|<b$，在 $\widehat D*\widehat D$ 中取 $|l-k/2|\le b/4$，至少 $b/4$ 项的两个因子都不低于 $1/(4b)$。其余 $k$ 直接成立。

给 $A$ 的各列系数在单位区间上独立均匀，记所得线性组合为 $y$，置 $u=tx-y$。对 $\prod_j F(u_j)$ 取平均，记为 $I$。只留下 $A^\top v=0$ 的整数频率。这些频率的欧氏长度至多 $2b\sqrt n\le e^L$，故 $v^\top x=0$。保留下来的每项都非负，且 $I>0$，因为有常数项。若将其中第 $i$ 份 $F$ 换成 $D$，同一频率论证和 (3) 保证新平均至多为 $64 I$。所以
$$
   \mathbb E\left[\sum_i\|u_i\|_{\mathbb T}^2
                                      \prod_j F(u_j)\right]
                              \le \frac{16n}{b^2} I .
$$
某次 $y$ 的环面距离便至多 $4\sqrt n/b\le32n e^{-L}$，得 (2)。与 [2259](2259_prescribing_separated_phases_with_one_real_parameter.md#s1) 比较，此处每次只换一份因子，未将体积损失按总维数累积。

<a id="s3"></a>

## 3　在投影空间中取短步

记 $\pi$ 为到 $V^\perp$ 的正交投影，取 $h>0$ 使 $h\|x\|_2\le\epsilon/4$。逐个对 $t=kh$ 用 (2)，得到整向量 $z_k$，起始取 $z_0=0$。于是
$$
             \|\pi(z_k-z_{k-1})\|_2\le3\epsilon/4,\qquad
                  \frac{\pi z_k}{kh}\longrightarrow \pi x .
$$
因此 $\pi x$ 属于所有投影长度至多 $\epsilon$ 的整向量的投影张成。这里用到有限维子空间闭合。加入 $V$，便得到 $V_L$ 的精确包含关系。

最后从 $A$ 中任取列基。每个这样的整向量沿 $V$ 的分量在基下逐项减去最近的整数倍，仍为整数向量且投影不变，长度至多 $n e^M/2+\epsilon\le2n e^M$。留下基和足够多的独立短向量即得 (1)。
