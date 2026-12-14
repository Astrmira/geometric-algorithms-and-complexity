module

public import EpsNetsAnalysis.Transversals.Precision16.Digits

@[expose] public section

namespace EpsNets3D.Transversals.Precision16
noncomputable section
open scoped Classical
open Finset

open Real Nav Embedding16 Fusion16
variable {V Y : Type} {d D h n k : ℕ} {H x y z : ℝ} {R S : V → V → Prop}

variable [Fintype Y]

/-- 逐坐标的低位扰动只消耗 289 次幂的余量，严格比较已放大到 302 次幂。 -/
theorem deviation (p : 2 ≤ (h:ℝ)) (n : Fintype.card Y ≤ h)
    (u v : Y → Fin h) {x y : Y → ℝ} (l : small h 132 x) (r : small h 132 y) :
    budget h 289 (margin (code u x) (code v y) - (h:ℝ)^302*margin x y) := by
  let M := (h:ℝ)^151
  let a := code u x - M • x
  let b := code v y - M • y
  have e : margin (code u x) (code v y) - (h:ℝ)^302*margin x y =
      M*(2*(dot x b + dot a y)-(dot x a + dot a x))+(2*dot a b-dot a a) := by
    dsimp only [a,b,M]
    simp only [margin,dot_sub_left,dot_sub_right,dot_scale_left,dot_scale_right]
    ring
  have z := power_budget (Nat.cast_nonneg (α:=ℝ) h) 151
  have a₁ := residual u x
  have a₂ := residual v y
  have o := two_budget p
  have m := Nat.cast_le (α:=ℝ) |>.mpr n
  rw [e]
  exact (z.mul ((o.mul ((l.dot a₂ m).add (a₁.dot r m) p)).sub
    ((l.dot a₁ m).add (a₁.dot l m) p) p)).add ((o.mul (a₁.dot a₂ m)).sub (a₁.dot a₁ m) p) p

variable {P : V → Y → ℝ}

theorem preserved (g : Realizes R S P) (p : 2 ≤ (h:ℝ)) (n : Fintype.card Y ≤ h)
    (e : V ↪ (Y → Fin h)) (l : ∀ i, small h 132 (P i)) :
    Realizes R S (fun i => code (e i) (P i)) := by
  have t : 0 ≤ (h:ℝ)^302 := by positivity
  constructor
  · intro i j a
    have u := dominate (n:=302) (m:=289) p (by decide) (deviation p n (e i) (e j) (l i) (l j))
    linarith only [u,mul_le_mul_of_nonneg_left (g.accepted i j a) t]
  intro i j a
  have u := dominate (n:=302) (m:=289) p (by decide) (deviation p n (e i) (e j) (l i) (l j)).neg
  linarith only [u,mul_le_mul_of_nonneg_left (g.rejected i j a) t]

theorem distributed [Fintype V] (g : Realizes R S P) (p : 2 ≤ (h:ℝ))
    (n : Fintype.card Y ≤ h) (l : ∀ i, small h 132 (P i))
    (a : Fintype.card V ≤ h^(Fintype.card Y)) :
    Nonempty (Encoded R S Y ((h:ℝ)^284)) := by
  obtain ⟨e⟩ := tags a
  exact ⟨⟨fun i => code (e i) (P i),distinct e P,fun _ _ => ⟨_,rfl⟩,
    fun i => height (e i) p (l i),preserved g p n e l⟩⟩

end
end EpsNets3D.Transversals.Precision16
