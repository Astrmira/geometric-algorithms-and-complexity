module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section
namespace EpsNets3D.Transversals.Palette
open Finset
open scoped Classical

-- 在同一形状内逐点计算支持边的可用次数，恒等式不要求点处于一般位置。
theorem incidences {I J : Type} (X : Finset I) (A : Finset J)
    (T : J → Finset I) (sub : ∀ j ∈ A, T j ⊆ X) :
    ∑ j ∈ A, (T j).card = ∑ i ∈ X, (A.filter (fun j => i ∈ T j)).card := by
  calc
    _ = ∑ j ∈ A, ∑ i ∈ X, if i ∈ T j then 1 else 0 := by
      refine sum_congr rfl ?_
      intro j hj
      rw [← sum_filter]
      simp [filter_mem_eq_inter, inter_eq_right.mpr (sub j hj)]
    _ = _ := by
      rw [sum_comm]
      refine sum_congr rfl ?_
      intro i _
      rw [← sum_filter]
      simp

/-- 给出支持图和逐点连通数不等式后，单一轴比的分离族至多为 4n/(3k)。 -/
theorem packing {I J : Type} (X : Finset I) (A : Finset J)
    (T : J → Finset I) (edges : Finset (J × J)) (k : ℕ)
    (sub : ∀ j ∈ A, T j ⊆ X) (heavy : ∀ j ∈ A, k ≤ (T j).card)
    (ends : ∀ e ∈ edges, e.1 ∈ A ∧ e.2 ∈ A ∧ e.1 ≠ e.2)
    (sep : ∀ j ∈ A, ∀ l ∈ A, j ≠ l → 12*(T j ∩ T l).card ≤ k)
    (planar : edges.card ≤ 3*A.card)
    (tree : ∀ i ∈ X, (A.filter (fun j => i ∈ T j)).card ≤
      1 + (edges.filter (fun e => i ∈ T e.1 ∩ T e.2)).card) :
    3*k*A.card ≤ 4*X.card := by
  let F := fun e : J × J => T e.1 ∩ T e.2
  have subF (e) (he : e ∈ edges) : F e ⊆ X :=
    inter_subset_left.trans (sub e.1 (ends e he).1)
  have low : A.card*k ≤ ∑ j ∈ A, (T j).card := by
    simpa using sum_le_sum heavy
  rw [incidences X A T sub] at low
  have high : 12*(∑ e ∈ edges,(F e).card) ≤ edges.card*k := by
    rw [mul_sum]
    have h (e) (he : e ∈ edges) : 12*(F e).card ≤ k :=
      sep _ (ends e he).1 _ (ends e he).2.1 (ends e he).2.2
    simpa using sum_le_sum h
  have bound := low.trans (sum_le_sum tree)
  rw [sum_add_distrib, sum_const, smul_eq_mul, mul_one, ← incidences X edges F subF] at bound
  have h := Nat.mul_le_mul_right k planar
  nlinarith only [bound,high,h]

-- 一个样本中有 s 类，逐类求和时每个代表恰计一次。
theorem combine {I J : Type} (B : Finset I) (A : Finset J) (ratio : J → I)
    (k n : ℕ) (valid : ∀ j ∈ A, ratio j ∈ B)
    (per : ∀ i ∈ B, 3*k*(A.filter (fun j => ratio j = i)).card ≤ 4*n) :
    3*k*A.card ≤ B.card*(4*n) := by
  have h := sum_le_sum per
  rw [← mul_sum] at h
  have e : ∑ i ∈ B, (A.filter (fun j => ratio j = i)).card = A.card := by
    have split := incidences B A (fun j => {ratio j}) (fun j hj => singleton_subset_iff.mpr (valid j hj))
    simpa [eq_comm] using split.symm
  simpa [e] using h

end EpsNets3D.Transversals.Palette
