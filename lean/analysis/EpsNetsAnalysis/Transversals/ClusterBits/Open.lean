module

public import EpsNetsAnalysis.Transversals.ClusterBits.Safe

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


theorem close_diff {f g : Triple → Space 3} (a : ContinuousAt f 0) (b : ContinuousAt g 0) :
    ContinuousAt (fun z => diff (f z) (g z)) 0 :=
  (continuousAt_const.mul (a.inner b)).sub (a.norm.pow 2)

set_option maxHeartbeats 1100000 in
theorem Good.safe (h : Good s δ) : ∀ᶠ z : Triple in 𝓝 0,Safe s δ z := by
  have X : ContinuousAt (fun z : Triple => z.1) 0 := by fun_prop
  have Y : ContinuousAt (fun z : Triple => z.2.1) 0 := by fun_prop
  have Z : ContinuousAt (fun z : Triple => z.2.2) 0 := by fun_prop
  have a : ∀ᶠ z : Triple in 𝓝 0,∀ r,0 < denAt δ r z.2.1 z.2.2 := by
    apply eventually_all.mpr
    intro r
    exact continuousAt_const.eventually_lt (cont_den _ _ Y Z)
      (by change 0 < denAt δ r 0 0;rw [denAt,pert_zero];exact h.den _)
  have b : ∀ᶠ z : Triple in 𝓝 0,∀ i r,z.2.2 < ratioAt s δ i r z*tiltAt i r := by
    apply eventually_all.mpr
    intro i
    apply eventually_all.mpr
    intro r
    apply Z.eventually_lt ((h.coeff i r).mul continuousAt_const)
    exact mul_pos (h.pos_ratio _ _) (div_pos (mul_pos (positive r) (direction_pos i)) (by norm_num))
  have c : ∀ᶠ z : Triple in 𝓝 0,∀ i j,
      z.2.2^3 < diff (centerAt s δ i z.1) (centerAt s δ j z.2.1) := by
    refine eventually_all.mpr fun i => eventually_all.mpr fun j =>
      (Z.pow 3).eventually_lt (close_diff (h.core i X) (h.core j Y)) ?_
    simpa [centerAt,shift_zero] using h.group i j
  have d : ∀ᶠ z : Triple in 𝓝 0,∀ r i,
      diff (targetAt s δ r z.2.1 z.2.2) (centerAt s δ i z.1) < -(z.2.2^3) := by
    refine eventually_all.mpr fun r => eventually_all.mpr fun i =>
      (close_diff (h.target r Y Z rfl rfl) (h.core i X)).eventually_lt (Z.pow 3).neg ?_
    simpa [centerAt,targetAt,shift_zero,pert_zero] using h.back r i
  have e : ∀ᶠ z : Triple in 𝓝 0,∀ r t,side r ≠ side t →
      diff (targetAt s δ r z.1 z.2.2) (targetAt s δ t z.2.1 z.2.2) < -(z.2.2^3) := by
    apply eventually_all.mpr
    intro r
    apply eventually_all.mpr
    intro t
    by_cases w : side r=side t
    · simp [w]
    simp only [ne_eq,w,not_false_eq_true,forall_const]
    apply (close_diff (h.target r X Z rfl rfl) (h.target t Y Z rfl rfl)).eventually_lt (Z.pow 3).neg
    simpa [targetAt,pert_zero] using h.opp r t w
  have f : ∀ᶠ z : Triple in 𝓝 0,∀ i r, ¬contact r i →
      if full r i then diff (centerAt s δ i z.1) (targetAt s δ r z.2.1 z.2.2) < -(z.2.2^3)
      else z.2.2^3 < diff (centerAt s δ i z.1) (targetAt s δ r z.2.1 z.2.2) := by
    apply eventually_all.mpr
    intro i
    apply eventually_all.mpr
    intro r
    by_cases w : contact r i
    · simp [w]
    have l := close_diff (h.core i X) (h.target r Y Z rfl rfl)
    have y := h.off (z:=0) i r (by simpa [denAt,pert_zero] using h.den r)
    have v := h.pos_ratio i r
    simp only [Prod.fst_zero,Prod.snd_zero,pert_zero,shift_zero] at y
    by_cases k : full r i
    · simp only [w,k,↓reduceIte,not_false_eq_true,forall_const]
      apply l.eventually_lt (Z.pow 3).neg
      simpa [y] using mul_neg_of_pos_of_neg v ((strict_out w).1 k)
    simp only [w,k,↓reduceIte,not_false_eq_true,forall_const]
    apply (Z.pow 3).eventually_lt l
    simpa [y] using mul_pos v ((strict_out w).2 k)
  have g : ∀ᶠ z : Triple in 𝓝 0,∀ i,z.2.2*‖centerAt s δ i z.1‖ < 1 := by
    refine eventually_all.mpr fun i =>
      (Z.mul (h.core i X).norm).eventually_lt continuousAt_const (by simp)
  have j : ∀ᶠ z : Triple in 𝓝 0,∀ r,z.2.2*‖targetAt s δ r z.2.1 z.2.2‖ < 1 := by
    refine eventually_all.mpr fun r =>
      (Z.mul (h.target r Y Z rfl rfl).norm).eventually_lt continuousAt_const (by simp)
  filter_upwards [a,b,c,d,e,f,g,j] with z u v w x y l o k
  exact ⟨u,v,w,x,y,l,o,k⟩

end
end EpsNets3D.Transversals.Cluster
