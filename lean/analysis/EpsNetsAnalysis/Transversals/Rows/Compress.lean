module

public import EpsNetsAnalysis.Transversals.Rows.Ends

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


def Represents (S : Finset I) (F : I → X → Prop) (lo : I → ℕ) (M : Finset I) :=
  M ⊆ S ∧ ∀ i ∈ S,∀ x,F i x → ∃ j ∈ M, lo i=lo j ∧ F j x

def neighbors (M : Finset I) (F : I → X → Prop) (lo : I → ℕ) (i : I) :=
  M.filter fun j => lo i=lo j ∧ touches F i j

theorem smallest (S : Finset I) (F : I → X → Prop) (lo : I → ℕ) :
    ∃ M, Represents S F lo M ∧ ∀ V, Represents S F lo V → M.card ≤ V.card := by
  let B := S.powerset.filter fun M => Represents S F lo M
  have h (M) : M ∈ B ↔ Represents S F lo M := by
    rw [show B=S.powerset.filter (fun M => Represents S F lo M) by rfl,mem_filter,mem_powerset]
    exact ⟨And.right,fun v => ⟨v.1,v⟩⟩
  have m : S ∈ B := (h _).mpr ⟨Subset.refl _,fun i v _ z => ⟨i,v,rfl,z⟩⟩
  obtain ⟨M,p,q⟩ := exists_min_image B card ⟨_,m⟩
  exact ⟨M,(h _).mp p,fun V z => q V ((h _).mpr z)⟩

variable [Fintype X]

theorem Intervals.compress (h : Intervals F f) (S : Finset I) (lo : I → ℕ) :
    ∃ M,Represents S F lo M ∧ ∀ i ∈ S,(neighbors M F lo i).card ≤ 3 := by
  obtain ⟨M,r,p⟩ := smallest S F lo
  refine ⟨M,r,fun i u => ?_⟩
  let W := neighbors M F lo i
  have a : W ⊆ M := filter_subset _ _
  obtain ⟨V,b,c,q⟩ := h.ends W
  let Y := insert i (V ∪ (M \ W))
  have y : Represents S F lo Y := by
    refine ⟨insert_subset u (union_subset ((b.trans a).trans r.1)
      (sdiff_subset.trans r.1)),fun j g x t => ?_⟩
    obtain ⟨k,d,e,z⟩ := r.2 j g x t
    by_cases v : k ∈ W
    · have l := (mem_filter.mp v).2.1
      by_cases w : F i x
      · exact ⟨i,mem_insert_self ..,e.trans l.symm,w⟩
      have o : ∀ j ∈ W,touches F i j := fun _ m => (mem_filter.mp m).2.2
      obtain ⟨j,m,f⟩ := q x ⟨k,v,z⟩ (h.outside o w)
      exact ⟨j,mem_insert_of_mem (mem_union_left _ m),
        (e.trans l.symm).trans (mem_filter.mp (b m)).2.1,f⟩
    exact ⟨k,mem_insert_of_mem (mem_union_right _ (mem_sdiff.mpr ⟨d,v⟩)),e,z⟩
  have m : M.card ≤ V.card+(M \ W).card+1 :=
    (p Y y).trans ((card_insert_le ..).trans (Nat.succ_le_succ (card_union_le ..)))
  have e := card_sdiff_add_card_eq_card a
  change W.card ≤ 3
  omega


end
end EpsNets3D.Transversals.Rows
