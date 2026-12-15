module

public import EpsNetsAnalysis.Transversals.Slice.Tiny
public import EpsNetsAnalysis.Transversals.Ordered.Complete

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {f g : I → ℝ}

def best (b : ℕ) (x : ℝ) :=
  if h : ∃ a, Short b a ∧ |x-a| < thin b then h.choose else 0

theorem best_eq (t : 1 ≤ b) (p : Short b a) (q : |x-a| < thin b) : best b x = a := by
  have r : ∃ a, Short b a ∧ |x-a| < thin b := ⟨a,p,q⟩
  rw [best,dite_eq_left r]
  exact short_unique t r.choose_spec.1 p r.choose_spec.2 q

def tall (b : ℕ) (x : ℝ) (z : Fin (36*b) × Bool) :=
  Kind.high z.1 (cell (step b z.1) x) z.2

def flat (b : ℕ) (y : ℝ) (z : Fin (36*b) × Bool × Fin 9) :=
  Kind.low z.1 (cell (step b z.1) y + (z.2.2.val:ℤ)) z.2.1

def choices (b : ℕ) (x y : ℝ) :=
  insert (Kind.tiny (best b x)) ((univ.image (tall b x)) ∪ (univ.image (flat b y)))

theorem choices_le (t : 1 ≤ b) (x y : ℝ) : (choices b x y).card ≤ 721*b := by
  unfold choices
  apply (card_insert_le ..).trans
  apply (Nat.succ_le_succ (card_union_le ..)).trans
  apply (Nat.succ_le_succ (Nat.add_le_add card_image_le card_image_le)).trans
  simp only [card_univ,Fintype.card_prod,Fintype.card_bool,Fintype.card_fin]
  omega

omit [DecidableEq I] in
theorem in_choices (t : 1 ≤ b) {j : Kind} (v : j.valid b) {i} (m : i ∈ j.zone b f g) :
    j ∈ choices b (f i) (g i) := by
  unfold choices
  cases j with
  | tiny a =>
    rw [best_eq t (show Short b a from v) (show |f i-a| < thin b from (mem_filter.mp m).2)]
    exact mem_insert_self ..
  | high n k e =>
    have r : cell (step b n) (f i)=k := (mem_filter.mp m).2
    subst k
    exact mem_insert_of_mem (mem_union_left _
      (mem_image.mpr ⟨(⟨n,v⟩,e),mem_univ _,rfl⟩))
  | low n k e =>
    have r : wall (step b n) k-8*step b n ≤ g i ∧ g i ≤ wall (step b n) k :=
      (mem_filter.mp m).2
    obtain ⟨a,c⟩ := mem_Icc.mp (nearby (step_pos b n) r.1 r.2)
    let h : Fin 9 := ⟨(k-cell (step b n) (g i)).toNat,by omega⟩
    have eq : cell (step b n) (g i)+(h.val:ℤ)=k := by unfold h; simp; omega
    refine mem_insert_of_mem (mem_union_right _ (mem_image.mpr ⟨(⟨n,v⟩,e,h),mem_univ _,?_⟩))
    simp only [flat,eq]

set_option maxHeartbeats 650000 in
omit [DecidableEq I] in
theorem both_choices (t : 1 ≤ b) (f g : I → ℝ) (i : I) :
    ∃ W : Finset (Bool × Kind), W.card ≤ 1442*b ∧
      ∀ e j,Kind.valid b j → i ∈ j.zone b f (flip e ∘ g) → (e,j) ∈ W := by
  let M := fun e : Bool => (choices b (f i) ((flip e ∘ g) i)).image (Prod.mk e)
  have card (e : Bool) : (M e).card ≤ 721*b :=
    card_image_le.trans (choices_le t (f i) ((flip e ∘ g) i))
  refine ⟨univ.biUnion M,?_,fun e j v m => ?_⟩
  · apply (card_biUnion_le_card_mul univ M (721*b)
      (fun e _ => card e)).trans
    simp only [card_univ,Fintype.card_bool]
    omega
  exact mem_biUnion.mpr ⟨e,mem_univ _,mem_image_of_mem (Prod.mk e) (in_choices (f:=f) (g:=flip e ∘ g) (i:=i) t v m)⟩


end
end EpsNets3D.Transversals.Slice
