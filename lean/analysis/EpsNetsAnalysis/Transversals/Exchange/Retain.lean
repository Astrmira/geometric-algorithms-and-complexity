module

public import EpsNetsAnalysis.Transversals.Exchange.Round

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {A B Ω Ψ : Type} [Fintype A] [Fintype B] [Fintype Ω] [Fintype Ψ]
    [DecidableEq A] [DecidableEq B]


theorem retain (g : Scale H t) (a : 0 < d)
    {G : Round A Ω} (v : G.Valid H d t g.basic) (x : Ω) :
    ∃ y,G.stage.toll x y ≤ d*(Fintype.card A:ℝ)/16 ∧
      H * count y ≤ 128*(Fintype.card A:ℝ) := by
  let P := product (fun _ : A => bits g.basic)
  let f := fun z => G.stage.toll x z + (d:ℝ)*H/2048 * count z
  have u : 0 < (H:ℝ) := by exact_mod_cast g.nz
  have e : P.avg f ≤ d*(Fintype.card A:ℝ)/16 := by
    unfold f
    rw [Law.avg_add,Law.avg_mul]
    have l : P.avg count = Fintype.card A * density H := count_mean (density_ok g.basic)
    rw [l,density]
    apply le_trans (add_le_add (v.2.2.1 x) le_rfl)
    exact le_of_eq (by field_simp;ring)
  obtain ⟨y,h⟩ := P.avg_exists e
  unfold f at h
  refine ⟨y,?_,?_⟩
  · exact le_trans (le_add_of_nonneg_right (mul_nonneg (by positivity) (count_pos _))) h
  apply le_of_mul_le_mul_left _ (show 0 < (d:ℝ) by positivity)
  linarith only [h,G.stage.positive x y]

end
end EpsNets3D.Transversals.Exchange
