module

public import EpsNetsAnalysis.TwoB.Block

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [Fintype X] [Fintype V]

/-- 对每个原点作独立等概率二选一的有限平均。 -/
def avg (f : Finset X → ℝ) : ℝ := (∑ S, f S) / 2^(Fintype.card X)

theorem avg_mono {f g : Finset X → ℝ} (h : ∀ S, f S ≤ g S) : avg f ≤ avg g := by
  exact div_le_div_of_nonneg_right (sum_le_sum fun S _ => h S) (by positivity)

theorem avg_const (a : ℝ) : avg (fun _ : Finset X => a) = a := by
  simp only [avg, sum_const, card_univ, nsmul_eq_mul, Fintype.card_finset]
  push_cast
  field_simp

omit [Fintype V] in
theorem avg_sum (I : Finset V) (f : Finset X → V → ℝ) :
    avg (fun S => ∑ i ∈ I, f S i) = ∑ i ∈ I, avg (fun S => f S i) := by
  unfold avg
  rw [sum_comm, div_eq_mul_inv,sum_mul]
  simp only [div_eq_mul_inv]

theorem avg_add (f g : Finset X → ℝ) :
    avg (fun S => f S + g S) = avg f + avg g := by
  simp [avg, sum_add_distrib, add_div]

theorem avg_sub (f g : Finset X → ℝ) :
    avg (fun S => f S - g S) = avg f - avg g := by
  simp [avg, sum_sub_distrib, sub_div]

theorem avg_mul (a : ℝ) (f : Finset X → ℝ) :
    avg (fun S => a * f S) = a * avg f := by
  simp [avg, ← mul_sum, mul_div_assoc]

theorem sum_prod_all (f : X → ℝ) : (∑ S : Finset X, ∏ i ∈ S, f i) = ∏ i, (1 + f i) := by
  rw [prod_one_add,powerset_univ]

theorem avg_prod (f : X → ℝ) :
    avg (fun S => ∏ i ∈ S, f i) = ∏ i, ((1 + f i)/2) := by
  unfold avg
  rw [sum_prod_all,prod_div_distrib,prod_const,card_univ]

/-- 指示整条边都未被抽到。 -/
def miss (E S : Finset X) : ℝ := if Disjoint E S then 1 else 0

omit [Fintype X] in
theorem miss_ge (E S : Finset X) : 0 ≤ miss E S := by
  unfold miss
  split <;> norm_num

theorem avg_miss (E : Finset X) :
    avg (miss E) = 1 / 2^E.card := by
  let f := fun i => if i ∉ E then (1:ℝ) else 0
  have e : miss E = fun S => ∏ i ∈ S, f i := by
    ext S
    simp only [miss,f,prod_boole,← disjoint_left,disjoint_comm]
  rw [e,avg_prod]
  have a (i : X) : (1+f i)/2 = if i ∈ E then 1/2 else 1 := by
    by_cases hi : i ∈ E <;> norm_num [f,hi]
  simp only [a]
  rw [prod_ite_mem _ E (fun _ => (1:ℝ)/2),univ_inter,prod_const,div_pow,one_pow]

theorem avg_pair (E F : Finset X) :
    avg (fun S => miss E S * miss F S) = 1 / 2^(E ∪ F).card := by
  rw [← avg_miss]
  congr 1
  ext S
  by_cases h : Disjoint E S <;> by_cases k : Disjoint F S <;>
    simp [miss,h,k]

theorem avg_pair_le {r : ℕ} {E F : Finset X} (e : E.card = r) (f : F.card = r)
    (c : (E ∩ F).card ≤ 1) :
    avg (fun S => miss E S * miss F S) ≤ 2 / ((2:ℝ)^r * 2^r) := by
  rw [avg_pair,div_le_div_iff₀ (by positivity) (by positivity),one_mul,← pow_add,
    mul_comm (2:ℝ),← pow_succ]
  apply pow_le_pow_right₀ (by norm_num)
  have := card_union_add_card_inter E F
  omega


end
end EpsNets3D.TwoB
