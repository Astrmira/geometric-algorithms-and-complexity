module

public import EpsNetsAnalysis.Transversals.W.Pair

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

def nearCost (offset : ℕ) (m : Book I) (k j : ℕ) (T : I) (load : ℝ) :=
  gate (k = j+offset) (price k load * paid (m j) T)

def remoteCost (z : Stops l) (m : Book I) (k j : ℕ) (T : I) :=
  gate (j+3 ≤ k) (price k (∑ d, center z k (m k) T d) * paid (m j) T)

def cornerCost (z : Stops l) (m : Book I) (k j : ℕ) (T : I) :=
  price k (∑ S, gate (hot z k S T) (paid (m k) S)) * paid (m j) T

def due (z : Stops l) (m : Book I) (k j : ℕ) (T : I) :=
  ∑ S, ∑ p, ∑ q, bill z m k j S T p q

theorem sum_both {α β : Type} [Fintype α] [Fintype β] (P : α → β → Bool → Prop)
    (u : α → β → ℝ) :
    (∑ i, ∑ j, both (P i j) (u i j)) =
      ∑ d, ∑ i, ∑ j, gate (P i j d) (u i j) := by
  unfold both
  rw [sum_comm (s := (univ : Finset Bool))]
  exact sum_congr rfl fun _ _ => sum_comm

theorem gate_price (k : ℕ) (e : Prop) (a : ℝ) :
    price k (gate e a) = gate e (price k a) := by
  by_cases h : e <;> simp [gate,h,price]

theorem due_eq (z : Stops l) (m : Book I) (k j : ℕ) (T : I) :
    due z m k j T =
      cornerCost z m k j T +
      nearCost 0 m k j T (∑ d, crossing z k (m k) T d) +
      nearCost 1 m k j T (∑ d, load z k (m k) T d) +
      nearCost 2 m k j T (∑ d, load z k (m k) T d) +
      remoteCost z m k j T := by
  have combine : due z m k j T =
      price k (∑ S, ∑ p, fee z k j S p T (m k S p)) * paid (m j) T := by
    unfold due price bill paid
    simp only [price,div_eq_mul_inv,← mul_sum,← sum_mul]
  rw [combine]
  unfold fee
  simp_rw [sum_add_distrib,← gate_sum]
  rw [sum_both, sum_both, sum_both]
  unfold nearCost remoteCost cornerCost crossing load center paid
  have distribute (a b : ℝ) : price k (a+b) = price k a + price k b := add_div _ _ _
  simp only [distribute,gate_price,add_mul,gate_mul,Nat.add_zero]

variable {m : Book I}

theorem near_limit (a : Plan z m) (T : I) (off : ℕ) {c : ℝ} (hc : 0 ≤ c) (u : ℕ → ℝ)
    (bound : ∀ k, z.idx T ≤ k → u k ≤ c*(width k:ℝ)) :
    (∑ k ∈ range g.D, ∑ j ∈ range g.D, nearCost off m k j T (u k)) ≤ c := by
  have slice (j) :
      (∑ k ∈ range g.D, nearCost off m k j T (u k)) ≤ c*paid (m j) T := by
    have hn := a.nonneg j T
    have point (k) : nearCost off m k j T (u k) ≤ gate (k=j+off) (c*paid (m j) T) := by
      apply gate_implies (mul_nonneg hc hn)
      intro he
      refine ⟨he,?_⟩
      by_cases h : z.idx T ≤ k
      · exact mul_le_mul_of_nonneg_right ((div_le_iff₀ (wp' k)).mpr (bound k h)) hn
      have zero : paid (m j) T = 0 := by
        apply sum_eq_zero
        intro p _
        exact le_antisymm (le_of_not_gt fun u => h
          (((a.budget j).wallet.live T p u).trans (by omega))) (a.pos j T p)
      rw [zero,mul_zero,mul_zero]
    apply le_trans (sum_le_sum fun k _ => point k)
    rw [sum_gate]
    apply mul_le_of_le_one_left (mul_nonneg hc hn)
    have cl : ((range g.D).filter fun k => k = j+off).card ≤ 1 := by
      apply card_le_one.mpr
      intro x hx y hy
      exact (mem_filter.mp hx).2.trans (mem_filter.mp hy).2.symm
    exact_mod_cast cl
  rw [sum_comm]
  apply le_trans (sum_le_sum fun j _ => slice j)
  rw [← mul_sum,a.total,mul_one]

end
end EpsNets3D.Transversals.W
