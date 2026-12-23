# 1041　任意不均匀层长，按累计容量确定损失

2026-12-23 UTC · [第一次例外](1040_recoding_the_first_exception_and_the_sharp_prefix_loss.md#main) · [变长时刻段](931_variable_digit_widths_and_a_dense_low_coordinate.md#main) · [English proof](#english)

<a id="main"></a>

## 1　不再预定哪些层大

用 1040 的一般加法表，$A_i=\prod_{j\le i}N_j$，$A_0=1$，$A=A_k$，每张位置表大小至多 $K$。以下 $\log$ 以二为底。设 $D\ge1$，$c\ge1$ 是固定常数。若
$$
                     N_i\le cD A_{i-1}\qquad(1\le i\le k),       \tag{1}
$$
则有
$$
        \boxed{\displaystyle M\le C_c KA
                    \min\!\left(1,\frac{\log(2+D)}{\log(2+A)}\right).} \tag{2}
$$
中间允许任意多层，且 $N_i$ 可以等于一。$M$ 是能用正向和唯一恢复的记录数。

**证明。** 从开头依次分段，第 $j$ 段一旦累计乘积达到 $2^{16 j}$ 就结束。设有 $b$ 段完成，尾段可以为空。把每一整段中的步号元组当作新步号，平移取各步之和，只检查段端位置。所有段合并后的合法记录仍满足正向单射。尾段按元组固定，再相加。

对第 $j$ 个完整段，新的步号数 $n_j\ge2^{16j}$。故
$\sum_{j\ge1}4^{j-1}n_j^{-1/5}=O(1)$。由 1040 得
$$
                           M\le C K A\,2^{-b}.                    \tag{3}
$$
若 $b=0$，这条直接计数即可。

记 $a_j$ 为完成第 $j$ 段后**从头起算**的乘积，$a_0=1$。该段最后一步以前的累计乘积至多 $a_{j-1}2^{16j}$，因此 (1) 给
$$
              \log a_j\le 2\log a_{j-1}+32j+\log(c D).
$$
两边除以 $2^j$ 求和，再加上尾段的至多 $16(b+1)$ 位，得到
$\log(2+A)\le C_c 2^b\log(2+D)$。代入 (3) 即可。$\square$

<a id="sharp"></a>

## 2　累计增长率是可以达到的

例如 $D\ge2$ 为整数，$N_i=D A_{i-1}$，则 $A_i=D^{2^i-1}$。按 1040 §3 的三进制表示取记录，$M/(KA)=2^{-k}$，与 (2) 相差至多绝对常数倍。特别是将一次大跳拆成许多次小跳，并保留每个小跳的前缀表，也受 (2) 约束。

还有一个直接变体。若 $N_i\le cD A_{i-1}^\gamma$，$\gamma>0$ 固定，则 (2) 中的比值可取 $\log_{1+\gamma}2$ 次幂。确实递推右侧的系数二变为 $1+\gamma$，误差项至多 $16j(1+\gamma)+\log(cD)$，除以 $(1+\gamma)^j$ 仍可求和。其余不变。取 $N_i=\lceil D A_{i-1}^\gamma\rceil$ 同样在一列参数上达到该阶。

<a id="english"></a>

## English proof

Group consecutive stages, closing block $j$ when its product first reaches $2^{16j}$. Retain just the block endpoints. Each tuple in a completed block becomes a single translation index, and the final incomplete tuple may be fixed and summed over. The weighted errors of Note 1040 are summable. Thus $b$ completed blocks give a factor $O(2^{-b})$.

If $a_j$ is the product through block $j$, the product just before the block closes is below $2^{16j}a_{j-1}$. The growth assumption gives $\log a_j\le2\log a_{j-1}+32j+\log(cD)$. The incomplete block contributes at most $16(b+1)$ further bits. Hence $\log(2+A)=O_c(2^b\log(2+D))$. The binary construction with $N_i=D A_{i-1}$ attains the resulting order. For power $\gamma$ the multiplier in the recurrence is $1+\gamma$, giving the stated exponent.
