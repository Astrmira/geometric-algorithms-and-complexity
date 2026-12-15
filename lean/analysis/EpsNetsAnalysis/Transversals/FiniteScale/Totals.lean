module

public import EpsNetsAnalysis.Transversals.FiniteScale.Bounds
public import EpsNetsAnalysis.Transversals.FiniteScale.Samples
public import Mathlib.Algebra.BigOperators.Group.List.Basic

@[expose] public section

namespace EpsNets3D.Transversals.FiniteScale
noncomputable section
open scoped Classical
open Finset

open FiniteBallTables BridgeWitness


theorem sum_positive (f : ℕ → ℕ) (L : List ℕ) :
    (L.map f).sum = ((L.filter (fun i => decide (0 < f i))).map f).sum := by
  induction L with
  | nil => rfl
  | cons a L ih =>
    by_cases h : 0 < f a
    · simp [h,ih]
    · simp [Nat.eq_zero_of_not_pos h,ih]

/-- 只需对有命中的块计数。末尾单点计入单独的预算。 -/
theorem two_sum (f : ℕ → ℕ) (x : ℕ)
    (hx : x ≤ 1)
    (one : ∀ i < 6, f i + x ≤ 7)
    (two : ∀ i < 6, ∀ j < 6, i ≠ j → 0 < f j → f i ≤ 3)
    (three : ∀ i j k, i<j → j<k → k<6 → 0 < f i → 0 < f j → 0 < f k → False) :
    f 0 + f 1 + f 2 + f 3 + f 4 + f 5 + x ≤ 7 := by
  let L := (List.range 6).filter fun i => decide (0 < f i)
  have hs : L.Pairwise (· < ·) := List.Pairwise.filter _ List.pairwise_lt_range
  have hm : ∀ i ∈ L, i < 6 ∧ 0 < f i := by
    intro i hi
    exact ⟨List.mem_range.mp (List.mem_filter.mp hi).1,of_decide_eq_true (List.mem_filter.mp hi).2⟩
  have h : (L.map f).sum + x ≤ 7 := by
    generalize L = R at hs hm ⊢
    match R with
    | [] => simpa using (show x ≤ 7 by omega)
    | [i] => simpa using one i (hm i (by simp)).1
    | [i,j] =>
      obtain ⟨a,b⟩ := hm i (by simp)
      obtain ⟨c,d⟩ := hm j (by simp)
      have hlt := (List.pairwise_cons.mp hs).1 j List.mem_cons_self
      have h₁ := two i a j c hlt.ne d
      have h₂ := two j c i a hlt.ne' b
      simp only [List.map_cons,List.map_nil,List.sum_cons,List.sum_nil]
      omega
    | i::j::k::R =>
      have h₁ := (List.pairwise_cons.mp hs).1 j List.mem_cons_self
      have h₂ := (List.pairwise_cons.mp (List.pairwise_cons.mp hs).2).1 k List.mem_cons_self
      exact (three i j k h₁ h₂ (hm k (by simp)).1 (hm i (by simp)).2
        (hm j (by simp)).2 (hm k (by simp)).2).elim
  change (((List.range 6).filter (fun i => decide (0 < f i))).map f).sum + x ≤ 7 at h
  rw [← sum_positive,show List.range 6 = [0,1,2,3,4,5] by decide] at h
  simp only [List.map_cons,List.map_nil,List.sum_cons,List.sum_nil] at h
  omega

theorem three_sum (f : ℕ → ℕ) (one : ∀ i < 3, f i < 7)
    (two : ∀ i < 3, ∀ j < 3, i ≠ j → 0 < f j → f i ≤ 2) :
    f 0 + f 1 + f 2 < 7 := by
  have a := one 0 (by decide)
  have b := one 1 (by decide)
  have c := one 2 (by decide)
  have ab := two 0 (by decide) 1 (by decide) (by decide)
  have ac := two 0 (by decide) 2 (by decide) (by decide)
  have ba := two 1 (by decide) 0 (by decide) (by decide)
  have bc := two 1 (by decide) 2 (by decide) (by decide)
  have ca := two 2 (by decide) 0 (by decide) (by decide)
  have cb := two 2 (by decide) 1 (by decide) (by decide)
  omega

def missed (B : ContinuousBall3 ℝ) (N : List IntPt3) : Prop :=
  ∀ p ∈ N, ¬B.contains (embed p)

theorem Packet.cleared {P : Packet} {B : ContinuousBall3 ℝ} {i : ℕ} {N : List IntPt3}
    (hg : missed B N) (h : P.net i ⊆ N) : P.clear B i :=
  fun a m => hg _ (h (List.mem_map.mpr ⟨a,m,rfl⟩))

theorem fewA (B : ContinuousBall3 ℝ) (hg : missed B netA) :
    (sampleA.filter (seen B)).length < 7 := by
  have cl : ∀ i < 3, setA.clear B i := by
    intro i hi
    apply Packet.cleared hg
    intro p hp
    simp only [netA,List.mem_append]
    have : i = 0 ∨ i = 1 ∨ i = 2 := by omega
    rcases this with rfl|rfl|rfl
    · exact .inl (.inl hp)
    · exact .inl (.inr hp)
    · exact .inr hp
  have info := fun i hi => near_info tablesA.1 tablesA.2.2.2.2.2 hi (cl i hi)
  have bound := three_sum (fun i => (setA.touched B i).length) (fun i hi => (info i hi).2)
    (fun i hi j hj hn hh => pairA hi hj hn (cl i hi) hh)
  simp only [sampleA,List.filter_append,List.length_append]
  rw [(info 0 (by decide)).1,(info 1 (by decide)).1,(info 2 (by decide)).1]
  exact bound

theorem fewB (B : ContinuousBall3 ℝ) (hg : missed B netB) :
    (full.filter (seen B)).length < 8 := by
  have cl : ∀ i < 6, setB.clear B i := by
    intro i hi
    apply Packet.cleared hg
    intro p hp
    simp only [netB,List.mem_append]
    have : i = 0 ∨ i = 1 ∨ i = 2 ∨ i = 3 ∨ i = 4 ∨ i = 5 := by omega
    rcases this with rfl|rfl|rfl|rfl|rfl|rfl <;> tauto
  have info := fun i hi => near_info tablesB.1 tablesB.2.2.2.2.2 hi (cl i hi)
  let x := ([extra].filter (seen B)).length
  have hx : x ≤ 1 := List.length_filter_le _ _
  have one : ∀ i < 6, (setB.touched B i).length + x ≤ 7 := by
    intro i hi
    by_cases he : B.contains (embed extra)
    · have h := beside_extra hi (cl i hi) he
      omega
    · have h : (setB.touched B i).length < 8 := (info i hi).2
      have z : x = 0 := by simp [x,seen,he]
      omega
  have bound := two_sum (fun i => (setB.touched B i).length) x hx one
    (fun i hi j hj hn hh => (pairB hi hj hn (cl i hi) hh).1)
    (fun _ _ _ => tripleB cl)
  change (((setB.group 0 ++ setB.group 1 ++ setB.group 2 ++ setB.group 3 ++
    setB.group 4 ++ setB.group 5 ++ [extra])).filter (seen B)).length < 8
  simp only [List.filter_append,List.length_append]
  rw [(info 0 (by decide)).1,(info 1 (by decide)).1,(info 2 (by decide)).1,
    (info 3 (by decide)).1,(info 4 (by decide)).1,(info 5 (by decide)).1]
  exact Nat.lt_succ_of_le bound

end
end EpsNets3D.Transversals.FiniteScale
