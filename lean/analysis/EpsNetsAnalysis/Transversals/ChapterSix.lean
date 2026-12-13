module

public import EpsNetsAnalysis.Transversals.W.Expect

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

open W

theorem thin_of_plan {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}
    {m : Book I} (a : Plan z m) : Thin I g.X g.Y := by
  obtain ⟨C,hc,card⟩ := g.peak
  let f := fun Z => (5*(g.D:ℝ))⁻¹ * ∑ r ∈ range (5*g.D), draw (W.prob l m r) Z
  have hn : 0 < (5:ℝ)*g.D := by
    have pos : 0 < g.D := by have := g.four;omega
    positivity
  have norm : (∑ Z, f Z) = 1 := by
    unfold f
    rw [← mul_sum,sum_comm]
    simp_rw [draw_total]
    rw [sum_const,card_range,nsmul_eq_mul,mul_one,Nat.cast_mul,Nat.cast_ofNat,inv_mul_cancel₀ hn.ne']
  have avg (u : Finset I → ℝ) :
      (∑ Z, f Z * u Z) = (5*(g.D:ℝ))⁻¹ *
        ∑ r ∈ range (5*g.D), ∑ Z, draw (W.prob l m r) Z * u Z := by
    unfold f
    simp_rw [mul_assoc,sum_mul]
    rw [← mul_sum,sum_comm]
  have size : (∑ Z, f Z * Z.card) = (5*(g.D:ℝ))⁻¹ * (Fintype.card I:ℝ) := by
    rw [avg (fun Z => Z.card)]
    simp_rw [draw_count]
    rw [sum_comm]
    simp_rw [W.prob_sum a]
    rw [sum_const,card_univ,nsmul_eq_mul,mul_one]
  refine ⟨C,f,hc,fun Z => mul_nonneg (inv_nonneg.mpr hn.le)
    (sum_nonneg fun r _ => draw_nonneg (prob_bounds a r) Z),norm,?_,?_⟩
  · rw [card,size,← mul_assoc,mul_inv_cancel₀ hn.ne',one_mul]
  rw [avg,size,mul_left_comm]
  exact mul_le_mul_of_nonneg_left (expected_contacts a) (inv_nonneg.mpr hn.le)

theorem thinning_proved : Thinning := by
  intro I inst X Y gx gy nc d
  obtain ⟨g,ex,ey⟩ := scene_of X Y gx gy nc d
  obtain ⟨l⟩ := labels_exist g
  obtain ⟨z⟩ := stops_exist l
  obtain ⟨_,p⟩ := plan_exists z
  rw [←ex,←ey]
  exact thin_of_plan p

theorem W1_proved : W1 := W1_of_thinning thinning_proved

/-- 第六章的三个上界及任意有限非负权重的弱网结论。 -/
theorem chapter_six :
    (∀ A : Family, Valid A → fractional A ≤ 8965 * (packing A : ℝ) ∧
      (piercing A : ℝ) ≤ 74 * fractional A ∧ (piercing A : ℝ) ≤ 663410 * packing A) ∧
    (∀ (S : Finset Point) (w : Point → ℝ), (∀ x ∈ S, 0 ≤ w x) →
      (∑ x ∈ S, w x) = 1 → ∀ ε : ℝ, 0 < ε → ε ≤ 1 →
      ∃ U, WeakNet S w ε U ∧ (U.card : ℝ) ≤ 74/ε) :=
  chapter_six_of_W1 W1_proved

end
end EpsNets3D.Transversals
