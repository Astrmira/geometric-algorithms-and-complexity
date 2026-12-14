module

public import EpsNetsAnalysis.Transversals.Remaining.BandWindow
public import EpsNetsAnalysis.Transversals.Remaining.BandTransport

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

variable {M t r : ℕ} [NeZero M] [NeZero t] {F : Index M t → Pt}

theorem Board.weight_all (p : Board F) (hM : 3 ≤ M) {w : Index M t → ℝ}
    (z : Weights F r w) (lo : t ≤ r) (hi : r ≤ 2*t-2) :
    (M:ℝ)*t/r ≤ ∑ u, w u := by
  let d : Fin M := ⟨1,by omega⟩
  let e := Equiv.addLeft d
  have h (i : Fin M) : i ≠ e i := by
    intro x
    have c : (0:Fin M) = d := add_right_cancel ((zero_add i).trans x)
    exact absurd (show 0 = 1 from congrArg Fin.val c) (by decide)
  have k := sum_le_sum (s:=univ) fun i _ => p.weight_pair z lo hi (h i)
  rw [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul,← mul_sum,sum_add_distrib,
    Equiv.sum_comp e (totals w)] at k
  have u : 0 < (r:ℝ) := by exact_mod_cast (NeZero.pos t).trans_le lo
  rw [Fintype.sum_prod_type,div_le_iff₀ u]
  unfold totals at k
  linarith only [k]

def Fractional (P : Finset Pt) (r : ℕ) (w : Pt → ℝ) : Prop :=
  (∀ p ∈ P, 0 ≤ w p) ∧ ∀ B : Ball, r ≤ #(P.filter B.contains) →
    1 ≤ ∑ p ∈ P.filter B.contains, w p

theorem Board.uniform (p : Board F) (lo : t ≤ r) :
    ∃ w, Fractional (cloud F) r w ∧ ∑ u ∈ cloud F, w u = (M:ℝ)*t/r := by
  have s : 0 < (r:ℝ) := by exact_mod_cast (NeZero.pos t).trans_le lo
  refine ⟨fun _ => 1/(r:ℝ),⟨fun _ _ => by positivity,?_⟩,?_⟩
  · intro B b
    rw [sum_const,nsmul_eq_mul,← mul_div_assoc,mul_one,le_div_iff₀ s,one_mul]
    exact_mod_cast b
  · rw [sum_const,nsmul_eq_mul,p.size,Nat.cast_mul,← mul_div_assoc,mul_one]

theorem Board.lower_weights (p : Board F) (hM : 3 ≤ M) (lo : t ≤ r) (hi : r ≤ 2*t-2)
    {w : Pt → ℝ} (z : Fractional (cloud F) r w) :
    (M:ℝ)*t/r ≤ ∑ u ∈ cloud F, w u := by
  rw [cloud,sum_image p.inj.injOn]
  apply p.weight_all hM (w:=w ∘ F) _ lo hi
  intro B b
  have k := z.2 B (by rw [p.pull B];exact b)
  rw [cloud,filter_image,sum_image p.inj.injOn] at k
  exact k

end
end EpsNets3D.Transversals.Bands
