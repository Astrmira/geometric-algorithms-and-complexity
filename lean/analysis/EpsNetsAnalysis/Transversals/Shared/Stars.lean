module

public import EpsNetsAnalysis.Transversals.Shared.Penalty

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


def touches (A : V → Finset I) (i : I) := univ.filter fun v => i ∈ A v
def Double (A : V → Finset I) := ∀ i, (touches A i).card ≤ 2
def star (A : V → Finset I) (w : I → ℝ) (v : V) := ∑ i ∈ A v, w i

omit [Fintype I] [Fintype V] in
theorem star_sum (A : V → Finset I) (w : I → ℝ) (S : Finset V) (D : Finset I)
    (h : ∀ v ∈ S, A v ⊆ D) :
    ∑ v ∈ S, star A w v = ∑ i ∈ D, ((S.filter fun v => i ∈ A v).card:ℝ)*w i := by
  have e (v : V) (m : v ∈ S) :
      star A w v = ∑ i ∈ D, if i ∈ A v then w i else 0 := by
    rw [← sum_filter,filter_mem_eq_inter,inter_eq_right.mpr (h v m)]
    rfl
  rw [sum_congr rfl e,sum_comm]
  apply sum_congr rfl
  intro i _
  rw [← sum_filter,sum_const,nsmul_eq_mul]

omit [Fintype I] [Fintype V] in
theorem subadditive (A : V → Finset I) (S : Finset V) (h : ∀ i, 0 ≤ w i) :
    ∑ i ∈ S.biUnion A,w i ≤ ∑ v ∈ S, star A w v := by
  rw [star_sum A w S (S.biUnion A) (fun v l => subset_biUnion_of_mem A l)]
  apply sum_le_sum
  intro i q
  obtain ⟨v,m,e⟩ := mem_biUnion.mp q
  apply le_mul_of_one_le_left (h i)
  exact_mod_cast (show 1 ≤ (S.filter fun v => i ∈ A v).card from
    card_pos.mpr ⟨v,mem_filter.mpr ⟨m,e⟩⟩)

theorem Double.sum (h : Double A) (f : ∀ i, 0 ≤ w i) :
    ∑ v, star A w v ≤ 2*∑ i,w i := by
  rw [star_sum A w univ univ (by simp),mul_sum]
  exact sum_le_sum fun i _ => mul_le_mul_of_nonneg_right
    (by exact_mod_cast h i : ((touches A i).card:ℝ) ≤ 2) (f i)

def conflicts (A : V → Finset I) (i : I) := insert i ((touches A i).biUnion A)

omit [Fintype I] in
theorem Double.bound (h : Double A) (l : 1 ≤ K) (u : ∀ v, star A w v ≤ K)
    (f : ∀ i, 0 ≤ w i) (b : ∀ i, w i ≤ 1) (i : I) :
    ∑ j ∈ conflicts A i, w j ≤ 3*K := by
  let S := (touches A i).biUnion A
  have g : ∑ j ∈ S,w j ≤ 2*K := by
    refine (subadditive A (touches A i) f).trans ?_
    refine (sum_le_sum (s:=touches A i) (fun v _ => u v)).trans ?_
    rw [sum_const,nsmul_eq_mul]
    exact mul_le_mul_of_nonneg_right (by exact_mod_cast h i) (by linarith)
  change ∑ j ∈ insert i S, w j ≤ 3*K
  by_cases v : i ∈ S
  · rw [insert_eq_of_mem v]
    linarith
  rw [sum_insert v]
  linarith only [g,l,b i]

/-- 每个给定行最多出现一个变量。变量可同时出现在两行。 -/
def Compatible (A : V → Finset I) (S : Finset I) :=
  ∀ v, ∀ i ∈ S, i ∈ A v → ∀ j ∈ S, j ∈ A v → i=j

omit [Fintype I] in
theorem Compatible.insert {i : I} {S : Finset I} (h : Compatible A S)
    (e : Disjoint S (conflicts A i)) : Compatible A (insert i S) := by
  have z (v : V) (p : i ∈ A v) (j : I) (a : j ∈ S) (b : j ∈ A v) : False :=
    disjoint_left.mp e a (mem_insert_of_mem (mem_biUnion.mpr
      ⟨v,mem_filter.mpr ⟨mem_univ _,p⟩,b⟩))
  intro v a m q b n r
  rcases mem_insert.mp m with rfl|l <;> rcases mem_insert.mp n with rfl|u
  · rfl
  · exact (z _ q _ u r).elim
  · exact (z _ r _ l q).elim
  exact h _ _ l q _ u r

end
end EpsNets3D.Transversals.Shared
