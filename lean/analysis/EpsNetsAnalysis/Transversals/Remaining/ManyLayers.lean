module

public import EpsNetsAnalysis.Transversals.Remaining.Pyramid

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] [Fintype J]

def pull (f : I → J) (U : Finset J) := univ.filter (fun i => f i ∈ U)
omit [Fintype J] in
theorem pull_iff (f : I → J) (U : Finset J) (i : I) : i ∈ pull f U ↔ f i ∈ U := by simp [pull]

def pushed (P : Law I) (f : I → J) : Law J where
  mass j := ∑ i with f i = j, P.mass i
  nonneg _ := sum_nonneg (fun i _ => P.nonneg i)
  total := (sum_fiberwise univ f P.mass).trans P.total

theorem fiber_cost (P : Law I) (f : I → J) (u : J → ℝ) :
    (pushed P f).avg u = P.avg (u ∘ f) := by
  simp only [pushed,Law.avg,sum_mul]
  rw [← sum_fiberwise univ f (fun i => P.mass i*(u ∘ f) i)]
  apply sum_congr rfl
  intro j _
  apply sum_congr rfl
  intro i m
  rw [Function.comp_apply,(mem_filter.mp m).2]

theorem fiber_mass (P : Law I) (f : I → J) (U : Finset J) :
    mass (pushed P f) U = mass P (pull f U) := by
  have e := fiber_cost P f (fun j => if j ∈ U then 1 else 0)
  simpa only [Law.avg,Function.comp_apply,mul_ite,mul_one,mul_zero,← sum_filter,
    filter_mem_eq_inter,univ_inter,mass,pull] using e

theorem disjoint_mass (P : Law I) (U : J → Finset I)
    (sp : ∀ i j, i ≠ j → Disjoint (U i) (U j)) :
    ∑ j,mass P (U j) ≤ 1 := by
  unfold mass
  rw [← sum_biUnion (fun i _ j _ ne => sp i j ne)]
  exact (sum_le_univ_sum_of_nonneg P.nonneg).trans_eq P.total

variable {d h : ℕ} {C R B : ℝ} {U : Box d h → Finset (Cube d h)}

def Apart (U : Box d h → Finset (Cube d h)) :=
  ∀ (j : Level h) q q', q ≠ q' → Disjoint (U ⟨j,q⟩) (U ⟨j,q'⟩)

def momentCap (C B : ℝ) := 1+4*C*(1+B)

theorem layers (D : 1 ≤ d) (v : Thin U C) (sp : Apart U)
    (cp : 0 ≤ C) (rp : 0 < R) (bound : R ≤ B*Fintype.card (Cube d h))
    (P : Law (Cube d h)) :
    ∃ M : Cube d h → ℝ, (∀ i, 1 ≤ M i) ∧ (∀ z, ∀ i ∈ U z, R*mass P (U z) ≤ M i) ∧
      (∑ i,(M i)^(exponent d))/(Fintype.card (Cube d h):ℝ) ≤ momentCap C B := by
  let a := fun z => R*mass P (U z)
  have pos (z) : 0 ≤ a z := mul_nonneg rp.le (sum_nonneg (fun i _ => P.nonneg i))
  have total (j : Level h) : ∑ q, a ⟨j,q⟩ ≤ R := by
    unfold a
    rw [← mul_sum]
    exact mul_le_of_le_one_right rp.le (disjoint_mass P _ (sp j))
  obtain ⟨M,p,k,u⟩ := max_moment pos (expo D).1 U
  have high := sum_le_sum (s:=univ) fun j _ => layer_rate D v cp j pos (total j)
  rw [← sum_mul,← mul_sum] at high
  rw [Fintype.sum_sigma] at u
  have np : (0:ℝ) < Fintype.card (Cube d h) := by rw [count_cells]; positivity
  refine ⟨M,p,k,(div_le_iff₀ np).mpr ?_⟩
  have w := mul_le_mul_of_nonneg_right
    (mul_le_mul_of_nonneg_left (quarter_sum h) cp)
    (add_nonneg np.le rp.le)
  unfold momentCap
  linarith only [u,high,w,mul_le_mul_of_nonneg_left bound cp]

theorem cells_with_rates (D : 1 ≤ d) (v : Thin U C) (sp : Apart U)
    (cp : 0 ≤ C) (rp : 0 < R) (bound : R ≤ B*Fintype.card (Cube d h))
    (P : Law I) (f : I → Cube d h) :
    ∃ M : I → ℝ, (∀ i, 1 ≤ M i) ∧ (∀ z, ∀ i ∈ pull f (U z), R*mass P (pull f (U z)) ≤ M i) ∧
      bill P M ≤ 1+(entropy (pushed P f).mass + log (momentCap C B))/(exponent d) := by
  obtain ⟨M,p,l,u⟩ := layers D v sp cp rp bound (pushed P f)
  refine ⟨M ∘ f,fun i => p _,?_,?_⟩
  · intro z i m
    rw [← fiber_mass]
    exact l _ _ ((pull_iff ..).mp m)
  · have a := cost (pushed P f).nonneg (pushed P f).total
      (fun i => zero_lt_one.trans_le (p i)) (expo D).1 u
    rw [bill,← show ((fun j => 1+log (M j)) ∘ f) = (fun i => 1+log ((M ∘ f) i)) from rfl,
      ← fiber_cost]
    exact a

end
end EpsNets3D.Transversals.GridEntropy
