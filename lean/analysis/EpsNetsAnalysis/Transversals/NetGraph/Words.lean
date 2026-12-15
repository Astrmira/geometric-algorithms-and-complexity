module

public import EpsNetsAnalysis.Transversals.NetGraph.Core

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {u v t : I} {d : I → I → ℝ}

variable [Fintype I]

/-- 枚举长度不超过指定上限的序列，避免先形成所有子集。 -/
def words (I : Type) [Fintype I] : ℕ → Finset (List I)
  | 0 => {[]}
  | n+1 => insert [] ((univ ×ˢ words I n).image fun p => p.1::p.2)

theorem mem_words {l : List I} {n : ℕ} : l ∈ words I n ↔ l.length ≤ n := by
  induction n generalizing l with
  | zero => simp [words]
  | succ n ih =>
    cases l with
    | nil => simp [words]
    | cons i l =>
      rw [words,mem_insert,mem_image,List.length_cons,Nat.succ_le_succ_iff,← ih]
      constructor
      · rintro (h|⟨⟨j,t⟩,m,e⟩)
        · cases h
        cases e
        exact (mem_product.mp m).2
      exact fun m => Or.inr ⟨(i,l),mem_product.mpr ⟨mem_univ _,m⟩,rfl⟩

theorem words_le (I : Type) [Fintype I] (n : ℕ) :
    (words I n).card ≤ (Fintype.card I + 1)^n := by
  induction n with
  | zero => simp [words]
  | succ n ih =>
    rw [words,pow_succ]
    refine (card_insert_le ..).trans ((Nat.add_le_add_right card_image_le 1).trans ?_)
    rw [card_product,card_univ]
    have t : 1 ≤ (Fintype.card I+1)^n := Nat.one_le_pow n _ (Nat.succ_pos _)
    nlinarith only [Nat.mul_le_mul_left (Fintype.card I) ih,t]

def subsets (I : Type) [Fintype I] (n : ℕ) : Finset (Finset I) :=
  (words I n).image List.toFinset

theorem mem_subsets {S : Finset I} {n : ℕ} : S ∈ subsets I n ↔ S.card ≤ n := by
  constructor
  · intro a
    obtain ⟨l,m,rfl⟩ := mem_image.mp a
    exact (List.toFinset_card_le l).trans (mem_words.mp m)
  intro a
  exact mem_image.mpr ⟨S.toList,mem_words.mpr (by simpa using a),by simp⟩

theorem subsets_le (I : Type) [Fintype I] (n : ℕ) :
    (subsets I n).card ≤ (Fintype.card I+1)^n := card_image_le.trans (words_le _ _)

end
end EpsNets3D.Transversals.NetGraph
