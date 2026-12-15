module

public import EpsNetsAnalysis.Transversals.Remaining.PanelCost

@[expose] public section
namespace EpsNets3D.Transversals.HalfPrice
open Finset
open scoped Classical
noncomputable section

variable {I J : Type} {U S A B : Finset I} {T V W : Finset J} {p : I → ℕ} {x : I → J → ℝ}

def Serves (x : I → J → ℝ) (S : Finset I) (T : Finset J) :=
  ∀ t ∈ T, ∃ i ∈ S, 1 < x i t

def pay (p : I → ℕ) (S : Finset I) := ∑ i ∈ S, p i

theorem pay_mono (p : I → ℕ) (s : A ⊆ B) : pay p A ≤ pay p B :=
  sum_le_sum_of_subset s

theorem pay_add (p : I → ℕ) (A B : Finset I) : pay p (A ∪ B) ≤ pay p A + pay p B := by
  unfold pay
  have q : (∑ i ∈ A ∪ B, p i) + (∑ i ∈ A ∩ B, p i) =
      (∑ i ∈ A, p i) + ∑ i ∈ B, p i := sum_union_inter
  omega

theorem pay_eq (p : I → ℕ) (d : Disjoint A B) : pay p (A ∪ B) = pay p A + pay p B :=
  sum_union d

def Okay (x : I → J → ℝ) (U S : Finset I) (T : Finset J) :=
  S ⊆ U ∧ Serves x S T

def best (x : I → J → ℝ) (p : I → ℕ) (U : Finset I) (T : Finset J)
    (Q : Finset (Finset I)) :=
  if h : (Q.filter fun S => Okay x U S T).Nonempty then
    Classical.choose (exists_min_image _ (pay p) h)
  else ∅

theorem winner {Q : Finset (Finset I)} (p : I → ℕ) (m : S ∈ Q) (s : Okay x U S T) :
    Okay x U (best x p U T Q) T ∧ pay p (best x p U T Q) ≤ pay p S := by
  have k : S ∈ Q.filter (fun Z => Okay x U Z T) := mem_filter.mpr ⟨m,s⟩
  have h := show (Q.filter fun Z => Okay x U Z T).Nonempty from ⟨S,k⟩
  rw [best,dite_eq_left h]
  obtain ⟨a,b⟩ := Classical.choose_spec (exists_min_image _ (pay p) h)
  exact ⟨(mem_filter.mp a).2,b _ k⟩

-- 同一射线上的多个目标保留同一顺序值。
def tailSet (r : J → ℝ) (T : Finset J) (t : J) := T.filter fun j => r t ≤ r j
def tails (r : J → ℝ) (T : Finset J) := insert ∅ (T.image (tailSet r T))

theorem tail_size (r : J → ℝ) (T : Finset J) : (tails r T).card ≤ T.card+1 :=
  (card_insert_le _ _).trans (Nat.add_le_add_right card_image_le 1)

theorem tail_all (r : J → ℝ) (T : Finset J) : T ∈ tails r T := by
  rcases T.eq_empty_or_nonempty with l|m
  · simp [l,tails]
  obtain ⟨t,h,b⟩ := exists_min_image T r m
  exact mem_insert_of_mem (mem_image.mpr ⟨t,h,filter_true_of_mem b⟩)

theorem tail_closed {r : J → ℝ} (m : V ∈ tails r T) {j : J} (u : j ∈ V) :
    tailSet r V j ∈ tails r T := by
  rcases mem_insert.mp m with e|e
  · simp [e] at u
  obtain ⟨t,_,rfl⟩ := mem_image.mp e
  obtain ⟨a,b⟩ := mem_filter.mp u
  refine mem_insert_of_mem (mem_image.mpr ⟨j,a,?_⟩)
  apply Subset.antisymm
  · intro y m
    obtain ⟨s,l⟩ := mem_filter.mp m
    exact mem_filter.mpr ⟨mem_filter.mpr ⟨s,b.trans l⟩,l⟩
  exact fun _ m => mem_filter.mpr ⟨(mem_filter.mp (mem_filter.mp m).1).1,(mem_filter.mp m).2⟩

end
end EpsNets3D.Transversals.HalfPrice
