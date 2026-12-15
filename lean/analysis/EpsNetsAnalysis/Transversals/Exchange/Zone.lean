module

public import EpsNetsAnalysis.Transversals.Exchange.Path

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

/-- 首尾两段供选端点，中段被所有前向路径完整穿过。 -/
structure Zone (n l : ℕ) where
  span : Finset (Fin n)
  left : Finset (Fin n)
  mid : Finset (Fin n)
  right : Finset (Fin n)
  begin_in : left ⊆ span
  end_in : right ⊆ span
  inside : ∀ i ∈ left, ∀ j ∈ right, i < j ∧ mid ⊆ Ioc i j ∧ Ioc i j ⊆ span
  left_size : left.card = l
  mid_size : mid.card = l
  right_size : right.card = l
  size : span.card = 4*l

def seg (n a b : ℕ) := univ.filter (fun i : Fin n => a ≤ i.val ∧ i.val < a+b)

theorem seg_iff {i : Fin n} : i ∈ seg n a b ↔ a ≤ i.val ∧ i.val < a+b := by
  simp [seg]

theorem seg_size (h : a+b ≤ n) : (seg n a b).card = b := by
  let f : Fin b → Fin n := fun i => ⟨a+i.val,by omega⟩
  have e : seg n a b = univ.image f := by
    ext i
    rw [seg_iff,mem_image]
    constructor
    · intro v
      exact ⟨⟨i.val-a,by omega⟩,mem_univ _,Fin.ext (by simp [f];omega)⟩
    rintro ⟨j,_,rfl⟩
    simp only [f]
    omega
  rw [e,card_image_of_injective,card_univ,Fintype.card_fin]
  exact fun i j g => Fin.ext (Nat.add_left_cancel (congrArg Fin.val g))

def zoneAt (h : a+4*l ≤ n) : Zone n l where
  span := seg n a (4*l)
  left := seg n a l
  mid := seg n (a+l) l
  right := seg n (a+2*l) l
  begin_in := by intro i u;rw [seg_iff] at u ⊢;omega
  end_in := by intro i u;rw [seg_iff] at u ⊢;omega
  inside := by
    intro i u j v
    rw [seg_iff] at u v
    refine ⟨by omega,?_,?_⟩
    · intro k w
      rw [seg_iff] at w
      rw [mem_Ioc]
      omega
    intro k w
    rw [mem_Ioc] at w
    rw [seg_iff]
    omega
  left_size := seg_size (by omega)
  mid_size := seg_size (by omega)
  right_size := seg_size (by omega)
  size := seg_size h

def boxes (e : m*(4*l) = n) (b : Fin m) : Zone n l :=
  zoneAt (a:=b.val*(4*l)) (by
    have h := Nat.mul_le_mul_right (4*l) (Nat.succ_le_of_lt b.isLt)
    rw [Nat.succ_mul,e] at h
    exact h)

theorem boxes_disjoint (e : m*(4*l) = n) :
    Pairwise (fun i j => Disjoint (boxes e i).span (boxes e j).span) := by
  have d (i j : Fin m) (s : i < j) : Disjoint (boxes e i).span (boxes e j).span := by
    have h := Nat.mul_le_mul_right (4*l) (show i.val+1 ≤ j.val from s)
    rw [Nat.succ_mul] at h
    apply disjoint_left.mpr
    intro x u v
    have a := seg_iff.mp u
    have b := seg_iff.mp v
    omega
  intro i j s
  rcases lt_or_gt_of_ne s with h|h
  · exact d i j h
  exact (d j i h).symm

theorem sum_disjoint {A B : Type} {J : Finset B} {S : B → Finset A}
    (g : Pairwise (fun i j => Disjoint (S i) (S j)))
    {F : Finset A} (v : ∀ i, S i ⊆ F) {f : A → ℝ} (h : ∀ a,0 ≤ f a) :
    ∑ i ∈ J, ∑ a ∈ S i, f a ≤ ∑ a ∈ F,f a := by
  rw [←sum_biUnion (g.set_pairwise _)]
  exact sum_le_sum_of_subset_of_nonneg (biUnion_subset.mpr (fun i _ => v i)) (fun _ _ _ => h _)

end
end EpsNets3D.Transversals.Exchange
