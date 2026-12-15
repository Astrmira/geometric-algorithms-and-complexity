module

public import EpsNetsAnalysis.Transversals.Proof17.OrderBases

@[expose] public section
namespace EpsNets3D.Transversals.Records.Gale
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Stair
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {o : Space 3}
  {S T U Q : Finset A} {x y z : A} {w u : A → ℝ}

def rankCost (c : A → ℝ) (i : Bases v o) :=
  (univ.filter fun j : Bases v o => price c j < price c i).card

omit [DecidableEq A] in
theorem rank_lt {c : A → ℝ} {i j : Bases v o} (e : price c i < price c j) :
    rankCost c i < rankCost c j := by
  apply card_lt_card
  exact ⟨fun _ l => mem_filter.mpr ⟨mem_univ _,(mem_filter.mp l).2.trans e⟩,fun h =>
    lt_irrefl _ (mem_filter.mp (h (mem_filter.mpr ⟨mem_univ i,e⟩))).2⟩

omit [DecidableEq A] in
theorem interp (g : General v univ) (c : A → ℝ) (i : Bases v o) :
    ∃ a : Form 3, ∀ x ∈ i.val, eval a (v x) = c x :=
  g _ (subset_univ _) (by rw [i.property.1]) c

omit [DecidableEq A] in
theorem interp_price (c : A → ℝ) (i : Bases v o) {a : Form 3}
    (h : ∀ x ∈ i.val, eval a (v x) = c x) : price c i = eval a o := by
  rw [price,← (mix i).eval_sum a,← sum_subset (subset_univ i.val)
    (fun x _ l => by rw [(mix i).off l,zero_mul])]
  exact sum_congr rfl fun x l => by rw [h x l]

theorem levels (g : General v univ) (o : Space 3) :
    ∃ (L : Bases v o → Finset A) (r : Bases v o → ℕ),
      (∀ i, L i ⊆ i.valᶜ) ∧
      (∀ ⦃i j⦄, L i ⊆ j.valᶜ → i=j ∨ r i < r j) ∧
      (∀ ⦃i j⦄, i.valᶜ \ L i ⊆ j.valᶜ → i=j ∨ r j < r i) := by
  obtain ⟨c,h⟩ := objective v o
  choose a t using interp g c (o:=o)
  let L (i : Bases v o) := i.valᶜ.filter (fun x => c x < eval (a i) (v x))
  refine ⟨L,rankCost c,fun _ => filter_subset ..,?_,?_⟩
  · intro i j u
    apply or_iff_not_imp_left.mpr
    intro n
    apply rank_lt
    refine lt_of_le_of_ne ?_ (fun z => n (h z))
    rw [interp_price c i (t i),← (mix j).eval_sum (a i),price,
      ← sum_subset (subset_univ j.val) (fun x _ l => by rw [(mix j).off l,zero_mul])]
    refine sum_le_sum fun x l => mul_le_mul_of_nonneg_left ?_ ((mix j).nn x)
    by_cases y : x ∈ i.val
    · exact (t i x y).le
    exact le_of_not_gt fun f => mem_compl.mp (u (mem_filter.mpr ⟨mem_compl.mpr y,f⟩)) l
  intro i j u
  apply or_iff_not_imp_left.mpr
  intro n
  apply rank_lt
  refine lt_of_le_of_ne ?_ (fun z => n (h z.symm))
  rw [interp_price c i (t i),← (mix j).eval_sum (a i),price,
    ← sum_subset (subset_univ j.val) (fun x _ l => by rw [(mix j).off l,zero_mul])]
  refine sum_le_sum fun x l => mul_le_mul_of_nonneg_left ?_ ((mix j).nn x)
  by_cases y : x ∈ i.val
  · exact (t i x y).ge
  have k : x ∈ L i := Classical.byContradiction fun p =>
    mem_compl.mp (u (mem_sdiff.mpr ⟨mem_compl.mpr y,p⟩)) l
  exact (mem_filter.mp k).2.le

end
end EpsNets3D.Transversals.Records.Gale
