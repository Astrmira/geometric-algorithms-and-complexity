module

public import EpsNetsAnalysis.Transversals.Remaining.LayerTriple
public import EpsNetsAnalysis.Transversals.Remaining.LayerSlope

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

def ahead (v : A → Space 3) (S : Finset A) (a : Score) (p : A) :=
  S.filter fun q => a (v p) < a (v q)

def Ordered (v : A → Space 3) (a : Score) := Function.Injective (a ∘ v)

theorem ordered_exists (g : General v univ) : ∃ a, Ordered v a := by
  let U := (univ : Finset (A × A)).filter (fun z => z.1 ≠ z.2)
  have h (z : A × A) (l : z ∈ U) :
      ∃ a ∈ (⊤ : Submodule ℝ Score), gapAt v z.1 z.2 a ≠ 0 := by
    have c : ({z.1,z.2} : Finset A).card ≤ 4 := by
      have u := card_insert_le z.1 {z.2};simp only [card_singleton] at u;omega
    obtain ⟨a,r,_⟩ := shift_witness g (p:=z.1) (by simp) c (i:=z.2) (by simp)
      (mem_filter.mp l).2.symm
    exact ⟨a,Submodule.mem_top,by rw [r]; norm_num⟩
  obtain ⟨a,_,w⟩ := clears ⊤ U (fun z => gapAt v z.1 z.2) h
  refine ⟨a,fun x y e => Classical.byContradiction (fun n => ?_)⟩
  exact w (x,y) (mem_filter.mpr ⟨mem_univ _,n⟩) (sub_eq_zero.mpr e.symm)

variable {a : Score}

omit [DecidableEq A] [Fintype A] in
theorem ahead_lt (l : p ∈ S) (h : a (v q) < a (v p)) :
    (ahead v S a p).card < (ahead v S a q).card := by
  refine card_lt_card ⟨?_,fun r => ?_⟩
  · intro x t
    exact mem_filter.mpr ⟨(mem_filter.mp t).1,h.trans (mem_filter.mp t).2⟩
  exact (lt_irrefl _ (mem_filter.mp (r (mem_filter.mpr ⟨l,h⟩))).2)

omit [Fintype A] [DecidableEq A] in
theorem Ordered.ranks (h : Ordered v a) (S : Finset A) (F : ℕ → ℝ) :
    ∑ p ∈ S, F (ahead v S a p).card = ∑ i ∈ range S.card, F i := by
  let r := fun i => (ahead v S a i).card
  have inj : Set.InjOn r S := by
    intro i l j k e
    rcases lt_trichotomy (a (v i)) (a (v j)) with q|q|q
    · exact ((ahead_lt k q).ne e.symm).elim
    · exact h q
    exact ((ahead_lt l q).ne e).elim
  have eq : S.image r = range S.card := by
    refine eq_of_subset_of_card_le ?_ (by rw [card_image_of_injOn inj,card_range])
    intro j e
    obtain ⟨i,m,rfl⟩ := mem_image.mp e
    exact mem_range.mpr (card_lt_card
      ⟨filter_subset ..,fun l => lt_irrefl _ (mem_filter.mp (l m)).2⟩)
  rw [← eq,sum_image inj]

theorem Ordered.clear (h : Ordered v a) (p : A) : Clear (gapAt v p) (others p) a :=
  fun _ l => sub_ne_zero.mpr fun m => other_mem.mp l (h m)

end
end EpsNets3D.Transversals.Records
