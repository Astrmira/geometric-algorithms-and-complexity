module

public import EpsNetsAnalysis.Transversals.Moments.Uniform

@[expose] public section

namespace EpsNets3D.Transversals.Moment
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I J : Type} [Fintype I] {R : I → J → Prop}
  {w : I → ℝ} {Y : I → I → ℝ} {a b p q x y : ℝ} {m k : ℕ}

theorem ones (s : Solvable R) : SA R (fun _ => 1) (iso 1 1) ∧ PSD (I:=I) (fun _ => 1) (iso 1 1) := by
  have e : Feasible R (fun _ => 1) := by
    rw [←show pick (univ:Finset I) = fun _ => 1 by funext; simp [pick]]
    exact s.all.relax
  constructor
  · refine ⟨e,by simp [iso],by simp [iso],by simp [iso],by simp [iso],by simp [iso],?_,?_⟩
    · intro i j
      rw [show iso 1 1 i = fun _ => 1 by funext; simp [iso]]
      exact e.hit j
    intros
    simp [iso,load]
  exact iso_psd le_rfl (by linarith)

theorem monotone (s : Solvable R) : lp R ≤ sa R ∧ sa R ≤ sdp R := by
  have h := ones s
  have f : BddBelow {b : ℝ | ∃ w Y, SA R w Y ∧ (∑ i,w i) = b} := by
    refine ⟨lp R,?_⟩
    rintro _ ⟨_,_,y,rfl⟩
    exact y.toFeasible.lp_le
  constructor
  · unfold sa
    refine le_csInf ?_ ?_
    · exact ⟨_,_,_,h.1,rfl⟩
    rintro _ ⟨_,_,y,rfl⟩
    exact y.toFeasible.lp_le
  unfold sdp
  refine le_csInf ?_ ?_
  · exact ⟨_,_,_,h.1,h.2,rfl⟩
  rintro _ ⟨w,Y,y,_,rfl⟩
  exact csInf_le f ⟨w,Y,y,rfl⟩

def sGap (R : I → J → Prop) := (opt R:ℝ) / sdp R

theorem sGap_le [Nonempty J] (s : Solvable R) : sGap R ≤ gap R :=
  div_le_div_of_nonneg_left (Nat.cast_nonneg _) (zero_lt_one.trans_le s.one)
    ((monotone s).1.trans (monotone s).2)

end
end EpsNets3D.Transversals.Moment
