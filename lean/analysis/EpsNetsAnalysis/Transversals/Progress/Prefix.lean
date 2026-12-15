module

public import EpsNetsAnalysis.FiniteBallTables
public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section
namespace EpsNets3D.Transversals.PrefixBall
noncomputable section

-- 鞍面上的球心和数据点。d 表示该层的纵向位权，a 是横向位权的八分之一。
def height (u v : ℝ) := (1 + u^2 - v^2)/2
def offset (G K d : ℝ) := (G^2 + K^2 - d^2/4)/2
def site (a G K d : ℝ) : ℝ × ℝ × ℝ :=
  (G + a*(1+offset G K d), a^2*K, a^2)
def radius (u v : ℝ) := v^2 + height u v ^ 2

theorem positive (u v : ℝ) : 0 < radius u v := by
  by_cases h : v = 0
  · subst v
    simp [radius,height]
    positivity
  · exact add_pos_of_pos_of_nonneg (sq_pos_of_ne_zero h) (sq_nonneg _)

def ball (u v : ℝ) : ContinuousBall3 ℝ := ⟨u,v,height u v,radius u v,positive u v⟩

def power (a G K d u v : ℝ) :=
  (u-(G+a*(1+offset G K d)))^2 - a^2*u^2 +
    a^2*((v-K)^2 - (1-a^2)*(1+K^2))

theorem identity (a G K d u v : ℝ) :
    (ball u v).contains (site a G K d) ↔ power a G K d u v < 0 := by
  simp only [ContinuousBall3.contains,ball,site,radius,height,power]
  constructor <;> intro h <;> linarith only [h]

theorem at_word (a G K d v : ℝ) :
    power a G K d G v =
      a^2*((v-K)^2 - d^2/4 + (offset G K d)^2 + a^2*(1+K^2)) := by
  unfold power offset
  ring

-- 不假设候选查询和站点形成任何一一对应。
theorem separated {a G K d u v : ℝ} (pa : 0 < a)
    (hu : u^2 ≤ 1) (hk : K^2 ≤ 1)
    (miss : 5*a < |u - (G+a*(1+offset G K d))|) :
    22*a^2 < power a G K d u v := by
  have far : (5*a)^2 < (u - (G+a*(1+offset G K d)))^2 := by
    rw [← sq_abs (u - _)]
    exact pow_lt_pow_left₀ miss (by positivity) (by decide)
  have aux : -2 ≤ (v-K)^2 - (1-a^2)*(1+K^2) := by
    nlinarith [sq_nonneg (v-K),mul_nonneg (sq_nonneg a) (by positivity : 0 ≤ 1+K^2)]
  unfold power
  linarith only [far,mul_le_mul_of_nonneg_left hu (sq_nonneg a),
    mul_le_mul_of_nonneg_left aux (sq_nonneg a)]

theorem drift {a G K d u v : ℝ}
    (slope : |2*(a*(1+offset G K d)+a^2*G)| ≤ 3*a)
    (curvature : |1-a^2| ≤ 1) (step : |u-G| ≤ a)
    (tail : |u-G| ≤ 8*a*d^2/1000) :
    |power a G K d u v - power a G K d G v| ≤ 4/125*(a^2*d^2) := by
  have pa : 0 ≤ a := (abs_nonneg _).trans step
  have eq : power a G K d u v - power a G K d G v =
      -(2*(a*(1+offset G K d)+a^2*G))*(u-G) + (1-a^2)*(u-G)^2 := by
    unfold power
    ring
  rw [eq]
  refine (abs_add_le _ _).trans ?_
  rw [abs_mul,abs_neg,abs_mul (1-a^2),abs_pow]
  have h₁ := mul_le_mul_of_nonneg_right slope (abs_nonneg (u-G))
  have h₂ := mul_le_mul_of_nonneg_right curvature (sq_nonneg |u-G|)
  have h₃ := mul_le_mul_of_nonneg_right step (abs_nonneg (u-G))
  have h₄ := mul_le_mul_of_nonneg_left tail pa
  linarith only [h₁,h₂,h₃,h₄]

theorem prefix_test {a G K d u v : ℝ} (pa : 0 < a) (pd : 0 < d)
    (small : (offset G K d)^2 + a^2*(1+K^2) ≤ d^2/100)
    (pert : |power a G K d u v - power a G K d G v| ≤ 4/125*(a^2*d^2)) :
    (|v-K| ≤ d/15 → power a G K d u v < -(a^2*d^2)/8) ∧
    (14*d/15 ≤ |v-K| → a^2*d^2/8 < power a G K d u v) := by
  rw [at_word] at pert
  have h := abs_le.mp pert
  have pos : 0 < a^2*d^2 := by positivity
  constructor
  · intro low
    have b := pow_le_pow_left₀ (abs_nonneg _) low 2
    rw [sq_abs] at b
    linarith only [h.2,pos,mul_le_mul_of_nonneg_left b (sq_nonneg a),
      mul_le_mul_of_nonneg_left small (sq_nonneg a)]
  · intro high
    have b := pow_le_pow_left₀ (by positivity) high 2
    rw [sq_abs] at b
    have aux : 0 ≤ (offset G K d)^2 + a^2*(1+K^2) := by positivity
    linarith only [h.1,pos,mul_le_mul_of_nonneg_left b (sq_nonneg a),
      mul_le_mul_of_nonneg_left aux (sq_nonneg a)]

theorem membership {a G K d u v : ℝ} {pre suf : Prop}
    (pa : 0 < a) (pd : 0 < d) (hu : u^2 ≤ 1) (hk : K^2 ≤ 1)
    (small : (offset G K d)^2 + a^2*(1+K^2) ≤ d^2/100)
    (slope : |2*(a*(1+offset G K d)+a^2*G)| ≤ 3*a)
    (curvature : |1-a^2| ≤ 1)
    (far : ¬ suf → 5*a < |u - (G+a*(1+offset G K d))|)
    (near : suf → |u-G| ≤ a ∧ |u-G| ≤ 8*a*d^2/1000)
    (low : pre → |v-K| ≤ d/15) (high : ¬ pre → 14*d/15 ≤ |v-K|) :
    power a G K d u v ≠ 0 ∧ ((ball u v).contains (site a G K d) ↔ pre ∧ suf) := by
  rw [identity]
  by_cases hs : suf
  · have h := prefix_test (v:=v) pa pd small (drift slope curvature (near hs).1 (near hs).2)
    have pos : 0 < a^2*d^2 := by positivity
    by_cases hp : pre
    · exact ⟨by linarith [h.1 (low hp)], iff_of_true (by linarith [h.1 (low hp)]) ⟨hp,hs⟩⟩
    · exact ⟨by linarith [h.2 (high hp)], iff_of_false (by linarith [h.2 (high hp)]) (fun b => hp b.1)⟩
  · have h := separated (v:=v) pa hu hk (far hs)
    exact ⟨by linarith [sq_nonneg a], iff_of_false (by linarith [sq_nonneg a]) (fun b => hs b.2)⟩

end
end EpsNets3D.Transversals.PrefixBall
