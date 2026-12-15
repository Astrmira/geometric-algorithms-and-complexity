module

public import EpsNetsAnalysis.Transversals.Roster.Exact
public import Mathlib.Tactic.FieldSimp

@[expose] public section

namespace EpsNets3D.Transversals.Roster
noncomputable section
open scoped Classical
open Finset FiniteBallTables

def near (p : IntPt3) (P : ℝ × ℝ × ℝ) :=
  |P.1 - p.1| ≤ 98/100 ∧ |P.2.1 - p.2.1| ≤ 98/100 ∧ |P.2.2 - p.2.2| ≤ 98/100

theorem coord {d c x u : ℝ} (hd : 0 < d) (h : |u-x| ≤ 98/100) :
    |10000 * ((d*u-c)^2 - (d*x-c)^2)| ≤ 200*98*d*|d*x-c|+(98*d)^2 := by
  let s := 100*d*(u-x)
  have e : |s| ≤ 98*d := by
    unfold s
    rw [abs_mul,abs_of_pos (show 0 < 100*d by positivity)]
    linarith [mul_le_mul_of_nonneg_left h hd.le]
  rw [show 10000 * ((d*u-c)^2-(d*x-c)^2) = 200*s*(d*x-c)+s^2 by unfold s;ring]
  apply (abs_add_le _ _).trans
  rw [abs_mul,abs_mul,abs_of_pos (by norm_num : (0:ℝ)<200),abs_pow]
  apply add_le_add
  · exact mul_le_mul_of_nonneg_right (by linarith) (abs_nonneg _)
  exact pow_le_pow_left₀ (abs_nonneg _) e _

def scaled (b : ScaledBall3) (P : ℝ × ℝ × ℝ) : ℝ :=
  ((b.1:ℝ)*P.1-b.2.1)^2 + ((b.1:ℝ)*P.2.1-b.2.2.1)^2 +
  ((b.1:ℝ)*P.2.2-b.2.2.2.1)^2

theorem scaled_iff (b : ScaledBall3) (P : ℝ × ℝ × ℝ) (h : 0 < b.1)
    (hr : 0 < b.2.2.2.2) :
    (scaledToContinuousBall b h hr).contains P ↔ scaled b P < (b.2.2.2.2:ℝ) := by
  obtain ⟨d,x,y,z,r⟩ := b
  have hd : (0:ℝ) < d := by exact_mod_cast (show 0 < d from h)
  dsimp only [scaledToContinuousBall,ContinuousBall3.contains,scaled]
  change (P.1-x/(d:ℝ))*(P.1-x/(d:ℝ)) + (P.2.1-y/(d:ℝ))*(P.2.1-y/(d:ℝ)) +
      (P.2.2-z/(d:ℝ))*(P.2.2-z/(d:ℝ)) < (r:ℝ)/(d*d) ↔ _
  field_simp

set_option maxHeartbeats 900000 in
theorem movement (p : IntPt3) (b : ScaledBall3) (P : ℝ × ℝ × ℝ)
    (hc : near p P) (hd : 0 < b.1) (yes : Bool) (hp : 0 < slack p b yes) :
    scaled b P < (b.2.2.2.2:ℝ) ↔ yes = true := by
  have hd' : (0:ℝ) < b.1 := by exact_mod_cast hd
  obtain ⟨xi,xo⟩ := abs_le.mp (coord (c := (b.2.1:ℝ)) hd' hc.1)
  obtain ⟨yi,yo⟩ := abs_le.mp (coord (c := (b.2.2.1:ℝ)) hd' hc.2.1)
  obtain ⟨zi,zo⟩ := abs_le.mp (coord (c := (b.2.2.2.1:ℝ)) hd' hc.2.2)
  have ho : (0:ℝ) < (slack p b yes:ℝ) := Int.cast_pos.mpr hp
  unfold scaled
  cases yes <;> simp only [slack,Bool.false_eq_true,↓reduceIte,iff_false,iff_true] at ho ⊢ <;>
    push_cast at ho <;> linarith

theorem robust {P : Fin 21 → ℝ × ℝ × ℝ} (e : ∀ k, near (site k) (P k))
    (i j : Fin 7) (h : 0 < (ball i j).1) : Can P i j := by
  refine ⟨scaledToContinuousBall _ h (valid i j h), fun a => ?_⟩
  rw [scaled_iff,movement _ _ _ (e a) h (decide (hit i j a))
    (lt_of_lt_of_le (by decide) (margins i j h a))]
  simp

end
end EpsNets3D.Transversals.Roster
