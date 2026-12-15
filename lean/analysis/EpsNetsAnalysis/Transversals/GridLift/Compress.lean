module

public import EpsNetsAnalysis.Transversals.GridLift.Source

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}


/-- 每条被占用的线及其正方向邻线同时参与排序，空隙压到二。 -/
def marks (f : Fin n → ℤ) :=
  univ.image f ∪ univ.image (fun i => f i+1)

def prior (f : Fin n → ℤ) (x : ℤ) := (marks f).filter fun a => a < x

def index (f : Fin n → ℤ) (x : ℤ) : ℤ := (prior f x).card

theorem index_size (f : Fin n → ℤ) (x : ℤ) : |index f x| ≤ ((2*n:ℕ):ℤ) := by
  have h : (marks f).card ≤ n+n := (card_union_le ..).trans
    (add_le_add (card_image_le.trans_eq (by simp)) (card_image_le.trans_eq (by simp)))
  have b : (prior f x).card ≤ 2*n := (card_filter_le ..).trans (h.trans_eq (two_mul n).symm)
  rw [index,abs_of_nonneg (by positivity)]
  exact_mod_cast b

theorem successor (f : Fin n → ℤ) (x : ℤ) (h : x ∈ marks f) :
    index f (x+1) = index f x + 1 := by
  have e : prior f (x+1) = insert x (prior f x) := by
    ext y
    simp only [prior,mem_filter,mem_insert]
    constructor
    · rintro ⟨a,b⟩
      exact (show y = x ∨ y < x by omega).imp_right (fun p => ⟨a,p⟩)
    · rintro (rfl|⟨a,b⟩)
      · exact ⟨h,by omega⟩
      · exact ⟨a,by omega⟩
  rw [index,index,e,card_insert_of_notMem (by simp [prior])]
  simp

theorem index_mono (f : Fin n → ℤ) {x y : ℤ} (h : x ≤ y) :
    index f x ≤ index f y := by
  unfold index
  apply Int.ofNat_le.mpr
  apply card_le_card
  intro i m
  exact mem_filter.mpr ⟨(mem_filter.mp m).1,lt_of_lt_of_le (mem_filter.mp m).2 h⟩

theorem index_succ (f : Fin n → ℤ) (i : Fin n) :
    index f (f i+1)=index f (f i)+1 :=
  successor f _ (mem_union_left _ (mem_image_of_mem _ (mem_univ _)))

theorem index_two (f : Fin n → ℤ) (i : Fin n) :
    index f (f i+2)=index f (f i)+2 := by
  have u : f i+1 ∈ marks f :=
    mem_union_right _ (mem_image.mpr ⟨i,mem_univ _,rfl⟩)
  rw [show f i+2=f i+1+1 by omega,successor f _ u,index_succ]
  omega

theorem index_diff (f : Fin n → ℤ) (i j : Fin n) :
    (index f (f i) = index f (f j) ↔ f i = f j) ∧
    (index f (f i) = index f (f j) + 1 ↔ f i = f j + 1) := by
  have a := index_succ f i
  have b := index_succ f j
  have c := index_two f j
  have m := fun h : f i+1 ≤ f j => index_mono f h
  have q := fun h : f j+1 ≤ f i => index_mono f h
  have r := fun h : f j+2 ≤ f i => index_mono f h
  constructor <;> constructor
  · intro u;omega
  · intro u;rw [u]
  · intro u
    rcases lt_trichotomy (f i) (f j+1) with h|h|h
    · have e := index_mono f (show f i ≤ f j by omega)
      omega
    · exact h
    · have e := r (by omega)
      omega
  · intro u;rw [u,b]

theorem one_diff (x y : ℤ) : x^2+y^2 ≤ 1 ↔
    (x=0 ∧ y=0) ∨ (x=1 ∧ y=0) ∨ (x= -1 ∧ y=0) ∨
    (x=0 ∧ y=1) ∨ (x=0 ∧ y= -1) := by
  constructor
  · intro h
    have a : -1 ≤ x ∧ x ≤ 1 := by
      constructor <;> nlinarith [sq_nonneg y,sq_nonneg (x+1),sq_nonneg (x-1)]
    have b : -1 ≤ y ∧ y ≤ 1 := by
      constructor <;> nlinarith [sq_nonneg x,sq_nonneg (y+1),sq_nonneg (y-1)]
    have p : x = 0 ∨ x=1 ∨ x= -1 := by omega
    have q : y = 0 ∨ y=1 ∨ y= -1 := by omega
    rcases p with rfl|rfl|rfl <;> rcases q with rfl|rfl|rfl <;> norm_num at *
  rintro (⟨rfl,rfl⟩|⟨rfl,rfl⟩|⟨rfl,rfl⟩|⟨rfl,rfl⟩|⟨rfl,rfl⟩) <;> decide

def compressed (P : Fin n → ℤ × ℤ) (i : Fin n) :=
  (index (fun j => (P j).1) (P i).1,index (fun j => (P j).2) (P i).2)

theorem reduced (g : Function.Injective P) : Box (compressed P) (2*n) := by
  refine ⟨?_,fun i => index_size _ _,fun i => index_size _ _⟩
  intro i j e
  exact g (Prod.ext ((index_diff (fun k => (P k).1) i j).1.mp (congrArg Prod.fst e))
    ((index_diff (fun k => (P k).2) i j).1.mp (congrArg Prod.snd e)))

theorem comparison (P : Fin n → ℤ × ℤ) (i j : Fin n) :
    sq (compressed P i) (compressed P j) ≤ 1 ↔ sq (P i) (P j) ≤ 1 := by
  let f := fun k => (P k).1
  let g := fun k => (P k).2
  have u (x y : ℤ) : x-y = -1 ↔ y=x+1 := by omega
  have v (x y : ℤ) : x-y=1 ↔ x=y+1 := by omega
  change (index f (f i)-index f (f j))^2 + (index g (g i)-index g (g j))^2 ≤ 1 ↔
    (f i-f j)^2+(g i-g j)^2 ≤ 1
  simp only [one_diff,u,v,sub_eq_zero,(index_diff f i j).1,(index_diff f i j).2,
    (index_diff f j i).2,(index_diff g i j).1,(index_diff g i j).2,(index_diff g j i).2]

theorem dom_compressed (P : Fin n → ℤ × ℤ) (k : ℕ) :
    Domination P k ↔ Domination (compressed P) k := by
  simp only [Domination,dominates,comparison]

end
end EpsNets3D.Transversals.GridLift
