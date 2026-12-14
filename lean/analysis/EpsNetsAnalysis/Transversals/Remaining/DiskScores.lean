module

public import EpsNetsAnalysis.Transversals.Remaining.PayReply
public import EpsNetsAnalysis.Transversals.Hyperbolic.Model

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

open Diagram

variable {I : Type} {P : I → ℂ}

def hypCost (P : I → ℂ) (i j : I) := Hyp.form (Hyp.lift (P i)) (Hyp.lift (P j))

def DiskSites (P : I → ℂ) := Function.Injective P ∧ ∀ i, Hyp.disk (P i)

def spatial (P : I → ℂ) (i : I) := (Hyp.lift (P i)).2
def time (P : I → ℂ) (i : I) := (Hyp.lift (P i)).1

theorem DiskSites.lifts (s : DiskSites P) : Function.Injective (fun i => Hyp.lift (P i)) := by
  intro i j e
  apply s.1
  exact (s.2 i).inv_lift.symm.trans ((congrArg Hyp.inverse e).trans (s.2 j).inv_lift)

theorem DiskSites.spatial (s : DiskSites P) : Function.Injective (Choice.spatial P) := by
  intro i j e
  obtain ⟨p,a⟩ := (s.2 i).surface
  obtain ⟨q,b⟩ := (s.2 j).surface
  unfold Choice.spatial at e
  rw [e] at a
  apply s.lifts
  exact Prod.ext (by nlinarith) e

theorem DiskSites.loyal (s : DiskSites P) : Loyal (hypCost P) := by
  intro t v n
  rw [hypCost,(s.2 t).surface.refl]
  exact (s.2 v).surface.lt (s.2 t).surface (s.lifts.ne n.symm)

theorem component (x y : ℂ) : inner ℝ x y = x.re*y.re + x.im*y.im := by
  have a := norm_sub_sq_real x y
  simp only [← Complex.normSq_eq_norm_sq,Complex.normSq_apply,Complex.sub_re,Complex.sub_im] at a
  linarith

variable [Fintype I]

def DiskSites.shear (s : DiskSites P) : ℝ := NetGraph.slopeIndex s.spatial

def DiskSites.frame (s : DiskSites P) : Frame I where
  p := horizontal (Choice.spatial P) s.shear
  q i := (Choice.spatial P i).im
  c i := -time P i
  inj := (NetGraph.slope_chosen s.spatial).2

def axisX (P : I → ℂ) (i : I) := (Choice.spatial P i).re / time P i
def DiskSites.axisY (s : DiskSites P) (i : I) := (Choice.spatial P i).im / time P i - s.shear*axisX P i

theorem DiskSites.formula (s : DiskSites P) (i j : I) :
    s.frame.score i (axisX P j) (s.axisY j) * time P j = -hypCost P i j := by
  have p : time P j ≠ 0 := (s.2 j).surface.1.ne'
  rw [hypCost,Hyp.form,component]
  change _ = -(time P i*time P j -
    ((Choice.spatial P i).re*(Choice.spatial P j).re + (Choice.spatial P i).im*(Choice.spatial P j).im))
  simp only [Frame.score,frame,horizontal,axisY,axisX]
  field_simp
  ring

def DiskSites.model (s : DiskSites P) : Model (hypCost P) where
  chart := s.frame
  x := axisX P
  y := s.axisY
  loyal := s.loyal
  cmp := by
    intro i j t
    have p : 0 < time P t := (s.2 t).surface.1
    constructor
    · intro b
      have r := mul_lt_mul_of_pos_right b p
      rw [s.formula,s.formula,neg_lt_neg_iff] at r
      exact r
    intro b
    exact lt_of_mul_lt_mul_right (by rw [s.formula,s.formula,neg_lt_neg_iff];exact b) p.le

end
end EpsNets3D.Transversals.Choice
