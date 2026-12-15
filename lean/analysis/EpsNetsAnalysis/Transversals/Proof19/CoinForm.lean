module

public import EpsNetsAnalysis.Transversals.Proof19.CoinKernel

@[expose] public section
namespace EpsNets3D.Transversals.Hard.ProductLaw
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] {S T : Finset I}
  {R : I → J → Prop} {k : ℕ} {p : ℝ} {f g : Act I}

def delta (f : Act I) (i : I) := f {i} - f ∅

def energy (S : Finset I) (f g : Act I) := ∑ i ∈ S, delta f i * delta g i
def weight (S : Finset I) (f : Act I) := ∑ i ∈ S, delta f i

def form (p : ℝ) (S : Finset I) (f g : Act I) :=
  span p S f * span p S g + p*(1-p) * energy univ f g +
  p*(1-p)*(1-2*p) * energy S f g - (p*(1-p))^2 * weight S f * weight S g

theorem symmetric (p : ℝ) (S : Finset I) (f g : Act I) : form p S f g = form p S g f := by
  have e (T : Finset I) : energy T f g = energy T g f :=
    sum_congr rfl fun i _ => mul_comm _ _
  rw [form,form,e,e]
  ring

theorem linear_add (p : ℝ) (S : Finset I) (f g u : Act I) :
    form p S (f+g) u = form p S f u + form p S g u := by
  have h (i : I) : delta (f+g) i = delta f i + delta g i := by simp [delta];ring
  simp only [form,energy,weight,h,add_mul,sum_add_distrib,span,mul_add,map_add]
  ring

theorem linear_smul (p : ℝ) (S : Finset I) (f g : Act I) (r : ℝ) :
    form p S (r • f) g = r * form p S f g := by
  have h (i : I) : delta (r • f) i = r * delta f i := by simp [delta,mul_sub]
  have eq (T : Finset I) : energy T (r • f) g = r * energy T f g := by
    simp only [energy,h,mul_assoc,mul_sum]
  rw [form,form,eq,eq]
  simp only [weight,h,← mul_sum,span,mul_smul_comm,map_smul,smul_eq_mul]
  ring

omit [Fintype I] in
theorem weight_atom (S : Finset I) (i : I) : weight S (bit i) = flag S i := by
  simp [weight,delta,flag]

omit [Fintype I] in
theorem energy_atom (S : Finset I) (i j : I) :
    energy S (bit i) (bit j) = if i=j then flag S i else 0 := by
  simp [energy,delta,flag]
  split_ifs <;> simp_all

end
end EpsNets3D.Transversals.Hard.ProductLaw
