module

public import EpsNetsAnalysis.Transversals.UniformCover.Average

@[expose] public section

namespace EpsNets3D.Transversals.Uniform
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} {S T : Finset I} {k v r : ℕ} {g w : I → ℝ} {Y : I → I → ℝ}

variable [Fintype I] {n u x y p q : ℝ} {i : I}

abbrev Subsets (I : Type) (k : ℕ) := {T : Finset I // T.card=k}

def Complete (I : Type) (k : ℕ) (i : I) (T : Subsets I k) := i ∈ T.val

theorem mass (T : Subsets I k) (w : I → ℝ) :
    load (Complete I k) w T = ∑ i ∈ T.val,w i := by
  have e : univ.filter (fun i => Complete I k i T) = T.val := by ext; rw [mem_filter]; exact and_iff_right (mem_univ _)
  rw [load,e]

omit [Fintype I] in
theorem possible (I : Type) (e : 0 < k) : Solvable (Complete I k) := by
  intro T
  exact card_pos.mp (e.trans_eq T.property.symm)

theorem cover_iff (S : Finset I) : Cover (Complete I k) S ↔ Sᶜ.card < k := by
  constructor
  · intro h
    by_contra! u
    obtain ⟨T,v,g⟩ := exists_subset_card_eq u
    obtain ⟨i,p,q⟩ := h ⟨T,g⟩
    exact mem_compl.mp (v q) p
  intro e T
  by_contra! z
  have b : T.val ⊆ Sᶜ := by
    intro i o
    exact mem_compl.mpr fun h => z i h o
  exact e.not_ge (T.property.ge.trans (card_le_card b))

theorem opt_complete (a : 1 ≤ k) (b : k ≤ Fintype.card I) :
    opt (Complete I k) = Fintype.card I-k+1 := by
  obtain ⟨S,v,m⟩ := exists_subset_card_eq
    (show Fintype.card I-k+1 ≤ (univ : Finset I).card by rw [card_univ];omega)
  have q : Cover (Complete I k) S := (cover_iff S).mpr (by rw [card_compl];omega)
  apply le_antisymm (q.opt_le.trans_eq m)
  obtain ⟨T,h,e⟩ := (possible I a).attains
  have z := (cover_iff _).mp h
  rw [card_compl] at z
  omega

theorem lp_complete (a : 1 ≤ k) (b : k ≤ Fintype.card I) :
    lp (Complete I k) = (Fintype.card I:ℝ)/k := by
  have l : (1:ℝ) ≤ k := by exact_mod_cast a
  have t : (0:ℝ) < k := by linarith
  have e : Feasible (Complete I k) (fun _ => 1/k) := by
    refine ⟨fun _ => by positivity,fun _ => (div_le_one t).mpr l,?_⟩
    intro T
    rw [mass,sum_const,T.property,nsmul_eq_mul,mul_one_div,div_self t.ne']
  apply le_antisymm (e.lp_le.trans_eq (by simp [div_eq_mul_inv]))
  obtain ⟨w,g,r⟩ := (possible I a).optimal
  have y := average w (show k ≤ (univ:Finset I).card by rwa [card_univ]) (a:=1)
    (fun T _ z => by simpa only [mass] using g.hit ⟨T,z⟩)
  rw [card_univ,mul_one,r] at y
  rw [div_le_iff₀ t,mul_comm]
  exact y

end
end EpsNets3D.Transversals.Uniform
