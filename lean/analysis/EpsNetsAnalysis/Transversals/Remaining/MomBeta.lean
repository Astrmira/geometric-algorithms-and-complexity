module

public import EpsNetsAnalysis.Transversals.Remaining.MomPrimitive

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

def density (t : ℕ) (x : ℝ) :=
  2/(((t:ℝ)+1)*(t+2)) * ((t:ℝ)*x+2) * (1-x)^(t+1)

def bulk (t : ℕ) (f : ℝ → ℝ) := zeroth (fun x => density t x * f x) 1

def pairTerm (t : ℕ) (f : ℝ → ℝ) (z : ℝ) :=
  (t:ℝ)/12 * (1-z)^(t-2) *
    (z*(1-z)*f z + (((t:ℝ)-1)*2*z+2*(1-z))*zeroth f z - ((t:ℝ)-1)*first f z)

def beta (t : ℕ) (f : ℝ → ℝ) (x : ℝ) :=
  bulk t f + pairTerm t f x + pairTerm t f (1-x)

theorem density_ct (t : ℕ) : Continuous (density t) := by unfold density;fun_prop

theorem beta_ct (t : ℕ) (c : Continuous f) : Continuous (beta t f) := by
  have h : Continuous (pairTerm t f) := by
    have a := zeroth_ct c
    have b := first_ct c
    unfold pairTerm
    fun_prop
  exact (continuous_const.add h).add (h.comp (continuous_const.sub continuous_id))

theorem beta_scale (t : ℕ) (a : ℝ) (f : ℝ → ℝ) (x : ℝ) :
    beta t (fun z => a * f z) x = a * beta t f x := by
  have r : bulk t (fun z => a*f z) = a*bulk t f := by
    unfold bulk
    simp only [mul_left_comm (density _ _) a,zeroth_scale]
  simp only [beta,r,pairTerm,zeroth_scale,first_scale]
  ring

theorem beta_add (t : ℕ) (c : Continuous f) (d : Continuous g) (x : ℝ) :
    beta t (fun z => f z + g z) x = beta t f x + beta t g x := by
  have r : bulk t (fun z => f z + g z) = bulk t f + bulk t g := by
    simp only [bulk,mul_add]
    exact zeroth_add ((density_ct _).mul c) ((density_ct _).mul d) 1
  simp only [beta,r,pairTerm,zeroth_add c d,first_add c d]
  ring

theorem pair_nn {t : ℕ} (ht : 1 ≤ t) (c : Continuous f) (h : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x)
    (b : z ∈ Set.Icc (0:ℝ) 1) : 0 ≤ pairTerm t f z := by
  have l : 0 ≤ (t:ℝ)-1 := sub_nonneg.mpr (by exact_mod_cast ht)
  have a := zeroth_nn h b
  have u := wedge_nn c h b
  have v := h z b
  have p := b.1
  have r : 0 ≤ 1-z := sub_nonneg.mpr b.2
  unfold pairTerm
  refine mul_nonneg (by positivity) ?_
  have e : z*(1-z)*f z + 2*(1-z)*zeroth f z +
      ((t:ℝ)-1)*(z*zeroth f z + wedge f z) ≥ 0 := by positivity
  unfold wedge at e
  linarith only [e]

theorem beta_nn {t : ℕ} (ht : 1 ≤ t) (c : Continuous f) (h : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x)
    (b : z ∈ Set.Icc (0:ℝ) 1) : 0 ≤ beta t f z := by
  refine add_nonneg (add_nonneg ?_ (pair_nn ht c h b))
    (pair_nn ht c h ⟨sub_nonneg.mpr b.2,sub_le_self _ b.1⟩)
  refine zeroth_nn (fun x m => mul_nonneg ?_ (h x m)) ⟨zero_le_one,le_rfl⟩
  have e := m.1
  have l := sub_nonneg.mpr m.2
  unfold density
  positivity

end
end EpsNets3D.Transversals.Records
