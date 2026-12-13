module

public import EpsNetsAnalysis.Transversals.ClusterBits.Open
public import EpsNetsAnalysis.Transversals.ClusterBits.Clear

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

open Filter Topology
variable {w v : Site} {G H : Circle} {s t' δ : ℝ}


variable [NeZero m] {f : Node m → Space 3} {B τ : ℝ}

theorem Good.band (h : Good s δ) :
    ∃ K : ℕ, 1 ≤ K ∧ ∀ m : ℕ, [NeZero m] → Band s δ (((K:ℝ)*m)⁻¹) m := by
  obtain ⟨η,g,l⟩ := Metric.eventually_nhds_iff.mp h.safe
  obtain ⟨K,t⟩ := exists_nat_gt (η⁻¹)
  have q : (0:ℝ) < K := lt_trans (inv_pos.mpr g) t
  refine ⟨K,by exact_mod_cast (show 0 < K by exact_mod_cast q),?_⟩
  intro n inst a b
  have u : (1:ℝ) ≤ n := by exact_mod_cast (NeZero.one_le : 1 ≤ n)
  have v : (0:ℝ) < n := by linarith
  have j : (K:ℝ)⁻¹ < η := (inv_lt_comm₀ q g).mpr t
  have w : 0 < ((K:ℝ)*n)⁻¹ := by positivity
  have z : ((K:ℝ)*n)⁻¹ * n = (K:ℝ)⁻¹ := by field_simp
  have r (x : ℝ) (u : 0 ≤ x) (f : x ≤ n) : |((K:ℝ)*n)⁻¹*x| < η := by
    rw [abs_of_nonneg (mul_nonneg w.le u)]
    exact (mul_le_mul_of_nonneg_left f w.le).trans_lt (z ▸ j : ((K:ℝ)*n)⁻¹*n < η)
  apply l
  simp only [Prod.dist_eq,Real.dist_eq,Prod.fst_zero,Prod.snd_zero,sub_zero,
      max_lt_iff,localArgs]
  exact ⟨r _ (by positivity) (by exact_mod_cast a.isLt.le),
    r _ (by positivity) (by exact_mod_cast b.isLt.le),by simpa using r 1 zero_le_one u⟩

end
end EpsNets3D.Transversals.Cluster
