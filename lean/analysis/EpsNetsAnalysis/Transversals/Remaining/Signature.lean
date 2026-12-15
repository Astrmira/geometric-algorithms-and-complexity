module

public import EpsNetsAnalysis.Transversals.Remaining.Count61
public import EpsNetsAnalysis.Transversals.Remaining.Packed

@[expose] public section
namespace EpsNets3D.Transversals.Ternary
open Finset Packed

def rank (i : Label) := 27*i.1.val + 9*(i.2 0).val + 3*(i.2 1).val + (i.2 2).val

theorem rank_lt (i : Label) : rank i < 135 := by
  unfold rank
  have := i.1.isLt
  have := (i.2 0).isLt
  have := (i.2 1).isLt
  have := (i.2 2).isLt
  omega

theorem rank_inj : Function.Injective rank := by
  intro i j e
  unfold rank at e
  have := (i.2 0).isLt
  have := (i.2 1).isLt
  have := (i.2 2).isLt
  have := (j.2 0).isLt
  have := (j.2 1).isLt
  have := (j.2 2).isLt
  refine Prod.ext (Fin.ext (by omega)) ?_
  funext t
  fin_cases t <;> apply Fin.ext <;> simp only [Fin.zero_eta,Fin.reduceFinMk] <;> omega

-- 为了直接同验球器比较，以每个 144 位段的最高位表示一个站点。
def emit (b : Bool) (i : Label) := if b then flag (rank i) else 0

def key (x y z u v w s t : D) : ℕ :=
  let f := live x y z u v w s t
  let g := visited x y z u v w
  emit (f 0) (g 0) ||| emit (f 1) (g 1) ||| emit (f 2) (g 2) |||
    emit (f 3) (g 3) ||| emit (f 4) (g 4)

private theorem emitBit (b : Bool) (i : Label) (j : ℕ) :
    (emit b i).testBit j = true ↔ b = true ∧ pos (rank i) = j := by
  cases b <;> simp [emit,flag,Nat.shiftLeft_eq,Nat.testBit_two_pow]

private theorem some5 (P : Fin 5 → Prop) :
    (∃ i, P i) ↔ P 0 ∨ P 1 ∨ P 2 ∨ P 3 ∨ P 4 := by
  constructor
  · rintro ⟨i,h⟩
    fin_cases i <;> first | exact .inl h | exact .inr (.inl h) |
      exact .inr (.inr (.inl h)) | exact .inr (.inr (.inr (.inl h))) |
      exact .inr (.inr (.inr (.inr h)))
  · rintro (h|h|h|h|h)
    · exact ⟨0,h⟩
    · exact ⟨1,h⟩
    · exact ⟨2,h⟩
    · exact ⟨3,h⟩
    · exact ⟨4,h⟩

open scoped Classical

def combine (a b : ℕ) := a ||| b
local instance : Std.Commutative combine := ⟨Nat.or_comm⟩
local instance : Std.Associative combine := ⟨Nat.or_assoc⟩

noncomputable def stamp (T : Finset Label) :=
  T.fold combine 0 (fun i => flag (rank i))

theorem stamp_bit (T : Finset Label) (j : ℕ) :
    (stamp T).testBit j = true ↔ ∃ i ∈ T, pos (rank i) = j := by
  unfold stamp
  induction T using Finset.induction_on with
  | empty => simp
  | @insert a T h ih =>
    rw [fold_insert h,combine,Nat.testBit_or,Bool.or_eq_true,ih,flag,Nat.shiftLeft_eq,
      Nat.one_mul,Nat.testBit_two_pow,decide_eq_true_eq]
    simp

theorem key_eq (x y z u v w s t : D) :
    key x y z u v w s t = stamp (trace (queryOf x y z u v w s t)) := by
  apply Nat.eq_of_testBit_eq
  intro j
  apply Bool.eq_iff_iff.mpr
  rw [stamp_bit,images,exists_mem_image]
  simp only [key,Nat.testBit_or,Bool.or_eq_true,emitBit,mem_filter,mem_univ,true_and,
    some5,or_assoc]

theorem read_label (T : Finset Label) (i : Label) :
    (stamp T).testBit (pos (rank i)) = true ↔ i ∈ T := by
  rw [stamp_bit]
  refine ⟨?_,fun hi => ⟨i,hi,rfl⟩⟩
  rintro ⟨j,m,h⟩
  have : j = i := rank_inj (by unfold pos at h; omega)
  rwa [← this]

theorem injective : Function.Injective stamp := by
  intro A B eq
  ext i
  rw [← read_label,eq,read_label]

end EpsNets3D.Transversals.Ternary
