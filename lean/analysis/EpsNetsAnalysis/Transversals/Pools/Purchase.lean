module

public import EpsNetsAnalysis.Transversals.Pools.Clock

@[expose] public section

namespace EpsNets3D.Transversals.Pools
noncomputable section
open scoped Classical
open Finset

variable {Q C : Type} {b n : ℕ}

lemma lightest (U : Finset C) (z : C → Fin b) (h : 0 < b) :
    ∃ i : Fin b, (U.filter (fun c => z c = i)).card * b ≤ U.card := by
  let : NeZero b := ⟨h.ne'⟩
  let p := fun i => (U.filter (fun c => z c = i)).card
  obtain ⟨i,_,e⟩ := exists_min_image univ p univ_nonempty
  have a : ∑ i, p i = U.card := by
    unfold p
    rw [sum_card_fiberwise_eq_card_filter]
    simp
  have u := sum_le_sum (s:=univ) (fun j hj => e j hj)
  rw [a,sum_const,card_univ,Fintype.card_fin,smul_eq_mul,mul_comm] at u
  exact ⟨i,u⟩

-- 若两个路径进入同一个单元时给出相同的正步余数，一次选择即可覆盖所有路径。
theorem purchase (U : Finset C) (z : C → Fin b) (h : 0 < b)
    (A S : Q → ℕ → ℕ) (l r : Q → ℕ) (cells : Q → ℕ → C)
    (bounds : ∀ q, l q ≤ r q ∧ r q ≤ n)
    (binary : ∀ q k, k < n → A q k ≤ 1)
    (hits : ∀ q, b + (∑ k ∈ Ico (l q) (r q), S q k) ≤ ∑ k ∈ Ico (l q) (r q), A q k)
    (coherent : ∀ q i, i ∈ Ico (l q) (r q) → A q i = 1 → S q i = 0 →
      cells q i ∈ U ∧ (z (cells q i)).val = clock (A q) (S q) n (i+1)%b) :
    ∃ T ⊆ U, T.card*b ≤ U.card ∧
      ∀ q, ∃ i ∈ Ico (l q) (r q), A q i = 1 ∧ S q i = 0 ∧ cells q i ∈ T := by
  obtain ⟨j,c⟩ := lightest U z h
  refine ⟨_,filter_subset _ _,c,fun q => ?_⟩
  obtain ⟨i,t,x,y,e⟩ := lattice (bounds q).1 (bounds q).2 (binary q) (hits q) j
  obtain ⟨f,g⟩ := coherent q i t x y
  exact ⟨i,t,x,y,mem_filter.mpr ⟨f,Fin.ext (g.trans e)⟩⟩

theorem locality {A S B T : ℕ → ℕ} {i : ℕ} (u : i ≤ n)
    (a : ∀ k < i, A k = B k) (s : ∀ k, i ≤ k → k < n → S k = T k) :
    clock A S n i = clock B T n i := by
  have f : (∑ k ∈ range i, A k) = ∑ k ∈ range i, B k :=
    sum_congr rfl (fun k z => a k (mem_range.mp z))
  have t : (∑ k ∈ Ico i n, S k) = ∑ k ∈ Ico i n, T k :=
    sum_congr rfl (fun k z => s k (mem_Ico.mp z).1 (mem_Ico.mp z).2)
  have x := sum_range_add_sum_Ico S u
  have y := sum_range_add_sum_Ico T u
  unfold clock
  omega

end
end EpsNets3D.Transversals.Pools
