module

public import EpsNetsAnalysis.Transversals.Remaining.LayerSum
public import EpsNetsAnalysis.Transversals.Remaining.LayerVisible

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

variable {a : Score}

theorem Ordered.tally_ge (_o : Ordered v a) (b : Selector v) (p : A) (r : ℕ) :
    zig r (topAt v p a).card ≤ tally b r p (topAt v p a) := by
  refine le_add_of_le_of_nonneg (le_add_of_nonneg_right (zig_nn ..)) (sum_nonneg fun T _ => ?_)
  split
  · next l =>
    have k : T.val ∩ topAt v p a ⊆ T.val.erase p := by
      intro i e
      obtain ⟨u,w⟩ := mem_inter.mp e
      exact mem_erase.mpr ⟨(ne_of_apply_ne (a ∘ v) (mem_filter.mp w).2.ne.symm),u⟩
    have z := card_le_card k
    rw [card_erase_of_mem l,size_part] at z
    have t : ((T.val ∩ topAt v p a).card:ℝ) ≤ 2 := by exact_mod_cast z
    refine mul_nonneg (add_nonneg (flag_nn _) (flag_nn _)) ?_
    exact div_nonneg (mul_nonneg (Nat.cast_nonneg _) (sub_nonneg.mpr t)) (by norm_num)
  exact le_rfl

theorem Ordered.bills (o : Ordered v a) (g : General v univ) (m : 4 ≤ Fintype.card A)
    (b : Selector v) (p : A) (r : ℕ) :
    (∑ j ∈ range (r+1), flag (p ∈ visible v j)) ≤ tally b r p (topAt v p a) := by
  have e : ∃ k : ℕ, ∃ y, Ordered v y ∧ (topAt v p y).card = k := ⟨_,a,o,rfl⟩
  obtain ⟨y,d,h⟩ := Nat.find_spec e
  have eq := (tally_walls g m b r p).invariant (crossing_one g p)
    (Submodule.mem_top : a ∈ (⊤ : Submodule ℝ Score)) (Submodule.mem_top : y ∈ (⊤ : Submodule ℝ Score))
    (o.clear p) (d.clear p)
  rw [top_plus,top_plus] at eq
  rw [eq]
  apply le_trans _ (d.tally_ge b p r)
  rw [zig_sum,h]
  refine sum_le_sum fun j _ => flag_mono fun t => ?_
  obtain ⟨x,k,w⟩ := visible_iff.mp t
  exact (Nat.find_min' e (show ∃ u, Ordered v u ∧ (topAt v p u).card = (topAt v p x).card
    from ⟨x,k,rfl⟩)).trans w

theorem G7 (g : General v univ) (b : Selector v) (r : ℕ) (c : 2*r+4 ≤ Fintype.card A) :
    (∑ j ∈ range (r+1), ((visible v j).card:ℝ)) ≤
      ((r:ℝ)+1)*(r+2) + facets b id r/2 := by
  obtain ⟨a,o⟩ := ordered_exists g
  have d := sum_le_sum (s:=univ) fun i _ => o.bills g (by omega) b i r
  rw [sum_comm,o.identity g b (by omega)] at d
  refine le_trans (le_of_eq (sum_congr rfl fun j _ => ?_)) d
  rw [flag_sum]
  simp

end
end EpsNets3D.Transversals.Records
