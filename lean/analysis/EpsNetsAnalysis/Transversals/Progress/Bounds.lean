module

public import EpsNetsAnalysis.Transversals.Progress.Prefix

@[expose] public section
namespace EpsNets3D.Transversals.Saddle
open PrefixBall
noncomputable section

variable {a G K d u v T : ℝ}

-- 只比较一个位置的横向、纵向尺度。两方向容许不同的截断误差。
theorem test {pre suf : Prop}
    (pa : 0 < a) (pd : 0 < d) (sd : d ≤ 1/100)
    (ga : a ≤ d/100) (gg : G^2 ≤ d/100) (uk : u^2 ≤ 1) (kk : K^2 ≤ d/100)
    (ht : 15 ≤ T) (err : 1000 ≤ d^2*T)
    (low : pre → |v-K| * 15 ≤ d) (high : ¬ pre → 14*d/15 ≤ |v-K|)
    (small : suf → |u-G| * T ≤ 8*a) (far : ¬ suf → 14*(8*a)/15 ≤ |u-G|) :
    power a G K d u v ≠ 0 ∧ ((ball u v).contains (site a G K d) ↔ pre ∧ suf) := by
  have dk : K^2 ≤ 1 := by linarith
  have dd : d^2 ≤ d/100 := by nlinarith
  have jo : |offset G K d| ≤ d/50 := by
    unfold offset
    exact abs_le.mpr (by constructor <;> linarith [sq_nonneg K,sq_nonneg G,sq_nonneg d])
  have jj := pow_le_pow_left₀ (abs_nonneg _) jo 2
  rw [sq_abs] at jj
  have aa := pow_le_pow_left₀ pa.le ga 2
  have sl : |offset G K d| ≤ 1/8 := by linarith
  have gm : |G| ≤ 1 := by
    apply abs_le.mpr
    constructor <;> nlinarith [sq_nonneg (G-1),sq_nonneg (G+1)]
  have diff : |a*(1+offset G K d)| ≤ a*(9/8) := by
    rw [abs_mul,abs_of_pos pa]
    apply mul_le_mul_of_nonneg_left _ pa.le
    exact (abs_add_le _ _).trans (by rw [abs_one]; linarith)
  refine membership pa pd uk dk ?_ ?_ ?_ ?_ ?_ ?_ high
  · linarith only [jj,aa,mul_le_mul_of_nonneg_left dk (sq_nonneg a),sq_nonneg d]
  · rw [abs_mul,abs_of_pos (show (0:ℝ)<2 by norm_num)]
    have tm : |a^2*G| ≤ a^2 := by
      rw [abs_mul,abs_of_nonneg (sq_nonneg _)]
      exact mul_le_of_le_one_right (sq_nonneg _) gm
    have ad : a^2 ≤ a/8 := by nlinarith
    linarith only [diff,tm,ad,abs_add_le (a*(1+offset G K d)) (a^2*G),pa]
  · exact abs_le.mpr (by constructor <;> nlinarith [sq_nonneg a])
  · intro ne
    have tri := abs_add_le (u-(G+a*(1+offset G K d))) (a*(1+offset G K d))
    rw [show u-(G+a*(1+offset G K d))+a*(1+offset G K d) = u-G by ring] at tri
    linarith only [far ne,tri,diff,pa]
  · intro yes
    constructor
    · linarith only [small yes,pa,mul_le_mul_of_nonneg_left ht (abs_nonneg (u-G))]
    · have st := mul_le_mul_of_nonneg_left (small yes) (sq_nonneg d)
      linarith only [st,mul_le_mul_of_nonneg_left err (abs_nonneg (u-G))]
  · intro h
    linarith only [low h]

variable {L A : ℝ}

theorem powers {q n : ℕ} (hq : 2 ≤ q) (hn : 2 ≤ n) (hl : L = 16*q) (ha : A = L^n) :
    32 ≤ L ∧ 32*L ≤ A ∧ 1024 ≤ A ∧
    q*15 ≤ L-1 ∧ q*(1000*A^6) ≤ A^8-1 ∧ 15 ≤ 1000*A^6 := by
  have x : (2:ℝ) ≤ q := by exact_mod_cast hq
  have l : 32 ≤ L := by linarith
  have aa : L^2 ≤ A := by rw [ha]; exact pow_le_pow_right₀ (by linarith : 1 ≤ L) hn
  have b : 32*L ≤ A := by nlinarith
  have big : 1024 ≤ A := by linarith
  have p : (1:ℝ) ≤ A^6 := one_le_pow₀ (by linarith)
  refine ⟨l,b,big,by linarith,?_,by linarith⟩
  have c : 1000*(q:ℝ)+1 ≤ A^2 := by nlinarith
  linarith only [mul_le_mul_of_nonneg_right c (by linarith : 0 ≤ A^6),p]

-- 最小纵向位权 e 和横向误差因子 T 控制所有层。
theorem scales {e : ℝ} (l : 32 ≤ L) (b : 32*L ≤ A) (big : 1024 ≤ A)
    (he : e = L/A^3) (ht : T = 1000*A^6) :
    0 < e ∧ A*e ≤ 1/100 ∧ (A*e/15)^2 ≤ e/100 ∧
    1000 ≤ e^2*T ∧ 1 ≤ e/100*T ∧ T ≤ A^8 := by
  have pl : 0 < L := by linarith
  have p : 0 < A := by linarith
  have one := one_le_pow₀ (n:=3) (show 1 ≤ A by linarith)
  rw [he,ht]
  refine ⟨by positivity,?_,?_,?_,?_,?_⟩
  · field_simp
    nlinarith
  · field_simp
    nlinarith
  · field_simp
    nlinarith
  · field_simp
    nlinarith
  · have h : 1000 ≤ A^2 := by nlinarith
    linarith only [mul_le_mul_of_nonneg_right h (by positivity : 0 ≤ A^6)]

end
end EpsNets3D.Transversals.Saddle
