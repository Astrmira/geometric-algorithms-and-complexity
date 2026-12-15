module

public import EpsNetsAnalysis.Transversals.Pairs.Bisector

@[expose] public section

namespace EpsNets3D.Transversals.Pairs
noncomputable section
open scoped Classical
open Finset

variable {P A F : Finset E} {a b x y z c d u v : E} {r t : ℝ}

def plane (a b : E) := LinearMap.ker (innerₗ E (b-a))

theorem dim_plane (d : a ≠ b) : Module.finrank ℝ (plane a b) ≤ 2 := by
  have h : plane a b ≠ ⊤ := by
    intro e
    have l : b-a ∈ plane a b := e.symm ▸ Submodule.mem_top
    change inner ℝ (b-a) (b-a) = 0 at l
    rw [real_inner_self_eq_norm_sq] at l
    exact (sq_pos_of_pos (norm_pos_iff.mpr (sub_ne_zero.mpr d.symm))).ne' l
  have k := Submodule.finrank_lt h
  rw [show Module.finrank ℝ E = 3 by simp [E,Nav.Space]] at k
  omega

theorem shift_iff : v-u ∈ plane a b ↔ gap a b v = gap a b u := by
  change inner ℝ (b-a) (v-u) = 0 ↔ _
  rw [real_inner_comm,inner_sub_left,gap_eq,gap_eq]
  constructor <;> intro <;> linarith

theorem region (a b u z : E) :
    Convex ℝ {v : plane a b | 0 < gap a z (u+v.val)} := by
  intro v hv w hw i j hi hj e
  change 0 < gap a z (u+v.val) at hv
  change 0 < gap a z (u+w.val) at hw
  change 0 < gap a z (u+(i • v.val + j • w.val))
  have g : u+(i • v.val + j • w.val) = along (u+v.val) (u+w.val) j := by
    rw [along,show 1-j=i by linarith,smul_add,smul_add,add_add_add_comm,←add_smul,e,one_smul]
  rw [g,gap_along,show 1-j=i by linarith]
  rcases hi.eq_or_lt with q|q
  · have r : j = 1 := by linarith
    simpa only [←q,r,zero_mul,zero_add,one_mul] using hw
  exact add_pos_of_pos_of_nonneg (mul_pos q hv) (mul_nonneg hj hw.le)

/-- 平分面上的严格约束由三个以内的外点决定，样本可有共球退化。 -/
theorem capacity (d : a ≠ b) (i : a ∈ P) (j : b ∈ P) (n : ¬ Exact P {a,b}) :
    (Completions P a b).card ≤ 3 := by
  by_contra! g
  obtain ⟨x,k⟩ := card_pos.mp (lt_trans (by decide : 0 < 3) g)
  obtain ⟨u,e,_⟩ := witness k
  let R := fun z => {v : plane a b | 0 < gap a z (u+v.val)}
  have f : (⋂ z ∈ Outside P a b, R z).Nonempty := by
    refine Convex.helly_theorem' (𝕜:=ℝ) (fun z _ => region a b u z) ?_
    intro F s l
    have q := dim_plane d
    obtain ⟨y,h,r⟩ := exists_mem_notMem_of_card_lt_card
      (show F.card < (Completions P a b).card by omega)
    obtain ⟨v,t,w⟩ := witness h
    refine ⟨⟨v-u,shift_iff.mpr (t.trans e.symm)⟩, Set.mem_iInter₂.mpr ?_⟩
    intro z p
    change 0 < gap a z (u+(v-u))
    rw [add_sub_cancel]
    exact w z (s p) (by rintro rfl; contradiction)
  obtain ⟨v,t⟩ := f
  have m : gap a b (u+v.val) = gap a b u := shift_iff.mp (by simp)
  exact n (of_tie i j (m.trans e) (Set.mem_iInter₂.mp t))

end
end EpsNets3D.Transversals.Pairs
