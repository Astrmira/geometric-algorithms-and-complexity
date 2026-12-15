module

public import EpsNetsAnalysis.Transversals.Remaining.BandHermite
public import EpsNetsAnalysis.Transversals.Remaining.BandSigns

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

abbrev Index (M t : ℕ) := Fin M × Fin t

def K0 (M : ℕ) : ℝ := 16*M
def base {M t : ℕ} (d : ℝ) (u : Index M t) :=
  site (K0 M) u.1.val (d*u.2.val)
def isolate (i : ℝ) : Form := ⟨0,-2*i^2,0,i^4-1/2⟩
def Test {M t : ℕ} (h d : ℝ) (P : Index M t → Prop) :=
  ∃ L : Form, ∀ u, Strict (P u) (value h L (base d u))
def Both {M t : ℕ} (i j : Fin M) (l u v w : Fin t) (s : Index M t) : Prop :=
  (s.1 = i ∧ ¬(l ≤ s.2 ∧ s.2 ≤ u)) ∨ (s.1 = j ∧ ¬(v ≤ s.2 ∧ s.2 ≤ w))

variable {M t : ℕ}
theorem ct {i j : Fin M} (a : i ≠ j) : (i.val:ℝ) ≠ j.val := by
  exact_mod_cast (show i.val ≠ j.val from fun h => a (Fin.ext h))

theorem clt {i j : Fin M} (a : i < j) : (i.val:ℝ) < j.val := by
  exact_mod_cast (show i.val < j.val from a)

theorem coefficient {i j : Fin M} (a : i ≠ j) :
    0 < coeff (K0 M) i.val j.val := by
  have b : (i.val:ℝ) < M := by exact_mod_cast i.isLt
  have c : 0 < (i.val:ℝ) + j.val := by
    exact_mod_cast (show 0 < i.val + j.val by have : i.val ≠ j.val := fun h => a (Fin.ext h);omega)
  have p : (0:ℝ) ≤ i.val := by positivity
  have u : (0:ℝ) ≤ j.val := by positivity
  unfold coeff K0
  nlinarith [mul_pos (sub_pos.mpr b) c,mul_nonneg p u]

theorem isolate_test (i : Fin M) :
    ∀ᶠ d in 𝓝[>] (0:ℝ), Test (t:=t) 0 d (fun u => u.1 = i) := by
  have h : ∀ᶠ d in 𝓝[>] (0:ℝ), ∀ u : Index M t,
      Strict (u.1 = i) (value 0 (isolate i.val) (base d u)) := by
    apply eventually_all.mpr
    intro u
    apply Strict.later
    · simp only [base,isolate,value,Form.atPt,q,site]
      have e := show ((u.1.val:ℝ)^2)^2 - 2 * i.val^2 * (u.1.val:ℝ)^2 + i.val^4 - 1/2 =
          ((u.1.val:ℝ)^2 - (i.val:ℝ)^2)^2 - 1/2 by ring
      constructor
      · intro s;rw [s];ring_nf;norm_num
      · intro s
        have z : (1:ℝ) ≤ ((u.1.val:ℝ)^2 - (i.val:ℝ)^2)^2 := by
          rcases lt_or_gt_of_ne s with p|p
          · have d : (u.1.val:ℝ)+1 ≤ i.val := by exact_mod_cast (show u.1.val+1 ≤ i.val from p)
            nlinarith [show (0:ℝ) ≤ u.1.val by positivity,
              show (u.1.val:ℝ)^2 + 1 ≤ i.val^2 by nlinarith [show (0:ℝ) ≤ u.1.val by positivity]]
          · have d : (i.val:ℝ)+1 ≤ u.1.val := by exact_mod_cast (show i.val+1 ≤ u.1.val from p)
            nlinarith [show (0:ℝ) ≤ i.val by positivity,
              show (i.val:ℝ)^2 + 1 ≤ u.1.val^2 by nlinarith [show (0:ℝ) ≤ i.val by positivity]]
        linarith
    · unfold base isolate value q Form.atPt site; dsimp;fun_prop
  exact h.mono fun _ p => ⟨_,p⟩

end
end EpsNets3D.Transversals.Bands
