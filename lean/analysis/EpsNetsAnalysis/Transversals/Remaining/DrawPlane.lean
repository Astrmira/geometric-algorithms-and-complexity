module

public import EpsNetsAnalysis.Transversals.Remaining.DrawFlags

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

variable {v : I → Space 3}
-- 每组三个标签固定一张通过它们的平面，反向计数时不依赖取向。
structure Selector (v : I → Space 3) where
  normal : (Fin 3 → I) → Score
  offset : (Fin 3 → I) → ℝ
  proper : ∀ x, normal x ≠ 0
  through : ∀ x i, normal x (v (x i)) = offset x

omit [Fintype I] in
theorem through_three (x : Fin 3 → I) (v : I → Space 3) :
    ∃ (a : Score) (r : ℝ), a ≠ 0 ∧ ∀ i, a (v (x i)) = r := by
  have sz : (support x).card ≤ 3 := card_image_le.trans (by simp)
  obtain ⟨⟨u,b⟩,h,w⟩ := vanish v _ sz
  let a : Score := (innerSL ℝ u).toLinearMap
  have E (i) : a (v (x i)) + b = 0 := w _ (seen.mpr ⟨i,rfl⟩)
  refine ⟨a,-b,fun p => ?_,fun i => eq_neg_of_add_eq_zero_left (E i)⟩
  have r : b = 0 := by simpa [p] using E 0
  have j : inner ℝ u u = 0 := show a u = 0 by rw [p];rfl
  have k := inner_self_eq_zero.mp j
  exact h (Prod.ext k r)

omit [Fintype I] in
theorem can_select (v : I → Space 3) : Nonempty (Selector v) := by
  choose a r b e using fun x => through_three x v
  exact ⟨⟨a,r,b,e⟩⟩

def Selector.up (b : Selector v) (x : Fin 3 → I) (i : I) := b.offset x < b.normal x (v i)

theorem Selector.strict (b : Selector v) (h : General v univ)
    {x : Fin 3 → I} (inj : Function.Injective x) {y : I} (m : y ∉ support x) :
    b.normal x (v y) ≠ b.offset x := by
  have sub : support x ⊆ Flat v (b.normal x) (b.offset x) := by
    intro t w
    obtain ⟨i,rfl⟩ := seen.mp w
    exact mem_filter.mpr ⟨mem_univ _,b.through x i⟩
  have e : support x = Flat v (b.normal x) (b.offset x) := by
    refine eq_of_subset_of_card_le sub ?_
    simpa [support,card_image_of_injective _ inj] using flat_size h (b.proper x) (b.offset x)
  rw [e] at m
  exact fun k => m (mem_filter.mpr ⟨mem_univ _,k⟩)

def smaller (p : Law I) (P : I → Prop) : Half :=
  ⟨min (p.pr P) (1-p.pr P),
    le_min (either_mass p P).1 (sub_nonneg.mpr (either_mass p P).2),
    by rw [min_le_iff]; by_cases e : p.pr P ≤ 1/2
       · exact .inl e
       · exact .inr (by linarith)⟩

theorem smaller_swap (p : Law I) (P : I → Prop) (g : ℝ → ℝ) :
    g (smaller p P).val + g (1-(smaller p P).val) =
    g (p.pr P)+g (1-p.pr P) := by
  simp only [smaller]
  rcases le_total (p.pr P) (1-p.pr P) with h | h
  · rw [min_eq_left h]
  rw [min_eq_right h,sub_sub_cancel,add_comm]

end
end EpsNets3D.Transversals.Records
