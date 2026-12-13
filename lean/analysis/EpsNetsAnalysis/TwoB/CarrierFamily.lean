module

public import EpsNetsAnalysis.TwoB.CarrierCompact
public import Mathlib.LinearAlgebra.Basis.VectorSpace
public import Mathlib.Topology.Algebra.Module.FiniteDimension

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Filter Topology
open scoped ContDiff
variable {I : Type} [Fintype I] {g : I → ℝ → ℝ} {A : Set ℝ}

/-- 固定有限函数族，查询只在线性组合的系数上变化。 -/
def form (g : I → ℝ → ℝ) (w : I → ℝ) (x : ℝ) := ∑ i, w i * g i x

theorem form_add (g : I → ℝ → ℝ) (u v : I → ℝ) (x : ℝ) :
    form g (u+v) x = form g u x + form g v x := by
  simp only [form,Pi.add_apply,add_mul,sum_add_distrib]

theorem form_mul (g : I → ℝ → ℝ) (c : ℝ) (w : I → ℝ) (x : ℝ) :
    form g (c • w) x = c * form g w x := by
  simp only [form,Pi.smul_apply,smul_eq_mul,mul_sum,mul_assoc]

def vanish (A : Set ℝ) (g : I → ℝ → ℝ) : Submodule ℝ (I → ℝ) where
  carrier := {w | ∀ x ∈ A, form g w x = 0}
  add_mem' {a b} h k x hx := by rw [form_add,h x hx,k x hx,add_zero]
  smul_mem' r a h x hx := by rw [form_mul,h x hx,mul_zero]
  zero_mem' := by simp [form]

theorem mem_vanish (w : I → ℝ) :
    w ∈ vanish A g ↔ ∀ x ∈ A, form g w x = 0 := Iff.rfl

def jets (g : I → ℝ → ℝ) (A : Set ℝ) :=
  (∀ i k, ∀ x ∈ A, ContDiffAt ℝ (k : ℕ) (g i) x) ∧
  (∀ i k, ContinuousOn (iteratedDeriv k (g i)) A)

omit [Fintype I] in
theorem jets_of_smooth (a : ∀ i, ContDiff ℝ ∞ (g i)) (A : Set ℝ) : jets g A :=
  ⟨fun i _ _ _ => (a i).contDiffAt.of_le (mod_cast le_top),
    fun i k => ((a i).continuous_iteratedDeriv k (mod_cast le_top)).continuousOn⟩

omit [Fintype I] in
theorem jets_of_analytic (a : ∀ i, AnalyticOnNhd ℝ (g i) A) : jets g A := by
  refine ⟨fun i k x hx => (a i x hx).contDiffAt,fun i k => ?_⟩
  rw [iteratedDeriv_eq_iterate]
  exact ((a i).iterated_deriv k).continuousOn

theorem jets.combination (q : jets g A) {x : ℝ} (hx : x ∈ A) (w : I → ℝ) (k : ℕ) :
    iteratedDeriv k (form g w) x = ∑ i, w i * iteratedDeriv k (g i) x := by
  unfold form
  rw [iteratedDeriv_fun_sum (f := fun i t => w i * g i t)
    (fun i _ => contDiffAt_const.mul (q.1 i k x hx))]
  simp only [iteratedDeriv_const_mul_field]

theorem jets.continuous (q : jets g A) (K : Set (I → ℝ)) (k : ℕ) :
    ContinuousOn (jet (form g) k) (K ×ˢ A) := by
  have u : ContinuousOn (fun p : (I → ℝ) × ℝ => ∑ i, p.1 i * iteratedDeriv k (g i) p.2) (K ×ˢ A) := by
    refine continuousOn_finsetSum _ (fun i _ => ContinuousOn.mul (by fun_prop) ?_)
    exact (q.2 i k).comp continuous_snd.continuousOn (fun _ h => h.2)
  exact u.congr (fun p h => q.combination h.2 p.1 k)

theorem form_analytic (a : ∀ i, AnalyticOnNhd ℝ (g i) A) (w : I → ℝ) :
    AnalyticOnNhd ℝ (form g w) A :=
  univ.analyticOnNhd_fun_sum (f := fun i t => w i * g i t)
    (fun i _ => analyticOnNhd_const.mul (a i))

end
end EpsNets3D.TwoB.Carrier
