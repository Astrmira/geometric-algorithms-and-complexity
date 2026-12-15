module

public import EpsNetsAnalysis.Transversals.Shared.Graph

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {V : Type} [LinearOrder V] [Fintype V] {d : ℕ} {u : Bool} {P : V → Space d}


theorem cheap_graph (h : Function.Injective P) (u : Bool) :
    cheap (graph P u) origin (kappa d) := by
  intro v
  choose f g using fun w : Dest v => link v w u
  obtain ⟨S,a,e⟩ := (shifted h v).solvable.attains
  refine ⟨S.image f,Nat.cast_le.mpr
    (card_image_le.trans (e.le.trans (shifted h v).kissing)),?_⟩
  intro j l
  subst v
  let k : Dest (origin j) := ⟨_,j.property⟩
  obtain ⟨w,b,c⟩ := a k
  refine ⟨_,mem_image_of_mem _ b,?_⟩
  rw [graph,moves (g w)]
  exact c

theorem graph_tests (P : V → Space d) (u : Bool) : localTests (graph P u) origin d := by
  intro v
  let x : Option (Link V u) → Space d := fun i => Option.elim i 0 (step P v)
  refine ⟨Shallow.row ∘ coords x,?_⟩
  intro j l
  have e : side (graph P u) j =
      univ.filter fun i => edge (x i) (P j.val.2-P v) := by
    ext a
    cases a with
    | none => simp [side,x,edge]
    | some i =>
      simp only [side,mem_filter,mem_univ,true_and,Option.some.injEq]
      simp only [graph,l,x,Option.elim]
      exact ⟨by rintro ⟨j,rfl,h⟩;exact h,fun h => ⟨i,rfl,h⟩⟩
  rw [e]
  exact test _

theorem max_degree (P : V → Space d) (u : Bool) (i : Link V u) :
    (univ.filter (graph P u i)).card ≤ 2 * Fintype.card V := by
  let B : Finset (V × V) := ({i.val.1,i.val.2} : Finset V) ×ˢ univ
  have e : (univ.filter (graph P u i)).image Subtype.val ⊆ B := by
    intro z m
    obtain ⟨j,l,rfl⟩ := mem_image.mp m
    refine mem_product.mpr ⟨?_,mem_univ _⟩
    rcases (mem_filter.mp (linked_graph P u i j (mem_filter.mp l).2)).2 with a|a
    · exact mem_insert.mpr (Or.inl a.symm)
    exact mem_insert.mpr (Or.inr (mem_singleton.mpr a.2.symm))
  have t := card_le_card e
  rw [card_image_of_injective _ Subtype.val_injective] at t
  exact t.trans (by simp [B,i.property.1])

variable [Nontrivial V]

theorem onto (V : Type) [Nontrivial V] : Function.Surjective (origin (V:=V)) := by
  intro v
  obtain ⟨w,n⟩ := exists_ne v
  exact ⟨⟨(v,w),n.symm⟩,rfl⟩

theorem demand_nonempty (V : Type) [Nontrivial V] : Nonempty (Demand V) := by
  obtain ⟨v,w,h⟩ := exists_pair_ne V
  exact ⟨⟨(v,w),h⟩⟩

omit [LinearOrder V] [Fintype V] in
theorem dest_nonempty (v : V) : Nonempty (Dest v) := by
  obtain ⟨w,h⟩ := exists_ne v
  exact ⟨⟨w,h.symm⟩⟩

omit [LinearOrder V] in
theorem kappa_pos (h : Function.Injective P) : 1 ≤ kappa d := by
  obtain ⟨v⟩ := (inferInstance : Nonempty V)
  let _ := dest_nonempty v
  exact (shifted h v).solvable.one.trans (single_le (shifted h v))

theorem graph_bound (D : 4 ≤ d) (h : Function.Injective P) (u : Bool) :
    gap (graph P u) ≤ min (factor d (4*kappa d)) (capSize (Fintype.card V)) := by
  let _ := demand_nonempty V
  have a := solvable_graph h u
  rw [gap,div_le_iff₀ (zero_lt_one.trans_le a.one),min_mul_of_nonneg _ _ (zero_le_one.trans a.one)]
  refine le_min (shared_rounding D (kappa_pos h) a (double_graph V u)
    (linked_graph P u) (onto V) (cheap_graph h u) (graph_tests P u)) ?_
  have b := logarithmic a (2*Fintype.card V) (by have := Fintype.card_pos (α:=V);omega) (max_degree P u)
  simpa only [capSize,Nat.cast_mul,Nat.cast_ofNat] using b

theorem source_bound (D : 4 ≤ d) (h : Function.Injective P) (v : V) {w : ℝ}
    (l : lp (fromSite P v) ≤ w) :
    gap (fromSite P v) ≤ min (factor d (min (kappa d) w)) (capSize (Fintype.card V)) := by
  let _ := dest_nonempty v
  exact single_bound D (shifted h v) l _ (Fintype.card_le_of_injective _ Subtype.val_injective)

end
end EpsNets3D.Transversals.Shared
