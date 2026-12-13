module

public import EpsNetsAnalysis.Transversals.Torus.Traces
public import EpsNetsAnalysis.Transversals.Hyperbolic.Pad

@[expose] public section

namespace EpsNets3D.Transversals.Torus
noncomputable section
open scoped Classical
open Finset


open Nav Hyp
variable {m r k l : ℕ} {x y a b c d A B : ℝ}

variable {i j : DualNode m}

theorem fourth (o : 2 ≤ r) (n : m+2=3*(r-1)) :
    ∃ f : DualNode m ⊕ Heavy m r → ℝ × Space 4,
      Induced (demand m r) Level f ∧
      (m+2)*4^m ≤ 2*opt (compare (source _) f) ∧
      lp (compare (source _) f) ≤ (((m:ℝ)+2)*4^m)/r ∧
      (r:ℝ)/2 ≤ gap (compare (source _) f) := by
  obtain ⟨f,e⟩ := (caps m r).geometry
  have l := (lower o n).trans (Nat.mul_le_mul_left _ (e.lower (possible o m)))
  have h := e.uniform (by omega : 1 ≤ r) heavy (many o n)
  rw [number] at l h
  push_cast at h
  refine ⟨f,e,l,h,?_⟩
  have v : Solvable (compare (source _) f) := fun i => ⟨i,e.toConfiguration.self i⟩
  have w := v.one
  rw [Nav.gap,div_le_div_iff₀ (by norm_num) (by linarith)]
  have a : ((m:ℝ)+2)*4^m ≤ 2*opt (compare (source _) f) := by exact_mod_cast l
  linarith [(le_div_iff₀ (show (0:ℝ)<r by positivity)).mp h]

theorem realization (r : ℕ) (o : 2 ≤ r) :
    ∃ f : DualNode (3*r-5) ⊕ Heavy (3*r-5) r → ℝ × Space 4,
      Induced (demand (3*r-5) r) Level f ∧
      (3*r-4+1)*4^(3*r-5) ≤ 2*opt (compare (source _) f) ∧
      lp (compare (source _) f) ≤ ((↑(3*r-4:ℕ)+1)*4^(3*r-5):ℝ)/r ∧
      (r:ℝ)/2 ≤ gap (compare (source _) f) := by
  have e := fourth (m:=3*r-5) o (by omega)
  rw [show 3*r-4=3*r-5+1 by omega,Nat.cast_add,Nat.cast_one]
  rw [show (↑(3*r-5:ℕ):ℝ)+1+1=↑(3*r-5:ℕ)+2 by ring]
  exact e

theorem unbounded_four : ¬ BddAbove (qgaps 4) := by
  rintro ⟨b,h⟩
  obtain ⟨r,k⟩ := exists_nat_gt (max 2 (2*b))
  rw [max_lt_iff] at k
  obtain ⟨f,e,_,_,u⟩ := realization r (by exact_mod_cast k.1.le)
  have t : gap (compare (source _) f) ≤ b :=
    h ⟨_,inferInstance,inferInstance,f,e.toConfiguration,rfl⟩
  linarith [k.2]

theorem unbounded_high {d : ℕ} (e : 4 ≤ d) :
    ¬ BddAbove (qgaps d) ∧ ¬ BddAbove (gaps d) := by
  have s : ¬ BddAbove (qgaps d) := by
    induction d,e using Nat.le_induction with
    | base => exact unbounded_four
    | succ d _ ih => exact fun h => ih (h.mono qgaps_mono)
  exact ⟨s,fun h => s (h.mono q_subset)⟩

end
end EpsNets3D.Transversals.Torus
